import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { findEventByKey } from '@/lib/tickets';
import TicketBoard from './TicketBoard';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'チケット集計',
  robots: { index: false, follow: false, nocache: true },
};

export default function TicketPage({ params }: { params: { event: string } }) {
  const event = findEventByKey(params.event);
  if (!event) notFound();
  return <TicketBoard event={{ ...event, keyEnv: '' }} urlKey={params.event} />;
}
