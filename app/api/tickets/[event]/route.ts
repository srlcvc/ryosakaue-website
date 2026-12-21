import { NextRequest, NextResponse } from 'next/server';
import {
  cleanInput,
  deleteEntry,
  findEvent,
  getEntry,
  listEntries,
  saveEntry,
  storageReady,
  type TicketEntry,
} from '@/lib/tickets';

export const dynamic = 'force-dynamic';

const headers = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' };

function fail(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers });
}

async function guard(_req: NextRequest, eventId: string) {
  const event = findEvent(eventId);
  if (!event) return { res: fail('公演が見つかりません', 404) };
  if (!storageReady()) return { res: fail('保存先がまだつながっていません（Vercel の Storage）', 503) };
  return { event };
}

export async function GET(req: NextRequest, { params }: { params: { event: string } }) {
  const g = await guard(req, params.event);
  if (g.res) return g.res;
  try {
    return NextResponse.json({ entries: await listEntries(params.event) }, { headers });
  } catch {
    return fail('読み込みに失敗しました', 500);
  }
}

export async function POST(req: NextRequest, { params }: { params: { event: string } }) {
  const g = await guard(req, params.event);
  if (g.res) return g.res;
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const c = cleanInput(g.event!, body);
  if ('error' in c) return fail(c.error, 400);
  const now = new Date().toISOString();
  const entry: TicketEntry = { id: crypto.randomUUID(), ...c.value, createdAt: now, updatedAt: now };
  try {
    await saveEntry(params.event, entry);
    return NextResponse.json({ entry }, { headers });
  } catch {
    return fail('保存に失敗しました', 500);
  }
}

export async function PATCH(req: NextRequest, { params }: { params: { event: string } }) {
  const g = await guard(req, params.event);
  if (g.res) return g.res;
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const id = String(body.id ?? '');
  try {
    const current = await getEntry(params.event, id);
    if (!current) return fail('その行は見つかりません（ほかの人が消したかもしれません）', 404);
    const c = cleanInput(g.event!, { ...current, ...body });
    if ('error' in c) return fail(c.error, 400);
    const entry: TicketEntry = { ...current, ...c.value, updatedAt: new Date().toISOString() };
    await saveEntry(params.event, entry);
    return NextResponse.json({ entry }, { headers });
  } catch {
    return fail('保存に失敗しました', 500);
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { event: string } }) {
  const g = await guard(req, params.event);
  if (g.res) return g.res;
  const id = req.nextUrl.searchParams.get('id') || '';
  try {
    await deleteEntry(params.event, id);
    return NextResponse.json({ ok: true }, { headers });
  } catch {
    return fail('削除に失敗しました', 500);
  }
}
