// 名前や曲名の途中で改行しないように、「・」と空白の位置だけで折り返す
export default function PhraseTitle({ text }: { text: string }) {
  return (
    <>
      {text.split(/(?<=[・ ])/).map((t, i) => (
        <span key={i} className="inline-block whitespace-pre">{t}</span>
      ))}
    </>
  );
}
