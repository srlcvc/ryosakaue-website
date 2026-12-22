import type { Metadata } from 'next';
import { Cormorant_Garamond, Noto_Sans_JP, Zen_Old_Mincho } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HideOnTicket from '@/components/HideOnTicket';
import { Analytics } from '@vercel/analytics/next';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-cormorant',
});

const zen = Zen_Old_Mincho({
  weight: ['400', '700'],
  variable: '--font-zen',
  preload: false,
});

const noto = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-noto',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.ryosakaue.com'),
  title: {
    default: '名古屋のチェロ教室 | 坂上諒チェロ教室（星ヶ丘）',
    template: '%s | 坂上諒チェロ教室',
  },
  description:
    '名古屋市・星ヶ丘駅徒歩2分のチェロ教室。坂上諒（チェリスト）によるチェロレッスン。初心者から経験者まで丁寧に指導。愛知県のチェロ教室・チェロ先生をお探しの方はお気軽にどうぞ。',
  keywords: ['名古屋', 'チェロ教室', 'チェロレッスン', '愛知県', 'チェロ先生', '星ヶ丘', '坂上諒', 'チェリスト'],
  verification: {
    google: 'qMh2ds5uYKjbG_KQuMvQFlySYoksGxz-4AYBifmuhFQ',
  },
  openGraph: {
    siteName: '坂上諒チェロ教室',
    locale: 'ja_JP',
    type: 'website',
    images: [{ url: '/images/og-default-2.jpg', width: 1200, height: 630, alt: 'チェリスト 坂上諒' }],
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`${cormorant.variable} ${noto.variable} ${zen.variable}`}>
      <head>
        <link rel="icon" href="/images/logo-school.png" type="image/png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: '坂上諒チェロ教室',
              description: '名古屋市星ヶ丘のチェロ教室。初心者から丁寧に指導。',
              address: {
                '@type': 'PostalAddress',
                addressLocality: '名古屋市千種区',
                addressRegion: '愛知県',
                addressCountry: 'JP',
              },
              image: 'https://www.ryosakaue.com/images/og-default-2.jpg',
              url: 'https://www.ryosakaue.com',
              email: 'ryosakauevc@gmail.com',
              sameAs: [
                'https://lin.ee/5uD2RP5H',
                'https://www.youtube.com/@ryosakauecello7257',
                'https://www.instagram.com/ryosakau/',
              ],
            }),
          }}
        />
      </head>
      <body>
        <HideOnTicket>
          <Header />
        </HideOnTicket>
        <main>{children}</main>
        <HideOnTicket>
          <Footer />
          <Analytics />
        </HideOnTicket>
      </body>
    </html>
  );
}
