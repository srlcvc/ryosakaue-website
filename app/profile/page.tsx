import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: '坂上諒 | チェリスト・プロフィール',
  description: '坂上諒（チェリスト）のプロフィール。東京藝術大学別科卒業後、イタリア留学。ベーテン音楽コンクール第1位など入賞多数。名古屋・愛知県を拠点にソロ・室内楽・オーケストラで活動。',
  openGraph: {
    title: '坂上諒 | チェリスト・プロフィール',
    description: '坂上諒（チェリスト）のプロフィール。東京藝術大学別科卒業後、イタリア留学。名古屋を拠点に活動。',
    images: [
      {
        url: 'https://www.ryosakaue.com/images/sakaue-ryo-cellist-nagoya-2.jpg',
        width: 1280,
        height: 1793,
        alt: '坂上諒 チェリスト',
      },
    ],
  },
};

export default function ProfilePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: '坂上諒',
            alternateName: 'Ryo Sakaue',
            jobTitle: 'チェリスト',
            description: '名古屋を拠点に活動するチェリスト。東京藝術大学別科卒業後、イタリア サンタチェチーリア国立アカデミアに留学。ベーテン音楽コンクール第1位、日本クラシック音楽コンクール第2位（最高位）など入賞多数。',
            url: 'https://www.ryosakaue.com/profile',
            image: 'https://www.ryosakaue.com/images/sakaue-ryo-cellist-nagoya-2.jpg',
            sameAs: [
              'https://www.youtube.com/@ryosakauecello7257',
              'https://www.instagram.com/ryosakau/',
            ],
          }),
        }}
      />
      <section className="bg-warm-text text-cream py-12 md:py-14 text-center">
        <p className="section-sub text-cream/70">Profile</p>
        <h1 className="font-serif text-4xl md:text-5xl tracking-wide">プロフィール</h1>
      </section>

      <section className="max-w-5xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-12 items-start">
        <div className="relative h-[480px] md:h-[560px]">
          <Image
            src="/images/sakaue-ryo-cellist-nagoya-2.jpg"
            alt="坂上諒 チェリスト 名古屋 愛知県"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-top"
          />
        </div>
        <div>
          <h2 className="font-serif text-4xl mb-1 tracking-widest">坂上 諒</h2>
          <p className="text-muted text-sm mb-6 tracking-widest">Ryo Sakaue, Cello</p>
          <div className="space-y-4 text-sm text-muted leading-relaxed">
            <p>
              東京藝術大学別科チェロ専攻卒業後、イタリア サンタチェチーリア国立アカデミアに留学、Pavia Cello Academyを卒業。
            </p>
            <p>
              ベーテン音楽コンクール第1位。徳島音楽コンクール金賞及びグランプリ受賞。日本クラシック音楽コンクール第2位（最高位）など入賞多数。東本願寺及び山田貞夫音楽財団より奨学金を授与。
            </p>
            <p>
              大井剛史指揮 名古屋フィルハーモニー交響楽団、秋山和慶指揮 徳島国民文化祭記念管弦楽団、JASTAストリングオーケストラ、神成大輝指揮 レーベンスルストフィルハーモニー管弦楽団、エウフォニカ管弦楽団等とドヴォルザーク、シューマン、ハイドンの第2番、エルガー、サンサーンスのチェロ協奏曲、ブラームス、ヴィヴァルディの二重協奏曲を共演。
            </p>
            <p>
              サンタヴィットーリア国際音楽祭、リスト音楽院セミナー、Garda Lake International Music Academy Masterに参加。
            </p>
            <p>
              これまでにチェロを杉山知子、林良一、林俊昭、中木健二、渡邉辰紀、E.ディンド、室内楽を池松宏、漆原朝子、江口玲、川崎和憲、後藤龍伸、松原勝也、C.ファビアーノの各氏に師事。M.ペレーニ、P.ミュレール、F.ヘルメルソン、A.ポロのマスタークラスを受講。
            </p>
            <p>
              現在はソロ、室内楽、オーケストラへの客演、レコーディング等、様々な活動をしている。
            </p>
          </div>

          <div className="mt-8 flex gap-4">
            <a href="https://www.youtube.com/@ryosakauecello7257" target="_blank" rel="noopener noreferrer"
               className="text-sm text-brown border-b border-brown hover:text-brown-dark transition-colors">
              YouTube →
            </a>
            <a href="https://www.instagram.com/ryosakau/" target="_blank" rel="noopener noreferrer"
               className="text-sm text-brown border-b border-brown hover:text-brown-dark transition-colors">
              Instagram →
            </a>
          </div>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { n: 1, alt: 'チェリスト坂上諒 演奏 名古屋', w: 1920, h: 1369 },
              { n: 3, alt: '坂上諒 チェロ演奏 愛知県', w: 1750, h: 2453 },
            ].map(({ n, alt, w, h }) => (
              <Image
                key={n}
                src={`/images/sakaue-ryo-cellist-nagoya-${n}.jpg`}
                alt={alt}
                width={w}
                height={h}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="w-full h-auto md:h-[36rem] md:object-cover md:object-top"
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
