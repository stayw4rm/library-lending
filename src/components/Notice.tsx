import type { ReactNode } from 'react';

interface NoticeProps {
  children: ReactNode;
}

export default function Notice({ children }: NoticeProps) {
  return (
    <p className="notice" role="note">
      {children}
    </p>
  );
}