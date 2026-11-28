// NusaStat's figures: Indonesia, 2024 unless a year is stated.
// Every number below was read from a public source on 28 November 2026:
// the World Bank's World Development Indicators, Statistics Indonesia (BPS)
// and the 2024 provincial estimates those bodies publish. Nothing here is
// invented, rounded beyond the source's own rounding, or projected.

export const COUNTRY = {
  name: 'Indonesia',
  capital: 'Jakarta',
  areaKm2: 1904569,
  islands: 17508,
  provinces: 38,
  checkedOn: '28 November 2026',
};

export const HEADLINE = [
  { label: 'Population', value: '283.5M', note: '2024, World Bank · 4th largest in the world' },
  { label: 'GDP', value: '$1.40T', note: '2024, nominal · 16th largest economy' },
  { label: 'GDP per capita', value: '$4,925', note: '2024, nominal · $16,542 at PPP' },
  { label: 'GDP growth', value: '5.03%', note: '2024 year on year · above 5% for a third straight year' },
];

export const AT_A_GLANCE = [
  { label: 'Land area', value: '1,904,569 km²', note: '14th largest country · 4.85% water' },
  { label: 'Islands', value: '17,508', note: 'the largest archipelago on Earth' },
  { label: 'Provinces', value: '38', note: 'from Aceh to South Papua' },
  { label: 'Capital', value: 'Jakarta', note: 'on Java, home to about 56% of Indonesians' },
  { label: 'Urban share', value: '58.8%', note: 'of the population, 2024' },
  { label: 'Life expectancy', value: '71.3 years', note: '2024, World Bank' },
  { label: 'Poverty rate', value: '8.6%', note: 'BPS, 2024 · down from 9.4% in 2023' },
  { label: 'Human Development Index', value: '0.713', note: '2022 · high human development' },
];

// Population by age group, 2024 (World Bank). The three shares add to 100%.
export const AGE_GROUPS = [
  { label: 'Ages 0–14', share: 24.6 },
  { label: 'Ages 15–64', share: 68.1 },
  { label: 'Ages 65+', share: 7.3 },
];

export const POPULATION = {
  total: 283487931,
  growthPct: 0.81,
  densityPerKm2: 148.6,
  urbanPct: 58.8,
  fertility: 2.1,
};

// Largest provinces by population, mid-2024 estimates (BPS, via the
// provincial table). Share is of the national total; density is people/km².
export const PROVINCES = [
  { name: 'West Java', capital: 'Bandung', population: 50345200, share: 17.6, density: 1359 },
  { name: 'East Java', capital: 'Surabaya', population: 41814500, share: 14.6, density: 870 },
  { name: 'Central Java', capital: 'Semarang', population: 37892300, share: 13.3, density: 1104 },
  { name: 'North Sumatra', capital: 'Medan', population: 15588500, share: 5.5, density: 215 },
  { name: 'Banten', capital: 'Serang', population: 12431400, share: 4.4, density: 1329 },
  { name: 'Jakarta', capital: 'Jakarta', population: 10684900, share: 3.8, density: 16165 },
  { name: 'South Sulawesi', capital: 'Makassar', population: 9463400, share: 3.3, density: 202 },
  { name: 'Lampung', capital: 'Bandar Lampung', population: 9419600, share: 3.3, density: 272 },
  { name: 'South Sumatra', capital: 'Palembang', population: 8837300, share: 3.1, density: 102 },
  { name: 'Riau', capital: 'Pekanbaru', population: 6728100, share: 2.4, density: 75 },
  { name: 'West Sumatra', capital: 'Padang', population: 5836200, share: 2.0, density: 139 },
  { name: 'West Kalimantan', capital: 'Pontianak', population: 5695500, share: 2.0, density: 39 },
];

export const ECONOMY = {
  gdpUsd: 1.4e12,
  gdpPerCapitaUsd: 4925,
  gdpPppUsd: 4.658e12,
  gdpPppPerCapitaUsd: 16542,
  gniPerCapitaUsd: 4910,
  growthPct: 5.03,
  inflationPct: 1.57,
  exportsPctGdp: 22.2,
  importsPctGdp: 20.4,
  fdiUsd: 24.2e9,
};

// Annual real GDP growth, % (BPS / World Bank).
export const GDP_GROWTH = [
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.69 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

// Annual consumer-price inflation, % (BPS).
export const INFLATION = [
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Open unemployment rate, % (BPS).
export const UNEMPLOYMENT = [
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
];

// Broad shares of GDP by sector (2018, the latest split published in this
// form). Labelled with its year on every page that shows it.
export const SECTORS = [
  { label: 'Services', share: 43.4 },
  { label: 'Industry', share: 39.7 },
  { label: 'Agriculture, forestry & fishing', share: 12.8 },
  { label: 'Net taxes on products', share: 4.1 },
];

export const PEOPLE = {
  lifeExpectancy: 71.3,
  povertyPct: 8.6,
  poverty2023Pct: 9.4,
  unemploymentPct: 4.91,
  labourForceM: 149.38,
  participationPct: 69.3,
  hdi: 0.713,
};

export const SOURCES = [
  'World Bank, World Development Indicators — population, GDP, GDP per capita, growth, life expectancy, trade shares (2024).',
  'Statistics Indonesia (BPS) — open unemployment rate, inflation, poverty rate, labour force (Sakernas, February & August 2024).',
  'BPS provincial estimates, mid-2024 — populations of the 38 provinces, via the provincial table.',
  'All figures were read and checked on 28 November 2026. Where two official series differ, the page names the source it follows.',
];
