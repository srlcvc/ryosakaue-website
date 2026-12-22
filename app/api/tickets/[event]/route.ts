import { NextRequest, NextResponse } from 'next/server';
import {
  cleanInput,
  deleteEntry,
  findEventByKey,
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

async function guard(_req: NextRequest, urlKey: string) {
  const event = findEventByKey(urlKey);
  if (!event) return { res: fail('公演が見つかりません', 404) };
  if (!storageReady()) return { res: fail('保存先がまだつながっていません（Vercel Blob）', 503) };
  return { event };
}

export async function GET(req: NextRequest, { params }: { params: Promise<{ event: string }> }) {
  const g = await guard(req, (await params).event);
  if (g.res) return g.res;
  try {
    return NextResponse.json({ entries: await listEntries(g.event!.id) }, { headers });
  } catch {
    return fail('読み込みに失敗しました', 500);
  }
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ event: string }> }) {
  const g = await guard(req, (await params).event);
  if (g.res) return g.res;
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const c = cleanInput(g.event!, body);
  if ('error' in c) return fail(c.error, 400);
  const now = new Date().toISOString();
  const entry: TicketEntry = { id: crypto.randomUUID(), ...c.value, createdAt: now, updatedAt: now };
  try {
    await saveEntry(g.event!.id, entry);
    return NextResponse.json({ entry }, { headers });
  } catch {
    return fail('保存に失敗しました', 500);
  }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ event: string }> }) {
  const g = await guard(req, (await params).event);
  if (g.res) return g.res;
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const id = String(body.id ?? '');
  try {
    const current = await getEntry(g.event!.id, id);
    if (!current) return fail('その行は見つかりません（ほかの人が消したかもしれません）', 404);
    const c = cleanInput(g.event!, { ...current, ...body });
    if ('error' in c) return fail(c.error, 400);
    const entry: TicketEntry = { ...current, ...c.value, updatedAt: new Date().toISOString() };
    await saveEntry(g.event!.id, entry);
    return NextResponse.json({ entry }, { headers });
  } catch {
    return fail('保存に失敗しました', 500);
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ event: string }> }) {
  const g = await guard(req, (await params).event);
  if (g.res) return g.res;
  const id = req.nextUrl.searchParams.get('id') || '';
  try {
    await deleteEntry(g.event!.id, id);
    return NextResponse.json({ ok: true }, { headers });
  } catch {
    return fail('削除に失敗しました', 500);
  }
}
