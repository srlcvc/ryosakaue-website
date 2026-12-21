// チケット集計（非公開ページ /ticket/[event] 用）
// 保存先：Vercel Marketplace の Upstash Redis（環境変数 KV_REST_API_URL / KV_REST_API_TOKEN、
// または UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN）。
// 合言葉はなし（2026-12-21 本人）。URLを推測されにくいものにして、リンクを知っている人だけが使う。

export type TicketEvent = {
  id: string;
  title: string;
  date: string;
  capacity: number;
  sellers: string[];
};

export const TICKET_EVENTS: TicketEvent[] = [
  {
    id: '2027-05-xljk0zzdgddh',
    title: '長谷部りさ・坂上諒・高見真智人 ピアノトリオコンサート',
    date: '2027年5月29日（土）Halle Runde',
    capacity: 154,
    sellers: ['長谷部りさ', '坂上 諒', '高見真智人'],
  },
  {
    id: '2027-10-skblmha1qmw3',
    title: '坂上諒・水野貴文 デュオリサイタル',
    date: '2027年10月10日（日）HITOMIホール',
    capacity: 110,
    sellers: ['坂上 諒', '水野貴文'],
  },
];

export type TicketKind = '手売り' | '取り置き';

export type TicketEntry = {
  id: string;
  seller: string;
  kind: TicketKind;
  name: string;
  count: number;
  paid: boolean;
  note: string;
  createdAt: string;
  updatedAt: string;
};

export function findEvent(id: string): TicketEvent | undefined {
  return TICKET_EVENTS.find((e) => e.id === id);
}

function redisConfig() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return { url, token };
}

export function storageReady(): boolean {
  return redisConfig() !== null;
}

async function redis(command: (string | number)[]): Promise<unknown> {
  const cfg = redisConfig();
  if (!cfg) throw new Error('storage-not-configured');
  const res = await fetch(cfg.url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${cfg.token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(command),
    cache: 'no-store',
  });
  const data = (await res.json()) as { result?: unknown; error?: string };
  if (!res.ok || data.error) throw new Error(data.error || `redis-${res.status}`);
  return data.result;
}

const key = (eventId: string) => `tickets:${eventId}`;

export async function listEntries(eventId: string): Promise<TicketEntry[]> {
  const result = (await redis(['HVALS', key(eventId)])) as string[] | null;
  return (result || [])
    .map((s) => {
      try {
        return JSON.parse(s) as TicketEntry;
      } catch {
        return null;
      }
    })
    .filter((e): e is TicketEntry => e !== null)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

export async function getEntry(eventId: string, id: string): Promise<TicketEntry | null> {
  const s = (await redis(['HGET', key(eventId), id])) as string | null;
  return s ? (JSON.parse(s) as TicketEntry) : null;
}

export async function saveEntry(eventId: string, entry: TicketEntry): Promise<void> {
  await redis(['HSET', key(eventId), entry.id, JSON.stringify(entry)]);
}

export async function deleteEntry(eventId: string, id: string): Promise<void> {
  await redis(['HDEL', key(eventId), id]);
}

// 入力のチェック。問題があればエラー文、なければ整えた値を返す
export function cleanInput(
  event: TicketEvent,
  body: Record<string, unknown>,
): { error: string } | { value: Pick<TicketEntry, 'seller' | 'kind' | 'name' | 'count' | 'paid' | 'note'> } {
  const seller = String(body.seller ?? '');
  const kind = String(body.kind ?? '') as TicketKind;
  const name = String(body.name ?? '').trim().slice(0, 60);
  const note = String(body.note ?? '').trim().slice(0, 200);
  const count = Number(body.count);
  if (!event.sellers.includes(seller)) return { error: '売った人を選んでください' };
  if (kind !== '手売り' && kind !== '取り置き') return { error: '種類を選んでください' };
  if (!Number.isInteger(count) || count < 1 || count > 50) return { error: '枚数は1〜50で入れてください' };
  if (kind === '取り置き' && !name) return { error: '取り置きはお客さんの名前が必要です' };
  const paid = kind === '手売り' ? true : Boolean(body.paid);
  return { value: { seller, kind, name, count, paid, note } };
}
