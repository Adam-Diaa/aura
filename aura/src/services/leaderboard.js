// Local-only storage (this browser). It is NOT a global leaderboard.
// One account per player name (name + password); points add up over all rounds.
// To use a shared backend later, keep these function names and make them
// call your API instead (they are already async).
// Note: passwords are hashed, but everything lives in this browser, so this is
// not real security. Real accounts need a backend.
const KEY = 'aura.leaderboard.v3';

const read = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
};
const save = (all) => localStorage.setItem(KEY, JSON.stringify(all));
const same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();

async function hash(password, salt) {
  const bytes = new TextEncoder().encode(salt + password);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

// Only players who finished at least one round are ranked.
export async function getScores() {
  return read()
    .filter((e) => e.plays > 0)
    .sort((a, b) => b.score - a.score || a.plays - b.plays || a.date - b.date);
}

// New name: creates the account with this password.
// Existing name: logs in if the password matches.
// Returns { ok, created, name, score, plays }.
export async function signIn(name, password) {
  const all = read();
  const entry = all.find((e) => same(e.name, name));
  if (!entry) {
    const salt = crypto.randomUUID();
    const fresh = { name: name.trim(), score: 0, plays: 0, date: Date.now(), salt, hash: await hash(password, salt) };
    save([...all, fresh]);
    return { ok: true, created: true, name: fresh.name, score: 0, plays: 0 };
  }
  if ((await hash(password, entry.salt)) !== entry.hash) return { ok: false };
  return { ok: true, created: false, name: entry.name, score: entry.score, plays: entry.plays };
}

// Adds points to the signed-in player's total. Returns { rank, total, plays }.
export async function addScore({ name, points }) {
  const all = read();
  const entry = all.find((e) => same(e.name, name));
  entry.score += points; entry.plays += 1; entry.date = Date.now();
  save(all);

  const sorted = await getScores();
  const i = sorted.findIndex((e) => same(e.name, name));
  return { rank: i + 1, total: entry.score, plays: entry.plays };
}
