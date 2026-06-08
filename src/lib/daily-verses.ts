// Curated daily verses (ARC). Rotates by day-of-year so it changes every day,
// and we also offer a "shuffle" for "different each time the app opens".

export type DailyVerse = {
  ref: string;
  book: number;
  chapter: number;
  verse: number;
  text: string;
};

export const DAILY_VERSES: DailyVerse[] = [
  { ref: "Jo 3:16", book: 43, chapter: 3, verse: 16,
    text: "Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna." },
  { ref: "Sl 23:1", book: 19, chapter: 23, verse: 1,
    text: "O Senhor é o meu pastor; nada me faltará." },
  { ref: "Fp 4:13", book: 50, chapter: 4, verse: 13,
    text: "Posso todas as coisas naquele que me fortalece." },
  { ref: "Jr 29:11", book: 24, chapter: 29, verse: 11,
    text: "Porque eu bem sei os pensamentos que tenho a vosso respeito, diz o Senhor; pensamentos de paz e não de mal, para vos dar o fim que esperais." },
  { ref: "Pv 3:5", book: 20, chapter: 3, verse: 5,
    text: "Confia no Senhor de todo o teu coração, e não te estribes no teu próprio entendimento." },
  { ref: "Is 41:10", book: 23, chapter: 41, verse: 10,
    text: "Não temas, porque eu sou contigo; não te assombres, porque eu sou teu Deus; eu te esforço, e te ajudo, e te sustento com a destra da minha justiça." },
  { ref: "Rm 8:28", book: 45, chapter: 8, verse: 28,
    text: "E sabemos que todas as coisas contribuem juntamente para o bem daqueles que amam a Deus, daqueles que são chamados segundo o seu propósito." },
  { ref: "Mt 11:28", book: 40, chapter: 11, verse: 28,
    text: "Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei." },
  { ref: "Sl 46:1", book: 19, chapter: 46, verse: 1,
    text: "Deus é o nosso refúgio e fortaleza, socorro bem presente na angústia." },
  { ref: "1Co 13:4", book: 46, chapter: 13, verse: 4,
    text: "O amor é sofredor, é benigno; o amor não é invejoso; o amor não trata com leviandade, não se ensoberbece." },
  { ref: "Gl 5:22", book: 48, chapter: 5, verse: 22,
    text: "Mas o fruto do Espírito é: amor, gozo, paz, longanimidade, benignidade, bondade, fé, mansidão, temperança." },
  { ref: "Ef 2:8", book: 49, chapter: 2, verse: 8,
    text: "Porque pela graça sois salvos, por meio da fé; e isto não vem de vós; é dom de Deus." },
  { ref: "Js 1:9", book: 6, chapter: 1, verse: 9,
    text: "Não te mandei eu? Esforça-te, e tem bom ânimo; não pasmes, nem te espantes; porque o Senhor teu Deus é contigo, por onde quer que andares." },
  { ref: "Sl 27:1", book: 19, chapter: 27, verse: 1,
    text: "O Senhor é a minha luz e a minha salvação; a quem temerei? O Senhor é a força da minha vida; de quem me recearei?" },
  { ref: "Sl 91:1", book: 19, chapter: 91, verse: 1,
    text: "Aquele que habita no esconderijo do Altíssimo, à sombra do Onipotente descansará." },
  { ref: "Pv 16:3", book: 20, chapter: 16, verse: 3,
    text: "Confia ao Senhor as tuas obras, e teus pensamentos serão estabelecidos." },
  { ref: "Mt 6:33", book: 40, chapter: 6, verse: 33,
    text: "Mas, buscai primeiro o reino de Deus, e a sua justiça, e todas estas coisas vos serão acrescentadas." },
  { ref: "Tg 1:5", book: 59, chapter: 1, verse: 5,
    text: "E, se algum de vós tem falta de sabedoria, peça-a a Deus, que a todos dá liberalmente, e o não lança em rosto, e ser-lhe-á dada." },
  { ref: "1Pe 5:7", book: 60, chapter: 5, verse: 7,
    text: "Lançando sobre ele toda a vossa ansiedade, porque ele tem cuidado de vós." },
  { ref: "Hb 11:1", book: 58, chapter: 11, verse: 1,
    text: "Ora, a fé é o firme fundamento das coisas que se esperam, e a prova das coisas que se não veem." },
  { ref: "Sl 37:4", book: 19, chapter: 37, verse: 4,
    text: "Deleita-te também no Senhor, e ele te concederá o que deseja o teu coração." },
  { ref: "Sl 119:105", book: 19, chapter: 119, verse: 105,
    text: "Lâmpada para os meus pés é tua palavra, e luz para o meu caminho." },
  { ref: "Is 40:31", book: 23, chapter: 40, verse: 31,
    text: "Mas os que esperam no Senhor renovarão as suas forças, subirão com asas como águias; correrão, e não se cansarão; caminharão, e não se fatigarão." },
  { ref: "Rm 12:2", book: 45, chapter: 12, verse: 2,
    text: "E não vos conformeis com este mundo, mas transformai-vos pela renovação do vosso entendimento, para que experimenteis qual seja a boa, agradável, e perfeita vontade de Deus." },
  { ref: "2Tm 1:7", book: 55, chapter: 1, verse: 7,
    text: "Porque Deus não nos deu o espírito de temor, mas de fortaleza, e de amor, e de moderação." },
  { ref: "Ap 3:20", book: 66, chapter: 3, verse: 20,
    text: "Eis que estou à porta, e bato; se alguém ouvir a minha voz, e abrir a porta, entrarei em sua casa, e com ele cearei, e ele comigo." },
  { ref: "Cl 3:23", book: 51, chapter: 3, verse: 23,
    text: "E, tudo quanto fizerdes, fazei-o de todo o coração, como ao Senhor, e não aos homens." },
  { ref: "Mt 5:16", book: 40, chapter: 5, verse: 16,
    text: "Assim resplandeça a vossa luz diante dos homens, para que vejam as vossas boas obras e glorifiquem a vosso Pai, que está nos céus." },
  { ref: "Sl 34:8", book: 19, chapter: 34, verse: 8,
    text: "Provai, e vede que o Senhor é bom; bem-aventurado o homem que nele confia." },
  { ref: "Ec 3:1", book: 21, chapter: 3, verse: 1,
    text: "Tudo tem o seu tempo determinado, e há tempo para todo o propósito debaixo do céu." },
];

export function verseOfTheDay(seed?: number): DailyVerse {
  const now = new Date();
  const day = Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86400000);
  const idx = ((seed ?? day) % DAILY_VERSES.length + DAILY_VERSES.length) % DAILY_VERSES.length;
  return DAILY_VERSES[idx];
}

export function randomVerse(): DailyVerse {
  return DAILY_VERSES[Math.floor(Math.random() * DAILY_VERSES.length)];
}

// 30-day reading plans
export type ReadingPlan = {
  id: string;
  title: string;
  description: string;
  days: { book: number; chapter: number }[];
};

export const READING_PLANS: ReadingPlan[] = [
  {
    id: "joao-30",
    title: "João em 21 dias",
    description: "Leia o Evangelho de João, um capítulo por dia.",
    days: Array.from({ length: 21 }, (_, i) => ({ book: 43, chapter: i + 1 })),
  },
  {
    id: "provérbios-31",
    title: "Provérbios em 31 dias",
    description: "Um capítulo de Provérbios para cada dia do mês.",
    days: Array.from({ length: 31 }, (_, i) => ({ book: 20, chapter: i + 1 })),
  },
  {
    id: "salmos-paz",
    title: "Salmos de paz",
    description: "15 salmos para encontrar consolo e descanso.",
    days: [23, 27, 34, 37, 42, 46, 51, 62, 73, 91, 100, 103, 121, 139, 145].map((c) => ({
      book: 19,
      chapter: c,
    })),
  },
  {
    id: "vida-jesus",
    title: "A vida de Jesus",
    description: "Caminho pelos quatro evangelhos em 28 dias.",
    days: [
      ...[1, 2, 3, 4, 5, 6, 7].map((c) => ({ book: 40, chapter: c })),
      ...[8, 9, 10, 11, 12, 13, 14].map((c) => ({ book: 41, chapter: c })),
      ...[1, 2, 15, 22, 23, 24].map((c) => ({ book: 42, chapter: c })),
      ...[1, 3, 6, 10, 14, 17, 19, 20, 21].map((c) => ({ book: 43, chapter: c })),
    ],
  },
];
