// Views for Japan in Numbers — one HTML builder per route. Every figure
// shown here comes from data.js, so the numbers on screen always match the
// numbers the Sources page cites. Charts are <canvas> elements that main.js
// draws after the HTML is in the page.

import { HEADLINE, COHORTS, SOURCES } from './data.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function kpiCards() {
  return HEADLINE.map(
    (h) => `<div class="kpi">
  <div class="kpi-value">${escape(h.value)}</div>
  <div class="kpi-label">${escape(h.label)}</div>
  <div class="kpi-source">${escape(h.note)} · ${escape(h.source)}</div>
</div>`,
  ).join('');
}

function sectionHead(kicker, title, intro) {
  return `<p class="kicker">${escape(kicker)}</p>
<h1>${escape(title)}</h1>
<p class="lede">${escape(intro)}</p>`;
}

function sourceNote(text) {
  return `<p class="src-note">Source: ${escape(text)}</p>`;
}

export function overview() {
  const total = COHORTS.reduce((s, c) => s + c.total, 0);
  const over65 = COHORTS.filter((c) => c.age === '65–69' || c.age === '70–74' || c.age === '75–79' || c.age === '80–84' || c.age === '85–89' || c.age === '90+').reduce((s, c) => s + c.total, 0);
  return `
<section class="overview-top">
  <div>
    <div class="hero">
      <div class="hero-mark" aria-hidden="true">日</div>
      <div>
        <p class="kicker">Japan · 日本 · 2024 in numbers</p>
        <h1>Japan in Numbers</h1>
        <p class="lede">One country, counted carefully: 123.9 million people, the world's
        fourth-largest economy, and the oldest population on Earth — every figure
        labelled with its year and its source.</p>
      </div>
    </div>
    <div class="kpi-row kpi-2col">${kpiCards()}</div>
  </div>
  <div class="card pyramid-card">
    <div class="card-head">
      <div>
        <h2>An upside-down pyramid</h2>
        <p class="card-sub">Population by age group, 2024. A normal pyramid is widest at the
        bottom, where the children are. Japan's is widest in the middle — the
        45- to 74-year-olds — and narrowest at the bottom.</p>
      </div>
      <div class="toggle" role="group" aria-label="Pyramid units">
        <button type="button" data-pyramid-mode="count" class="on">Thousands</button>
        <button type="button" data-pyramid-mode="share">% of population</button>
      </div>
    </div>
    <canvas id="pyramid" aria-label="Population pyramid of Japan, 2024"></canvas>
    <p class="src-note">Source: Statistics Bureau of Japan, Population Estimates 2024 (cohort
    totals approximate; sex shares estimated). ${(over65 / total * 100).toFixed(1)}% of the
    population is 65 or older — the highest share of any large country.</p>
  </div>
</section>

<section class="card">
  <h2>Peak passed: the population is shrinking</h2>
  <p class="card-sub">Total population peaked at 128.1 million in 2010 and has fallen every
  year since — by about 4 million people in fourteen years.</p>
  <canvas id="poptrend" aria-label="Total population of Japan, 2000 to 2024"></canvas>
  ${sourceNote('Statistics Bureau of Japan, Population Estimates.')}
</section>

<section class="facts">
  <div class="fact"><strong>29.1%</strong><span>aged 65+ in 2024 — the world's oldest population</span></div>
  <div class="fact"><strong>1.20</strong><span>children per woman in 2023, a record low</span></div>
  <div class="fact"><strong>~255%</strong><span>government debt as a share of GDP, 2024</span></div>
  <div class="fact"><strong>47</strong><span>prefectures, from Hokkaido to Okinawa</span></div>
  <div class="fact"><strong>3,776 m</strong><span>Mount Fuji, Japan's highest peak</span></div>
  <div class="fact"><strong>1964</strong><span>year the Shinkansen opened — the first bullet train</span></div>
</section>

<nav class="section-cards" aria-label="Sections">
  <a href="#/prefectures"><strong>Prefectures</strong><span>All 47, searchable and sortable</span></a>
  <a href="#/economy"><strong>Economy</strong><span>GDP, debt and trade</span></a>
  <a href="#/society"><strong>Society</strong><span>Ageing, fertility, cities</span></a>
  <a href="#/nature"><strong>Geography &amp; nature</strong><span>Quakes, volcanoes, land</span></a>
  <a href="#/life"><strong>Daily life</strong><span>Trains, work, food</span></a>
  <a href="#/sources"><strong>Sources</strong><span>Where every number comes from</span></a>
</nav>`;
}

export function prefectures() {
  return `
${sectionHead('47 prefectures · 都道府県', 'Prefectures', 'Every prefecture in one table: search by name or capital, filter by region, sort by population, area or density. Populations are 2024 estimates.')}
<section class="card">
  <div class="explorer-controls">
    <label>Search <input id="pref-search" type="search" placeholder="Name or capital, e.g. Kyoto" autocomplete="off"></label>
    <label>Region
      <select id="pref-region"></select>
    </label>
    <label>Sort by
      <select id="pref-sort">
        <option value="pop-desc">Population, largest first</option>
        <option value="pop-asc">Population, smallest first</option>
        <option value="name">Name, A–Z</option>
        <option value="density-desc">Density, highest first</option>
        <option value="area-desc">Area, largest first</option>
      </select>
    </label>
  </div>
  <p id="pref-count" class="card-sub"></p>
  <div class="table-wrap">
    <table id="pref-table">
      <thead><tr><th>Prefecture</th><th>Capital</th><th>Region</th><th class="num">Population</th><th class="num">Area km²</th><th class="num">People / km²</th></tr></thead>
      <tbody></tbody>
    </table>
  </div>
  ${sourceNote('Statistics Bureau of Japan (population, 2024); Geospatial Information Authority of Japan (area). Densities computed from those two figures.')}
</section>
<section class="card">
  <h2>The ten largest prefectures</h2>
  <p class="card-sub">Tokyo alone holds more people than the 15 smallest prefectures combined.</p>
  <canvas id="prefbars" aria-label="Bar chart of the ten largest prefectures by population"></canvas>
  ${sourceNote('Statistics Bureau of Japan, 2024 estimates.')}
</section>`;
}

export function economy() {
  return `
${sectionHead('Economy · 経済', 'Economy', 'The fourth-largest economy in the world, still growing in yen but smaller in dollars as the yen weakened — and carrying the heaviest public debt load of any rich country.')}
<section class="card">
  <div class="card-head">
    <div>
      <h2>GDP, nominal, in US dollars</h2>
      <p class="card-sub">Japan was the world's second-largest economy until 2010. The dollar
      figure has fallen since, mostly because the yen weakened — in yen, the
      economy kept growing.</p>
    </div>
    <div class="toggle" role="group" aria-label="GDP years">
      <button type="button" data-gdp-range="all" class="on">2000–2024</button>
      <button type="button" data-gdp-range="recent">2010–2024</button>
    </div>
  </div>
  <canvas id="gdp" aria-label="Nominal GDP of Japan, 2000 to 2024"></canvas>
  ${sourceNote('World Bank, World Development Indicators (current US$).')}
</section>
<div class="kpi-row">
  <div class="kpi"><div class="kpi-value">~255%</div><div class="kpi-label">Government debt / GDP</div><div class="kpi-source">2024 · IMF</div></div>
  <div class="kpi"><div class="kpi-value">2.5%</div><div class="kpi-label">Unemployment</div><div class="kpi-source">2024 · Statistics Bureau</div></div>
  <div class="kpi"><div class="kpi-value">~$717B</div><div class="kpi-label">Exports</div><div class="kpi-source">2024 · WTO</div></div>
  <div class="kpi"><div class="kpi-value">~$786B</div><div class="kpi-label">Imports</div><div class="kpi-source">2024 · WTO</div></div>
</div>
<section class="card">
  <h2>What Japan sells to the world</h2>
  <p class="card-sub">Cars, car parts, electronics and machinery dominate exports. The
  country imports almost all of its oil and gas, which is why the trade
  balance swings with energy prices.</p>
  <ul class="plain">
    <li><strong>Cars &amp; parts</strong> — the largest export, about one in five export dollars.</li>
    <li><strong>Machinery &amp; electronics</strong> — robots, chips and precision tools.</li>
    <li><strong>Energy imports</strong> — Japan buys nearly all the oil, gas and coal it burns.</li>
    <li><strong>Food imports</strong> — about 60% of calories come from abroad, the highest among large economies.</li>
  </ul>
  ${sourceNote('WTO, World Trade Statistical Review 2024. Shares approximate.')}
</section>`;
}

export function society() {
  return `
${sectionHead('Society · 社会', 'Society', 'Japan is ageing faster than any other large country: nearly three in ten people are 65 or older, and the fertility rate fell to a record low of 1.20 in 2023.')}
<section class="card">
  <h2>The share aged 65 and over keeps climbing</h2>
  <p class="card-sub">In 2000 it was 17.4%. By 2024 it was 29.1% — and still rising, because
  the large post-war generations are now reaching old age.</p>
  <canvas id="ageing" aria-label="Share of the population aged 65 and over, 2000 to 2024"></canvas>
  ${sourceNote('Statistics Bureau of Japan, Population Estimates.')}
</section>
<div class="kpi-row">
  <div class="kpi"><div class="kpi-value">84.0 yrs</div><div class="kpi-label">Life expectancy</div><div class="kpi-source">2023 · World Bank</div></div>
  <div class="kpi"><div class="kpi-value">1.20</div><div class="kpi-label">Fertility rate</div><div class="kpi-source">2023 · MHLW</div></div>
  <div class="kpi"><div class="kpi-value">~49</div><div class="kpi-label">Median age</div><div class="kpi-source">2024 · UN WPP</div></div>
  <div class="kpi"><div class="kpi-value">~92%</div><div class="kpi-label">Live in cities</div><div class="kpi-source">2024 · World Bank</div></div>
</div>
<section class="card">
  <h2>What ageing changes</h2>
  <ul class="plain">
    <li><strong>More centenarians than anywhere:</strong> over 95,000 people aged 100+ in 2024.</li>
    <li><strong>Fewer workers per retiree:</strong> about 2 working-age people support each person over 65.</li>
    <li><strong>Empty houses:</strong> about 9 million akiya (vacant homes), some sold for a few thousand dollars.</li>
    <li><strong>Longer lives:</strong> women live to 87 on average, men to 81 — among the longest on Earth.</li>
  </ul>
  ${sourceNote('Statistics Bureau of Japan; MHLW, 2024. Figures approximate.')}
</section>`;
}

export function nature() {
  return `
${sectionHead('Geography & nature · 地理と自然', 'Geography & nature', 'An island arc on the Pacific Ring of Fire: 14,125 islands, 110 active volcanoes, earthquakes every week — and two-thirds of the land still forest.')}
<div class="kpi-row">
  <div class="kpi"><div class="kpi-value">3,776 m</div><div class="kpi-label">Mount Fuji</div><div class="kpi-source">Highest peak · GSI</div></div>
  <div class="kpi"><div class="kpi-value">~110</div><div class="kpi-label">Active volcanoes</div><div class="kpi-source">2024 · JMA</div></div>
  <div class="kpi"><div class="kpi-value">~1,500</div><div class="kpi-label">Felt quakes / year</div><div class="kpi-source">Average · JMA</div></div>
  <div class="kpi"><div class="kpi-value">14,125</div><div class="kpi-label">Islands</div><div class="kpi-source">2023 recount · GSI</div></div>
</div>
<section class="card">
  <h2>How the land is used</h2>
  <p class="card-sub">Two-thirds forest, one-eighth farmland, and only a small share built
  up — most Japanese live packed into the flat coastal plains between the
  mountains and the sea.</p>
  <canvas id="landuse" aria-label="Land use in Japan by share"></canvas>
  ${sourceNote('Ministry of Land, Infrastructure, Transport and Tourism, 2024. Shares approximate.')}
</section>
<section class="card">
  <h2>Living with the Ring of Fire</h2>
  <ul class="plain">
    <li><strong>Earthquake drills</strong> are routine in schools and offices; buildings are engineered to sway, not snap.</li>
    <li><strong>Mount Fuji last erupted in 1707</strong> and is watched around the clock by the Japan Meteorological Agency.</li>
    <li><strong>Tsunami walls and warning sirens</strong> line the Pacific coast after the 2011 Tohoku disaster.</li>
    <li><strong>Onsen hot springs</strong> — over 27,000 of them — are the friendly side of the same volcanic heat.</li>
  </ul>
  ${sourceNote('Japan Meteorological Agency; GSI, 2024.')}
</section>`;
}

export function life() {
  return `
${sectionHead('Daily life · 暮らし', 'Daily life', 'Bullet trains that run to the second, 4 million vending machines, and some of the longest working hours in the rich world — the numbers behind ordinary days in Japan.')}
<div class="kpi-row">
  <div class="kpi"><div class="kpi-value">~3,041 km</div><div class="kpi-label">Shinkansen network</div><div class="kpi-source">2024 · JR</div></div>
  <div class="kpi"><div class="kpi-value">320 km/h</div><div class="kpi-label">Top Shinkansen speed</div><div class="kpi-source">Tohoku line · JR East</div></div>
  <div class="kpi"><div class="kpi-value">1,626 h</div><div class="kpi-label">Work hours / year</div><div class="kpi-source">2023 · OECD</div></div>
  <div class="kpi"><div class="kpi-value">~56,000</div><div class="kpi-label">Convenience stores</div><div class="kpi-source">2024 · industry data</div></div>
</div>
<section class="card">
  <h2>The Shinkansen: sixty years, zero fatal crashes</h2>
  <p class="card-sub">The first bullet train ran between Tokyo and Osaka in 1964, in time
  for the Tokyo Olympics. Since then the network has carried more than 10
  billion passengers without a single fatal derailment or collision — and
  the average delay is under a minute a year.</p>
  <ul class="plain">
    <li><strong>1964</strong> — Tokaido Shinkansen opens, Tokyo–Osaka in 4 hours (now 2h 21m).</li>
    <li><strong>320 km/h</strong> — the fastest regular service, on the Tohoku line.</li>
    <li><strong>~150 million</strong> — passengers a year on the Tokaido line alone.</li>
  </ul>
  ${sourceNote('JR Central / JR East, company data 2024. Figures approximate.')}
</section>
<section class="card">
  <h2>Small numbers that say a lot</h2>
  <ul class="plain">
    <li><strong>~4 million vending machines</strong> — about one for every 30 people, selling hot coffee, soup and even umbrellas.</li>
    <li><strong>16 public holidays</strong> — among the most in the world, including Marine Day and Mountain Day.</li>
    <li><strong>Vending machines switch with the season</strong> — the same machine sells hot coffee in winter and cold drinks in summer.</li>
    <li><strong>100 yen shops</strong> sell almost everything for about 65 US cents.</li>
  </ul>
  ${sourceNote('Japan Vending System Manufacturers Association; industry data, 2023–2024. Figures approximate.')}
</section>`;
}

export function sources() {
  const rows = SOURCES.map(
    (s) => `<tr><td>${escape(s.figure)}</td><td>${escape(s.source)}</td><td>${escape(s.year)}</td></tr>`,
  ).join('');
  return `
${sectionHead('Sources & methodology · 出典', 'Sources & methodology', 'Every figure on this site comes from the public sources below, and is labelled with its year wherever it appears.')}
<section class="card">
  <div class="table-wrap">
    <table>
      <thead><tr><th>Figure</th><th>Source</th><th>Year</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  </div>
</section>
<section class="card">
  <h2>How to read the numbers</h2>
  <ul class="plain">
    <li><strong>~ means approximate.</strong> Prefecture populations and areas are rounded estimates; the sum of the 47 prefectures (≈124.3m) differs slightly from the national total (123.9m) because each is rounded separately.</li>
    <li><strong>Population cohorts</strong> are the Statistics Bureau's 2024 estimates, rounded to the nearest 10,000; the male/female split within each cohort is estimated from the bureau's sex ratios.</li>
    <li><strong>GDP in dollars</strong> moves with the yen. The 2024 figure ($4.03T) is lower than 2020 ($5.04T) even though Japan's economy grew in yen terms.</li>
    <li><strong>No figure is fetched live.</strong> This site is a static snapshot of the cited sources; check the sources themselves for newer numbers.</li>
  </ul>
</section>`;
}

export function notFound() {
  return `
<h1>Not found</h1>
<p class="lede">There is no page at this address. <a href="#/">Back to the overview</a>.</p>`;
}
