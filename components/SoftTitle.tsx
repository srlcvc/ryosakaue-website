import { Fragment } from 'react';

// 題名を単語の途中で改行しない。「・」や空白のあと、（ 「 〜 の前、「コンサート」の前だけで折り返す。
// iPhoneのSafariは <wbr> だと「（」のあとでも改行するので、かたまりごとに inline-block にする
export default function SoftTitle({ text }: { text: string }) {
  return (
    <>
      {text.split(/(?<=[・ ：｜？])|(?=[（「〜])|(?<=トリオ|四重奏|ピアノ)(?=コンサート)|(?<=用)(?=ミュート)/).map((t, i) => (
        <Fragment key={i}>
          <span className="inline-block max-w-full">{t.trimEnd()}</span>
          {t.endsWith(' ') && ' '}
        </Fragment>
      ))}
    </>
  );
}
