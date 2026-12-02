type ScoreBoardProps = {
  score: number;
};

function ScoreBoard({ score }: ScoreBoardProps) {
  return (
    <section className="score-board"
      aria-label={`Puntaje actual: ${score}`}
    >
      <h2 className="score-board__title">
        Puntaje
      </h2>

      <p className="score-board__value"
        aria-live="polite"
      >
        {score}
      </p>
    </section>
  );
}

export default ScoreBoard;