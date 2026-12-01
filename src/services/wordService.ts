type WordData = {
  exists: boolean;
};

const DICTIONARY_API = "https://api.dictionaryapi.dev/api/v2/entries/es";

export async function getWordData(word: string): Promise<WordData> {
  const response = await fetch(`${DICTIONARY_API}/${encodeURIComponent(word)}`);

  if (response.status === 404) {
    return { exists: false };
  }

  if (!response.ok) {
    throw new Error(`No se pudo consultar el diccionario (${response.status})`);
  }

  const entries: unknown = await response.json();
  if (!Array.isArray(entries)) {
    throw new Error("La respuesta del diccionario no tiene el formato esperado");
  }

  return { exists: entries.length > 0 };
}
