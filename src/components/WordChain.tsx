type WordChainProps = {
  words: string[];
};

export default function WordChain({ words }: WordChainProps) {
  return (
    <section aria-label="Cadena de palabras">
      <h2>Palabras</h2>
      {words.length === 0 ? (
        <p>Ingresá la primera palabra para comenzar.</p>
      ) : (
        <ol>
          {words.map((word, index) => (
            <li key={`${word}-${index}`}>{word}</li>
          ))}
        </ol>
      )}
    </section>
  );
}
