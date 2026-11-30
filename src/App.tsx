import { useEffect, useState } from "react";
import ScoreBoard from "./components/ScoreBoard";
import Timer from "./components/Timer";
import WordChain from "./components/WordChain";
import WordInput from "./components/WordInput";
import FeedbackMessage from "./components/FeedbackMessage";
import GameOverScreen from "./components/GameOverScreen";
import { getWordData } from "./services/wordService";
import Leaderboard from "./components/LeaderBoard";
import {
  leaderboardService,
  type LeaderboardEntry,
} from "./services/leaderboardService";

const TURN_DURATION = 15;

type Feedback = {
  message: string;
  type: "error" | "success" | "info";
};

const normalizeForComparison = (text: string) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

function App() {
  const [words, setWords] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(TURN_DURATION);
  const [feedback, setFeedback] = useState<Feedback>({
    message: "",
    type: "info",
  });
  const [gameOver, setGameOver] = useState(false);
  const [isValidating, setIsValidating] = useState(false);

  const hasStarted = words.length > 0;

  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  const handleSaveScore = (name: string) => {
  const updatedLeaderboard = [
    ...leaderboard,
    {
      name,
      score,
    },
  ]
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);

    setLeaderboard(updatedLeaderboard);
    leaderboardService.save(updatedLeaderboard);

    handleRestart();
  };

  useEffect(() => {
    setLeaderboard(leaderboardService.get());
  }, []);

  useEffect(() => {
    if (!hasStarted || gameOver) return;

    if (secondsLeft <= 0) {
      if (!isValidating) {
        setGameOver(true);
      }
      return;
    }

    const timeoutId = setTimeout(() => {
    setSecondsLeft((previousSeconds) =>
        Math.max(previousSeconds - 1, 0)
      );
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, [hasStarted, gameOver, isValidating, secondsLeft]);

  const isRepeated = (word: string) => {
    return words.includes(word);
  };

  const respectsChain = (word: string) => {
    if (words.length === 0) return true;

    const previousWord = words[words.length - 1];

    const lastLetter = normalizeForComparison(previousWord).slice(-1);
    const firstLetter = normalizeForComparison(word).slice(0, 1);

    return firstLetter === lastLetter;
  };

  const expectedLetter = () => {
    if (words.length === 0) return "";

    return words[words.length - 1].slice(-1);
  };

  const handleWordSubmit = async (rawWord: string) => {
    if (gameOver || isValidating || secondsLeft <= 0) return;

    const word = rawWord.trim().toLowerCase();

    if (!word) return;

    if (isRepeated(word)) {
      setFeedback({
        message: "Esa palabra ya fue utilizada",
        type: "error",
      });
      return;
    }

    if (!respectsChain(word)) {
      setFeedback({
        message: `La palabra debe empezar con "${expectedLetter()}"`,
        type: "error",
      });
      return;
    }

    const secondsBeforeValidation = secondsLeft;

    setIsValidating(true);

    setFeedback({
      message: "Validando palabra...",
      type: "info",
    });

    try {
      const data = await getWordData(word);

      if (!data.exists) {
        setSecondsLeft(secondsBeforeValidation);
        setFeedback({
          message: "La palabra no existe",
          type: "error",
        });
        return;
      }

      setWords((prev) => [...prev, word]);
      setScore((prev) => prev + word.length);
      setSecondsLeft(TURN_DURATION);

      setFeedback({
        message: "¡Palabra válida!",
        type: "success",
      });
    } catch {
      setSecondsLeft(secondsBeforeValidation);

      setFeedback({
        message: "No se pudo validar la palabra, intentá nuevamente",
        type: "error",
      });
    } finally {
      setIsValidating(false);
    }
  };

  const handleRestart = () => {
    setWords([]);
    setScore(0);
    setSecondsLeft(TURN_DURATION);
    setFeedback({
      message: "",
      type: "info",
    });
    setGameOver(false);
  };

  if (gameOver) {
    return (
      <GameOverScreen
        finalScore={score}
        wordCount={words.length}
        words={words}
        onSave={handleSaveScore}
        onRestart={handleRestart}
      />
    );
  }

  const requiredLetter =
  words.length > 0
    ? normalizeForComparison(words[words.length - 1]).slice(-1)
    : "";

  return (
    <main className="app-layout">
      <aside className="app-leaderboard">
        <Leaderboard scores={leaderboard} />
      </aside>

      <section className="app-game">
        <h1 className="app-title">
          Palabras encadenadas
        </h1>

        <Timer secondsLeft={secondsLeft} />

        <div className="app-input">
          <WordInput
            onSubmit={handleWordSubmit}
            disabled={gameOver}
            loading={isValidating}
            requiredLetter={requiredLetter}
          />
        </div>

        <div className="app-feedback">
          <FeedbackMessage
            message={feedback.message}
            type={feedback.type}
          />
        </div>

        <WordChain words={words} />
      </section>

      <aside className="app-score">
        <ScoreBoard score={score} />
      </aside>
    </main>
  );
}

export default App;
