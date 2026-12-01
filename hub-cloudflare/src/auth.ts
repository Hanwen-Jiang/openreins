export interface UserClaims {
  user_id: string;
  name: string;
  provider: string;
  exp: number;
}

export const SESSION_COOKIE = "reins_session";

export function randomHex(byteLen: number): string {
  const bytes = new Uint8Array(byteLen);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

export function randomSixDigits(): string {
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  return String(100000 + (arr[0] % 900000));
}

export async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function timingSafeEqualStrings(a: string, b: string): Promise<boolean> {
  const enc = new TextEncoder();
  const [da, db] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(a)),
    crypto.subtle.digest("SHA-256", enc.encode(b)),
  ]);
  return crypto.subtle.timingSafeEqual(da, db);
}

function toBase64URL(bytes: Uint8Array): string {
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64URL(str: string): Uint8Array {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
  const bin = atob(padded);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function importHMACKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

export async function issueJWT(claims: Omit<UserClaims, "exp">, secret: string): Promise<string> {
  const full: UserClaims = {
    ...claims,
    exp: Math.floor(Date.now() / 1000) + 7 * 24 * 3600,
  };
  const hdr = toBase64URL(new TextEncoder().encode(JSON.stringify({ alg: "HS256", typ: "JWT" })));
  const body = toBase64URL(new TextEncoder().encode(JSON.stringify(full)));
  const signing = `${hdr}.${body}`;
  const key = await importHMACKey(secret);
  const sigBuf = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(signing));
  return `${signing}.${toBase64URL(new Uint8Array(sigBuf))}`;
}

export async function verifyJWT(token: string, secret: string): Promise<UserClaims | null> {
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  try {
    const signing = `${parts[0]}.${parts[1]}`;
    const key = await importHMACKey(secret);
    const sig = fromBase64URL(parts[2]);
    const ok = await crypto.subtle.verify("HMAC", key, sig as BufferSource, new TextEncoder().encode(signing));
    if (!ok) return null;
    const payload = JSON.parse(new TextDecoder().decode(fromBase64URL(parts[1]))) as UserClaims;
    if (!payload.exp || Math.floor(Date.now() / 1000) > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

export function extractBearerOrCookie(request: Request): string {
  const authz = request.headers.get("Authorization") || "";
  if (authz.startsWith("Bearer ")) {
    return authz.slice(7).trim();
  }
  const url = new URL(request.url);
  const qTok = url.searchParams.get("token");
  if (qTok) return qTok;
  const cookieHeader = request.headers.get("Cookie") || "";
  for (const part of cookieHeader.split(";")) {
    const [k, ...rest] = part.trim().split("=");
    if (k === SESSION_COOKIE) {
      return decodeURIComponent(rest.join("="));
    }
  }
  return "";
}
