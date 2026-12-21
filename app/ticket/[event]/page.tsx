import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TICKET_EVENTS, findEvent } from '@/lib/tickets';
import TicketBoard from './TicketBoard';

export const metadata: Metadata = {
  title: 'チケット集計',
  robots: { index: false, follow: false, nocache: true },
};

export function generateStaticParams() {
  return TICKET_EVENTS.map((e) => ({ event: e.id }));
}

export default function TicketPage({ params }: { params: { event: string } }) {
  const event = findEvent(params.event);
  if (!event) notFound();
  return <TicketBoard event={event} />;
}
