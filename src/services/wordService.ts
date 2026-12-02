const WORD_API_URL = import.meta.env.VITE_WORD_API_URL;

export async function getWordData(word: string): Promise<any> {
  if (!WORD_API_URL) {
    throw new Error("Falta configurar VITE_WORD_API_URL en el .env");
  }

  const response = await fetch(
    `${WORD_API_URL}?word=${encodeURIComponent(word)}`
  );
  const data = await response.json();
  return data;
}