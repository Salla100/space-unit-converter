# Space Unit Converter

**Subdomain:** convert.svenamberg.com  
**Repo:** github.com/Salla100/space-unit-converter  
**Status:** 📋 Planned  
**Design:** See root CLAUDE.md for full design system

---

## What it does

A space-themed unit converter — not a generic one. Converts only units that are
actually meaningful in the context of space: distances, velocities, orbital periods,
masses, temperatures, radiation, and angular measures. Built for space students and
engineers who are tired of googling "AU in km" for the hundredth time.

---

## File Structure

```
space-unit-converter/
├── index.html
├── style.css
├── app.js           # converter logic, category switching, live calculation
├── data/
│   └── units.js     # all unit definitions, conversion factors, constants
└── CNAME            # contains: convert.svenamberg.com
```

---

## Conversion Categories

### 1. Distance
| Unit            | Symbol | Base value (m)             |
|-----------------|--------|----------------------------|
| Metre           | m      | 1                          |
| Kilometre       | km     | 1,000                      |
| Astronomical Unit| AU    | 1.496 × 10¹¹               |
| Light-second    | ls     | 2.998 × 10⁸                |
| Light-minute    | lm     | 1.799 × 10¹⁰               |
| Light-hour      | lh     | 1.079 × 10¹²               |
| Light-year      | ly     | 9.461 × 10¹⁵               |
| Parsec          | pc     | 3.086 × 10¹⁶               |
| Kiloparsec      | kpc    | 3.086 × 10¹⁹               |
| Megaparsec      | Mpc    | 3.086 × 10²²               |

### 2. Velocity
| Unit                     | Symbol  | m/s         |
|--------------------------|---------|-------------|
| m/s                      | m/s     | 1           |
| km/s                     | km/s    | 1,000       |
| km/h                     | km/h    | 0.2778      |
| Earth escape velocity    | v_esc⊕  | 11,186      |
| Moon escape velocity     | v_esc☽  | 2,380       |
| Mars escape velocity     | v_esc♂  | 5,027       |
| First cosmic velocity    | v₁      | 7,909       |
| Speed of light           | c       | 2.998 × 10⁸ |

### 3. Time / Orbital Period
| Unit            | Seconds              |
|-----------------|----------------------|
| Second          | 1                    |
| Minute          | 60                   |
| Hour            | 3,600                |
| Earth day       | 86,400               |
| Earth year      | 3.156 × 10⁷          |
| Mars year       | 5.936 × 10⁷          |
| Jupiter year    | 3.743 × 10⁸          |
| ISS orbital period | 5,560              |
| Lunar month     | 2.551 × 10⁶          |

### 4. Planet Distances from Sun
Reference card (not a converter — just a lookup table):

| Planet  | Min (AU) | Mean (AU) | Max (AU) | Light travel (mean) |
|---------|----------|-----------|----------|---------------------|
| Mercury | 0.307    | 0.387     | 0.467    | 3.2 min             |
| Venus   | 0.718    | 0.723     | 0.728    | 6.0 min             |
| Earth   | 0.983    | 1.000     | 1.017    | 8.3 min             |
| Mars    | 1.381    | 1.524     | 1.666    | 12.7 min            |
| Jupiter | 4.951    | 5.203     | 5.455    | 43.3 min            |
| Saturn  | 9.041    | 9.537     | 10.086   | 1h 19m              |
| Uranus  | 18.375   | 19.191    | 20.083   | 2h 39m              |
| Neptune | 29.811   | 30.069    | 30.327   | 4h 10m              |

### 5. Mass
| Unit           | kg                  |
|----------------|---------------------|
| kg             | 1                   |
| tonne          | 1,000               |
| Solar mass     | 1.989 × 10³⁰        |
| Earth mass     | 5.972 × 10²⁴        |
| Jupiter mass   | 1.898 × 10²⁷        |
| Lunar mass     | 7.342 × 10²²        |

### 6. Temperature
Standard temp converter but labelled for space context:
Kelvin ↔ Celsius ↔ Fahrenheit — with reference labels:
- 2.7 K = CMB (cosmic microwave background)
- 5,778 K = Solar surface
- 288 K = Earth mean surface

### 7. Angular Size
- Degrees ↔ Arcminutes ↔ Arcseconds ↔ Milliarcoseconds ↔ Radians
- Bonus: angular diameter calculator — enter object diameter + distance → apparent size

---

## UI Layout

```
┌──────────────────────────────────────────────────────────┐
│  ← svenamberg.com          🔭 Space Unit Converter       │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  [Distance] [Velocity] [Time] [Planets] [Mass] [Temp]   │
│             [Angular]                                    │
│                                                          │
│  ┌────────────────────────────────────────────────────┐  │
│  │                                                    │  │
│  │   1         [AU          ▼]                        │  │
│  │   ─────────────────────────────────                │  │
│  │   149,597,870.7    km                              │  │
│  │   499.0            light-seconds                   │  │
│  │   8.317            light-minutes                   │  │
│  │   0.00001581       light-years                     │  │
│  │   4.848 × 10⁻⁶     parsecs                        │  │
│  │                                                    │  │
│  └────────────────────────────────────────────────────┘  │
│                                                          │
│  ┌───────────────────────────────────────────────────┐   │
│  │  DID YOU KNOW                                     │   │
│  │  Light from the Sun takes 8 minutes 20 seconds    │   │
│  │  to reach Earth. At your converted distance,      │   │
│  │  it would take [X].                               │   │
│  └───────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────┘
```

---

## Key Features to Build

- [ ] Category tabs: Distance, Velocity, Time, Planets, Mass, Temperature, Angular
- [ ] Single input field — type a value, select a unit, all equivalents show instantly
- [ ] Scientific notation display for very large/small numbers (with toggle to show full number)
- [ ] Planets reference table (not a converter — a static data table)
- [ ] "Contextual fact" card below each result — e.g. "That's X times the Earth–Moon distance"
- [ ] Copy-to-clipboard button on each result row
- [ ] Angular diameter calculator (bonus tool within Angular tab)
- [ ] Reference constants panel (collapsible): G, c, AU, pc, solar/earth/moon masses
- [ ] Link back to svenamberg.com in nav
- [ ] Mobile-friendly layout — one column on small screens

---

## Deployment

```bash
git init && git add . && git commit -m "launch: space unit converter"
gh repo create space-unit-converter --public
git remote add origin https://github.com/Salla100/space-unit-converter.git
git push -u origin main
# GitHub repo Settings → Pages → Deploy from main branch
```

**CNAME file** (must exist in repo root):
```
convert.svenamberg.com
```

**Namecheap DNS:**
- Type: CNAME · Host: `convert` · Value: `salla100.github.io`

---

## Notes for Claude Code

- Pure HTML/CSS/JS — no framework, no dependencies
- Store all conversion factors in `data/units.js` as a clean data structure — not hardcoded in the UI
- Use JavaScript `BigInt` or formatted exponential notation for very large numbers
- Scientific notation display: prefer `1.496 × 10¹¹` (with superscript HTML) over `1.496e+11`
- Contextual facts should be tied to result values — calculate them dynamically, don't hardcode strings
- The Planets tab is a reference table, not a converter — render from a static array
- Keep it fast — all conversions happen client-side with zero network requests
