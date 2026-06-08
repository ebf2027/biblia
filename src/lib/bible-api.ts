// Client for bolls.life — Almeida Revista e Corrigida 2009 (ARC09).
export const TRANSLATION = "ARC09";

export type Verse = {
  pk: number;
  verse: number;
  text: string;
};

export type SearchHit = {
  pk: number;
  book: number;
  chapter: number;
  verse: number;
  text: string;
};

const API = "https://bolls.life";

export async function fetchChapter(bookId: number, chapter: number): Promise<Verse[]> {
  const res = await fetch(`${API}/get-text/${TRANSLATION}/${bookId}/${chapter}/`);
  if (!res.ok) throw new Error("Falha ao carregar capítulo");
  return res.json();
}

export async function searchBible(query: string): Promise<SearchHit[]> {
  const q = query.trim();
  if (!q) return [];
  const res = await fetch(
    `${API}/find/${TRANSLATION}/?search=${encodeURIComponent(q)}&match_case=false&match_whole=false`,
  );
  if (!res.ok) throw new Error("Falha na busca");
  return res.json();
}

// Strip the <mark>/<i> we don't want, keep simple plain text
export function plainText(html: string): string {
  return html.replace(/<[^>]+>/g, "");
}
