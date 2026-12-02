import { useEffect, useRef, useState } from "react";

type WordInputProps = {
  onSubmit: (word: string) => void;
  disabled?: boolean;
  loading?: boolean;
  requiredLetter?: string;
};

function WordInput({
  onSubmit,
  disabled = false,
  loading = false,
  requiredLetter = "",
}: WordInputProps) {
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setValue(requiredLetter);
  }, [requiredLetter]);

  const isDisabled = disabled || loading;

  const focusInput = () => {
    const input = inputRef.current;

    if (!input) return;

    input.focus();

    const lastPosition = input.value.length;
    input.setSelectionRange(lastPosition, lastPosition);
  };

  const submitWord = async () => {
    const word = value.trim().toLowerCase();

    if (!word) return;
    setValue(requiredLetter);
    await onSubmit(word);

    window.setTimeout(() => {
      focusInput();
    }, 0);
  };

  return (
    <form
      className="word-input"
      onSubmit={(event) => {
        event.preventDefault();
        submitWord();
      }}
      aria-busy={loading}
    >
      <input
        ref={inputRef}
        className="word-input__field"
        type="text"
        value={value}
        maxLength={30}
        autoComplete="off"
        onChange={(event) => setValue(event.target.value)}
        disabled={isDisabled}
        placeholder={
          disabled
            ? "La partida terminó"
            : loading
              ? "Validando palabra..."
              : "Ingresá una palabra"
        }
      />

      <button
        className="word-input__button"
        type="submit"
        disabled={isDisabled}
      >
        {loading ? "Validando..." : "Enviar"}
      </button>
    </form>
  );
}

export default WordInput;