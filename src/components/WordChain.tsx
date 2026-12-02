import { useEffect, useRef } from "react";

type WordChainProps = {
  words: string[];
};

function WordChain({ words }: WordChainProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    container.scrollTo({
      left: container.scrollWidth,
      behavior: "smooth",
    });
  }, [words]);

  return (
    <div
      ref={containerRef}
      className="word-chain"
    >
      {words.length === 0 ? (
        <p className="word-chain__empty"
        >
          No se han ingresado palabras
        </p>
      ) : (
        words.map((word) => (
          <span 
          className="word-chain__word"
          >
            {word}
          </span>
        ))
      )}
    </div>
  );
}

export default WordChain;
