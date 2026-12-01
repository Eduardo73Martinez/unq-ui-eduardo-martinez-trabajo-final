import { useState, type FormEvent } from "react";

type GameOverScreenProps = {
  finalScore: number;
  wordCount: number;
  words: string[];
  onSave: (name: string) => void;
  onRestart: () => void;
};

export default function GameOverScreen({
  finalScore,
  wordCount,
  words,
  onSave,
  onRestart,
}: GameOverScreenProps) {
  const [name, setName] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedName = name.trim();
    if (normalizedName) onSave(normalizedName);
  };

  return (
    <main className="game-over">
      <h1>¡Fin del juego!</h1>
      <p>Puntaje final: {finalScore}</p>
      <p>Palabras encadenadas: {wordCount}</p>

      {words.length > 0 && (
        <ol aria-label="Palabras jugadas">
          {words.map((word, index) => (
            <li key={`${word}-${index}`}>{word}</li>
          ))}
        </ol>
      )}

      <form onSubmit={handleSubmit}>
        <label htmlFor="player-name">Tu nombre</label>
        <input
          id="player-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={30}
          required
        />
        <button type="submit">Guardar puntaje</button>
      </form>

      <button type="button" onClick={onRestart}>
        Jugar de nuevo
      </button>
    </main>
  );
}
