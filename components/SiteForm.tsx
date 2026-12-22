'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const ACTION = 'https://formspree.io/f/mojorjnv';

// Formspree に送り、終わったらサイト内の「受け付けました」へ進む。
// JavaScript が動かないときは、ふつうのフォーム送信として動く。
export default function SiteForm({ kind, children }: { kind: 'contact' | 'reservation'; children: React.ReactNode }) {
  const router = useRouter();
  const [state, setState] = useState<'idle' | 'sending' | 'error'>('idle');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === 'sending') return;
    const form = e.currentTarget;
    setState('sending');
    try {
      const res = await fetch(ACTION, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (res.ok) {
        router.push(`/contact/thanks?type=${kind}`);
        return;
      }
      // 受け付けられなかったとき（確認が必要なときなど）は、Formspree の画面で送る
      form.submit();
    } catch {
      setState('error');
    }
  }

  return (
    <form action={ACTION} method="POST" onSubmit={onSubmit} aria-busy={state === 'sending'}
      className={`space-y-5 ${state === 'sending' ? 'opacity-60 pointer-events-none' : ''}`}>
      {/* 迷惑送信よけ：人には見えない欄。ここに記入があると Formspree が捨てる */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: 'none' }} />
      {children}
      <p role="status" className="text-sm text-brown">
        {state === 'sending' && '送信しています…'}
        {state === 'error' && '送信できたか確認できませんでした。通信状況を確かめてもう一度お試しいただくか、LINEかメールでご連絡ください。'}
      </p>
    </form>
  );
}
