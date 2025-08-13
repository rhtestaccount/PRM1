export type Gamestate = {
  points: number;
  leaderboard: { name: string; points: number }[];
  recent: string[];
};

const KEY = 'eposnow_prm_state';

export function loadState(): Gamestate {
  if (typeof window === 'undefined') return { points: 0, leaderboard: [], recent: [] };
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { points: 0, leaderboard: defaultLeaderboard(), recent: [] };
    const parsed = JSON.parse(raw) as Gamestate;
    if (!parsed.leaderboard?.length) parsed.leaderboard = defaultLeaderboard();
    return parsed;
  } catch {
    return { points: 0, leaderboard: defaultLeaderboard(), recent: [] };
  }
}

export function saveState(s: Gamestate) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEY, JSON.stringify(s));
}

export function awardPoints(amount: number, reason: string) {
  const s = loadState();
  s.points += amount;
  s.recent = [`+${amount} pts — ${reason}`, ...s.recent].slice(0, 10);
  // bump demo partner on leaderboard
  const you = s.leaderboard.find(l => l.name === 'Demo Partner');
  if (you) you.points += amount;
  saveState(s);
  return s;
}

export function defaultLeaderboard() {
  return [
    { name: 'Alpha Reseller', points: 1250 },
    { name: 'Demo Partner', points: 980 },
    { name: 'Acme Ltd', points: 760 }
  ];
}
