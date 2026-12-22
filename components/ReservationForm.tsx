import SiteForm from '@/components/SiteForm';
import ConcertSelect from '@/components/ConcertSelect';
import { getUpcoming } from '@/lib/concerts';

// チケット予約フォーム。/contact/reservation（予約ボタンの行き先）と /contact の両方で使う
export default function ReservationForm() {
  return (
    <>
      <p className="text-sm text-muted mb-8">
        公式LINEからもチケット予約を承っています。&nbsp;
        <a href="https://lin.ee/5uD2RP5H" target="_blank" rel="noopener noreferrer" className="text-brown border-b border-brown hover:text-brown-dark transition-colors">
          LINEで予約する →
        </a>
      </p>
      <SiteForm kind="reservation">
        <input type="hidden" name="_subject" value="【チケット予約】ryosakaue.com" />
        <div>
          <label htmlFor="r-name" className="block text-sm font-bold text-warm-text mb-1">
            お名前 <span className="text-brown text-xs">必須</span>
          </label>
          <input id="r-name" type="text" name="name" required
            className="w-full border border-warm-border px-4 py-3 text-base focus:outline-none focus:border-brown bg-white" />
        </div>
        <div>
          <label htmlFor="r-email" className="block text-sm font-bold text-warm-text mb-1">
            メールアドレス <span className="text-brown text-xs">必須</span>
          </label>
          <input id="r-email" type="email" name="email" required
            className="w-full border border-warm-border px-4 py-3 text-base focus:outline-none focus:border-brown bg-white" />
        </div>
        <div>
          <label htmlFor="r-concert" className="block text-sm font-bold text-warm-text mb-1">
            公演名 <span className="text-brown text-xs">必須</span>
          </label>
          <ConcertSelect options={getUpcoming().map((c) => ({ id: c.isoDate, label: `${c.date} ${c.title}` }))} />
        </div>
        <div>
          <label htmlFor="r-tickets" className="block text-sm font-bold text-warm-text mb-1">
            チケット枚数 <span className="text-brown text-xs">必須</span>
          </label>
          <input id="r-tickets" type="number" name="tickets" required min={1} placeholder="例）2"
            className="w-full border border-warm-border px-4 py-3 text-base focus:outline-none focus:border-brown bg-white" />
        </div>
        <div>
          <label htmlFor="r-phone" className="block text-sm font-bold text-warm-text mb-1">電話番号（任意）</label>
          <input id="r-phone" type="tel" name="phone"
            className="w-full border border-warm-border px-4 py-3 text-base focus:outline-none focus:border-brown bg-white" />
        </div>
        <div>
          <label htmlFor="r-message" className="block text-sm font-bold text-warm-text mb-1">メッセージ（任意）</label>
          <textarea id="r-message" name="message" rows={3}
            className="w-full border border-warm-border px-4 py-3 text-base focus:outline-none focus:border-brown bg-white resize-none" />
        </div>
        <button type="submit" className="btn-primary w-full text-center">予約を申し込む</button>
      </SiteForm>
      <p className="text-xs text-muted mt-4">
        ご予約確認メールをお送りします。数日以内にご連絡がない場合はお手数ですがご連絡ください。
      </p>
    </>
  );
}
