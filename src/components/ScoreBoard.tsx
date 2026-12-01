type ScoreBoardProps = {
  score: number;
};

export default function ScoreBoard({ score }: ScoreBoardProps) {
  return (
    <section aria-label="Puntaje actual">
      <h2>Puntaje</h2>
      <p>{score}</p>
    </section>
  );
}
