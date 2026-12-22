'use client';
import { useEffect, useState } from 'react';

// 予約フォームの公演選択。/contact?concert=2027-02-13 で来たらその公演を選んでおく
export default function ConcertSelect({ options }: { options: { id: string; label: string }[] }) {
  const [value, setValue] = useState('');
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('concert');
    const hit = options.find((o) => o.id === id);
    if (hit) setValue(hit.label);
  }, [options]);
  return (
    <select id="r-concert" name="concert" required value={value} onChange={(e) => setValue(e.target.value)}
      className="w-full border border-warm-border px-4 py-3 text-base focus:outline-none focus:border-brown bg-white">
      <option value="" disabled>公演を選んでください</option>
      {options.map((o) => <option key={o.id} value={o.label}>{o.label}</option>)}
    </select>
  );
}
