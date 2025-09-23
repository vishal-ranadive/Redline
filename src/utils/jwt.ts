export type JwtPayload = {
  sub?: string;
  name?: string;
  email?: string;
  permissions?: string[];
  exp?: number; // seconds since epoch
  [key: string]: unknown;
};

function base64UrlDecode(input: string): string {
  const normalized = input.replace(/-/g, '+').replace(/_/g, '/');
  const pad = normalized.length % 4 ? 4 - (normalized.length % 4) : 0;
  const padded = normalized + '='.repeat(pad);
  try {
    return atob(padded);
  } catch {
    return '';
  }
}

export function parseJwt<T extends object = JwtPayload>(token: string): T | null {
  const parts = token.split('.');
  if (parts.length < 2) return null;
  try {
    const json = base64UrlDecode(parts[1]);
    return JSON.parse(json) as T;
  } catch {
    return null;
  }
}

export function isExpired(exp?: number): boolean {
  if (!exp) return false;
  const nowSec = Math.floor(Date.now() / 1000);
  return exp <= nowSec;
}