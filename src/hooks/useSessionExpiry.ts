import { useEffect } from 'react';
import { useAuthStore } from '../store/authStore';

// Logs the user out automatically when their token's time is up
export function useSessionExpiry(): void {
  const expiresAt = useAuthStore((state) => state.expiresAt);
  const logout = useAuthStore((state) => state.logout);

  useEffect(() => {
    if (expiresAt === null) return;

    const timeLeft = expiresAt - Date.now();
    if (timeLeft <= 0) {
      logout();
      return;
    }

    const timer = window.setTimeout(logout, timeLeft);
    return () => window.clearTimeout(timer);
  }, [expiresAt, logout]);
}