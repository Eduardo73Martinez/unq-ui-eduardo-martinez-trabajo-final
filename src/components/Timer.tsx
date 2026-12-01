type TimerProps = {
  secondsLeft: number;
};

export default function Timer({ secondsLeft }: TimerProps) {
  const minutes = Math.floor(secondsLeft / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (secondsLeft % 60).toString().padStart(2, "0");

  return (
    <p aria-live="polite">
      Tiempo restante: <time>{minutes}:{seconds}</time>
    </p>
  );
}
