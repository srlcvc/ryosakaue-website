'use client';
import { usePathname } from 'next/navigation';

// チケット集計ページ（/ticket/...）ではサイトのヘッダー・フッターを出さない
export default function HideOnTicket({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith('/ticket')) return null;
  return <>{children}</>;
}
