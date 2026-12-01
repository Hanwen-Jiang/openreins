export interface RPCNotification {
  jsonrpc: "2.0";
  method: string;
  params: any;
}

type PendingCall = {
  resolve: (v: any) => void;
  reject: (err: Error) => void;
  timer: number;
};

type QueuedSend = {
  send: () => void;
  reject: (err: Error) => void;
};

export class HostRPCClient {
  private ws: WebSocket | null = null;
  private seq = 1;
  private pending = new Map<string, PendingCall>();
  private openQueue: QueuedSend[] = [];
  private listeners = new Set<(n: RPCNotification) => void>();
  private statusListeners = new Set<(connected: boolean) => void>();
  private closed = false;
  private reconnectTimer: number | null = null;
  private hostId: string;

  constructor(hostId: string) {
    this.hostId = hostId;
    this.connect();
  }

  private connect() {
    if (this.closed) return;
    const proto = window.location.protocol === "https:" ? "wss:" : "ws:";
    const tok = localStorage.getItem("reins_token") || "";
    const qs = new URLSearchParams({ host_id: this.hostId });
    if (tok) qs.set("token", tok);
    const url = `${proto}//${window.location.host}/api/ws/client?${qs.toString()}`;
    const ws = new WebSocket(url);
    this.ws = ws;

    ws.onopen = () => {
      this.statusListeners.forEach((cb) => cb(true));
      const queued = this.openQueue.splice(0, this.openQueue.length);
      for (const q of queued) {
        q.send();
      }
    };

    ws.onmessage = (ev) => {
      try {
        const msg = JSON.parse(ev.data);
        if (msg.method && !msg.id) {
          this.listeners.forEach((cb) => cb(msg));
          return;
        }
        if (msg.id !== undefined && msg.id !== null) {
          const key = String(msg.id);
          const p = this.pending.get(key);
          if (p) {
            window.clearTimeout(p.timer);
            this.pending.delete(key);
            if (msg.error) {
              p.reject(new Error(msg.error.message || `RPC error ${msg.error.code}`));
            } else {
              p.resolve(msg.result);
            }
          }
        }
      } catch {
        // ignore malformed frames
      }
    };

    ws.onclose = () => {
      this.ws = null;
      this.statusListeners.forEach((cb) => cb(false));
      const queued = this.openQueue.splice(0, this.openQueue.length);
      for (const q of queued) {
        q.reject(new Error("WebSocket disconnected before opening"));
      }
      this.pending.forEach((p) => {
        window.clearTimeout(p.timer);
        p.reject(new Error("WebSocket disconnected"));
      });
      this.pending.clear();
      if (!this.closed) {
        this.reconnectTimer = window.setTimeout(() => this.connect(), 1800);
      }
    };
  }

  onNotification(cb: (n: RPCNotification) => void): () => void {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }

  onConnectionChange(cb: (connected: boolean) => void): () => void {
    this.statusListeners.add(cb);
    return () => this.statusListeners.delete(cb);
  }

  call<T = any>(method: string, params: Record<string, any> = {}, timeoutMs = 30000): Promise<T> {
    return new Promise<T>((resolve, reject) => {
      if (this.closed) {
        reject(new Error("Relay WebSocket closed"));
        return;
      }
      const dispatch = () => {
        if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
          reject(new Error("Relay WebSocket not connected"));
          return;
        }
        const id = `r_${this.seq++}`;
        const timer = window.setTimeout(() => {
          this.pending.delete(id);
          reject(new Error(`RPC timeout: ${method}`));
        }, timeoutMs);
        this.pending.set(id, { resolve, reject, timer });
        this.ws.send(JSON.stringify({ jsonrpc: "2.0", id, method, params }));
      };

      if (this.ws && this.ws.readyState === WebSocket.OPEN) {
        dispatch();
        return;
      }
      if (!this.ws || this.ws.readyState === WebSocket.CONNECTING) {
        const queueTimer = window.setTimeout(() => {
          const idx = this.openQueue.findIndex((q) => q === entry);
          if (idx >= 0) {
            this.openQueue.splice(idx, 1);
            reject(new Error(`RPC timeout waiting for WebSocket: ${method}`));
          }
        }, timeoutMs);
        const entry: QueuedSend = {
          send: () => {
            window.clearTimeout(queueTimer);
            dispatch();
          },
          reject: (err) => {
            window.clearTimeout(queueTimer);
            reject(err);
          },
        };
        this.openQueue.push(entry);
        return;
      }
      reject(new Error("Relay WebSocket not connected"));
    });
  }

  close() {
    this.closed = true;
    if (this.reconnectTimer !== null) {
      window.clearTimeout(this.reconnectTimer);
    }
    this.ws?.close();
    this.ws = null;
  }
}

export async function apiFetch<T = any>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  const tok = localStorage.getItem("reins_token");
  if (tok && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${tok}`);
  }
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  const resp = await fetch(path, { ...init, headers, credentials: "include" });
  const text = await resp.text();
  let data: any = {};
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { error: text };
  }
  if (!resp.ok) {
    throw new Error(data.error || `HTTP ${resp.status}`);
  }
  return data as T;
}
