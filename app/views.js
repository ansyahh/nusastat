// The pages of NusaStat. Each page is a function returning an HTML string;
// charts are built by charts.js and spliced in as SVG markup, so the numbers
// on a chart and in its table always come from the same rows in data.js.

import { AGE_GROUPS, AT_A_GLANCE, COUNTRY, ECONOMY, GDP_GROWTH, HEADLINE, INFLATION, PEOPLE, POPULATION, PROVINCES, SECTORS, SOURCES, UNEMPLOYMENT } from './data.js';
import { barChart, lineChart } from './charts.js';

const PAGES = [
  { route: '#/', label: 'Overview' },
  { route: '#/population', label: 'Population' },
  { route: '#/economy', label: 'Economy' },
  { route: '#/people', label: 'People' },
  { route: '#/provinces', label: 'Provinces' },
];

function nav(active) {
  return `<nav class="nav">${PAGES.map((p) => `<a href="${p.route}"${p.route === active ? ' class="active" aria-current="page"' : ''}>${p.label}</a>`).join('')}</nav>`;
}

function kpi(item) {
  return `<div class="kpi"><div class="kpi-value">${item.value}</div><div class="kpi-label">${item.label}</div><div class="kpi-note">${item.note}</div></div>`;
}

function sourcesBlock() {
  return `<section class="sources"><h2>Sources &amp; method</h2><ul>${SOURCES.map((s) => `<li>${s}</li>`).join('')}</ul><p>Figures checked ${COUNTRY.checkedOn}. This site is an independent presentation of public statistics; it is not affiliated with BPS, the World Bank or the Government of Indonesia.</p></section>`;
}

function provinceRows(list) {
  return list.map((p, i) => `<tr><td>${i + 1}</td><td>${p.name}</td><td>${p.capital}</td><td class="num">${p.population.toLocaleString('en-US')}</td><td class="num">${p.share.toFixed(1)}%</td><td class="num">${p.density.toLocaleString('en-US')}</td></tr>`).join('');
}

export function overview() {
  const growthChart = lineChart(GDP_GROWTH, { suffix: '%', digits: 2 });
  const ageChart = barChart(AGE_GROUPS.map((g) => ({ label: g.label, value: g.share })), { suffix: '%' });
  return `
  <section class="hero"><p class="eyebrow">Indonesia · National statistics · 2024</p>
  <h1>Indonesia in numbers</h1>
  <p class="lede">One country, 283.5 million people, 17,508 islands and the world's 16th-largest economy — every figure on this site is a real one, read from the World Bank and Statistics Indonesia (BPS) and checked on ${COUNTRY.checkedOn}.</p></section>
  <section class="kpis">${HEADLINE.map(kpi).join('')}</section>
  <section class="grid2">
    <article class="card"><h2>Real GDP growth, 2020–2024</h2>
      <p class="card-note">Annual change in real GDP, %. The 2020 contraction was the pandemic year; growth has held above 5% every year since 2022.</p>
      ${growthChart.outerHTML}</article>
    <article class="card"><h2>Who lives here</h2>
      <p class="card-note">Share of the population by age group, 2024. Two in three Indonesians are of working age.</p>
      ${ageChart.outerHTML}</article>
  </section>
  <section class="card"><h2>At a glance</h2>
    <dl class="facts">${AT_A_GLANCE.map((f) => `<div><dt>${f.label}</dt><dd>${f.value}</dd><dd class="fact-note">${f.note}</dd></div>`).join('')}</dl></section>
  <section class="card"><h2>Largest provinces</h2>
    <p class="card-note">The six most populous of Indonesia's 38 provinces, mid-2024 estimates. Java alone holds about 56% of the country.</p>
    <div class="table-wrap"><table><thead><tr><th>#</th><th>Province</th><th>Capital</th><th class="num">Population</th><th class="num">Share</th><th class="num">Density /km²</th></tr></thead><tbody>${provinceRows(PROVINCES.slice(0, 6))}</tbody></table></div>
    <p class="more"><a href="#/provinces">See all twelve largest provinces →</a></p></section>
  ${sourcesBlock()}`;
}

export function populationPage() {
  const ageChart = barChart(AGE_GROUPS.map((g) => ({ label: g.label, value: g.share })), { suffix: '%' });
  const topChart = barChart(PROVINCES.slice(0, 10).map((p) => ({ label: p.name, value: p.population / 1e6 })), { suffix: 'M', digits: 1 });
  return `
  <section class="hero"><p class="eyebrow">Population</p>
  <h1>283.5 million people</h1>
  <p class="lede">Indonesia is the world's fourth most populous country. Its population grew 0.81% in 2024, and 58.8% of Indonesians now live in towns and cities.</p></section>
  <section class="kpis">
    ${kpi({ label: 'Population, 2024', value: '283,487,931', note: 'World Bank · 4th in the world' })}
    ${kpi({ label: 'Annual growth', value: '0.81%', note: '2024 · down from 1%+ a decade ago' })}
    ${kpi({ label: 'Density', value: '148.6 /km²', note: 'national average — Jakarta: 16,165 /km²' })}
    ${kpi({ label: 'Fertility rate', value: '2.1', note: 'children per woman, 2023' })}
  </section>
  <section class="grid2">
    <article class="card"><h2>Age structure, 2024</h2>
      <p class="card-note">Share of the population in each age band. The working-age band (15–64) is 68.1% — the demographic dividend in numbers.</p>
      ${ageChart.outerHTML}</article>
    <article class="card"><h2>Ten largest provinces</h2>
      <p class="card-note">Population in millions, mid-2024. The top three — all on Java — hold about 133 million people between them.</p>
      ${topChart.outerHTML}</article>
  </section>
  <section class="card"><h2>Where people live</h2>
    <p class="card-note">The twelve largest provinces hold roughly four in five Indonesians. Densities range from 39 people per km² in West Kalimantan to 16,165 in Jakarta.</p>
    <div class="table-wrap"><table><thead><tr><th>#</th><th>Province</th><th>Capital</th><th class="num">Population</th><th class="num">Share</th><th class="num">Density /km²</th></tr></thead><tbody>${provinceRows(PROVINCES)}</tbody></table></div></section>
  ${sourcesBlock()}`;
}

export function economyPage() {
  const growthChart = lineChart(GDP_GROWTH, { suffix: '%', digits: 2 });
  const inflationChart = lineChart(INFLATION, { suffix: '%', digits: 2, color: '#b4551f' });
  const sectorChart = barChart(SECTORS.map((s) => ({ label: s.label, value: s.share })), { suffix: '%' });
  return `
  <section class="hero"><p class="eyebrow">Economy</p>
  <h1>A $1.40 trillion economy</h1>
  <p class="lede">Indonesia is Southeast Asia's largest economy and the world's 16th largest by nominal GDP. It grew 5.03% in 2024 while inflation fell to 1.57%.</p></section>
  <section class="kpis">
    ${kpi({ label: 'GDP, nominal', value: '$1.40T', note: '2024 · 16th in the world' })}
    ${kpi({ label: 'GDP per capita', value: '$4,925', note: '2024 · $16,542 at purchasing-power parity' })}
    ${kpi({ label: 'GDP growth', value: '5.03%', note: '2024 · 5.31% in 2022, 5.05% in 2023' })}
    ${kpi({ label: 'Inflation (CPI)', value: '1.57%', note: 'BPS, 2024 · inside Bank Indonesia’s 1.5–3.5% target' })}
  </section>
  <section class="grid2">
    <article class="card"><h2>Real GDP growth, 2020–2024</h2>
      <p class="card-note">Annual change in real GDP, %. Growth has run above 5% for three straight years.</p>
      ${growthChart.outerHTML}</article>
    <article class="card"><h2>Inflation, 2020–2024</h2>
      <p class="card-note">Annual consumer-price inflation, % (BPS). The 2022 spike followed the global energy shock; by 2024 prices were calm again.</p>
      ${inflationChart.outerHTML}</article>
  </section>
  <section class="grid2">
    <article class="card"><h2>What the economy makes</h2>
      <p class="card-note">Broad shares of GDP by sector, 2018. Services is the largest sector and employs the most people; agriculture still employs about three in ten workers.</p>
      ${sectorChart.outerHTML}</article>
    <article class="card"><h2>Trade &amp; investment</h2>
      <dl class="facts">
        <div><dt>Exports</dt><dd>22.2% of GDP</dd><dd class="fact-note">2024 · palm oil, coal, nickel and manufactured goods lead</dd></div>
        <div><dt>Imports</dt><dd>20.4% of GDP</dd><dd class="fact-note">2024 · machinery, fuel and food</dd></div>
        <div><dt>Foreign direct investment</dt><dd>$24.2 billion</dd><dd class="fact-note">2024 inflows, World Bank</dd></div>
        <div><dt>GDP at PPP</dt><dd>$4.66 trillion</dd><dd class="fact-note">2024 · 7th largest in the world</dd></div>
      </dl></article>
  </section>
  ${sourcesBlock()}`;
}

export function peoplePage() {
  const jobChart = lineChart(UNEMPLOYMENT, { suffix: '%', digits: 2, color: '#b4551f' });
  return `
  <section class="hero"><p class="eyebrow">People</p>
  <h1>Health, work &amp; learning</h1>
  <p class="lede">Life expectancy is 71.3 years, poverty fell to 8.6% in 2024, and open unemployment is at its lowest in years — 4.91% of a 149.4-million-strong labour force.</p></section>
  <section class="kpis">
    ${kpi({ label: 'Life expectancy', value: '71.3 years', note: '2024, World Bank' })}
    ${kpi({ label: 'Poverty rate', value: '8.6%', note: 'BPS, 2024 · 9.4% in 2023' })}
    ${kpi({ label: 'Open unemployment', value: '4.91%', note: 'BPS, August 2024' })}
    ${kpi({ label: 'Labour force', value: '149.4M', note: 'February 2024 · 69.3% take part' })}
  </section>
  <section class="grid2">
    <article class="card"><h2>Unemployment is falling</h2>
      <p class="card-note">Open unemployment rate, % (BPS). It peaked at 7.07% in the pandemic year 2020 and has fallen every year since.</p>
      ${jobChart.outerHTML}</article>
    <article class="card"><h2>Development in one number</h2>
      <p class="card-note">The Human Development Index combines health, schooling and income. Indonesia scores 0.713 (2022) — the "high" band, ranked 112th of 193 countries.</p>
      <dl class="facts">
        <div><dt>Life expectancy</dt><dd>71.3 years</dd><dd class="fact-note">2024, World Bank</dd></div>
        <div><dt>Poverty</dt><dd>8.6%</dd><dd class="fact-note">BPS, 2024 · about 24.5 million people</dd></div>
        <div><dt>Labour force</dt><dd>149.4 million</dd><dd class="fact-note">February 2024 · average wage Rp 3.04M a month</dd></div>
        <div><dt>Infant mortality</dt><dd>15.2 per 1,000</dd><dd class="fact-note">live births, 2024, World Bank</dd></div>
      </dl></article>
  </section>
  ${sourcesBlock()}`;
}

export function provincesPage() {
  const topChart = barChart(PROVINCES.map((p) => ({ label: p.name, value: p.population / 1e6 })), { suffix: 'M', digits: 1 });
  return `
  <section class="hero"><p class="eyebrow">Provinces</p>
  <h1>38 provinces, one archipelago</h1>
  <p class="lede">Indonesia's 38 provinces range from West Java's 50.3 million people to South Papua's 542,000. These are the twelve largest, by the mid-2024 estimates.</p></section>
  <section class="card"><h2>Twelve largest provinces</h2>
    <p class="card-note">Population in millions, mid-2024. Java's six provinces hold about 56% of the country; the other 32 provinces share the rest.</p>
    ${topChart.outerHTML}</section>
  <section class="card"><h2>The table</h2>
    <div class="table-wrap"><table><thead><tr><th>#</th><th>Province</th><th>Capital</th><th class="num">Population</th><th class="num">Share</th><th class="num">Density /km²</th></tr></thead><tbody>${provinceRows(PROVINCES)}</tbody></table></div>
    <p class="card-note">Source: BPS provincial estimates, mid-2024. Shares are of the national total of 283.5 million; densities use each province's land area.</p></section>
  ${sourcesBlock()}`;
}

export function missing() {
  return `<section class="hero"><p class="eyebrow">Not found</p>
  <h1>No such page</h1>
  <p class="lede">That section does not exist. Try the overview, or one of the sections above.</p>
  <p><a href="#/">← Back to the overview</a></p></section>`;
}

export { nav };
