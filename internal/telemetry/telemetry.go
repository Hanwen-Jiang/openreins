package telemetry

import (
	"context"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strconv"
	"strings"
	"sync"
	"time"

	"github.com/Hanwen-Jiang/openreins/internal/protocol"
)

// Collector gathers host CPU, RAM, and NVIDIA GPU metrics without external CGO dependencies.
type Collector struct {
	mu       sync.Mutex
	prevIdle uint64
	prevTot  uint64
	lastCPU  float64
}

// NewCollector creates a telemetry collector and primes the initial CPU delta sample.
func NewCollector() *Collector {
	c := &Collector{}
	c.sampleCPU()
	return c
}

// Snapshot collects current CPU, memory, load, and GPU telemetry.
func (c *Collector) Snapshot(ctx context.Context) protocol.TelemetrySnapshot {
	snap := protocol.TelemetrySnapshot{
		CPUPct:      c.sampleCPU(),
		GPUs:        []protocol.GPUStats{},
		ComputeApps: []protocol.GPUProcess{},
		Timestamp:   time.Now().Unix(),
	}
	memTotal, memUsed := readMemMB()
	snap.MemTotalMB = memTotal
	snap.MemUsedMB = memUsed
	snap.Load1 = readLoad1()
	snap.UptimeSec = readUptimeSec()

	gpus, apps := queryNvidiaSMI(ctx)
	snap.GPUs = gpus
	snap.ComputeApps = apps
	return snap
}

func (c *Collector) sampleCPU() float64 {
	c.mu.Lock()
	defer c.mu.Unlock()
	if runtime.GOOS != "linux" {
		return c.lastCPU
	}
	raw, err := os.ReadFile("/proc/stat")
	if err != nil {
		return c.lastCPU
	}
	lines := strings.Split(string(raw), "\n")
	if len(lines) == 0 {
		return c.lastCPU
	}
	fields := strings.Fields(lines[0])
	if len(fields) < 5 || fields[0] != "cpu" {
		return c.lastCPU
	}
	var total, idle uint64
	for i := 1; i < len(fields); i++ {
		v, _ := strconv.ParseUint(fields[i], 10, 64)
		total += v
		if i == 4 || i == 5 { // idle + iowait
			idle += v
		}
	}
	if c.prevTot > 0 && total > c.prevTot {
		dt := float64(total - c.prevTot)
		di := float64(idle - c.prevIdle)
		pct := (1.0 - di/dt) * 100.0
		if pct < 0 {
			pct = 0
		}
		if pct > 100 {
			pct = 100
		}
		c.lastCPU = float64(int(pct*10)) / 10.0
	}
	c.prevIdle = idle
	c.prevTot = total
	return c.lastCPU
}

func readMemMB() (totalMB uint64, usedMB uint64) {
	if runtime.GOOS != "linux" {
		return 0, 0
	}
	raw, err := os.ReadFile("/proc/meminfo")
	if err != nil {
		return 0, 0
	}
	var totalKB, availKB uint64
	for _, ln := range strings.Split(string(raw), "\n") {
		if strings.HasPrefix(ln, "MemTotal:") {
			fields := strings.Fields(ln)
			if len(fields) >= 2 {
				totalKB, _ = strconv.ParseUint(fields[1], 10, 64)
			}
		} else if strings.HasPrefix(ln, "MemAvailable:") {
			fields := strings.Fields(ln)
			if len(fields) >= 2 {
				availKB, _ = strconv.ParseUint(fields[1], 10, 64)
			}
		}
	}
	if totalKB > 0 {
		totalMB = totalKB / 1024
		if totalKB >= availKB {
			usedMB = (totalKB - availKB) / 1024
		}
	}
	return totalMB, usedMB
}

func readLoad1() float64 {
	if runtime.GOOS != "linux" {
		return 0
	}
	raw, err := os.ReadFile("/proc/loadavg")
	if err != nil {
		return 0
	}
	fields := strings.Fields(string(raw))
	if len(fields) == 0 {
		return 0
	}
	v, _ := strconv.ParseFloat(fields[0], 64)
	return v
}

func readUptimeSec() uint64 {
	if runtime.GOOS != "linux" {
		return 0
	}
	raw, err := os.ReadFile("/proc/uptime")
	if err != nil {
		return 0
	}
	fields := strings.Fields(string(raw))
	if len(fields) == 0 {
		return 0
	}
	v, _ := strconv.ParseFloat(fields[0], 64)
	return uint64(v)
}

func queryNvidiaSMI(ctx context.Context) ([]protocol.GPUStats, []protocol.GPUProcess) {
	gpus := []protocol.GPUStats{}
	apps := []protocol.GPUProcess{}
	bin, err := exec.LookPath("nvidia-smi")
	if err != nil {
		return gpus, apps
	}

	gctx, cancel := context.WithTimeout(ctx, 2*time.Second)
	defer cancel()
	cmd := exec.CommandContext(gctx, bin,
		"--query-gpu=name,memory.used,memory.total,utilization.gpu,temperature.gpu",
		"--format=csv,noheader,nounits")
	cmd.Stdin = strings.NewReader("")
	if out, err := cmd.Output(); err == nil {
		for _, ln := range strings.Split(strings.TrimSpace(string(out)), "\n") {
			ln = strings.TrimSpace(ln)
			if ln == "" {
				continue
			}
			parts := strings.Split(ln, ",")
			if len(parts) < 5 {
				continue
			}
			used, _ := strconv.Atoi(strings.TrimSpace(parts[1]))
			total, _ := strconv.Atoi(strings.TrimSpace(parts[2]))
			util, _ := strconv.Atoi(strings.TrimSpace(parts[3]))
			temp, _ := strconv.Atoi(strings.TrimSpace(parts[4]))
			gpus = append(gpus, protocol.GPUStats{
				Name:        strings.TrimSpace(parts[0]),
				VRAMUsedMB:  used,
				VRAMTotalMB: total,
				UtilPct:     util,
				TempC:       temp,
			})
		}
	}

	actx, acancel := context.WithTimeout(ctx, 2*time.Second)
	defer acancel()
	acmd := exec.CommandContext(actx, bin,
		"--query-compute-apps=pid,used_gpu_memory,process_name",
		"--format=csv,noheader,nounits")
	acmd.Stdin = strings.NewReader("")
	if out, err := acmd.Output(); err == nil {
		for _, ln := range strings.Split(strings.TrimSpace(string(out)), "\n") {
			ln = strings.TrimSpace(ln)
			if ln == "" {
				continue
			}
			parts := strings.Split(ln, ",")
			if len(parts) < 3 {
				continue
			}
			pid, _ := strconv.Atoi(strings.TrimSpace(parts[0]))
			used, _ := strconv.Atoi(strings.TrimSpace(parts[1]))
			pname := filepath.Base(strings.TrimSpace(parts[2]))
			apps = append(apps, protocol.GPUProcess{
				PID:     pid,
				UsedMB:  used,
				Process: pname,
			})
		}
	}
	return gpus, apps
}
