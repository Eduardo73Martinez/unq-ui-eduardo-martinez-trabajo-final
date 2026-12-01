import { useState, type FormEvent } from "react";

type WordInputProps = {
  onSubmit: (word: string) => void | Promise<void>;
  disabled: boolean;
  loading: boolean;
  requiredLetter: string;
};

export default function WordInput({
  onSubmit,
  disabled,
  loading,
  requiredLetter,
}: WordInputProps) {
  const [word, setWord] = useState("");
  const isDisabled = disabled || loading;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedWord = word.trim();
    if (!normalizedWord || isDisabled) return;

    void onSubmit(normalizedWord);
    setWord("");
  };

  return (
    <form onSubmit={handleSubmit}>
      {requiredLetter && (
        <p>
          La palabra debe empezar con <strong>{requiredLetter}</strong>
        </p>
      )}
      <label htmlFor="word-input">Ingresá una palabra</label>
      <input
        id="word-input"
        value={word}
        onChange={(event) => setWord(event.target.value)}
        disabled={isDisabled}
        autoComplete="off"
        required
      />
      <button type="submit" disabled={isDisabled || !word.trim()}>
        {loading ? "Validando..." : "Enviar"}
      </button>
    </form>
  );
}
