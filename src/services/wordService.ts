export async function getWordData(word: string): Promise<any> {
    const response = await fetch( `https://word-api-hmlg.vercel.app/api/validate?word=${word}`);
    const data = await response.json();
    return data;
}
// si no funca uso esta api https://word-api-pied.vercel.app/ 