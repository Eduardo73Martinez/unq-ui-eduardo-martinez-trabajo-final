type TimerProps = {
  secondsLeft: number;
};

function Timer({ secondsLeft }: TimerProps) {
  const percentage = (secondsLeft / 15) * 100;
  const color = `hsl(${percentage * 1.2}, 100%, 50%)`;

  return (
    <div className="timer"
    >
      <span className="timer__seconds"
        >{secondsLeft}s
      </span>

      <div className="timer__track"
      >
        <div className="timer__progress"
          style={{
            width: `${percentage}%`,
            backgroundColor: color,
          }}
        />
      </div>
    </div>
  );
}

export default Timer;