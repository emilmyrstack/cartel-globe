// ============================================================
//  CARTEL GLOBE — Supabase Highscore
//  Fyll i SUPABASE_URL och SUPABASE_KEY nedan
// ============================================================

const SUPABASE_URL = 'DIN_SUPABASE_URL_HÄR';
const SUPABASE_KEY = 'DIN_SUPABASE_ANON_KEY_HÄR';
const TABLE = 'highscores';

function headers() {
  return {
    'Content-Type': 'application/json',
    'apikey': SUPABASE_KEY,
    'Authorization': `Bearer ${SUPABASE_KEY}`,
  };
}

export async function submitScore(name, score, days, rank) {
  if (SUPABASE_URL === 'DIN_SUPABASE_URL_HÄR') return null; // not configured yet
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${TABLE}`, {
      method: 'POST',
      headers: { ...headers(), 'Prefer': 'return=minimal' },
      body: JSON.stringify({ name, score, days, rank, created_at: new Date().toISOString() }),
    });
    return res.ok;
  } catch (e) {
    console.warn('Supabase submit failed:', e);
    return false;
  }
}

export async function fetchHighscores(limit = 10) {
  if (SUPABASE_URL === 'DIN_SUPABASE_URL_HÄR') return getMockScores();
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/${TABLE}?select=*&order=score.desc&limit=${limit}`,
      { headers: headers() }
    );
    if (!res.ok) return getMockScores();
    return await res.json();
  } catch (e) {
    console.warn('Supabase fetch failed:', e);
    return getMockScores();
  }
}

function getMockScores() {
  return [
    { name: 'El Chapo Jr',   score: 892450, rank: 'KARTELLKUNG', days: 100 },
    { name: 'Pablo V',       score: 654200, rank: 'KARTELLKUNG', days: 100 },
    { name: 'NarcoNinja',    score: 421000, rank: 'BOSS',         days: 100 },
    { name: 'SilkRoad2.0',   score: 287500, rank: 'BOSS',         days: 100 },
    { name: 'CartelKing',    score: 189000, rank: 'PROFESSIONELL',days: 100 },
  ];
}
