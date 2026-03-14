// ============================================================
//  CARTEL GLOBE — Market Engine
// ============================================================
import { CITIES, DRUGS, REGION_MULTS } from './data.js';

export function initMarket() {
  const prices = {}, demand = {}, priceHistory = {};
  CITIES.forEach(c => {
    prices[c.id] = {};
    demand[c.id] = {};
    priceHistory[c.id] = {};
    DRUGS.forEach(d => {
      const base = getBasePrice(c, d);
      const rnd = 0.6 + Math.random() * 1.0;
      prices[c.id][d.id] = Math.round(base * rnd);
      demand[c.id][d.id] = Math.round(20 + Math.random() * 80);
      priceHistory[c.id][d.id] = [prices[c.id][d.id]];
    });
  });
  return { prices, demand, priceHistory };
}

export function getBasePrice(city, drug) {
  const mult = (REGION_MULTS[city.climate] || {})[drug.id] || 1.0;
  return drug.base * mult;
}

export function fluctuateMarket(state) {
  const { prices, demand, priceHistory, ownedUpgrades } = state;
  CITIES.forEach(c => {
    DRUGS.forEach(d => {
      const base = getBasePrice(c, d);
      // Random walk with mean reversion
      const current = prices[c.id][d.id];
      const drift = (base - current) / base * 0.15; // pull toward base
      const noise = (Math.random() - 0.5) * 0.25;
      const change = 1 + drift + noise;
      let newPrice = Math.round(current * change);
      newPrice = Math.max(Math.round(base * 0.1), Math.min(Math.round(base * 4), newPrice));
      prices[c.id][d.id] = newPrice;

      // Demand drift
      demand[c.id][d.id] = Math.max(5, Math.min(100,
        demand[c.id][d.id] + Math.round(Math.random() * 14 - 7)
      ));

      // Track history (last 20 days)
      if (!priceHistory[c.id][d.id]) priceHistory[c.id][d.id] = [];
      priceHistory[c.id][d.id].push(newPrice);
      if (priceHistory[c.id][d.id].length > 20) priceHistory[c.id][d.id].shift();
    });
  });
}

export function applyRumorEvent(state, cityId, drugId, isBoom) {
  const base = getBasePrice(CITIES.find(c => c.id === cityId), DRUGS.find(d => d.id === drugId));
  if (isBoom) {
    state.prices[cityId][drugId] = Math.round(state.prices[cityId][drugId] * (2.5 + Math.random()));
  } else {
    state.prices[cityId][drugId] = Math.max(Math.round(base * 0.1),
      Math.round(state.prices[cityId][drugId] * (0.2 + Math.random() * 0.2)));
  }
}

export function generateRumors(state) {
  const intelActive = state.ownedUpgrades.includes('intel');
  const pool = [
    (c, d) => `Oroligheterna i ${c} driver upp priset på ${d} kraftigt.`,
    (c, d) => `Källa: polisrazzia planeras i ${c} — ${d}-marknaden chockas.`,
    (c, d) => `Ny leverantör dumpar ${d} i ${c}. Prisfall förväntas.`,
    (c, d) => `Festival i ${c} — enorm efterfrågan på ${d}.`,
    (c, d) => `Gränsen mot ${c} stängs temporärt. ${d} blir sällsynt.`,
    (c, d) => `Kartellen tar kontroll i ${c}. ${d} skjuter i höjden.`,
    (c, d) => `Militär insats i ${c} sabbar hela ${d}-utbudet.`,
    (c, d) => `Hög efterfrågan rapporterad i ${c} på ${d}. Möjlig vinst?`,
    (c, d) => `Smugglare gripen i ${c} — ${d} på väg att bli sällsynt.`,
    (c, d) => `Ny fabrik öppnad nära ${c} — ${d}-priser rasar.`,
  ];
  const rumors = [];
  for (let i = 0; i < 6; i++) {
    const c = CITIES[Math.floor(Math.random() * CITIES.length)];
    const d = DRUGS[Math.floor(Math.random() * DRUGS.length)];
    const isTrue = intelActive ? true : Math.random() < 0.6;
    const isBoom = Math.random() < 0.55;
    const inDays = 2 + Math.floor(Math.random() * 9);
    const triggerDay = state.day + inDays;
    rumors.push({
      text: pool[Math.floor(Math.random() * pool.length)](c.n, d.n),
      cityId: c.id, drugId: d.id,
      isTrue, isBoom, triggerDay,
      verified: intelActive,
    });
  }
  return rumors;
}

export function getHotDeals(state) {
  // Returns top buy-low / sell-high opportunities
  const deals = [];
  const here = state.loc;
  CITIES.forEach(c => {
    if (c.id === here) return;
    DRUGS.forEach(d => {
      const buyPrice = state.prices[here][d.id];
      const sellPrice = state.prices[c.id][d.id];
      const margin = sellPrice - buyPrice;
      const pct = margin / buyPrice;
      if (pct > 0.5) deals.push({ cityId: c.id, drugId: d.id, buyPrice, sellPrice, margin, pct });
    });
  });
  deals.sort((a, b) => b.pct - a.pct);
  return deals.slice(0, 8);
}

export function getBestSellCity(state, drugId) {
  let best = null, bestPrice = 0;
  CITIES.forEach(c => {
    if (c.id === state.loc) return;
    const p = state.prices[c.id][drugId];
    if (p > bestPrice) { bestPrice = p; best = c; }
  });
  return best;
}
