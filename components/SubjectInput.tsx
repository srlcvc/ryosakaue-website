'use client';
import { useEffect, useState } from 'react';

// お問い合わせの件名。/contact?type=trial で来たら体験レッスンの申し込みにしておく（書きかえられる）
export default function SubjectInput() {
  const [value, setValue] = useState('');
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('type') === 'trial') setValue('体験レッスンの申し込み');
  }, []);
  return (
    <input id="c-subject" type="text" name="subject" value={value} onChange={(e) => setValue(e.target.value)}
      className="w-full border border-warm-border px-4 py-3 text-base focus:outline-none focus:border-brown bg-white" />
  );
}
