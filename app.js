// Space Unit Converter — main application logic

(function () {
  'use strict';

  // ─── State ──────────────────────────────────────────────────────────────────
  let currentCategory = 'distance';
  let currentUnitId   = 'au';
  let currentValue    = 1;

  // ─── Number formatting ───────────────────────────────────────────────────────

  const SUPERSCRIPTS = { '0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻','+':'' };

  function toSup(str) {
    return String(str).replace(/[0-9\-+]/g, c => SUPERSCRIPTS[c] ?? c);
  }

  // Returns an HTML string using × 10^n notation
  function sciHtml(n, sigFigs = 5) {
    if (n === 0) return '0';
    const sign    = n < 0 ? '−' : '';
    const abs     = Math.abs(n);
    const exp     = Math.floor(Math.log10(abs));
    const mantissa= abs / Math.pow(10, exp);
    const mStr    = parseFloat(mantissa.toPrecision(sigFigs)).toString();
    if (exp === 0) return sign + mStr;
    return `${sign}${mStr} × 10<sup>${toSup(exp)}</sup>`;
  }

  // Main number formatter: normal for mid-range, scientific otherwise
  function fmt(n, sigFigs = 6) {
    if (!isFinite(n)) return '—';
    if (n === 0) return '0';
    const abs = Math.abs(n);
    if (abs >= 0.0001 && abs < 1e7) {
      // Standard notation, trimmed
      const s = parseFloat(n.toPrecision(sigFigs));
      return s.toLocaleString('en-US', { maximumSignificantDigits: sigFigs });
    }
    return sciHtml(n, sigFigs);
  }

  // Plain (no HTML) version for clipboard
  function fmtPlain(n, sigFigs = 6) {
    if (!isFinite(n)) return '—';
    if (n === 0) return '0';
    const abs = Math.abs(n);
    if (abs >= 0.0001 && abs < 1e7) {
      const s = parseFloat(n.toPrecision(sigFigs));
      return s.toLocaleString('en-US', { maximumSignificantDigits: sigFigs });
    }
    const sign  = n < 0 ? '-' : '';
    const exp   = Math.floor(Math.log10(Math.abs(n)));
    const mant  = n / Math.pow(10, exp);
    return `${sign}${parseFloat(mant.toPrecision(sigFigs))}e${exp}`;
  }

  // ─── Conversion helpers ──────────────────────────────────────────────────────

  function toBase(value, unitId, cat) {
    const catData = UNIT_CATEGORIES[cat];
    if (catData.isSpecial) return catData.toKelvin[unitId](value);
    const unit = catData.units.find(u => u.id === unitId);
    return unit ? value * unit.factor : NaN;
  }

  function fromBase(baseValue, unitId, cat) {
    const catData = UNIT_CATEGORIES[cat];
    if (catData.isSpecial) return catData.fromKelvin[unitId](baseValue);
    const unit = catData.units.find(u => u.id === unitId);
    return unit ? baseValue / unit.factor : NaN;
  }

  // ─── Context facts ───────────────────────────────────────────────────────────

  function formatDuration(seconds) {
    if (seconds < 60) return `${fmt(seconds, 4)} s`;
    if (seconds < 3600) return `${fmt(seconds / 60, 4)} min`;
    if (seconds < 86400) return `${fmt(seconds / 3600, 4)} h`;
    if (seconds < 3.15576e7) return `${fmt(seconds / 86400, 4)} days`;
    return `${fmt(seconds / 3.15576e7, 4)} yr`;
  }

  function getContextFacts(baseValue, cat) {
    const facts = [];

    if (cat === 'distance') {
      const earthMoon = 3.844e8;         // m
      const earthSun  = 1.495978707e11;  // m
      const proxCen   = 4.0114e16;       // m  (4.243 ly)
      const c         = 2.99792458e8;    // m/s
      const lightTime = baseValue / c;   // seconds

      if (baseValue > 0) {
        const moonRatio = baseValue / earthMoon;
        if (moonRatio >= 0.001 && moonRatio < 1e6) {
          facts.push(`${fmt(moonRatio, 4)} × the Earth–Moon distance (384,400 km)`);
        }
        const auRatio = baseValue / earthSun;
        if (auRatio >= 0.001 && auRatio < 1e6) {
          facts.push(`${fmt(auRatio, 5)} AU from the Sun`);
        }
        if (lightTime >= 0.001) {
          facts.push(`Light takes <strong>${formatDuration(lightTime)}</strong> to travel this far`);
        }
        const pcRatio = baseValue / 3.085677581491e16;
        if (pcRatio >= 0.001 && pcRatio < 500) {
          facts.push(`${fmt(pcRatio, 4)} parsecs — ${fmt(pcRatio * 3.2616, 4)} light-years`);
        }
        const proxRatio = baseValue / proxCen;
        if (proxRatio >= 0.01 && proxRatio < 1000) {
          facts.push(`${fmt(proxRatio, 4)} × the distance to Proxima Centauri (4.24 ly)`);
        }
      }
    }

    else if (cat === 'velocity') {
      const c        = 2.99792458e8;
      const iss      = 7660;
      const escEarth = 11186;
      const sound    = 343;
      const earthMoon = 3.844e8;
      const au       = 1.495978707e11;

      if (baseValue > 0) {
        const pctC = (baseValue / c) * 100;
        if (pctC < 100) facts.push(`${fmt(pctC, 4)}% of the speed of light`);
        if (pctC >= 100) facts.push(`Faster than light (relativistic regime)`);

        const machRatio = baseValue / sound;
        if (machRatio < 1e6) facts.push(`Mach ${fmt(machRatio, 4)} (speed of sound at sea level = 343 m/s)`);

        const issRatio = baseValue / iss;
        if (issRatio >= 0.001 && issRatio < 1000) {
          facts.push(`${fmt(issRatio, 4)} × the ISS orbital speed (7.66 km/s)`);
        }

        if (baseValue > 0) {
          const moonSecs = earthMoon / baseValue;
          if (moonSecs > 0.1 && moonSecs < 3.15576e9) {
            facts.push(`At this speed: reach the Moon in <strong>${formatDuration(moonSecs)}</strong>`);
          }
          const auSecs = au / baseValue;
          if (auSecs > 0.1 && auSecs < 3.15576e11) {
            facts.push(`At this speed: cross 1 AU in <strong>${formatDuration(auSecs)}</strong>`);
          }
        }
      }
    }

    else if (cat === 'time') {
      const ageUniverse = 4.35456e17; // s  (13.8 Gy)
      const ageSolar    = 1.457e17;   // s  (4.6 Gy)
      const issOrbit    = 5561;       // s
      const earthYear   = 3.15576e7;

      if (baseValue > 0) {
        const issOrbits = baseValue / issOrbit;
        if (issOrbits >= 0.01 && issOrbits < 1e8) {
          facts.push(`${fmt(issOrbits, 4)} ISS orbital periods (92.7 min each)`);
        }
        const lightDist = baseValue * 2.99792458e8;
        if (lightDist > 0) {
          facts.push(`Light travels <strong>${fmt(lightDist / 1000, 5)} km</strong> in this time`);
        }
        const pctAge = (baseValue / ageUniverse) * 100;
        if (pctAge >= 0.0001 && pctAge <= 200) {
          facts.push(`${fmt(pctAge, 4)}% of the age of the Universe (13.8 Gy)`);
        }
        const solarPct = (baseValue / ageSolar) * 100;
        if (solarPct >= 0.0001 && solarPct < 200) {
          facts.push(`${fmt(solarPct, 4)}% of the age of the Solar System (4.6 Gy)`);
        }
      }
    }

    else if (cat === 'mass') {
      const earthMass = 5.9722e24;
      const sunMass   = 1.989e30;
      const moonMass  = 7.342e22;
      const human     = 70;

      if (baseValue > 0) {
        const earthRatio = baseValue / earthMass;
        if (earthRatio >= 1e-10 && earthRatio < 1e6) {
          facts.push(`${fmt(earthRatio, 4)} Earth masses`);
        }
        const moonRatio = baseValue / moonMass;
        if (moonRatio >= 1e-8 && moonRatio < 1e7) {
          facts.push(`${fmt(moonRatio, 4)} Moon masses`);
        }
        const sunRatio = baseValue / sunMass;
        if (sunRatio >= 1e-15 && sunRatio < 500) {
          facts.push(`${fmt(sunRatio, 4)} Solar masses`);
        }
        const humanRatio = baseValue / human;
        if (humanRatio >= 0.001 && humanRatio < 1e18) {
          facts.push(`Mass of ${fmt(humanRatio, 4)} average humans (70 kg each)`);
        }
      }
    }

    else if (cat === 'temperature') {
      const kelvin = baseValue;
      if (isFinite(kelvin)) {
        if (kelvin < 0) {
          facts.push('Below absolute zero — not physically possible');
        } else {
          const refs = UNIT_CATEGORIES.temperature.references;
          // Find nearest reference below and above
          const below = [...refs].reverse().find(r => r.kelvin <= kelvin);
          const above = refs.find(r => r.kelvin > kelvin);
          if (below) facts.push(`Above: <strong>${below.label}</strong> (${fmt(below.kelvin, 5)} K)`);
          if (above) facts.push(`Below: <strong>${above.label}</strong> (${fmt(above.kelvin, 5)} K)`);
          if (kelvin > 0 && kelvin < 5) facts.push('Very close to the Cosmic Microwave Background temperature (2.725 K)');
          if (Math.abs(kelvin - 5778) < 500) facts.push('Near the surface temperature of the Sun (5,778 K)');
        }
      }
    }

    else if (cat === 'angular') {
      const rad = baseValue;
      if (rad > 0 && isFinite(rad)) {
        const deg  = rad * 180 / Math.PI;
        const arcs = rad * 648000 / Math.PI;
        if (deg >= 0.001 && deg < 360) {
          facts.push(`${fmt(deg, 5)}° — equivalent to ${fmt(arcs, 5)} arcseconds`);
        }
        // Sun/Moon apparent size ≈ 0.5° = 1800 arcsec
        const sunMoon = 0.5 * Math.PI / 180;
        const ratio = rad / sunMoon;
        if (ratio >= 0.001 && ratio < 1000) {
          facts.push(`${fmt(ratio, 4)} × the apparent diameter of the Sun/Moon (≈ 0.5°)`);
        }
        // Hubble resolution ≈ 0.05 arcsec
        const hubble = 0.05 * Math.PI / 648000;
        if (rad < hubble * 10 && rad > 0) {
          facts.push('Smaller than the Hubble Space Telescope\'s resolution (~0.05″)');
        }
      }
    }

    return facts;
  }

  // ─── Rendering ───────────────────────────────────────────────────────────────

  function renderUnitSelect(cat) {
    const select = document.getElementById('unit-select');
    const catData = UNIT_CATEGORIES[cat];
    select.innerHTML = catData.units
      .map(u => `<option value="${u.id}" ${u.id === currentUnitId ? 'selected' : ''}>${u.name} (${u.symbol})</option>`)
      .join('');
  }

  function renderResults() {
    const cat     = currentCategory;
    const catData = UNIT_CATEGORIES[cat];
    const results = document.getElementById('results');
    const ctxCard = document.getElementById('context-card');
    const ctxText = document.getElementById('context-text');

    if (!catData || catData.isPlanets) { results.innerHTML = ''; return; }

    const baseValue = toBase(currentValue, currentUnitId, cat);
    const rows = catData.units.map(u => {
      const converted = fromBase(baseValue, u.id, cat);
      const isCurrent = u.id === currentUnitId;
      return { u, converted, isCurrent };
    });

    results.innerHTML = rows.map(({ u, converted, isCurrent }) => `
      <div class="result-row ${isCurrent ? 'current' : ''}" data-unit="${u.id}">
        <span class="result-value">${fmt(converted)}</span>
        <span class="result-unit">${u.symbol}</span>
        <button class="copy-btn" data-value="${fmtPlain(converted)}" data-unit="${u.symbol}" aria-label="Copy ${u.name} value" title="Copy">⎘</button>
      </div>
    `).join('');

    // Context facts
    const facts = getContextFacts(baseValue, cat);
    if (facts.length > 0) {
      ctxText.innerHTML = '<ul>' + facts.map(f => `<li>${f}</li>`).join('') + '</ul>';
      ctxCard.classList.remove('hidden');
    } else {
      ctxCard.classList.add('hidden');
    }
  }

  function renderTempRefs(cat) {
    const tempRefs    = document.getElementById('temp-refs');
    const tempRefList = document.getElementById('temp-ref-list');
    if (cat !== 'temperature') { tempRefs.classList.add('hidden'); return; }

    tempRefs.classList.remove('hidden');
    const catData = UNIT_CATEGORIES.temperature;
    tempRefList.innerHTML = catData.references.map(r => {
      const displayValue = catData.fromKelvin[currentUnitId](r.kelvin);
      return `<button class="temp-ref-item" data-kelvin="${r.kelvin}" title="${r.label}">${r.label.split(' ').slice(0,2).join(' ')} (${fmt(displayValue, 4)} ${catData.units.find(u => u.id === currentUnitId).symbol})</button>`;
    }).join('');
  }

  function renderAngularCalc(cat) {
    const calc = document.getElementById('angular-calc');
    if (cat === 'angular') calc.classList.remove('hidden');
    else calc.classList.add('hidden');
  }

  function renderConverterPanel(cat) {
    const panel   = document.getElementById('converter-panel');
    const planets = document.getElementById('planets-panel');

    if (cat === 'planets') {
      panel.classList.add('hidden');
      planets.classList.remove('hidden');
    } else {
      panel.classList.remove('hidden');
      planets.classList.add('hidden');
      renderUnitSelect(cat);
      renderTempRefs(cat);
      renderAngularCalc(cat);
      renderResults();
    }
  }

  function renderPlanets() {
    const tbody = document.getElementById('planets-tbody');
    tbody.innerHTML = PLANETS_DATA.map(p => {
      const auToKm = 1.495978707e8;  // km per AU
      const km = (p.mean * auToKm).toLocaleString('en-US', { maximumFractionDigits: 0 });

      const lightStr = p.lightMin < 60
        ? `${p.lightMin.toFixed(1)} min`
        : `${Math.floor(p.lightMin / 60)}h ${Math.round(p.lightMin % 60)}m`;

      return `<tr>
        <td>
          <div class="planet-name-cell">
            <span class="planet-dot" style="background:${p.color}"></span>
            <span class="planet-name">${p.symbol} ${p.name}</span>
          </div>
        </td>
        <td>${p.min}</td>
        <td>${p.mean}</td>
        <td>${p.max}</td>
        <td class="td-light">${lightStr}</td>
        <td>${km} km</td>
      </tr>`;
    }).join('');

    // Scale bars (log scale)
    const container = document.getElementById('scale-bar-container');
    const logMin = Math.log10(PLANETS_DATA[0].mean);
    const logMax = Math.log10(PLANETS_DATA[PLANETS_DATA.length - 1].mean);
    container.innerHTML = PLANETS_DATA.map(p => {
      const pct = ((Math.log10(p.mean) - logMin) / (logMax - logMin)) * 95 + 2;
      return `<div class="scale-bar-row">
        <span class="scale-bar-label">${p.symbol} ${p.name}</span>
        <div class="scale-bar-track">
          <div class="scale-bar-fill" style="width:${pct.toFixed(1)}%;background:${p.color}"></div>
        </div>
        <span class="scale-bar-au">${p.mean} AU</span>
      </div>`;
    }).join('');
  }

  function renderConstants() {
    const grid = document.getElementById('constants-grid');
    grid.innerHTML = CONSTANTS_DATA.map(c => `
      <div class="constant-item">
        <div class="constant-symbol">${c.symbol}</div>
        <div class="constant-name">${c.name}</div>
        <div class="constant-value">${c.value}</div>
      </div>
    `).join('');
  }

  // ─── Angular diameter calculator ─────────────────────────────────────────────

  function calcAngularDiameter() {
    const sizeInput    = document.getElementById('angobj-size');
    const sizeUnitEl   = document.getElementById('angobj-unit');
    const distInput    = document.getElementById('angobj-dist');
    const distUnitEl   = document.getElementById('angobj-dist-unit');
    const resultEl     = document.getElementById('angular-result');

    const size = parseFloat(sizeInput.value) * parseFloat(sizeUnitEl.value);  // metres
    const dist = parseFloat(distInput.value) * parseFloat(distUnitEl.value);  // metres

    if (!size || !dist || size <= 0 || dist <= 0) {
      resultEl.classList.add('hidden');
      return;
    }

    const thetaRad  = 2 * Math.atan(size / (2 * dist));
    const thetaDeg  = thetaRad * 180 / Math.PI;
    const thetaArcm = thetaDeg * 60;
    const thetaArcs = thetaDeg * 3600;
    const thetaMas  = thetaArcs * 1000;

    resultEl.classList.remove('hidden');
    resultEl.innerHTML = `
      <strong>Apparent angular diameter:</strong><br>
      ${fmt(thetaDeg, 5)}°  &nbsp;=&nbsp;
      ${fmt(thetaArcm, 5)}′ (arcmin)  &nbsp;=&nbsp;
      ${fmt(thetaArcs, 5)}″ (arcsec)  &nbsp;=&nbsp;
      ${fmt(thetaMas, 5)} mas  &nbsp;=&nbsp;
      ${fmt(thetaRad, 5)} rad
    `;
  }

  // ─── Copy to clipboard ───────────────────────────────────────────────────────

  function handleCopy(btn) {
    const val  = btn.dataset.value;
    const unit = btn.dataset.unit;
    navigator.clipboard.writeText(`${val} ${unit}`).then(() => {
      btn.textContent = '✓';
      btn.classList.add('copied');
      setTimeout(() => { btn.textContent = '⎘'; btn.classList.remove('copied'); }, 1500);
    });
  }

  // ─── Event listeners ─────────────────────────────────────────────────────────

  function initEvents() {
    // Tab switching
    document.querySelectorAll('.tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach(t => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');

        currentCategory = tab.dataset.category;

        if (currentCategory !== 'planets') {
          const catData = UNIT_CATEGORIES[currentCategory];
          currentUnitId = catData.units[0].id;
          const valInput = document.getElementById('value-input');
          if (currentCategory === 'temperature') {
            currentValue = UNIT_CATEGORIES.temperature.toKelvin.k(288.15); // Earth mean in K
            valInput.value = 288.15;
            currentUnitId = 'k';
          } else {
            currentValue = 1;
            valInput.value = 1;
          }
        }

        renderConverterPanel(currentCategory);
      });
    });

    // Value input
    document.getElementById('value-input').addEventListener('input', e => {
      currentValue = parseFloat(e.target.value);
      if (!isNaN(currentValue)) {
        renderResults();
        if (currentCategory === 'temperature') renderTempRefs(currentCategory);
      }
    });

    // Unit select
    document.getElementById('unit-select').addEventListener('change', e => {
      const newUnitId = e.target.value;
      // Convert current displayed value to base, then to new unit, keep same base
      const baseVal = toBase(currentValue, currentUnitId, currentCategory);
      currentUnitId = newUnitId;
      currentValue  = fromBase(baseVal, currentUnitId, currentCategory);
      document.getElementById('value-input').value = fmtPlain(currentValue, 6);
      renderResults();
      if (currentCategory === 'temperature') renderTempRefs(currentCategory);
    });

    // Copy buttons (delegated)
    document.getElementById('results').addEventListener('click', e => {
      const btn = e.target.closest('.copy-btn');
      if (btn) handleCopy(btn);
    });

    // Temperature reference buttons
    document.getElementById('temp-ref-list').addEventListener('click', e => {
      const btn = e.target.closest('.temp-ref-item');
      if (!btn) return;
      const kelvin = parseFloat(btn.dataset.kelvin);
      const converted = UNIT_CATEGORIES.temperature.fromKelvin[currentUnitId](kelvin);
      currentValue = converted;
      document.getElementById('value-input').value = fmtPlain(converted, 6);
      renderResults();
      renderTempRefs(currentCategory);
    });

    // Angular diameter calculator
    ['angobj-size', 'angobj-dist', 'angobj-unit', 'angobj-dist-unit'].forEach(id => {
      document.getElementById(id).addEventListener('input', calcAngularDiameter);
    });
  }

  // ─── Starfield canvas ────────────────────────────────────────────────────────

  function initStars() {
    const canvas = document.getElementById('stars');
    const ctx    = canvas.getContext('2d');
    let stars    = [];
    let W, H;

    function resize() {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = document.body.scrollHeight;
      createStars();
    }

    function createStars() {
      const count = Math.floor((W * H) / 6000);
      stars = Array.from({ length: count }, () => ({
        x:       Math.random() * W,
        y:       Math.random() * H,
        r:       Math.random() * 1.2 + 0.2,
        opacity: Math.random() * 0.7 + 0.1,
        speed:   Math.random() * 0.008 + 0.002,
        phase:   Math.random() * Math.PI * 2,
      }));
    }

    function draw(t) {
      ctx.clearRect(0, 0, W, H);
      stars.forEach(s => {
        const alpha = s.opacity * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232,234,240,${alpha.toFixed(3)})`;
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }

    window.addEventListener('resize', resize);
    resize();
    requestAnimationFrame(draw);
  }

  // ─── Init ────────────────────────────────────────────────────────────────────

  function init() {
    initStars();
    initEvents();
    renderConverterPanel(currentCategory);
    renderPlanets();
    renderConstants();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
