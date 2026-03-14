// ============================================================
//  CARTEL GLOBE — Game Data
// ============================================================

export const CITIES = [
  { id:'ams', n:'Amsterdam',     region:'Europa',        lat:52.37, lng:4.90,  risk:.10, rn:'Låg',         temp:'Svalt',      climate:'eu' },
  { id:'lon', n:'London',        region:'Europa',        lat:51.50, lng:-.12,  risk:.11, rn:'Låg',         temp:'Svalt',      climate:'eu' },
  { id:'par', n:'Paris',         region:'Europa',        lat:48.85, lng:2.35,  risk:.12, rn:'Låg',         temp:'Tempererat', climate:'eu' },
  { id:'ber', n:'Berlin',        region:'Europa',        lat:52.52, lng:13.40, risk:.14, rn:'Låg',         temp:'Svalt',      climate:'eu' },
  { id:'mad', n:'Madrid',        region:'Europa',        lat:40.41, lng:-3.70, risk:.18, rn:'Medium',      temp:'Varmt',      climate:'eu' },
  { id:'rom', n:'Rom',           region:'Europa',        lat:41.89, lng:12.49, risk:.20, rn:'Medium',      temp:'Varmt',      climate:'eu' },
  { id:'mos', n:'Moskva',        region:'Östeuropa',     lat:55.75, lng:37.61, risk:.30, rn:'Hög',         temp:'Kallt',      climate:'ru' },
  { id:'ist', n:'Istanbul',      region:'Mellanöstern',  lat:41.01, lng:28.97, risk:.22, rn:'Medium',      temp:'Varmt',      climate:'me' },
  { id:'dub', n:'Dubai',         region:'Mellanöstern',  lat:25.20, lng:55.27, risk:.10, rn:'Extrem',      temp:'Hett',       climate:'me' },
  { id:'nyc', n:'New York',      region:'Nordamerika',   lat:40.71, lng:-74.0, risk:.20, rn:'Medium',      temp:'Tempererat', climate:'us' },
  { id:'mia', n:'Miami',         region:'Nordamerika',   lat:25.77, lng:-80.1, risk:.18, rn:'Medium',      temp:'Hett',       climate:'us' },
  { id:'la',  n:'Los Angeles',   region:'Nordamerika',   lat:34.05, lng:-118.2,risk:.22, rn:'Medium',      temp:'Varmt',      climate:'us' },
  { id:'mex', n:'Mexico City',   region:'Centralamerika',lat:19.43, lng:-99.1, risk:.32, rn:'Hög',         temp:'Varmt',      climate:'la' },
  { id:'bog', n:'Bogotá',        region:'Sydamerika',    lat:4.71,  lng:-74.0, risk:.28, rn:'Hög',         temp:'Tempererat', climate:'la' },
  { id:'car', n:'Caracas',       region:'Sydamerika',    lat:10.48, lng:-66.9, risk:.30, rn:'Hög',         temp:'Hett',       climate:'la' },
  { id:'rio', n:'Rio de Janeiro',region:'Sydamerika',    lat:-22.9, lng:-43.1, risk:.25, rn:'Medium',      temp:'Hett',       climate:'la' },
  { id:'lag', n:'Lagos',         region:'Afrika',        lat:6.52,  lng:3.37,  risk:.35, rn:'Extrem',      temp:'Hett',       climate:'af' },
  { id:'nai', n:'Nairobi',       region:'Afrika',        lat:-1.28, lng:36.81, risk:.28, rn:'Hög',         temp:'Varmt',      climate:'af' },
  { id:'del', n:'Delhi',         region:'Sydasien',      lat:28.61, lng:77.20, risk:.22, rn:'Medium',      temp:'Hett',       climate:'as' },
  { id:'mum', n:'Mumbai',        region:'Sydasien',      lat:19.07, lng:72.87, risk:.20, rn:'Medium',      temp:'Hett',       climate:'as' },
  { id:'bkk', n:'Bangkok',       region:'Sydostasien',   lat:13.75, lng:100.5, risk:.18, rn:'Medium',      temp:'Hett',       climate:'sea'},
  { id:'sin', n:'Singapore',     region:'Sydostasien',   lat:1.35,  lng:103.8, risk:.08, rn:'Extremt låg', temp:'Tropiskt',   climate:'sea'},
  { id:'sha', n:'Shanghai',      region:'Kina',          lat:31.22, lng:121.4, risk:.40, rn:'Extrem',      temp:'Tempererat', climate:'cn' },
  { id:'tok', n:'Tokyo',         region:'Japan',         lat:35.68, lng:139.6, risk:.35, rn:'Hög',         temp:'Tempererat', climate:'cn' },
  { id:'syd', n:'Sydney',        region:'Australien',    lat:-33.8, lng:151.2, risk:.15, rn:'Låg',         temp:'Varmt',      climate:'au' },
];

export const DRUGS = [
  { id:'cannabis', n:'Cannabis',  base:100,   tier:1, unit:'kg',     size:5,  desc:'Vanlig gräs' },
  { id:'hash',     n:'Hasch',     base:220,   tier:1, unit:'kg',     size:3,  desc:'Pressad harts' },
  { id:'kratom',   n:'Kratom',    base:45,    tier:1, unit:'kg',     size:10, desc:'Botanisk stimulant' },
  { id:'shroom',   n:'Svamp',     base:900,   tier:2, unit:'kg',     size:4,  desc:'Psilocybin' },
  { id:'ecstasy',  n:'Ecstasy',   base:3200,  tier:2, unit:'k piller',size:2, desc:'MDMA-tabletter' },
  { id:'amphet',   n:'Amfetamin', base:2200,  tier:2, unit:'kg',     size:4,  desc:'Stimulant' },
  { id:'keta',     n:'Ketamin',   base:4500,  tier:2, unit:'kg',     size:3,  desc:'Dissociativ' },
  { id:'opi',      n:'Opium',     base:3800,  tier:2, unit:'kg',     size:12, desc:'Rå opioid' },
  { id:'lsd',      n:'LSD',       base:5500,  tier:3, unit:'strip',  size:1,  desc:'Psychedelic' },
  { id:'dmt',      n:'DMT',       base:13000, tier:3, unit:'g',      size:1,  desc:'Spirit molecule' },
  { id:'coke',     n:'Kokain',    base:24000, tier:3, unit:'kg',     size:8,  desc:'Premium vit' },
  { id:'crack',    n:'Crack',     base:9000,  tier:3, unit:'kg',     size:6,  desc:'Bearbetat kokain' },
  { id:'meth',     n:'Meth',      base:15000, tier:3, unit:'kg',     size:7,  desc:'Kristall' },
  { id:'heroin',   n:'Heroin',    base:30000, tier:4, unit:'kg',     size:9,  desc:'Diacetylmorfin' },
  { id:'fent',     n:'Fentanyl',  base:90000, tier:4, unit:'g',      size:1,  desc:'Extremt potent' },
];

export const TRANSPORT = {
  fly:     { n:'Flyg',       icon:'✈',  baseDays:1, baseCost:1200, riskMult:1.6, cap:60,   desc:'Snabb · Dyr · Hög kontroll' },
  ship:    { n:'Fraktbåt',   icon:'🚢', baseDays:8, baseCost:300,  riskMult:0.5, cap:2000, desc:'Långsamt · Billigt · Diskret' },
  road:    { n:'Lastbil',    icon:'🚛', baseDays:2, baseCost:500,  riskMult:1.0, cap:300,  desc:'Landroute · Balanserat' },
  private: { n:'Privatjet',  icon:'🛩', baseDays:1, baseCost:5000, riskMult:0.4, cap:80,   desc:'Lyxig · Ultra-diskret', locked:true },
  yacht:   { n:'Yacht',      icon:'⛵', baseDays:6, baseCost:2500, riskMult:0.3, cap:400,  desc:'Halvsnabb · Diskret', locked:true },
  drone:   { n:'Drönarfrakt',icon:'🚁', baseDays:1, baseCost:8000, riskMult:0.2, cap:20,   desc:'Osynlig · Litet lager', locked:true },
};

export const UPGRADES = [
  { id:'bribe_net',   n:'Mutnätverk',           desc:'−25% polisrisk globalt. Pengarna talar.',                  cost:15000 },
  { id:'warehouse',   n:'Lagerplatser',          desc:'Dubbelt lagringsutrymme på alla transportmedel.',          cost:20000 },
  { id:'intel',       n:'Underrättelsetjänst',   desc:'Alla rykten garanterat sanna. Inga fler gissningar.',      cost:30000 },
  { id:'private_jet', n:'Privatjet',             desc:'Lås upp privatjet — snabbt och nästan odetektbart.',       cost:40000 },
  { id:'yacht_upg',   n:'Privat Yacht',          desc:'Lås upp yacht — stor kapacitet, låg risk.',               cost:25000 },
  { id:'drone_net',   n:'Drönarnätverk',         desc:'Lås upp drönarfrakt — ultra-diskret, begränsat lager.',   cost:50000 },
  { id:'forgery',     n:'Falska papper',         desc:'Eliminerar tullkontroll vid flygning. 100% säkert flyg.', cost:35000 },
  { id:'bog_connect', n:'Kontakt i Bogotá',      desc:'−40% inköpspris på kokain & crack globalt.',              cost:45000 },
  { id:'bkk_connect', n:'Kontakt i Bangkok',     desc:'−40% inköpspris på heroin & opium globalt.',              cost:45000 },
  { id:'laundry',     n:'Pengatvätt',            desc:'Skulden ackumulerar ingen ränta längre.',                  cost:60000 },
];

// Regional price multipliers per climate per drug
export const REGION_MULTS = {
  eu:  { cannabis:.7, hash:.6, kratom:.5, shroom:.8, ecstasy:.8, amphet:.9, keta:.8, opi:1.2, lsd:.9, dmt:1.1, coke:1.4, crack:1.3, meth:1.2, heroin:1.3, fent:1.5 },
  us:  { cannabis:.8, hash:.9, kratom:.7, shroom:1.0,ecstasy:1.0,amphet:1.0,keta:.9, opi:1.1, lsd:.9, dmt:1.2, coke:1.2, crack:.9,  meth:.8,  heroin:1.4, fent:.9  },
  la:  { cannabis:.4, hash:.5, kratom:.6, shroom:.7, ecstasy:1.1,amphet:1.0,keta:1.0,opi:1.0, lsd:1.0,dmt:.6,  coke:.3,  crack:.4,  meth:.9,  heroin:1.1, fent:1.0 },
  me:  { cannabis:.8, hash:.6, kratom:.4, shroom:1.5,ecstasy:1.5,amphet:1.1,keta:1.2,opi:.7,  lsd:1.5,dmt:1.6, coke:1.8, crack:1.7, meth:1.3, heroin:.9,  fent:1.8 },
  af:  { cannabis:.3, hash:.4, kratom:.3, shroom:.8, ecstasy:1.3,amphet:1.0,keta:1.0,opi:.6,  lsd:1.4,dmt:1.0, coke:1.5, crack:1.4, meth:1.1, heroin:1.2, fent:1.6 },
  as:  { cannabis:.6, hash:.5, kratom:.4, shroom:.9, ecstasy:1.2,amphet:.9, keta:.7, opi:.5,  lsd:1.2,dmt:1.3, coke:1.5, crack:1.4, meth:1.0, heroin:.5,  fent:1.4 },
  sea: { cannabis:.5, hash:.4, kratom:.2, shroom:.7, ecstasy:1.1,amphet:.8, keta:.6, opi:.4,  lsd:1.1,dmt:1.2, coke:1.4, crack:1.3, meth:.9,  heroin:.4,  fent:1.3 },
  cn:  { cannabis:1.2,hash:1.1,kratom:.8, shroom:1.2,ecstasy:1.3,amphet:1.0,keta:.8, opi:.8,  lsd:1.5,dmt:1.5, coke:1.8, crack:1.6, meth:1.1, heroin:1.0, fent:1.6 },
  ru:  { cannabis:.9, hash:.8, kratom:.7, shroom:1.0,ecstasy:1.0,amphet:.9, keta:.8, opi:.7,  lsd:1.2,dmt:1.2, coke:1.5, crack:1.4, meth:1.0, heroin:.8,  fent:1.3 },
  au:  { cannabis:.7, hash:.8, kratom:.6, shroom:1.0,ecstasy:1.2,amphet:1.0,keta:.9, opi:1.2, lsd:1.0,dmt:1.1, coke:1.6, crack:1.5, meth:1.1, heroin:1.5, fent:1.7 },
};
