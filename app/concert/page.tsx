import type { Metadata } from 'next';
import PhraseTitle from '@/components/PhraseTitle';
import Image from 'next/image';
import Link from 'next/link';
import { concerts as upcoming, getUpcoming, dateParts } from '@/lib/concerts';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'コンサート情報',
  description: 'チェリスト坂上諒のコンサート・演奏会情報。名古屋・愛知県を中心にチェロリサイタル・室内楽を開催。チケット予約はLINEまたはフォームから。',
};


export default function ConcertPage() {
  return (
    <>
      <section className="bg-warm-text text-cream py-12 md:py-14 text-center">
        <p className="section-sub text-cream/70">Concert</p>
        <h1 className="font-serif text-4xl md:text-5xl tracking-wide">コンサート情報</h1>
      </section>

      {/* Upcoming concerts */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <p className="section-sub">Upcoming</p>
        <h2 className="section-title mb-12">今後のコンサート</h2>
        <div className="divide-y divide-warm-border border-y border-warm-border">
          {getUpcoming().map((c) => {
            const { y, md, w } = dateParts(c.isoDate);
            return (
              <article key={c.isoDate} className="py-12 grid sm:grid-cols-[220px_1fr] md:grid-cols-[280px_1fr] gap-8 md:gap-14">
                <a href={c.pdf} target="_blank" rel="noopener noreferrer" className="block max-w-[260px] sm:max-w-none">
                  <Image src={c.image} alt={`${c.title} チラシ`} width={596} height={842} sizes="280px" className="w-full h-auto shadow-md" />
                </a>
                <div>
                  <p className="font-serif text-brown flex items-baseline gap-3 mb-3">
                    <span className="text-lg">{y}</span>
                    <span className="text-5xl md:text-6xl leading-none">{md}</span>
                    <span className="text-base tracking-widest">{w}</span>
                  </p>
                  <h3 className="font-serif text-2xl leading-snug mb-6"><PhraseTitle text={c.title} /></h3>
                  <dl className="text-sm leading-relaxed grid grid-cols-[5.5rem_1fr] gap-y-2 mb-8">
                    <dt className="text-muted">時間</dt><dd>{c.time}</dd>
                    <dt className="text-muted">会場</dt>
                    <dd>
                      <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.map)}`} target="_blank" rel="noopener noreferrer" className="text-brown underline underline-offset-4">{c.venue}</a>
                    </dd>
                    <dt className="text-muted">共演</dt><dd>{c.pianist}</dd>
                    <dt className="text-muted">プログラム</dt>
                    <dd>{c.program.split('、').map((p) => <span key={p} className="block">{p}</span>)}</dd>
                    <dt className="text-muted">料金</dt><dd>{c.ticket}</dd>
                  </dl>
                  <div className="flex flex-wrap gap-3">
                    <Link href={`/contact/reservation?concert=${c.isoDate}`} className="btn-primary">チケットを予約する</Link>
                    <a href="https://lin.ee/5uD2RP5H" target="_blank" rel="noopener noreferrer" className="btn-outline">LINEで予約する</a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Reservation CTA */}
      <section className="bg-olive/10 border-t border-b border-olive/20 py-16 text-center">
        <h2 className="section-title mb-4">チケット予約・お問い合わせ</h2>
        <p className="text-muted mb-8">
          チケットのご予約は予約フォームからどうぞ。<br />
          公式LINEからもご予約いただけます。
        </p>
        <Link href="/contact/reservation" className="btn-primary inline-block mb-6">
          チケット予約フォームへ
        </Link>
        <div>
          <a href="https://lin.ee/5uD2RP5H" target="_blank" rel="noopener noreferrer" className="text-sm text-brown border-b border-brown hover:text-brown-dark transition-colors">
            LINEで予約する →
          </a>
        </div>
      </section>

      {/* Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Event',
            name: '坂上諒 チェロリサイタル',
            description: '2027年2月13日（土）、スタジオ・フィオリーレにてチェロリサイタルを開催します。ピアノ：佐々木杏子。ブルッフ：コル・ニドライ、ピアソラ：ル・グラン・タンゴ、ベートーヴェン：チェロソナタ第3番ほか。',
            startDate: '2027-02-13T14:15:00+09:00',
            endDate: '2027-02-13T16:45:00+09:00',
            eventStatus: 'https://schema.org/EventScheduled',
            eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
            image: 'https://www.ryosakaue.com/images/blog/名古屋-愛知-チェロリサイタル-フィオリーレ-2027-02.jpg',
            url: 'https://www.ryosakaue.com/concert',
            location: {
              '@type': 'Place',
              name: 'スタジオ・フィオリーレ',
              address: { '@type': 'PostalAddress', streetAddress: '鳥居西通1-51 アンジュパティオ中村公園801号', addressLocality: '名古屋市中村区', addressRegion: '愛知県', postalCode: '453-0054', addressCountry: 'JP' },
            },
            offers: {
              '@type': 'Offer',
              price: '3000',
              priceCurrency: 'JPY',
              availability: 'https://schema.org/InStock',
              url: 'https://www.ryosakaue.com/contact/reservation',
            },
            performer: { '@type': 'Person', name: '坂上諒' },
          }),
        }}
      />
      {!upcoming.some((c) => c.isoDate === '2027-05-29' && 'hidden' in c && c.hidden) && (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Event',
            name: '長谷部りさ・坂上諒・高見真智人 ピアノトリオコンサート',
            description: '2027年5月29日（土）、Halle Runde（名古屋市昭和区）にて長谷部りさ（ヴァイオリン）・坂上諒（チェロ）・高見真智人（ピアノ）によるピアノトリオコンサートを開催します。ベートーヴェン：ピアノ三重奏曲「大公」、ラヴェル：ピアノ三重奏曲。',
            startDate: '2027-05-29T14:30:00+09:00',
            endDate: '2027-05-29T16:30:00+09:00',
            eventStatus: 'https://schema.org/EventScheduled',
            eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
            image: 'https://www.ryosakaue.com/images/blog/名古屋-愛知-ピアノトリオ-HalleRunde-2027-05.jpg',
            url: 'https://www.ryosakaue.com/concert',
            location: {
              '@type': 'Place',
              name: 'Halle Runde',
              address: { '@type': 'PostalAddress', streetAddress: '桜山町1丁目21番', addressLocality: '名古屋市昭和区', addressRegion: '愛知県', postalCode: '466-0044', addressCountry: 'JP' },
            },
            offers: {
              '@type': 'Offer',
              price: '4000',
              priceCurrency: 'JPY',
              availability: 'https://schema.org/InStock',
              url: 'https://www.ryosakaue.com/contact/reservation',
            },
            performer: [
              { '@type': 'Person', name: '長谷部りさ' },
              { '@type': 'Person', name: '坂上諒' },
              { '@type': 'Person', name: '高見真智人' },
            ],
          }),
        }}
      />
      )}
      {!upcoming.some((c) => c.isoDate === '2027-10-10' && 'hidden' in c && c.hidden) && (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Event',
            name: '坂上諒・水野貴文 デュオリサイタル',
            description: '2027年10月10日（日）、HITOMIホールにて坂上諒（チェロ）・水野貴文（ピアノ）によるデュオリサイタルを開催します。シューマン：幻想小曲集、シューベルト：アルペッジョーネ・ソナタ、プロコフィエフ：チェロソナタ。',
            startDate: '2027-10-10T14:00:00+09:00',
            endDate: '2027-10-10T16:30:00+09:00',
            eventStatus: 'https://schema.org/EventScheduled',
            eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
            image: 'https://www.ryosakaue.com/images/blog/名古屋-愛知-デュオリサイタル-HITOMIホール-2027-10.jpg',
            url: 'https://www.ryosakaue.com/concert',
            location: {
              '@type': 'Place',
              name: 'HITOMIホール',
              address: { '@type': 'PostalAddress', streetAddress: '葵三丁目21番19号 メニコンANNEX 5F', addressLocality: '名古屋市中区', addressRegion: '愛知県', addressCountry: 'JP' },
            },
            offers: {
              '@type': 'Offer',
              price: '3000',
              priceCurrency: 'JPY',
              availability: 'https://schema.org/InStock',
              url: 'https://www.ryosakaue.com/contact/reservation',
            },
            performer: [
              { '@type': 'Person', name: '坂上諒' },
              { '@type': 'Person', name: '水野貴文' },
            ],
          }),
        }}
      />
      )}
    </>
  );
}
