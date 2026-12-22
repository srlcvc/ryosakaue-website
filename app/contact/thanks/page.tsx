import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '受け付けました',
  robots: { index: false, follow: true },
};

export default async function ThanksPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const reservation = (await searchParams).type === 'reservation';
  return (
    <section className="max-w-2xl mx-auto px-4 py-24 text-center">
      <h1 className="section-title mb-6">{reservation ? 'ご予約を受け付けました' : 'お問い合わせを受け付けました'}</h1>
      <p className="leading-relaxed mb-3">
        {reservation ? '確認のメールをお送りします。' : '内容を確認して、メールでお返事します。'}
        数日たっても届かないときは、お手数ですがご連絡ください。
      </p>
      <p className="text-sm text-muted mb-10">
        迷惑メールに入ることがあります。ryosakauevc@gmail.com を受信できるようにしておいてください。
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link href="/" className="btn-primary">トップへ戻る</Link>
        <a href="https://lin.ee/5uD2RP5H" target="_blank" rel="noopener noreferrer" className="btn-outline">公式LINE</a>
      </div>
    </section>
  );
}
