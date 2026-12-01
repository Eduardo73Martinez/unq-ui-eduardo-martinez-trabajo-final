export async function getWordData(word: string): Promise<any> {
    const response = await fetch(`https://word-api-pied.vercel.app/api/validate?word=${word}`);
    const data = await response.json();
    return data;
}