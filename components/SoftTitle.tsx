import { Fragment } from 'react';

// 題名を単語の途中で改行しない。「・」や空白のあと、（ 「 〜 の前、「コンサート」の前だけで折り返す
export default function SoftTitle({ text }: { text: string }) {
  return (
    <span className="break-keep [overflow-wrap:anywhere]">
      {text.split(/(?<=[・ ：｜？])|(?=[（「〜])|(?<=トリオ|四重奏|ピアノ)(?=コンサート)/).map((t, i) => (
        <Fragment key={i}>{i > 0 && <wbr />}{t}</Fragment>
      ))}
    </span>
  );
}
