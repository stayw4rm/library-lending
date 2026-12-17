export interface User {
  username: string;
  displayName: string;
}

export interface AuthSession {
  token: string;
  user: User;
  expiresAt: number; // a time in milliseconds; after this the token stops working
}