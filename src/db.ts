/**
 * Backend client adapter.
 *
 * Authentication is a real server-side session: the browser never holds a
 * token. `/api/auth/*` sets an HttpOnly cookie, and every request below is
 * authorised by that cookie. Nothing here trusts localStorage for identity.
 */

export interface AuthUser {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

interface ServerUser {
  id: string;
  email: string;
  name?: string;
  avatarUrl?: string;
}

function toAuthUser(user: ServerUser): AuthUser {
  return {
    uid: user.id,
    email: user.email,
    displayName: user.name,
    photoURL: user.avatarUrl
  };
}

async function readError(res: Response, fallback: string): Promise<string> {
  try {
    const data = await res.json();
    return data?.error || fallback;
  } catch {
    return fallback;
  }
}

/** Returns the signed-in user, or null when there is no valid session. */
export async function fetchCurrentUser(): Promise<AuthUser | null> {
  try {
    const res = await fetch('/api/auth/me', { credentials: 'same-origin' });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.user ? toAuthUser(data.user) : null;
  } catch {
    return null;
  }
}

export async function signIn(email: string, password: string): Promise<AuthUser> {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });

  if (!res.ok) {
    throw new ApiError(await readError(res, 'Could not sign in.'), res.status);
  }

  const data = await res.json();
  return toAuthUser(data.user);
}

export async function signUp(email: string, password: string, name: string): Promise<AuthUser> {
  const res = await fetch('/api/auth/signup', {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, name })
  });

  if (!res.ok) {
    throw new ApiError(await readError(res, 'Could not create the account.'), res.status);
  }

  const data = await res.json();
  return toAuthUser(data.user);
}

export async function logOut(): Promise<void> {
  try {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' });
  } catch {
    // Clearing the local session below is what matters to the UI.
  }
}

/**
 * Fetch helper for the JSON API.
 *
 * Failures are surfaced, never swallowed: a write that did not reach the
 * server must not look like it succeeded.
 */
export async function apiFetch<T>(url: string, options?: RequestInit): Promise<T> {
  let res: Response;

  try {
    res = await fetch(url, {
      credentials: 'same-origin',
      ...options,
      headers: { 'Content-Type': 'application/json', ...(options?.headers || {}) }
    });
  } catch (e: any) {
    throw new ApiError(e?.message || 'Could not reach the server.', 0);
  }

  if (res.status === 401) {
    throw new ApiError('Your session has expired. Please sign in again.', 401);
  }

  if (!res.ok) {
    throw new ApiError(await readError(res, `Request failed (${res.status}).`), res.status);
  }

  return res.json();
}
