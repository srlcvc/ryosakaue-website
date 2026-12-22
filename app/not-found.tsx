import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'ページが見つかりません' };

export default function NotFound() {
  return (
    <section className="max-w-2xl mx-auto px-4 py-24 text-center">
      <h1 className="section-title mb-6">ページが見つかりません</h1>
      <p className="leading-relaxed mb-10">アドレスが変わったか、なくなったページです。</p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link href="/" className="btn-primary">トップへ</Link>
        <Link href="/concert" className="btn-outline">コンサート情報</Link>
      </div>
    </section>
  );
}
