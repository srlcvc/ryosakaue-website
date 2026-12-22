import type { Metadata } from 'next';
import Image from 'next/image';
import SoftTitle from '@/components/SoftTitle';
import Link from 'next/link';
import { getAllPosts, formatDate } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'ニュース',
  description: 'チェリスト坂上諒の最新情報。名古屋・愛知県でのコンサート演奏会情報、チェロ演奏動画など。坂上諒チェロ教室からのお知らせも掲載。',
};

export default function BlogPage() {
  const all = getAllPosts();
  const posts = all.filter((p) => p.image);
  const articles = all.filter((p) => !p.image);

  return (
    <>
      <section className="bg-warm-text text-cream py-12 md:py-14 text-center">
        <p className="section-sub text-cream/70">News</p>
        <h1 className="font-serif text-4xl md:text-5xl tracking-wide">ニュース</h1>
      </section>

      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10 md:gap-8">
          {posts.map((post) => (
            <article key={post.slug} className="group">
              <Link href={`/post/${encodeURIComponent(post.slug)}`}>
                {post.image && (
                  <div className="relative aspect-[596/842] overflow-hidden bg-white">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 1024px) 50vw, 320px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="pt-4">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2">
                    {/* 公演日とまぎらわしいので、コンサート情報では載せた日を出さない */}
                    {post.category !== 'コンサート情報' && <time className="text-xs text-muted">{formatDate(post.date)}</time>}
                    <span className="whitespace-nowrap text-xs text-brown border border-brown px-2 py-0.5">{post.category}</span>
                  </div>
                  <h2 className="font-serif text-lg text-warm-text group-hover:text-brown transition-colors mb-2"><SoftTitle text={post.title} /></h2>
                  <p className="text-xs text-muted leading-relaxed line-clamp-3">{post.content.split('\n')[0]}</p>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {articles.length > 0 && (
          <div className="mt-20">
            <h2 className="section-title mb-6">チェロの練習と道具</h2>
            <ul className="border-t border-warm-border divide-y divide-warm-border">
              {articles.map((post) => (
                <li key={post.slug}>
                  <Link href={`/post/${encodeURIComponent(post.slug)}`} className="block py-4 text-sm hover:text-brown transition-colors"><SoftTitle text={post.title} /></Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </>
  );
}
