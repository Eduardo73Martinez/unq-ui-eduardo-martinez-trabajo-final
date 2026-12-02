import type { LeaderboardEntry } from "../services/leaderboardService";

type LeaderboardProps = {
  scores: LeaderboardEntry[];
};

export default function Leaderboard({ scores }: LeaderboardProps) {
  return (
    <section aria-label="Tabla de posiciones">
      <h2 className="leaderboard__title">Mejores puntajes</h2>
      {scores.length === 0 ? (
        <p>Todavía no hay puntajes guardados.</p>
      ) : (
        <ol>
          {scores.map((entry, index) => (
            <li key={`${entry.name}-${index}`}>
              <span>{entry.name}</span>: {entry.score}
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
