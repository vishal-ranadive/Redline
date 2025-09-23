import type { Credentials, LoginResponse } from "../features/auth/types";


/**
 * Replace this with your real HTTP client (fetch/axios).
 * For now we simulate a backend that returns a mock JWT including permissions.
 */
export async function apiLogin(_creds: Credentials): Promise<LoginResponse> {
  // Mock payload (expires in ~24h)
  const exp = Math.floor(Date.now() / 1000) + 60 * 60 * 24;
  const payload = {
    sub: '123',
    name: 'Shahzad Iqbal',
    email: 'admin@example.com',
    permissions: ['DASHBOARD_VIEW', 'ADMIN_PANEL'],
    exp,
  };

  // Minimal unsigned JWT (header.payload.) for demo
  const header = { alg: 'none', typ: 'JWT' };
  const b64u = (o: object) =>
    btoa(JSON.stringify(o))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');

  const unsignedJwt = `${b64u(header)}.${b64u(payload)}.`;

  // pretend network latency
  await new Promise((r) => setTimeout(r, 500));

  return { accessToken: unsignedJwt };
}