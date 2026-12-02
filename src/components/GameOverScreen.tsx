import { useState, type FormEvent } from "react";

type GameOverScreenProps = {
  finalScore: number;
  wordCount: number;
  words: string[];
  onRestart: () => void;
  onSave: (name: string) => void;
};

function GameOverScreen({
  finalScore,
  wordCount,
  words,
  onRestart,
  onSave,
}: GameOverScreenProps) {
  const [name, setName] = useState("");

  const normalizedName = name.trim().toUpperCase();
  const canSave = normalizedName.length > 0;

  const handleSave = () => {
    if (!canSave) return;

    onSave(normalizedName);
  };

  return (
    <main className="game-over-page">
      <section className="game-over-card">
        <h1 className="game-over-card__title">
          ¡Partida finalizada!
        </h1>

        <p className="game-over-card__subtitle">
          Se terminó el tiempo
        </p>

        <div className="game-over-stats">
          <div className="game-over-stat">
            <p className="game-over-stat__label">
              Palabras
            </p>

            <strong className="game-over-stat__value">
              {wordCount}
            </strong>
          </div>

          <div className="game-over-stat">
            <p className="game-over-stat__label">
              Puntaje final
            </p>

            <strong className="game-over-stat__value">
              {finalScore}
            </strong>
          </div>
        </div>

        <div className="game-over-chain-section">
          <h2 className="game-over-chain-section__title">
            Cadena conseguida
          </h2>

          <div className="game-over-chain">
            {words.length === 0 ? (
              <p className="game-over-chain__empty">
                No se ingresaron palabras válidas.
              </p>
            ) : (
              words.map((word, index) => (
                <div
                  key={word}
                  className="game-over-chain__item"
                >
                  <span className="game-over-chain__word">
                    {word}
                  </span>

                  {index < words.length - 1 && (
                    <span
                      className="game-over-chain__arrow"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        <form
          className="game-over-form"
          onSubmit={(event) => {
            event.preventDefault();
            handleSave();
          }}
        >
          <label
            className="game-over-form__label"
            htmlFor="player-name"
          >
            Ingresá tu nombre
          </label>

          <input
            id="player-name"
            className="game-over-form__input"
            type="text"
            value={name}
            maxLength={10}
            autoFocus
            autoComplete="off"
            placeholder="Tu nombre"
            onChange={(event) => setName(event.target.value)}
          />

          <small className="game-over-form__help">
            Máximo 10 caracteres
          </small>

          <div className="game-over-actions">
            <button
              className="game-over-button game-over-button--primary"
              type="submit"
              disabled={!canSave}
            >
              Guardar y jugar de nuevo
            </button>

            <button
              className="game-over-button game-over-button--secondary"
              type="button"
              onClick={onRestart}
            >
              Jugar sin guardar
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}

export default GameOverScreen;