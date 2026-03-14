// ============================================================
//  CARTEL GLOBE — Game Engine
// ============================================================
import { CITIES, DRUGS, TRANSPORT, UPGRADES } from './data.js';
import { initMarket, fluctuateMarket, applyRumorEvent, generateRumors, getBasePrice } from './market.js';

export function createGame() {
  const market = initMarket();
  const state = {
    cash: 10000,
    bank: 0,
    debt: 5000,
    day: 1,
    maxDays: 100,
    loc: 'ams',
    transport: 'fly',
    inv: {},           // { drugId: qty }
    heat: 1,           // 1-5
    ownedUpgrades: [],
    prices: market.prices,
    demand: market.demand,
    priceHistory: market.priceHistory,
    rumors: [],
    rumorEvents: {},   // { 'cityId_drugId_day': { isBoom } }
    log: [],
    priceCache: {},    // for chart caching
  };
  state.rumors = generateRumors(state);
  return state;
}

// ── Cargo ──────────────────────────────────────────────────
export function cargoCapacity(state) {
  let cap = TRANSPORT[state.transport].cap;
  if (state.ownedUpgrades.includes('warehouse')) cap *= 2;
  return cap;
}
export function cargoUsed(state) {
  return Object.entries(state.inv).reduce((sum, [id, qty]) => {
    const d = DRUGS.find(d => d.id === id);
    return sum + (d ? d.size * qty : 0);
  }, 0);
}
export function cargoFree(state) { return cargoCapacity(state) - cargoUsed(state); }

// ── Travel ─────────────────────────────────────────────────
export function calcTravel(state, toId) {
  const from = CITIES.find(c => c.id === state.loc);
  const to   = CITIES.find(c => c.id === toId);
  if (!from || !to) return null;

  // Haversine distance in km
  const R = 6371;
  const dLat = (to.lat - from.lat) * Math.PI / 180;
  const dLng = (to.lng - from.lng) * Math.PI / 180;
  const a = Math.sin(dLat/2)**2 + Math.cos(from.lat*Math.PI/180)*Math.cos(to.lat*Math.PI/180)*Math.sin(dLng/2)**2;
  const km = R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

  const t = TRANSPORT[state.transport];
  const distFactor = Math.max(0.4, km / 8000);
  const days = Math.max(1, Math.round(t.baseDays * distFactor));
  const cost = Math.round(t.baseCost * Math.max(0.5, distFactor));
  return { from, to, days, cost, km: Math.round(km), transport: t };
}

export function executeTravel(state, toId, addLog) {
  const info = calcTravel(state, toId);
  if (!info) return;
  const { to, days, cost } = info;

  if (cost > state.cash) { addLog('Inte råd med resan!', 'bad'); return false; }

  state.cash -= cost;
  addLog(`Reste till ${to.n} med ${info.transport.n} — ${days} dag${days>1?'ar':''}, $${cost.toLocaleString()}`, 'info');

  // Advance days
  for (let i = 0; i < days; i++) advanceDay(state, addLog, false);

  // Police / customs check
  let riskFactor = to.risk * info.transport.riskMult + (state.heat - 1) * 0.06;
  if (state.ownedUpgrades.includes('bribe_net'))   riskFactor *= 0.75;
  if (state.ownedUpgrades.includes('forgery') && state.transport === 'fly') riskFactor *= 0.05;

  const roll = Math.random();
  const hasCargo = cargoUsed(state) > 0;

  if (roll < riskFactor && hasCargo) {
    const severity = Math.random();
    if (severity > 0.45) {
      // Seizure
      const keys = Object.keys(state.inv).filter(k => state.inv[k] > 0);
      if (keys.length > 0) {
        const target = keys[Math.floor(Math.random() * keys.length)];
        const drug = DRUGS.find(d => d.id === target);
        const seizedQty = Math.ceil(state.inv[target] * (0.3 + Math.random() * 0.7));
        state.inv[target] = Math.max(0, state.inv[target] - seizedQty);
        if (state.inv[target] === 0) delete state.inv[target];
        addLog(`🚨 BESLAG! ${seizedQty} ${drug.unit} ${drug.n} konfiskerat i ${to.n}!`, 'bad');
        state.heat = Math.min(5, state.heat + 1);
      }
    } else {
      // Fine
      const fine = Math.round(state.cash * (0.1 + Math.random() * 0.25));
      state.cash = Math.max(0, state.cash - fine);
      addLog(`⚠ Polis i ${to.n} — böter $${fine.toLocaleString()}. Heat ökar.`, 'bad');
      state.heat = Math.min(5, state.heat + 1);
    }
  } else if (roll < riskFactor + 0.06 && !hasCargo) {
    addLog(`🔍 Rutinkontroll i ${to.n} — rent samvete, inget att hitta.`, 'warn');
  } else {
    addLog(`✅ Säker ankomst till ${to.n}.`, 'ok');
    if (state.heat > 1 && Math.random() < 0.3) {
      state.heat--;
      addLog('Heat sjönk lite — du är under radarn.', 'info');
    }
  }

  state.loc = toId;
  fluctuateMarket(state);
  return true;
}

// ── Trading ────────────────────────────────────────────────
export function executeBuy(state, drugId, qty, addLog) {
  const drug = DRUGS.find(d => d.id === drugId);
  const price = state.prices[state.loc][drugId];

  // Apply discount upgrades
  let effectivePrice = price;
  if (state.ownedUpgrades.includes('bog_connect') && (drugId === 'coke' || drugId === 'crack'))
    effectivePrice = Math.round(price * 0.6);
  if (state.ownedUpgrades.includes('bkk_connect') && (drugId === 'heroin' || drugId === 'opi'))
    effectivePrice = Math.round(price * 0.6);

  const totalCost = qty * effectivePrice;
  const cargoNeeded = qty * drug.size;

  if (totalCost > state.cash)          { addLog('Inte råd!', 'bad'); return false; }
  if (cargoNeeded > cargoFree(state))  { addLog('Fullt lager!', 'bad'); return false; }

  state.cash -= totalCost;
  state.inv[drugId] = (state.inv[drugId] || 0) + qty;

  // Buying raises local price slightly
  state.prices[state.loc][drugId] = Math.round(price * (1 + qty * 0.002));

  addLog(`KÖPTE ${qty} ${drug.unit} ${drug.n} för $${totalCost.toLocaleString()}`, 'ok');
  return true;
}

export function executeSell(state, drugId, qty, addLog) {
  const drug = DRUGS.find(d => d.id === drugId);
  const owned = state.inv[drugId] || 0;
  if (owned <= 0) { addLog('Ingenting att sälja!', 'bad'); return false; }
  const sellQty = Math.min(qty, owned);
  const price = state.prices[state.loc][drugId];
  const revenue = sellQty * price;

  state.cash += revenue;
  state.inv[drugId] = owned - sellQty;
  if (state.inv[drugId] <= 0) delete state.inv[drugId];

  // Selling lowers price slightly
  state.prices[state.loc][drugId] = Math.round(price * (1 - sellQty * 0.002));

  addLog(`SÅLDE ${sellQty} ${drug.unit} ${drug.n} för $${revenue.toLocaleString()}`, 'ok');
  return true;
}

// ── Day advancement ────────────────────────────────────────
export function advanceDay(state, addLog, doFluctuate = true) {
  state.day++;

  // Debt interest every 7 days
  if (state.debt > 0 && state.day % 7 === 0 && !state.ownedUpgrades.includes('laundry')) {
    const interest = Math.round(state.debt * 0.1);
    state.debt += interest;
    addLog(`Skulden ökade med $${interest.toLocaleString()} — nu $${state.debt.toLocaleString()}`, 'warn');
  }

  // Trigger rumor events
  state.rumors.forEach(r => {
    if (r.isTrue && r.triggerDay === state.day) {
      applyRumorEvent(state, r.cityId, r.drugId, r.isBoom);
      const c = CITIES.find(x => x.id === r.cityId);
      const d = DRUGS.find(x => x.id === r.drugId);
      if (r.isBoom) addLog(`📈 ${d.n} i ${c.n} exploderade i pris!`, 'event');
      else          addLog(`📉 ${d.n} i ${c.n} kraschade!`, 'event');
    }
  });

  // Fresh rumors every 8 days
  if (state.day % 8 === 0) {
    state.rumors = generateRumors(state);
  }

  if (doFluctuate) fluctuateMarket(state);
}

// ── Bank ───────────────────────────────────────────────────
export function deposit(state, amount, addLog) {
  if (amount <= 0 || amount > state.cash) { addLog('Ogiltigt belopp!', 'bad'); return false; }
  state.cash -= amount;
  state.bank += amount;
  addLog(`Satte in $${amount.toLocaleString()} i banken`, 'ok');
  return true;
}
export function withdraw(state, amount, addLog) {
  if (amount <= 0 || amount > state.bank) { addLog('Ogiltigt belopp!', 'bad'); return false; }
  state.bank -= amount;
  state.cash += amount;
  addLog(`Tog ut $${amount.toLocaleString()} från banken`, 'ok');
  return true;
}
export function payDebt(state, amount, addLog) {
  if (amount <= 0 || amount > state.cash) { addLog('Ogiltigt belopp!', 'bad'); return false; }
  const pay = Math.min(amount, state.debt);
  state.cash -= pay;
  state.debt -= pay;
  addLog(`Betalade $${pay.toLocaleString()} av skulden. Kvar: $${state.debt.toLocaleString()}`, 'ok');
  return true;
}

// ── Upgrades ───────────────────────────────────────────────
export function buyUpgrade(state, upgradeId, addLog) {
  if (state.ownedUpgrades.includes(upgradeId)) return false;
  const u = UPGRADES.find(x => x.id === upgradeId);
  if (!u) return false;
  if (state.cash < u.cost) { addLog('Inte råd med uppgradering!', 'bad'); return false; }
  state.cash -= u.cost;
  state.ownedUpgrades.push(upgradeId);
  addLog(`Köpte: ${u.n}`, 'ok');
  return true;
}

// ── Score ──────────────────────────────────────────────────
export function calcScore(state) {
  const net = state.cash + state.bank - state.debt;
  // Add estimated cargo value at current location
  const cargoVal = Object.entries(state.inv).reduce((sum, [id, qty]) => {
    return sum + (state.prices[state.loc][id] || 0) * qty;
  }, 0);
  return net + cargoVal;
}

export function getRank(score) {
  if (score > 500000) return { title: 'KARTELLKUNG',   emoji: '👑' };
  if (score > 200000) return { title: 'BOSS',           emoji: '🔱' };
  if (score > 100000) return { title: 'PROFESSIONELL',  emoji: '💰' };
  if (score > 40000)  return { title: 'HANDLARE',       emoji: '🎯' };
  if (score > 10000)  return { title: 'AMATÖR',         emoji: '😬' };
  return                     { title: 'RUINERAD',       emoji: '💀' };
}
