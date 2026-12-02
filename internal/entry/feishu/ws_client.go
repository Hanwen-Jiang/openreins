package feishu

import (
	"bytes"
	"context"
	"encoding/binary"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"log"
	"net/http"
	"strconv"
	"sync"
	"sync/atomic"
	"time"

	"github.com/coder/websocket"
)

// Protobuf wire types for Feishu pbbp2.Frame (no external protoc codegen required).
// pbbp2.Header { key=1 (string), value=2 (string) }
// pbbp2.Frame { SeqID=1 (uint64), LogID=2 (uint64), service=3 (int32), method=4 (int32), headers=5 (repeated Header), payload_encoding=6 (string), payload_type=7 (string), payload=8 (bytes), LogIDNew=9 (string) }
type FrameHeader struct {
	Key   string
	Value string
}

type Frame struct {
	SeqID           uint64
	LogID           uint64
	Service         int32
	Method          int32 // 0 = Control (ping/pong), 1 = Data (event/card)
	Headers         []FrameHeader
	PayloadEncoding string
	PayloadType     string
	Payload         []byte
	LogIDNew        string
}

func (f Frame) Header(k string) string {
	for _, h := range f.Headers {
		if h.Key == k {
			return h.Value
		}
	}
	return ""
}

// MarshalFrame encodes a Frame into binary protobuf wire bytes.
func MarshalFrame(f Frame) []byte {
	var buf bytes.Buffer
	writeVarintField(&buf, 1, f.SeqID)
	writeVarintField(&buf, 2, f.LogID)
	if f.Service != 0 {
		writeVarintField(&buf, 3, uint64(uint32(f.Service)))
	}
	if f.Method != 0 {
		writeVarintField(&buf, 4, uint64(uint32(f.Method)))
	}
	for _, h := range f.Headers {
		var hbuf bytes.Buffer
		writeBytesField(&hbuf, 1, []byte(h.Key))
		writeBytesField(&hbuf, 2, []byte(h.Value))
		writeBytesField(&buf, 5, hbuf.Bytes())
	}
	if f.PayloadEncoding != "" {
		writeBytesField(&buf, 6, []byte(f.PayloadEncoding))
	}
	if f.PayloadType != "" {
		writeBytesField(&buf, 7, []byte(f.PayloadType))
	}
	if len(f.Payload) > 0 {
		writeBytesField(&buf, 8, f.Payload)
	}
	if f.LogIDNew != "" {
		writeBytesField(&buf, 9, []byte(f.LogIDNew))
	}
	return buf.Bytes()
}

// UnmarshalFrame decodes binary protobuf wire bytes into a Frame.
func UnmarshalFrame(data []byte) (Frame, error) {
	var f Frame
	pos := 0
	for pos < len(data) {
		tag, n := binary.Uvarint(data[pos:])
		if n <= 0 {
			return f, errors.New("corrupt frame tag")
		}
		pos += n
		fieldNum := tag >> 3
		wireType := tag & 0x7
		switch wireType {
		case 0: // varint
			v, vn := binary.Uvarint(data[pos:])
			if vn <= 0 {
				return f, errors.New("corrupt frame varint")
			}
			pos += vn
			switch fieldNum {
			case 1:
				f.SeqID = v
			case 2:
				f.LogID = v
			case 3:
				f.Service = int32(v)
			case 4:
				f.Method = int32(v)
			}
		case 2: // length-delimited
			l, ln := binary.Uvarint(data[pos:])
			if ln <= 0 || pos+ln+int(l) > len(data) {
				return f, errors.New("corrupt frame bytes")
			}
			pos += ln
			raw := data[pos : pos+int(l)]
			pos += int(l)
			switch fieldNum {
			case 5:
				h, err := unmarshalHeader(raw)
				if err == nil {
					f.Headers = append(f.Headers, h)
				}
			case 6:
				f.PayloadEncoding = string(raw)
			case 7:
				f.PayloadType = string(raw)
			case 8:
				cp := make([]byte, len(raw))
				copy(cp, raw)
				f.Payload = cp
			case 9:
				f.LogIDNew = string(raw)
			}
		default:
			return f, fmt.Errorf("unsupported protobuf wire type %d", wireType)
		}
	}
	return f, nil
}

func unmarshalHeader(data []byte) (FrameHeader, error) {
	var h FrameHeader
	pos := 0
	for pos < len(data) {
		tag, n := binary.Uvarint(data[pos:])
		if n <= 0 {
			return h, errors.New("corrupt header tag")
		}
		pos += n
		fieldNum := tag >> 3
		wireType := tag & 0x7
		if wireType != 2 {
			return h, errors.New("unexpected header wire type")
		}
		l, ln := binary.Uvarint(data[pos:])
		if ln <= 0 || pos+ln+int(l) > len(data) {
			return h, errors.New("corrupt header bytes")
		}
		pos += ln
		val := string(data[pos : pos+int(l)])
		pos += int(l)
		if fieldNum == 1 {
			h.Key = val
		} else if fieldNum == 2 {
			h.Value = val
		}
	}
	return h, nil
}

func writeVarintField(buf *bytes.Buffer, fieldNum uint64, val uint64) {
	if val == 0 {
		return
	}
	var tmp [binary.MaxVarintLen64]byte
	n := binary.PutUvarint(tmp[:], (fieldNum<<3)|0)
	buf.Write(tmp[:n])
	n = binary.PutUvarint(tmp[:], val)
	buf.Write(tmp[:n])
}

func writeBytesField(buf *bytes.Buffer, fieldNum uint64, val []byte) {
	var tmp [binary.MaxVarintLen64]byte
	n := binary.PutUvarint(tmp[:], (fieldNum<<3)|2)
	buf.Write(tmp[:n])
	n = binary.PutUvarint(tmp[:], uint64(len(val)))
	buf.Write(tmp[:n])
	buf.Write(val)
}

// WSHandler handles decoded Feishu event JSON payloads and returns an optional response payload (e.g. updated card).
type WSHandler func(ctx context.Context, msgType string, payload []byte) ([]byte, error)

type wsResponse struct {
	Code    int               `json:"code"`
	Headers map[string]string `json:"headers,omitempty"`
	Data    []byte            `json:"data,omitempty"`
}

// RunWSClient maintains an outbound Feishu WebSocket long-connection without requiring a public IP.
func RunWSClient(ctx context.Context, appID, appSecret string, handler WSHandler) error {
	return RunWSClientWithHooks(ctx, appID, appSecret, nil, handler)
}

// RunWSClientWithHooks maintains an outbound Feishu WebSocket long-connection and invokes onConnect after each dial.
func RunWSClientWithHooks(ctx context.Context, appID, appSecret string, onConnect func(context.Context), handler WSHandler) error {
	backoff := 2 * time.Second
	for {
		if ctx.Err() != nil {
			return ctx.Err()
		}
		wsURL, serviceID, pingSec, err := fetchWSEndpoint(ctx, appID, appSecret)
		if err != nil {
			log.Printf("feishu ws: endpoint error (%v), retrying in %s", err, backoff)
			select {
			case <-ctx.Done():
				return ctx.Err()
			case <-time.After(backoff):
				if backoff < 20*time.Second {
					backoff *= 2
				}
				continue
			}
		}
		backoff = 2 * time.Second
		if serr := serveFeishuWS(ctx, wsURL, serviceID, pingSec, onConnect, handler); serr != nil && ctx.Err() == nil {
			log.Printf("feishu ws: connection closed (%v), reconnecting", serr)
			select {
			case <-ctx.Done():
				return ctx.Err()
			case <-time.After(1 * time.Second):
			}
		}
	}
}

func fetchWSEndpoint(ctx context.Context, appID, appSecret string) (string, int32, int, error) {
	body, _ := json.Marshal(map[string]string{
		"AppID":     appID,
		"AppSecret": appSecret,
	})
	req, _ := http.NewRequestWithContext(ctx, http.MethodPost, "https://open.feishu.cn/callback/ws/endpoint", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("locale", "zh")
	resp, err := (&http.Client{Timeout: 10 * time.Second}).Do(req)
	if err != nil {
		return "", 0, 120, err
	}
	defer resp.Body.Close()
	raw, _ := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
	var out struct {
		Code int    `json:"code"`
		Msg  string `json:"msg"`
		Data struct {
			URL          string `json:"URL"`
			ClientConfig struct {
				PingInterval int `json:"PingInterval"`
			} `json:"ClientConfig"`
		} `json:"data"`
	}
	if err := json.Unmarshal(raw, &out); err != nil {
		return "", 0, 120, err
	}
	if out.Code != 0 || out.Data.URL == "" {
		return "", 0, 120, fmt.Errorf("feishu ws endpoint (%d): %s", out.Code, out.Msg)
	}
	var serviceID int32
	if idx := bytes.Index([]byte(out.Data.URL), []byte("service_id=")); idx >= 0 {
		rest := out.Data.URL[idx+len("service_id="):]
		if amp := bytes.IndexByte([]byte(rest), '&'); amp >= 0 {
			rest = rest[:amp]
		}
		if v, err := strconv.Atoi(rest); err == nil {
			serviceID = int32(v)
		}
	}
	pingSec := out.Data.ClientConfig.PingInterval
	if pingSec <= 0 {
		pingSec = 90
	}
	return out.Data.URL, serviceID, pingSec, nil
}

func serveFeishuWS(ctx context.Context, wsURL string, serviceID int32, pingSec int, onConnect func(context.Context), handler WSHandler) error {
	conn, _, err := websocket.Dial(ctx, wsURL, nil)
	if err != nil {
		return err
	}
	conn.SetReadLimit(8 * 1024 * 1024)
	connCtx, connCancel := context.WithCancel(ctx)
	defer func() {
		connCancel()
		_ = conn.Close(websocket.StatusNormalClosure, "bye")
	}()
	log.Printf("feishu ws: connected service_id=%d", serviceID)
	if onConnect != nil {
		go onConnect(connCtx)
	}

	var writeMu sync.Mutex
	sendFrame := func(fr Frame) error {
		writeMu.Lock()
		defer writeMu.Unlock()
		wctx, cancel := context.WithTimeout(connCtx, 10*time.Second)
		defer cancel()
		return conn.Write(wctx, websocket.MessageBinary, MarshalFrame(fr))
	}

	pingInterval := min(max(pingSec, 15), 30)
	var lastRecvUnix atomic.Int64
	lastRecvUnix.Store(time.Now().Unix())
	watchdogThreshold := int64(pingInterval*2 + 20)

	pingTicker := time.NewTicker(time.Duration(pingInterval) * time.Second)
	defer pingTicker.Stop()
	go func() {
		var seq uint64 = 1
		for {
			select {
			case <-connCtx.Done():
				return
			case <-pingTicker.C:
				if idle := time.Now().Unix() - lastRecvUnix.Load(); idle > watchdogThreshold {
					log.Printf("feishu ws: read watchdog timeout (%ds idle), resetting socket", idle)
					connCancel()
					_ = conn.CloseNow()
					return
				}
				seq++
				if perr := sendFrame(Frame{
					SeqID:   seq,
					Service: serviceID,
					Method:  0,
					Headers: []FrameHeader{{Key: "type", Value: "ping"}},
				}); perr != nil {
					log.Printf("feishu ws: ping write error (%v), resetting socket", perr)
					connCancel()
					_ = conn.CloseNow()
					return
				}
			}
		}
	}()

	for {
		_, data, err := conn.Read(connCtx)
		if err != nil {
			return err
		}
		lastRecvUnix.Store(time.Now().Unix())
		fr, ferr := UnmarshalFrame(data)
		if ferr != nil {
			continue
		}
		if fr.Method == 0 {
			continue // control pong / config frame
		}
		msgType := fr.Header("type")
		go func(frame Frame) {
			start := time.Now()
			respData, herr := handler(ctx, msgType, frame.Payload)
			code := 200
			if herr != nil {
				code = 500
			}
			bizRt := strconv.FormatInt(time.Since(start).Milliseconds(), 10)
			resp := wsResponse{Code: code}
			if len(respData) > 0 {
				resp.Data = respData
			}
			ackBody, _ := json.Marshal(resp)
			hdrs := append(append([]FrameHeader(nil), frame.Headers...), FrameHeader{Key: "biz_rt", Value: bizRt})
			reply := Frame{
				SeqID:   frame.SeqID,
				LogID:   frame.LogID,
				Service: frame.Service,
				Method:  frame.Method,
				Headers: hdrs,
				Payload: ackBody,
			}
			_ = sendFrame(reply)
		}(fr)
	}
}
