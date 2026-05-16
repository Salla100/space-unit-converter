// Space Unit Converter — all unit definitions, conversion factors, reference data

const UNIT_CATEGORIES = {
  distance: {
    label: 'Distance',
    icon: '📏',
    baseUnit: 'm',
    units: [
      { id: 'm',   symbol: 'm',   name: 'Metre',             factor: 1 },
      { id: 'km',  symbol: 'km',  name: 'Kilometre',         factor: 1e3 },
      { id: 'au',  symbol: 'AU',  name: 'Astronomical Unit', factor: 1.495978707e11 },
      { id: 'ls',  symbol: 'ls',  name: 'Light-second',      factor: 2.99792458e8 },
      { id: 'lm',  symbol: 'lm',  name: 'Light-minute',      factor: 1.798754748e10 },
      { id: 'lh',  symbol: 'lh',  name: 'Light-hour',        factor: 1.0792528488e12 },
      { id: 'ly',  symbol: 'ly',  name: 'Light-year',        factor: 9.4607304725808e15 },
      { id: 'pc',  symbol: 'pc',  name: 'Parsec',            factor: 3.085677581491e16 },
      { id: 'kpc', symbol: 'kpc', name: 'Kiloparsec',        factor: 3.085677581491e19 },
      { id: 'mpc', symbol: 'Mpc', name: 'Megaparsec',        factor: 3.085677581491e22 },
    ],
  },

  velocity: {
    label: 'Velocity',
    icon: '🚀',
    baseUnit: 'm/s',
    units: [
      { id: 'ms',   symbol: 'm/s',  name: 'Metres per second',     factor: 1 },
      { id: 'kms',  symbol: 'km/s', name: 'Kilometres per second', factor: 1e3 },
      { id: 'kmh',  symbol: 'km/h', name: 'Kilometres per hour',   factor: 1 / 3.6 },
      { id: 'mach', symbol: 'Mach', name: 'Mach (sea level)',       factor: 343 },
      { id: 'pctc', symbol: '% c',  name: '% speed of light',      factor: 2.99792458e6 },
      { id: 'c',    symbol: 'c',    name: 'Speed of light',         factor: 2.99792458e8 },
    ],
  },

  time: {
    label: 'Time',
    icon: '⏱',
    baseUnit: 's',
    units: [
      { id: 's',      symbol: 's',       name: 'Second',        factor: 1 },
      { id: 'min',    symbol: 'min',     name: 'Minute',        factor: 60 },
      { id: 'hr',     symbol: 'h',       name: 'Hour',          factor: 3600 },
      { id: 'day',    symbol: 'day',     name: 'Earth Day',     factor: 86400 },
      { id: 'sol',    symbol: 'sol',     name: 'Mars Sol',      factor: 88775.244 },
      { id: 'yr',     symbol: 'yr',      name: 'Earth Year',    factor: 3.15576e7 },
      { id: 'marsyr', symbol: 'Mars yr', name: 'Mars Year',     factor: 5.93568e7 },
      { id: 'jupyr',  symbol: 'Jup yr',  name: 'Jupiter Year',  factor: 3.74355e8 },
      { id: 'satyr',  symbol: 'Sat yr',  name: 'Saturn Year',   factor: 9.29613e8 },
    ],
  },

  mass: {
    label: 'Mass',
    icon: '⚖️',
    baseUnit: 'kg',
    units: [
      { id: 'kg',    symbol: 'kg',  name: 'Kilogram',      factor: 1 },
      { id: 'tonne', symbol: 't',   name: 'Tonne',         factor: 1e3 },
      { id: 'moon',  symbol: 'M☽',  name: 'Lunar Mass',    factor: 7.342e22 },
      { id: 'earth', symbol: 'M⊕',  name: 'Earth Mass',    factor: 5.9722e24 },
      { id: 'jup',   symbol: 'MJ',  name: 'Jupiter Mass',  factor: 1.898e27 },
      { id: 'sun',   symbol: 'M☉',  name: 'Solar Mass',    factor: 1.989e30 },
    ],
  },

  temperature: {
    label: 'Temperature',
    icon: '🌡️',
    isSpecial: true,
    units: [
      { id: 'k', symbol: 'K',  name: 'Kelvin' },
      { id: 'c', symbol: '°C', name: 'Celsius' },
      { id: 'f', symbol: '°F', name: 'Fahrenheit' },
    ],
    toKelvin: {
      k: v => v,
      c: v => v + 273.15,
      f: v => (v - 32) * 5 / 9 + 273.15,
    },
    fromKelvin: {
      k: v => v,
      c: v => v - 273.15,
      f: v => (v - 273.15) * 9 / 5 + 32,
    },
    references: [
      { label: 'Absolute zero',                kelvin: 0 },
      { label: 'Cosmic Microwave Background',  kelvin: 2.725 },
      { label: 'Liquid nitrogen (bp)',          kelvin: 77.36 },
      { label: 'Ice point (water freezes)',     kelvin: 273.15 },
      { label: 'Earth mean surface temp',       kelvin: 288.15 },
      { label: 'Water boiling point',           kelvin: 373.15 },
      { label: 'Venus surface',                 kelvin: 737 },
      { label: 'Surface of the Sun',            kelvin: 5778 },
      { label: 'Solar corona',                  kelvin: 1e6 },
    ],
  },

  angular: {
    label: 'Angular',
    icon: '📐',
    baseUnit: 'rad',
    units: [
      { id: 'deg',  symbol: '°',    name: 'Degrees',          factor: Math.PI / 180 },
      { id: 'arcm', symbol: '\'',   name: 'Arcminutes',       factor: Math.PI / 10800 },
      { id: 'arcs', symbol: '"',    name: 'Arcseconds',       factor: Math.PI / 648000 },
      { id: 'mas',  symbol: 'mas',  name: 'Milliarcseconds',  factor: Math.PI / 6.48e8 },
      { id: 'rad',  symbol: 'rad',  name: 'Radians',          factor: 1 },
    ],
  },
};

const PLANETS_DATA = [
  { name: 'Mercury', symbol: '☿', min: 0.307,  mean: 0.387,  max: 0.467,  lightMin: 3.2,   color: '#b5b5b5' },
  { name: 'Venus',   symbol: '♀', min: 0.718,  mean: 0.723,  max: 0.728,  lightMin: 6.0,   color: '#e8cda0' },
  { name: 'Earth',   symbol: '⊕', min: 0.983,  mean: 1.000,  max: 1.017,  lightMin: 8.317, color: '#4a9eff' },
  { name: 'Mars',    symbol: '♂', min: 1.381,  mean: 1.524,  max: 1.666,  lightMin: 12.7,  color: '#c1440e' },
  { name: 'Jupiter', symbol: '♃', min: 4.951,  mean: 5.203,  max: 5.455,  lightMin: 43.3,  color: '#c88b3a' },
  { name: 'Saturn',  symbol: '♄', min: 9.041,  mean: 9.537,  max: 10.086, lightMin: 79.3,  color: '#e4d191' },
  { name: 'Uranus',  symbol: '♅', min: 18.375, mean: 19.191, max: 20.083, lightMin: 159.2, color: '#7de8e8' },
  { name: 'Neptune', symbol: '♆', min: 29.811, mean: 30.069, max: 30.327, lightMin: 250.5, color: '#3f54ba' },
];

const CONSTANTS_DATA = [
  { symbol: 'c',   name: 'Speed of light in vacuum',   value: '299,792,458 m/s' },
  { symbol: 'G',   name: 'Gravitational constant',      value: '6.674 × 10⁻¹¹ m³ kg⁻¹ s⁻²' },
  { symbol: 'AU',  name: 'Astronomical Unit',           value: '149,597,870.7 km' },
  { symbol: 'pc',  name: 'Parsec',                      value: '30.857 × 10¹² km  ≈  3.26 ly' },
  { symbol: 'M☉',  name: 'Solar Mass',                  value: '1.989 × 10³⁰ kg' },
  { symbol: 'M⊕',  name: 'Earth Mass',                  value: '5.972 × 10²⁴ kg' },
  { symbol: 'R⊕',  name: 'Earth Radius (mean)',         value: '6,371 km' },
  { symbol: 'R☉',  name: 'Solar Radius',                value: '695,700 km' },
  { symbol: 'ly',  name: 'Light-year',                  value: '9.461 × 10¹² km' },
  { symbol: 'H₀',  name: 'Hubble constant',             value: '67.4 km/s/Mpc' },
];
