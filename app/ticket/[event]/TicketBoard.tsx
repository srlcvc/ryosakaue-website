'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import type { TicketEntry, TicketEvent, TicketKind } from '@/lib/tickets';

type Draft = { seller: string; kind: TicketKind; name: string; count: number; paid: boolean; note: string };

const emptyDraft = (seller: string): Draft => ({ seller, kind: '手売り', name: '', count: 1, paid: false, note: '' });

function readLocal(key: string): string {
  try {
    return window.localStorage.getItem(key) || '';
  } catch {
    return '';
  }
}
function writeLocal(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* 保存できなくても動く */
  }
}

export default function TicketBoard({ event }: { event: TicketEvent }) {
  const api = `/api/tickets/${event.id}`;
  const [entries, setEntries] = useState<TicketEntry[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [draft, setDraft] = useState<Draft>(emptyDraft(''));
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [tab, setTab] = useState<'list' | 'reception'>('list');
  const [filter, setFilter] = useState<string>('全員');
  const [flash, setFlash] = useState('');

  const load = useCallback(async () => {
    try {
      const res = await fetch(api, { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || '読み込みに失敗しました');
      setEntries(data.entries);
      setError('');
    } catch (e) {
      setError(e instanceof Error ? e.message : '読み込みに失敗しました');
    } finally {
      setLoaded(true);
    }
  }, [api]);

  useEffect(() => {
    const last = readLocal(`ticket-seller-${event.id}`);
    setDraft(emptyDraft(event.sellers.includes(last) ? last : ''));
    load();
    const t = setInterval(load, 30000);
    return () => clearInterval(t);
  }, [event.id, event.sellers, load]);

  const send = async (method: 'POST' | 'PATCH' | 'DELETE', body?: object, query = '') => {
    setBusy(true);
    try {
      const res = await fetch(api + query, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: body ? JSON.stringify(body) : undefined,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || '保存に失敗しました');
      await load();
      return true;
    } catch (e) {
      setError(e instanceof Error ? e.message : '保存に失敗しました');
      return false;
    } finally {
      setBusy(false);
    }
  };

  const submit = async () => {
    if (!draft.seller) return setError('売った人を選んでください');
    if (draft.kind === '取り置き' && !draft.name.trim()) return setError('取り置きはお客さんの名前が必要です');
    writeLocal(`ticket-seller-${event.id}`, draft.seller);
    const ok = editingId ? await send('PATCH', { id: editingId, ...draft }) : await send('POST', draft);
    if (ok) {
      setFlash(editingId ? '直しました' : `登録しました（${draft.kind} ${draft.count}枚）`);
      setTimeout(() => setFlash(''), 2500);
      setEditingId(null);
      setDraft(emptyDraft(draft.seller));
    }
  };

  const startEdit = (e: TicketEntry) => {
    setEditingId(e.id);
    setDraft({ seller: e.seller, kind: e.kind, name: e.name, count: e.count, paid: e.paid, note: e.note });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const total = entries.reduce((s, e) => s + e.count, 0);
  const remaining = event.capacity - total;
  const unpaid = entries.filter((e) => e.kind === '取り置き' && !e.paid).reduce((s, e) => s + e.count, 0);

  const perSeller = useMemo(
    () =>
      event.sellers.map((seller) => {
        const mine = entries.filter((e) => e.seller === seller);
        const sum = (f: (e: TicketEntry) => boolean) => mine.filter(f).reduce((s, e) => s + e.count, 0);
        return {
          seller,
          hand: sum((e) => e.kind === '手売り'),
          holdUnpaid: sum((e) => e.kind === '取り置き' && !e.paid),
          holdPaid: sum((e) => e.kind === '取り置き' && e.paid),
          total: sum(() => true),
        };
      }),
    [entries, event.sellers],
  );

  const shown = entries.filter((e) => filter === '全員' || e.seller === filter).slice().reverse();
  const holds = entries
    .filter((e) => e.kind === '取り置き')
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name, 'ja'));

  const chip = (active: boolean) =>
    `px-4 py-2 text-sm border transition-colors ${active ? 'bg-brown text-white border-brown' : 'bg-white text-warm-text border-warm-border'}`;

  return (
    <section className="max-w-3xl mx-auto px-4 py-10">
      <p className="section-sub">Ticket</p>
      <h1 className="font-serif text-2xl md:text-3xl mb-1">チケット集計</h1>
      <p className="text-sm text-muted mb-6">
        {event.title}
        <br />
        {event.date}
      </p>

      {/* 合計 */}
      <div className="grid grid-cols-3 gap-2 mb-4 text-center">
        <div className="border border-warm-border bg-white p-3">
          <p className="text-xs text-muted">合計</p>
          <p className="text-2xl font-bold">{total}<span className="text-sm font-normal">枚</span></p>
        </div>
        <div className="border border-warm-border bg-white p-3">
          <p className="text-xs text-muted">残り席（{event.capacity}席）</p>
          <p className={`text-2xl font-bold ${remaining < 0 ? 'text-brown' : ''}`}>{remaining}</p>
        </div>
        <div className="border border-warm-border bg-white p-3">
          <p className="text-xs text-muted">取り置き 未精算</p>
          <p className="text-2xl font-bold">{unpaid}<span className="text-sm font-normal">枚</span></p>
        </div>
      </div>
      <div className="overflow-x-auto mb-8">
        <table className="w-full text-sm border border-warm-border bg-white">
          <thead className="bg-cream">
            <tr>
              <th className="text-left p-2 text-xs whitespace-nowrap">売った人</th>
              <th className="p-2 text-xs whitespace-nowrap">手売り</th>
              <th className="p-2 text-xs">取り置き<br />未精算</th>
              <th className="p-2 text-xs">取り置き<br />精算済み</th>
              <th className="p-2 text-xs whitespace-nowrap">計</th>
            </tr>
          </thead>
          <tbody>
            {perSeller.map((p) => (
              <tr key={p.seller} className="border-t border-warm-border text-center">
                <td className="text-left p-2 whitespace-nowrap">{p.seller}</td>
                <td className="p-2">{p.hand}</td>
                <td className="p-2">{p.holdUnpaid}</td>
                <td className="p-2">{p.holdPaid}</td>
                <td className="p-2 font-bold">{p.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 登録フォーム */}
      <div className="border border-warm-border bg-white p-4 mb-8">
        <h2 className="font-bold mb-3">{editingId ? '修正する' : '登録する'}</h2>
        <p className="text-xs text-muted mb-1">売った人</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {event.sellers.map((s) => (
            <button key={s} type="button" className={chip(draft.seller === s)} onClick={() => setDraft({ ...draft, seller: s })}>
              {s}
            </button>
          ))}
        </div>
        <p className="text-xs text-muted mb-1">種類</p>
        <div className="flex gap-2 mb-4">
          {(['手売り', '取り置き'] as TicketKind[]).map((k) => (
            <button key={k} type="button" className={chip(draft.kind === k)} onClick={() => setDraft({ ...draft, kind: k })}>
              {k}
            </button>
          ))}
        </div>
        <p className="text-xs text-muted mb-1">枚数</p>
        <div className="flex items-center gap-3 mb-4">
          <button type="button" className="w-11 h-11 border border-warm-border text-xl" onClick={() => setDraft({ ...draft, count: Math.max(1, draft.count - 1) })}>−</button>
          <input
            type="number"
            inputMode="numeric"
            min={1}
            max={50}
            value={draft.count}
            onChange={(e) => setDraft({ ...draft, count: Math.max(1, Math.min(50, Number(e.target.value) || 1)) })}
            className="w-16 h-11 border border-warm-border text-center text-lg"
          />
          <button type="button" className="w-11 h-11 border border-warm-border text-xl" onClick={() => setDraft({ ...draft, count: Math.min(50, draft.count + 1) })}>＋</button>
          <span className="text-sm">枚</span>
        </div>
        <label className="block text-xs text-muted mb-1">
          お客さんの名前{draft.kind === '取り置き' ? <span className="text-brown">（必須）</span> : '（任意）'}
        </label>
        <input
          type="text"
          value={draft.name}
          onChange={(e) => setDraft({ ...draft, name: e.target.value })}
          placeholder="例）山田 花子（やまだ）"
          className="w-full border border-warm-border px-3 py-2 mb-4 text-base"
        />
        {draft.kind === '取り置き' && (
          <label className="flex items-center gap-2 mb-4 text-sm">
            <input type="checkbox" checked={draft.paid} onChange={(e) => setDraft({ ...draft, paid: e.target.checked })} className="w-5 h-5" />
            もう精算済み（代金を受け取った）
          </label>
        )}
        <label className="block text-xs text-muted mb-1">メモ（任意）</label>
        <input
          type="text"
          value={draft.note}
          onChange={(e) => setDraft({ ...draft, note: e.target.value })}
          className="w-full border border-warm-border px-3 py-2 mb-4 text-base"
        />
        <div className="flex gap-2">
          <button type="button" disabled={busy} onClick={submit} className="btn-primary disabled:opacity-50">
            {editingId ? '直す' : '登録する'}
          </button>
          {editingId && (
            <button type="button" className="px-4 py-2 border border-warm-border text-sm" onClick={() => { setEditingId(null); setDraft(emptyDraft(draft.seller)); }}>
              やめる
            </button>
          )}
        </div>
        {flash && <p className="text-sm text-olive mt-3">{flash}</p>}
        {error && <p className="text-sm text-brown mt-3">{error}</p>}
      </div>

      {/* 一覧・受付用 */}
      <div className="flex gap-2 mb-4">
        <button type="button" className={chip(tab === 'list')} onClick={() => setTab('list')}>一覧</button>
        <button type="button" className={chip(tab === 'reception')} onClick={() => setTab('reception')}>受付用（取り置き）</button>
        <button type="button" className="ml-auto text-sm text-brown border-b border-brown" onClick={load}>更新</button>
      </div>

      {!loaded && <p className="text-sm text-muted">読み込み中…</p>}

      {loaded && tab === 'list' && (
        <>
          <div className="flex flex-wrap gap-2 mb-3">
            {['全員', ...event.sellers].map((s) => (
              <button key={s} type="button" className={`text-xs px-3 py-1 border ${filter === s ? 'border-brown text-brown' : 'border-warm-border text-muted'}`} onClick={() => setFilter(s)}>
                {s}
              </button>
            ))}
          </div>
          {shown.length === 0 && <p className="text-sm text-muted">まだ登録はありません。</p>}
          <ul className="space-y-2">
            {shown.map((e) => (
              <li key={e.id} className="border border-warm-border bg-white p-3 text-sm">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-bold">{e.count}枚</span>
                  <span className={e.kind === '取り置き' ? 'text-brown' : 'text-olive'}>{e.kind}</span>
                  {e.name && <span>{e.name}</span>}
                  <span className="text-muted">売った人：{e.seller}</span>
                </div>
                {e.note && <p className="text-xs text-muted mt-1">{e.note}</p>}
                <div className="flex flex-wrap items-center gap-3 mt-2">
                  {e.kind === '取り置き' && (
                    <button type="button" disabled={busy} onClick={() => send('PATCH', { id: e.id, paid: !e.paid })} className={`px-3 py-1 border text-xs ${e.paid ? 'border-olive text-olive' : 'border-brown text-brown'}`}>
                      {e.paid ? '精算済み' : '未精算'}（押すと切り替え）
                    </button>
                  )}
                  <button type="button" className="text-xs underline" onClick={() => startEdit(e)}>修正</button>
                  {confirmDelete === e.id ? (
                    <>
                      <button type="button" disabled={busy} className="text-xs text-white bg-brown px-2 py-1" onClick={async () => { await send('DELETE', undefined, `?id=${encodeURIComponent(e.id)}`); setConfirmDelete(null); }}>本当に削除</button>
                      <button type="button" className="text-xs underline" onClick={() => setConfirmDelete(null)}>やめる</button>
                    </>
                  ) : (
                    <button type="button" className="text-xs underline text-muted" onClick={() => setConfirmDelete(e.id)}>削除</button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </>
      )}

      {loaded && tab === 'reception' && (
        <>
          <p className="text-sm text-muted mb-3">名前順。代金を受け取ったら「未精算」を押して「精算済み」にします。</p>
          {holds.length === 0 && <p className="text-sm text-muted">取り置きはまだありません。</p>}
          <ul className="divide-y divide-warm-border border border-warm-border bg-white">
            {holds.map((e) => (
              <li key={e.id} className="flex items-center gap-3 p-3">
                <div className="flex-1">
                  <p className="text-lg">{e.name}</p>
                  <p className="text-xs text-muted">{e.count}枚・{e.seller}{e.note ? `・${e.note}` : ''}</p>
                </div>
                <button type="button" disabled={busy} onClick={() => send('PATCH', { id: e.id, paid: !e.paid })} className={`px-3 py-2 border text-sm whitespace-nowrap ${e.paid ? 'border-olive text-olive' : 'border-brown text-white bg-brown'}`}>
                  {e.paid ? '精算済み' : '未精算'}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
