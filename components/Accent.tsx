/** Заголовок с одним акцентным словом: word выделяется цветом (первое вхождение). */
export function Accent({ text, word }: { text: string; word?: string }) {
  const i = word ? text.indexOf(word) : -1;
  if (!word || i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <span className="accent">{word}</span>
      {text.slice(i + word.length)}
    </>
  );
}
