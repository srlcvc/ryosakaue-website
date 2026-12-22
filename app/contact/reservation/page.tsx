import type { Metadata } from 'next';
import ReservationForm from '@/components/ReservationForm';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'チケット予約',
  description: 'チェリスト坂上諒の演奏会チケット予約フォーム。公式LINEからも予約できます。',
};

export default function ReservationPage() {
  return (
    <section className="max-w-3xl mx-auto px-4 pt-8 pb-16 md:pt-12">
      <h1 className="font-serif text-2xl md:text-3xl mb-3">演奏会チケット予約</h1>
      <ReservationForm />
      <p className="text-xs text-muted mt-2">返信が届かないときは、迷惑メールフォルダもご確認ください。</p>
    </section>
  );
}
