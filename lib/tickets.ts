// チケット集計（非公開ページ /ticket/[event] 用）
// 保存先：Vercel Blob（非公開ストア ryosakaue-tickets、環境変数 BLOB_READ_WRITE_TOKEN）。
// 1件＝1ファイル（tickets/<公演ID>/<行ID>.json）。同時に登録してもぶつからない。
import { del, get, list, put } from '@vercel/blob';

// 合言葉はなし（2026-12-21 本人）。URLを推測されにくいものにして、リンクを知っている人だけが使う。
// URLは /ticket/<公演ID>-<鍵>。鍵はソースに書かず、Vercel の環境変数（keyEnv）に置く（GitHub が公開リポジトリのため）。

export type TicketEvent = {
  id: string;
  keyEnv: string;
  title: string;
  date: string;
  capacity: number;
  sellers: string[];
};

export const TICKET_EVENTS: TicketEvent[] = [
  {
    id: '2027-05',
    keyEnv: 'TICKET_KEY_2027_05',
    title: '長谷部りさ・坂上諒・高見真智人 ピアノトリオコンサート',
    date: '2027年5月29日（土）Halle Runde',
    capacity: 154,
    sellers: ['長谷部りさ', '坂上 諒', '高見真智人'],
  },
  {
    id: '2027-10',
    keyEnv: 'TICKET_KEY_2027_10',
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

// URLの「公演ID-鍵」から公演を探す。鍵が設定されていない・ちがうときは見つからない扱い
export function findEventByKey(urlKey: string): TicketEvent | undefined {
  return TICKET_EVENTS.find((e) => {
    const secret = process.env[e.keyEnv];
    if (!secret || secret.length < 8) return false;
    const expected = `${e.id}-${secret}`;
    if (urlKey.length !== expected.length) return false;
    let diff = 0;
    for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ urlKey.charCodeAt(i);
    return diff === 0;
  });
}

export function storageReady(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

const SAFE_ID = /^[A-Za-z0-9-]{1,80}$/;
const dir = (eventId: string) => `tickets/${eventId}/`;
const path = (eventId: string, id: string) => {
  if (!SAFE_ID.test(id)) throw new Error('bad-id');
  return `${dir(eventId)}${id}.json`;
};

async function readJson(pathname: string): Promise<TicketEntry | null> {
  const r = await get(pathname, { access: 'private', useCache: false });
  if (!r || r.statusCode !== 200) return null;
  const text = await new Response(r.stream).text();
  try {
    return JSON.parse(text) as TicketEntry;
  } catch {
    return null;
  }
}

export async function listEntries(eventId: string): Promise<TicketEntry[]> {
  const pathnames: string[] = [];
  let cursor: string | undefined;
  do {
    const page = await list({ prefix: dir(eventId), cursor, limit: 1000 });
    pathnames.push(...page.blobs.map((b) => b.pathname));
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  const entries = await Promise.all(pathnames.map((p) => readJson(p)));
  return entries
    .filter((e): e is TicketEntry => e !== null)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

export async function getEntry(eventId: string, id: string): Promise<TicketEntry | null> {
  return readJson(path(eventId, id));
}

export async function saveEntry(eventId: string, entry: TicketEntry): Promise<void> {
  await put(path(eventId, entry.id), JSON.stringify(entry), {
    access: 'private',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/json',
    cacheControlMaxAge: 60,
  });
}

export async function deleteEntry(eventId: string, id: string): Promise<void> {
  await del(path(eventId, id));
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
  // 売った人は画面に出さない（2026-12-21 本人）。古いデータとの互換のため空でも受け付ける
  if (seller && !event.sellers.includes(seller)) return { error: '売った人が正しくありません' };
  if (kind !== '手売り' && kind !== '取り置き') return { error: '種類を選んでください' };
  if (!Number.isInteger(count) || count < 1 || count > 50) return { error: '枚数は1〜50で入れてください' };
  if (kind === '取り置き' && !name) return { error: '取り置きはお客さんの名前が必要です' };
  const paid = kind === '手売り' ? true : Boolean(body.paid);
  return { value: { seller, kind, name, count, paid, note } };
}
