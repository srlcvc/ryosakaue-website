import PhraseTitle from '@/components/PhraseTitle';
import Image, { getImageProps } from 'next/image';
import SoftTitle from '@/components/SoftTitle';
import Link from 'next/link';
import { getAllPosts, formatDate } from '@/lib/blog';
import { getUpcoming, dateParts } from '@/lib/concerts';

export const revalidate = 3600;


export default function HomePage() {
  const { props: tall } = getImageProps({ src: '/images/hero-tall.jpg', alt: '', width: 1386, height: 1650, sizes: '100vw', priority: true });
  const { props: wide } = getImageProps({ src: '/images/hero-wide-2.jpg', alt: '', width: 3080, height: 1400, sizes: '100vw', priority: true });
  const recentPosts = getAllPosts().slice(0, 3);
  const [next, ...later] = getUpcoming();

  return (
    <>
      {/* Hero */}
      <section className="relative h-[90vh] min-h-[560px] lg:max-h-[900px] flex items-end lg:items-center overflow-hidden bg-[#3a3e41]">
        {/* スマホ・タブレット：縦長の写真を画面いっぱいに。PC：同じ写真の背景だけ左右に広げた横長版 */}
        <picture>
          <source media="(min-width: 1024px)" srcSet={wide.srcSet} sizes="100vw" />
          <img {...tall} alt="坂上諒 チェリスト 名古屋" className="absolute inset-0 w-full h-full object-cover object-top lg:object-[20%_20%]" />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent lg:bg-gradient-to-l lg:from-black/30 lg:via-black/10 lg:to-transparent" />
        <div className="relative z-10 max-w-5xl mx-auto px-6 pb-16 lg:pb-0 w-full flex lg:justify-end text-cream">
          <div>
            <p className="text-xs tracking-[0.3em] mb-3 text-cream/70">CELLIST</p>
            <h1 className="font-serif text-5xl md:text-7xl mb-3 tracking-widest">坂上 諒</h1>
            <p className="text-sm tracking-[0.3em] mb-8 text-cream/70">RYO SAKAUE</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/lesson" className="btn-primary">チェロ教室</Link>
              <Link href="/concert" className="border border-cream text-cream px-6 py-3 text-sm tracking-wider hover:bg-cream hover:text-warm-text transition-colors">
                コンサート情報
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Next concert */}
      {next && (
        <section className="bg-white border-b border-warm-border">
          <div className="max-w-5xl mx-auto px-4 py-16 md:py-20 grid grid-cols-[120px_1fr] md:grid-cols-[260px_1fr] gap-6 md:gap-16 items-center">
            <Link href="/concert">
              <Image src={next.image} alt={`${next.title} チラシ`} width={596} height={842} sizes="(max-width: 768px) 120px, 260px" className="w-full h-auto shadow-md" />
            </Link>
            <div>
              <p className="section-sub">Next Concert</p>
              <p className="font-serif text-brown flex flex-wrap items-baseline gap-x-3 mb-2">
                <span className="text-lg">{dateParts(next.isoDate).y}</span>
                <span className="text-5xl md:text-7xl leading-none">{dateParts(next.isoDate).md}</span>
                <span className="text-base tracking-widest">{dateParts(next.isoDate).w}</span>
              </p>
              <h2 className="font-serif text-xl md:text-3xl leading-snug mb-3"><PhraseTitle text={next.title} /></h2>
              <p className="text-sm text-muted leading-relaxed">{next.venue}<br />{next.time}</p>
              <Link href={`/contact/reservation?concert=${next.isoDate}`} className="btn-primary mt-6">チケットを予約する</Link>
            </div>
          </div>
          {later.length > 0 && (
            <div className="max-w-5xl mx-auto px-4 pb-14">
              <ul className="border-t border-warm-border divide-y divide-warm-border">
                {later.map((c) => (
                  <li key={c.isoDate}>
                    <Link href="/concert" className="py-4 grid grid-cols-[6.5rem_1fr] md:grid-cols-[10rem_1fr] items-baseline hover:text-brown transition-colors">
                      <span className="font-serif text-lg text-brown">{dateParts(c.isoDate).y}.{dateParts(c.isoDate).md}</span>
                      <span className="text-sm"><PhraseTitle text={c.title} /></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* About */}
      <section className="max-w-5xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="section-sub">About</p>
          <h2 className="section-title">チェリスト<br />坂上 諒</h2>
          <p className="text-muted leading-relaxed mt-4">
            東京藝術大学別科チェロ専攻卒業後、イタリア サンタチェチーリア国立アカデミアに留学、Pavia Cello Academyを卒業。ベーテン音楽コンクール第1位、日本クラシック音楽コンクール第2位（最高位）など入賞多数。名古屋フィルハーモニー交響楽団等のオーケストラと協奏曲を共演。現在は名古屋を拠点にソロ、室内楽、オーケストラへの客演など幅広く活動している。
          </p>
          <Link href="/profile" className="btn-outline mt-8 inline-block">プロフィールを見る</Link>
        </div>
        <div className="relative aspect-[5/6]">
          <Image
            src="/images/sakaue-ryo-cellist-nagoya-3.jpg"
            alt="坂上諒 チェリスト 名古屋"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-top"
          />
        </div>
      </section>

      {/* Lesson */}
      <section className="bg-warm-text text-cream">
        <div className="max-w-5xl mx-auto px-4 py-20 grid md:grid-cols-[1fr_auto] gap-10 items-center">
          <div>
            <p className="section-sub !text-cream/70">Cello Lesson</p>
            <h2 className="font-serif text-3xl md:text-4xl mb-5">星ヶ丘のチェロ教室</h2>
            <p className="text-cream/80 leading-relaxed max-w-xl">初めての方から経験者まで、一人ひとりに合わせた個人レッスンです。レッスンでは教室の楽器を無料でお使いいただけます。月額2,000円の楽器レンタルもあります。</p>
            <ul className="mt-6 text-sm flex flex-wrap gap-x-8 gap-y-2 text-cream/90">
              <li>星ヶ丘駅から徒歩2分</li><li>入会金 無料</li><li>体験レッスン 30分 無料</li>
            </ul>
          </div>
          <div className="flex flex-wrap md:flex-col gap-3">
            <Link href="/contact?type=trial" className="btn-primary text-center">体験レッスンに申し込む</Link>
            <Link href="/lesson" className="border border-cream/60 px-6 py-3 text-sm tracking-wider text-center hover:bg-cream hover:text-warm-text transition-colors">料金とレッスン内容</Link>
          </div>
        </div>
      </section>

      {/* Music */}
      <section className="max-w-5xl mx-auto px-4 pt-20">
        <p className="section-sub">Music</p>
        <p className="text-muted leading-relaxed mb-6">YouTubeチャンネルで演奏動画を公開しています。クラシックからポップスまで。</p>
        <Link href="/music" className="btn-outline">動画を見る</Link>
      </section>

      {/* Latest blog */}
      <section className="max-w-5xl mx-auto px-4 py-20">
        <p className="section-sub">News</p>
        <h2 className="section-title mb-12">最新情報</h2>
        <div className="divide-y divide-warm-border">
          {recentPosts.map((post) => (
            <article key={post.slug} className="py-6 sm:flex sm:gap-6 sm:items-baseline">
              <div className="flex items-center gap-3 mb-2 sm:mb-0 shrink-0 whitespace-nowrap text-xs">
                {post.category !== 'コンサート情報' && <time className="text-muted">{formatDate(post.date)}</time>}
                <span className="text-brown border border-brown px-2 py-0.5">{post.category}</span>
              </div>
              <div>
                <Link href={`/post/${encodeURIComponent(post.slug)}`}
                  className="font-sans text-warm-text hover:text-brown transition-colors">
                  <SoftTitle text={post.title} />
                </Link>
              </div>
            </article>
          ))}
        </div>
        <Link href="/blog" className="btn-outline mt-8 inline-block">ニュース一覧</Link>
      </section>

      {/* LINE CTA */}
      <section className="bg-olive/10 border-t border-b border-olive/20 py-16">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="section-title mb-4"><SoftTitle text="公式LINEで予約・お問い合わせ" /></h2>
          <p className="text-muted mb-8">チケット予約のご相談はLINEからお気軽にどうぞ。</p>
          <a href="https://lin.ee/5uD2RP5H" target="_blank" rel="noopener noreferrer">
            <Image
              src="/images/line-tomodachi-button.png"
              alt="LINE友だち追加"
              width={200}
              height={60}
              className="mx-auto hover:opacity-90 transition-opacity w-36 md:w-48"
            />
          </a>
        </div>
      </section>
    </>
  );
}
