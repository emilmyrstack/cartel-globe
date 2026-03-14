# 🌍 CARTEL GLOBE

Ett webbläsarspel inspirerat av Drug Wars — uppgraderat med riktig världskarta, 25 städer, 15 substanser, dynamiska priser och global highscore.

---

## 🚀 STEG-FÖR-STEG: Kom igång

### Steg 1 — Ladda ner / klona

Packa upp filerna i en mapp, ex: `cartel-globe/`

Strukturen ska se ut så här:
```
cartel-globe/
├── index.html
├── style.css
├── data.js
├── game.js
├── market.js
├── supabase.js
└── README.md
```

---

### Steg 2 — Kör lokalt (snabbaste sättet)

Du behöver en lokal webbserver eftersom spelet använder ES Modules (`import/export`).

**Alternativ A — VS Code (rekommenderas)**
1. Installera tillägget **"Live Server"** i VS Code
2. Högerklicka på `index.html` → **"Open with Live Server"**
3. Spelet öppnas på `http://localhost:5500`

**Alternativ B — Node.js**
```bash
cd cartel-globe
npx serve .
# Öppna http://localhost:3000
```

**Alternativ C — Python**
```bash
cd cartel-globe
python3 -m http.server 8080
# Öppna http://localhost:8080
```

> ⚠️ Du KAN INTE bara dubbelklicka på `index.html` — ES Modules kräver en server.

---

### Steg 3 — Spela! (inget mer krävs för lokalt spel)

Öppna `http://localhost:PORT` i din webbläsare och spela.

---

### Steg 4 — Sätt upp Supabase för global highscore

*(Valfritt — spelet fungerar utan detta)*

1. Gå till **https://supabase.com** och skapa ett gratis konto
2. Klicka **"New project"** — välj ett namn (ex: `cartel-globe`)
3. Vänta tills projektet är redo (~1 minut)
4. Gå till **Table Editor** → **New Table**
5. Namnge tabellen: `highscores`
6. Lägg till dessa kolumner:

| Kolumn | Typ | Default |
|--------|-----|---------|
| `id` | `int8` | (auto, primärnyckel) |
| `name` | `text` | |
| `score` | `int8` | `0` |
| `days` | `int4` | `100` |
| `rank` | `text` | |
| `created_at` | `timestamptz` | `now()` |

7. Klicka **Save**
8. Gå till **Settings** → **API**
9. Kopiera:
   - **Project URL** (ser ut som `https://xxxxx.supabase.co`)
   - **anon public** key (lång sträng)

10. Öppna `supabase.js` och ersätt:
```js
const SUPABASE_URL = 'DIN_SUPABASE_URL_HÄR';   // ← klistra in din URL
const SUPABASE_KEY = 'DIN_SUPABASE_ANON_KEY_HÄR'; // ← klistra in din key
```

11. Gå till **Authentication** → **Policies** på tabellen `highscores`
12. Lägg till dessa policies:
    - **SELECT**: `true` (alla kan läsa)
    - **INSERT**: `true` (alla kan lägga till)

---

### Steg 5 — Publicera på internet (gratis)

**Netlify (enklast)**
1. Gå till **https://netlify.com**
2. Dra hela mappen `cartel-globe/` till Netlify-dashboarden
3. Klart! Du får en URL som `https://cartel-globe-abc123.netlify.app`

**GitHub Pages**
1. Skapa ett repo på GitHub
2. Ladda upp alla filer
3. Gå till repo **Settings** → **Pages** → välj `main` branch
4. Din URL: `https://dittnamn.github.io/cartel-globe`

**Vercel**
```bash
npm i -g vercel
cd cartel-globe
vercel
```

---

## 🎮 Hur man spelar

| Handling | Hur |
|----------|-----|
| Resa | Klicka på en stad på kartan → välj transport → tryck AVGÅ |
| Köpa | Klicka på en substans i STAD-fliken → tryck KÖP |
| Sälja | Gå till LAGER-fliken → tryck SÄLJ, eller KÖP-knappen i STAD |
| Banken | BANK-fliken — sätt in, ta ut, betala skuld |
| Uppgraderingar | UPPGR.-fliken |

### Tips
- 💰 **Skulden ökar 10% var 7:e dag** — betala av den snabbt
- 📡 **Rykten** kan vara sanna eller falska. Köp Underrättelsetjänst för garanterade tips
- 🔥 **Marknad-fliken** visar var du tjänar mest just nu
- 🌡 **Heat** ökar vid poliskontakter — håll den låg
- 🏦 **Banken** är säker — pengar i banken beslagtas aldrig

### Transportjämförelse
| Transport | Dagar | Risk | Lager | Kostnad |
|-----------|-------|------|-------|---------|
| Flyg | 1 | Hög | 60kg | Medel |
| Fraktbåt | 5–12 | Låg | 2000kg | Låg |
| Lastbil | 2–4 | Medel | 300kg | Medel |
| Privatjet* | 1 | Mycket låg | 80kg | Hög |
| Yacht* | 3–8 | Mycket låg | 400kg | Hög |
| Drönarfrakt* | 1 | Negligerbar | 20kg | Mycket hög |

*Låses upp via uppgraderingar

---

## 🏆 Titlar

| Netto | Titel |
|-------|-------|
| > $500 000 | 👑 KARTELLKUNG |
| > $200 000 | 🔱 BOSS |
| > $100 000 | 💰 PROFESSIONELL |
| > $40 000 | 🎯 HANDLARE |
| > $10 000 | 😬 AMATÖR |
| < $10 000 | 💀 RUINERAD |

---

## 🔧 Anpassa spelet

Vill du tweaka spelet? Allt data finns i `data.js`:
- Lägg till städer i `CITIES`-arrayen
- Ändra substanspriser i `DRUGS`
- Justera regionala prismultiplikatorer i `REGION_MULTS`
- Lägg till uppgraderingar i `UPGRADES`

---

Byggt med Leaflet.js, Chart.js och vanilla JS. Inga byggverktyg behövs.
