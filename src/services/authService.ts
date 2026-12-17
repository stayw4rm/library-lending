import type { AuthSession } from '../types/auth';
import { delay } from '../utils/delay';

// Demo account shown on the login page. Not a real password.
const DEMO_USERNAME = 'librarian';
const DEMO_PASSWORD = 'books2026';
const SESSION_MINUTES = 30;
const DELAY_MS = 500;

// Not a real JWT: just random text so the app has a "token" to keep
function createFakeToken(username: string): string {
  return `demo.${btoa(username)}.${crypto.randomUUID()}`;
}

export async function login(username: string, password: string): Promise<AuthSession> {
  await delay(DELAY_MS);

  if (username.trim().toLowerCase() !== DEMO_USERNAME || password !== DEMO_PASSWORD) {
    throw new Error('Incorrect username or password.');
  }

  return {
    token: createFakeToken(DEMO_USERNAME),
    user: { username: DEMO_USERNAME, displayName: 'Librarian' },
    expiresAt: Date.now() + SESSION_MINUTES * 60 * 1000,
  };
}