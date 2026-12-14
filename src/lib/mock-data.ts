// Sample data mirroring the current app screens. Replace with real API calls.
export const currentUser = { id: "u2", name: "Jack", phone: "+12038902221", plan: "Free" as const, planNote: "1 game only", points: 110, rank: 2, streak: 7 };

export type GameStatus = "in_progress" | "completed";
export type Game = { id: string; date: string; mode: string; answered: number; total: number; status: GameStatus; score?: number };
export const games: Game[] = [
  { id: "g1", date: "2026-12-09", mode: "Launch", answered: 0, total: 24, status: "in_progress" },
  { id: "g2", date: "2026-12-09", mode: "Quick Scan", answered: 8, total: 8, status: "completed", score: 75 },
  { id: "g3", date: "2026-12-08", mode: "Launch", answered: 0, total: 24, status: "in_progress" },
  { id: "g4", date: "2026-12-08", mode: "Launch", answered: 0, total: 24, status: "completed", score: 0 },
  { id: "g5", date: "2026-12-09", mode: "Quick Scan", answered: 8, total: 8, status: "completed", score: 62 },
];

export type ModeState = "available" | "in_progress" | "locked" | "completed";
export type Mode = { id: string; name: string; tagline: string; questions: number; minutes: number; state: ModeState; players: "Solo" | "1v1" | "Group" };
export const modes: Mode[] = [
  { id: "quick", name: "Quick Scan", tagline: "Solo taster — where do you stand?", questions: 8, minutes: 6, state: "completed", players: "Solo" },
  { id: "launch", name: "Launch", tagline: "First real round of the exam flow.", questions: 24, minutes: 20, state: "in_progress", players: "Solo" },
  { id: "duel", name: "Duel", tagline: "Head-to-head against a friend.", questions: 12, minutes: 10, state: "available", players: "1v1" },
  { id: "sprint", name: "Section Sprint", tagline: "Drill one section until it clicks.", questions: 30, minutes: 25, state: "locked", players: "Solo" },
  { id: "full", name: "Full 120", tagline: "The full exam, start to finish.", questions: 120, minutes: 120, state: "locked", players: "Solo" },
];

export const skills = [
  { code: "S1.1", short: "Semantic", name: "Semantic relations", value: 42 },
  { code: "S1.2", short: "Language", name: "Language structure and context", value: 78 },
  { code: "S1.3", short: "Reading", name: "Reading comprehension", value: 64 },
  { code: "S2.1", short: "Arithmetic", name: "Arithmetic reasoning", value: 55 },
  { code: "S2.2", short: "Geometry", name: "Geometric reasoning", value: 88 },
  { code: "S2.3", short: "Algebra", name: "Algebraic reasoning", value: 47 },
  { code: "S2.4", short: "Data", name: "Data interpretation", value: 22 },
];

export const scoreHistory = [
  { day: "Dec 3", score: 38 }, { day: "Dec 4", score: 45 }, { day: "Dec 5", score: 41 },
  { day: "Dec 6", score: 52 }, { day: "Dec 7", score: 58 }, { day: "Dec 8", score: 55 }, { day: "Dec 9", score: 68 },
];

export const goals = [
  { label: "Games this week", value: 4, target: 5 },
  { label: "Quantitative accuracy", value: 61, target: 80, unit: "%" },
  { label: "Verbal accuracy", value: 70, target: 80, unit: "%" },
];

export const badges = [
  { id: "first", name: "First game", earned: true },
  { id: "streak7", name: "7-day streak", earned: true },
  { id: "perfect", name: "Perfect Quick Scan", earned: false },
  { id: "duel", name: "First duel win", earned: false },
  { id: "full", name: "Finished Full 120", earned: false },
  { id: "top3", name: "Top 3 finish", earned: true },
];

export type Player = { id: string; name: string; points: number; games: number };
export const leaderboard: Record<"weekly" | "monthly" | "all", Player[]> = {
  weekly: [
    { id: "u1", name: "Awais User1", points: 110, games: 6 },
    { id: "u2", name: "Jack", points: 110, games: 5 },
    { id: "u3", name: "Camelry", points: 60, games: 3 },
    { id: "u4", name: "Camelo AI", points: 5, games: 1 },
  ],
  monthly: [
    { id: "u1", name: "Awais User1", points: 240, games: 14 },
    { id: "u2", name: "Jack", points: 190, games: 11 },
    { id: "u3", name: "Camelry", points: 150, games: 9 },
    { id: "u4", name: "Camelo AI", points: 35, games: 3 },
  ],
  all: [],
};

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
export async function fetchMock<T>(data: T): Promise<T> {
  await wait(450);
  return data;
}

export type Question = { id: string; section: string; text: string; options: string[]; answer: number };
export const sampleGame = {
  mode: "Launch", total: 24, startAt: 5, seconds: 20 * 60,
  questions: [
    { id: "q6", section: "S2.4 Data", text: "In 80 test runs, a museum audio guide recommended the history theme 28 times. Using this experimental probability, about how many history-theme recommendations should be expected in 200 runs?", options: ["70 recommendations", "35 recommendations", "28 recommendations", "56 recommendations"], answer: 0 },
    { id: "q7", section: "S2.1 Arithmetic", text: "A shop sells 3 notebooks for 12 SAR. How much do 7 notebooks cost at the same price?", options: ["21 SAR", "28 SAR", "24 SAR", "32 SAR"], answer: 1 },
    { id: "q8", section: "S1.1 Semantic", text: "Choose the pair that best matches the relationship: Pen : Write", options: ["Knife : Cut", "Book : Shelf", "Car : Road", "Lamp : Light bulb"], answer: 0 },
  ] as Question[],
};
