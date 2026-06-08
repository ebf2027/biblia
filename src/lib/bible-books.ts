// Portuguese Bible books — Almeida Revista e Corrigida (ARC09)
// `id` matches bolls.life book IDs (1-66 canonical order).

export type Book = {
  id: number;
  slug: string;
  name: string;
  abbr: string;
  chapters: number;
  testament: "AT" | "NT";
};

export const BOOKS: Book[] = [
  // Antigo Testamento
  { id: 1, slug: "genesis", name: "Gênesis", abbr: "Gn", chapters: 50, testament: "AT" },
  { id: 2, slug: "exodo", name: "Êxodo", abbr: "Êx", chapters: 40, testament: "AT" },
  { id: 3, slug: "levitico", name: "Levítico", abbr: "Lv", chapters: 27, testament: "AT" },
  { id: 4, slug: "numeros", name: "Números", abbr: "Nm", chapters: 36, testament: "AT" },
  { id: 5, slug: "deuteronomio", name: "Deuteronômio", abbr: "Dt", chapters: 34, testament: "AT" },
  { id: 6, slug: "josue", name: "Josué", abbr: "Js", chapters: 24, testament: "AT" },
  { id: 7, slug: "juizes", name: "Juízes", abbr: "Jz", chapters: 21, testament: "AT" },
  { id: 8, slug: "rute", name: "Rute", abbr: "Rt", chapters: 4, testament: "AT" },
  { id: 9, slug: "1-samuel", name: "1 Samuel", abbr: "1Sm", chapters: 31, testament: "AT" },
  { id: 10, slug: "2-samuel", name: "2 Samuel", abbr: "2Sm", chapters: 24, testament: "AT" },
  { id: 11, slug: "1-reis", name: "1 Reis", abbr: "1Rs", chapters: 22, testament: "AT" },
  { id: 12, slug: "2-reis", name: "2 Reis", abbr: "2Rs", chapters: 25, testament: "AT" },
  { id: 13, slug: "1-cronicas", name: "1 Crônicas", abbr: "1Cr", chapters: 29, testament: "AT" },
  { id: 14, slug: "2-cronicas", name: "2 Crônicas", abbr: "2Cr", chapters: 36, testament: "AT" },
  { id: 15, slug: "esdras", name: "Esdras", abbr: "Ed", chapters: 10, testament: "AT" },
  { id: 16, slug: "neemias", name: "Neemias", abbr: "Ne", chapters: 13, testament: "AT" },
  { id: 17, slug: "ester", name: "Ester", abbr: "Et", chapters: 10, testament: "AT" },
  { id: 18, slug: "jo", name: "Jó", abbr: "Jó", chapters: 42, testament: "AT" },
  { id: 19, slug: "salmos", name: "Salmos", abbr: "Sl", chapters: 150, testament: "AT" },
  { id: 20, slug: "proverbios", name: "Provérbios", abbr: "Pv", chapters: 31, testament: "AT" },
  { id: 21, slug: "eclesiastes", name: "Eclesiastes", abbr: "Ec", chapters: 12, testament: "AT" },
  { id: 22, slug: "canticos", name: "Cânticos", abbr: "Ct", chapters: 8, testament: "AT" },
  { id: 23, slug: "isaias", name: "Isaías", abbr: "Is", chapters: 66, testament: "AT" },
  { id: 24, slug: "jeremias", name: "Jeremias", abbr: "Jr", chapters: 52, testament: "AT" },
  { id: 25, slug: "lamentacoes", name: "Lamentações", abbr: "Lm", chapters: 5, testament: "AT" },
  { id: 26, slug: "ezequiel", name: "Ezequiel", abbr: "Ez", chapters: 48, testament: "AT" },
  { id: 27, slug: "daniel", name: "Daniel", abbr: "Dn", chapters: 12, testament: "AT" },
  { id: 28, slug: "oseias", name: "Oséias", abbr: "Os", chapters: 14, testament: "AT" },
  { id: 29, slug: "joel", name: "Joel", abbr: "Jl", chapters: 3, testament: "AT" },
  { id: 30, slug: "amos", name: "Amós", abbr: "Am", chapters: 9, testament: "AT" },
  { id: 31, slug: "obadias", name: "Obadias", abbr: "Ob", chapters: 1, testament: "AT" },
  { id: 32, slug: "jonas", name: "Jonas", abbr: "Jn", chapters: 4, testament: "AT" },
  { id: 33, slug: "miqueias", name: "Miquéias", abbr: "Mq", chapters: 7, testament: "AT" },
  { id: 34, slug: "naum", name: "Naum", abbr: "Na", chapters: 3, testament: "AT" },
  { id: 35, slug: "habacuque", name: "Habacuque", abbr: "Hc", chapters: 3, testament: "AT" },
  { id: 36, slug: "sofonias", name: "Sofonias", abbr: "Sf", chapters: 3, testament: "AT" },
  { id: 37, slug: "ageu", name: "Ageu", abbr: "Ag", chapters: 2, testament: "AT" },
  { id: 38, slug: "zacarias", name: "Zacarias", abbr: "Zc", chapters: 14, testament: "AT" },
  { id: 39, slug: "malaquias", name: "Malaquias", abbr: "Ml", chapters: 4, testament: "AT" },
  // Novo Testamento
  { id: 40, slug: "mateus", name: "Mateus", abbr: "Mt", chapters: 28, testament: "NT" },
  { id: 41, slug: "marcos", name: "Marcos", abbr: "Mc", chapters: 16, testament: "NT" },
  { id: 42, slug: "lucas", name: "Lucas", abbr: "Lc", chapters: 24, testament: "NT" },
  { id: 43, slug: "joao", name: "João", abbr: "Jo", chapters: 21, testament: "NT" },
  { id: 44, slug: "atos", name: "Atos", abbr: "At", chapters: 28, testament: "NT" },
  { id: 45, slug: "romanos", name: "Romanos", abbr: "Rm", chapters: 16, testament: "NT" },
  { id: 46, slug: "1-corintios", name: "1 Coríntios", abbr: "1Co", chapters: 16, testament: "NT" },
  { id: 47, slug: "2-corintios", name: "2 Coríntios", abbr: "2Co", chapters: 13, testament: "NT" },
  { id: 48, slug: "galatas", name: "Gálatas", abbr: "Gl", chapters: 6, testament: "NT" },
  { id: 49, slug: "efesios", name: "Efésios", abbr: "Ef", chapters: 6, testament: "NT" },
  { id: 50, slug: "filipenses", name: "Filipenses", abbr: "Fp", chapters: 4, testament: "NT" },
  { id: 51, slug: "colossenses", name: "Colossenses", abbr: "Cl", chapters: 4, testament: "NT" },
  { id: 52, slug: "1-tessalonicenses", name: "1 Tessalonicenses", abbr: "1Ts", chapters: 5, testament: "NT" },
  { id: 53, slug: "2-tessalonicenses", name: "2 Tessalonicenses", abbr: "2Ts", chapters: 3, testament: "NT" },
  { id: 54, slug: "1-timoteo", name: "1 Timóteo", abbr: "1Tm", chapters: 6, testament: "NT" },
  { id: 55, slug: "2-timoteo", name: "2 Timóteo", abbr: "2Tm", chapters: 4, testament: "NT" },
  { id: 56, slug: "tito", name: "Tito", abbr: "Tt", chapters: 3, testament: "NT" },
  { id: 57, slug: "filemom", name: "Filemom", abbr: "Fm", chapters: 1, testament: "NT" },
  { id: 58, slug: "hebreus", name: "Hebreus", abbr: "Hb", chapters: 13, testament: "NT" },
  { id: 59, slug: "tiago", name: "Tiago", abbr: "Tg", chapters: 5, testament: "NT" },
  { id: 60, slug: "1-pedro", name: "1 Pedro", abbr: "1Pe", chapters: 5, testament: "NT" },
  { id: 61, slug: "2-pedro", name: "2 Pedro", abbr: "2Pe", chapters: 3, testament: "NT" },
  { id: 62, slug: "1-joao", name: "1 João", abbr: "1Jo", chapters: 5, testament: "NT" },
  { id: 63, slug: "2-joao", name: "2 João", abbr: "2Jo", chapters: 1, testament: "NT" },
  { id: 64, slug: "3-joao", name: "3 João", abbr: "3Jo", chapters: 1, testament: "NT" },
  { id: 65, slug: "judas", name: "Judas", abbr: "Jd", chapters: 1, testament: "NT" },
  { id: 66, slug: "apocalipse", name: "Apocalipse", abbr: "Ap", chapters: 22, testament: "NT" },
];

export const BOOKS_BY_SLUG: Record<string, Book> = Object.fromEntries(
  BOOKS.map((b) => [b.slug, b]),
);
export const BOOKS_BY_ID: Record<number, Book> = Object.fromEntries(
  BOOKS.map((b) => [b.id, b]),
);

export const OLD_TESTAMENT = BOOKS.filter((b) => b.testament === "AT");
export const NEW_TESTAMENT = BOOKS.filter((b) => b.testament === "NT");

export function bookRef(bookId: number, chapter: number, verse?: number) {
  const b = BOOKS_BY_ID[bookId];
  if (!b) return "";
  return verse ? `${b.abbr} ${chapter}:${verse}` : `${b.abbr} ${chapter}`;
}
