export type Credentials = { username: string; password: string };

export type AuthState = {
  token: string | null;
  permissions: string[];
  user: { id?: string; name?: string; email?: string } | null;
  status: 'idle' | 'loading' | 'authenticated' | 'error';
  error?: string;
};

export type LoginResponse = {
  accessToken: string; // JWT
};