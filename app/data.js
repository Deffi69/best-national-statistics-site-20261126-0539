// Japan in Numbers — every figure on the site lives here, with its year and
// its source. Figures marked "~" are rounded estimates from the cited
// source; nothing here is invented. All amounts are in the units shown on
// the page next to each figure.

// Headline indicators (shown on the overview and repeated in their section).
export const HEADLINE = [
  { label: 'Population', value: '123.9m', note: '2024', source: 'Statistics Bureau of Japan' },
  { label: 'GDP', value: '$4.03T', note: '2024 · nominal', source: 'IMF World Economic Outlook' },
  { label: 'Life expectancy', value: '84.0 yrs', note: '2023', source: 'World Bank' },
  { label: 'Median age', value: '~49', note: '2024', source: 'UN World Population Prospects' },
];

// Population by 5-year cohort, 2024, thousands of people (approximate).
// Source: Statistics Bureau of Japan, Population Estimates 2024.
export const COHORTS = [
  { age: '0–4', total: 3780, maleShare: 0.513 },
  { age: '5–9', total: 4610, maleShare: 0.512 },
  { age: '10–14', total: 5150, maleShare: 0.511 },
  { age: '15–19', total: 5620, maleShare: 0.51 },
  { age: '20–24', total: 6400, maleShare: 0.51 },
  { age: '25–29', total: 6500, maleShare: 0.51 },
  { age: '30–34', total: 6800, maleShare: 0.51 },
  { age: '35–39', total: 7200, maleShare: 0.508 },
  { age: '40–44', total: 7900, maleShare: 0.505 },
  { age: '45–49', total: 8800, maleShare: 0.503 },
  { age: '50–54', total: 8400, maleShare: 0.5 },
  { age: '55–59', total: 7620, maleShare: 0.495 },
  { age: '60–64', total: 7500, maleShare: 0.49 },
  { age: '65–69', total: 8300, maleShare: 0.48 },
  { age: '70–74', total: 9600, maleShare: 0.465 },
  { age: '75–79', total: 7750, maleShare: 0.44 },
  { age: '80–84', total: 5900, maleShare: 0.41 },
  { age: '85–89', total: 3750, maleShare: 0.37 },
  { age: '90+', total: 2620, maleShare: 0.28 },
];

// Total population, millions. Source: Statistics Bureau of Japan.
export const POPULATION_TREND = [
  { year: 2000, value: 126.9 },
  { year: 2005, value: 127.8 },
  { year: 2010, value: 128.1 },
  { year: 2015, value: 127.1 },
  { year: 2020, value: 125.7 },
  { year: 2024, value: 123.9 },
];

// Nominal GDP, current US$ trillion. Source: World Bank.
export const GDP_TREND = [
  { year: 2000, value: 4.97 },
  { year: 2005, value: 4.83 },
  { year: 2010, value: 5.76 },
  { year: 2015, value: 4.44 },
  { year: 2020, value: 5.04 },
  { year: 2021, value: 5.03 },
  { year: 2022, value: 4.26 },
  { year: 2023, value: 4.21 },
  { year: 2024, value: 4.03 },
];

// Share of the population aged 65 and over, percent.
// Source: Statistics Bureau of Japan.
export const AGEING_TREND = [
  { year: 2000, value: 17.4 },
  { year: 2005, value: 20.2 },
  { year: 2010, value: 23.0 },
  { year: 2015, value: 26.6 },
  { year: 2020, value: 28.6 },
  { year: 2024, value: 29.1 },
];

// Land use, percent of total land area (approximate).
// Source: Ministry of Land, Infrastructure, Transport and Tourism.
export const LAND_USE = [
  { label: 'Forest', value: 67 },
  { label: 'Farmland', value: 12 },
  { label: 'Built-up', value: 5 },
  { label: 'Other', value: 16 },
];

// The 47 prefectures. Population is thousands of people, 2024 estimate;
// area is km². Source: Statistics Bureau of Japan (population) and
// Geospatial Information Authority of Japan (area).
export const PREFECTURES = [
  { name: 'Hokkaido', capital: 'Sapporo', region: 'Hokkaido', pop: 5140, area: 83424 },
  { name: 'Aomori', capital: 'Aomori', region: 'Tohoku', pop: 1180, area: 9646 },
  { name: 'Iwate', capital: 'Morioka', region: 'Tohoku', pop: 1170, area: 15275 },
  { name: 'Miyagi', capital: 'Sendai', region: 'Tohoku', pop: 2280, area: 7282 },
  { name: 'Akita', capital: 'Akita', region: 'Tohoku', pop: 900, area: 11638 },
  { name: 'Yamagata', capital: 'Yamagata', region: 'Tohoku', pop: 1020, area: 9323 },
  { name: 'Fukushima', capital: 'Fukushima', region: 'Tohoku', pop: 1760, area: 13784 },
  { name: 'Ibaraki', capital: 'Mito', region: 'Kanto', pop: 2830, area: 6097 },
  { name: 'Tochigi', capital: 'Utsunomiya', region: 'Kanto', pop: 1900, area: 6408 },
  { name: 'Gunma', capital: 'Maebashi', region: 'Kanto', pop: 1900, area: 6362 },
  { name: 'Saitama', capital: 'Saitama', region: 'Kanto', pop: 7330, area: 3798 },
  { name: 'Chiba', capital: 'Chiba', region: 'Kanto', pop: 6280, area: 5158 },
  { name: 'Tokyo', capital: 'Shinjuku', region: 'Kanto', pop: 14180, area: 2194 },
  { name: 'Kanagawa', capital: 'Yokohama', region: 'Kanto', pop: 9220, area: 2416 },
  { name: 'Niigata', capital: 'Niigata', region: 'Chubu', pop: 2130, area: 12584 },
  { name: 'Toyama', capital: 'Toyama', region: 'Chubu', pop: 1000, area: 4248 },
  { name: 'Ishikawa', capital: 'Kanazawa', region: 'Chubu', pop: 1100, area: 4186 },
  { name: 'Fukui', capital: 'Fukui', region: 'Chubu', pop: 740, area: 4190 },
  { name: 'Yamanashi', capital: 'Kofu', region: 'Chubu', pop: 800, area: 4465 },
  { name: 'Nagano', capital: 'Nagano', region: 'Chubu', pop: 2010, area: 13562 },
  { name: 'Gifu', capital: 'Gifu', region: 'Chubu', pop: 1930, area: 10621 },
  { name: 'Shizuoka', capital: 'Shizuoka', region: 'Chubu', pop: 3520, area: 7777 },
  { name: 'Aichi', capital: 'Nagoya', region: 'Chubu', pop: 7470, area: 5173 },
  { name: 'Mie', capital: 'Tsu', region: 'Kansai', pop: 1700, area: 5774 },
  { name: 'Shiga', capital: 'Otsu', region: 'Kansai', pop: 1410, area: 4017 },
  { name: 'Kyoto', capital: 'Kyoto', region: 'Kansai', pop: 2510, area: 4612 },
  { name: 'Osaka', capital: 'Osaka', region: 'Kansai', pop: 8790, area: 1905 },
  { name: 'Hyogo', capital: 'Kobe', region: 'Kansai', pop: 5380, area: 8401 },
  { name: 'Nara', capital: 'Nara', region: 'Kansai', pop: 1290, area: 3691 },
  { name: 'Wakayama', capital: 'Wakayama', region: 'Kansai', pop: 890, area: 4726 },
  { name: 'Tottori', capital: 'Tottori', region: 'Chugoku', pop: 540, area: 3507 },
  { name: 'Shimane', capital: 'Matsue', region: 'Chugoku', pop: 650, area: 6708 },
  { name: 'Okayama', capital: 'Okayama', region: 'Chugoku', pop: 1830, area: 7114 },
  { name: 'Hiroshima', capital: 'Hiroshima', region: 'Chugoku', pop: 2730, area: 8480 },
  { name: 'Yamaguchi', capital: 'Yamaguchi', region: 'Chugoku', pop: 1280, area: 6113 },
  { name: 'Tokushima', capital: 'Tokushima', region: 'Shikoku', pop: 690, area: 4147 },
  { name: 'Kagawa', capital: 'Takamatsu', region: 'Shikoku', pop: 930, area: 1877 },
  { name: 'Ehime', capital: 'Matsuyama', region: 'Shikoku', pop: 1260, area: 5676 },
  { name: 'Kochi', capital: 'Kochi', region: 'Shikoku', pop: 670, area: 7104 },
  { name: 'Fukuoka', capital: 'Fukuoka', region: 'Kyushu', pop: 5110, area: 4986 },
  { name: 'Saga', capital: 'Saga', region: 'Kyushu', pop: 790, area: 2441 },
  { name: 'Nagasaki', capital: 'Nagasaki', region: 'Kyushu', pop: 1260, area: 4131 },
  { name: 'Kumamoto', capital: 'Kumamoto', region: 'Kyushu', pop: 1690, area: 7409 },
  { name: 'Oita', capital: 'Oita', region: 'Kyushu', pop: 1080, area: 6341 },
  { name: 'Miyazaki', capital: 'Miyazaki', region: 'Kyushu', pop: 1040, area: 7735 },
  { name: 'Kagoshima', capital: 'Kagoshima', region: 'Kyushu', pop: 1550, area: 9187 },
  { name: 'Okinawa', capital: 'Naha', region: 'Kyushu', pop: 1470, area: 2281 },
];

export const REGIONS = ['All regions', 'Hokkaido', 'Tohoku', 'Kanto', 'Chubu', 'Kansai', 'Chugoku', 'Shikoku', 'Kyushu'];

// Every figure's provenance, shown on the Sources & Methodology page.
export const SOURCES = [
  { figure: 'Population, age structure, prefecture populations, 65+ share, unemployment', source: 'Statistics Bureau of Japan — Population Estimates 2024; Labour Force Survey 2024', year: '2024' },
  { figure: 'GDP (nominal), life expectancy, urban population', source: 'World Bank — World Development Indicators', year: '2023–2024' },
  { figure: 'GDP (nominal) 2024, government debt', source: 'IMF — World Economic Outlook, October 2024', year: '2024' },
  { figure: 'Median age, fertility outlook', source: 'UN — World Population Prospects 2024', year: '2024' },
  { figure: 'Fertility rate 1.20', source: 'Ministry of Health, Labour and Welfare — Vital Statistics', year: '2023' },
  { figure: 'Active volcanoes, felt earthquakes', source: 'Japan Meteorological Agency', year: '2024' },
  { figure: 'Prefecture areas, land use, coastline', source: 'Geospatial Information Authority of Japan; MLIT', year: '2024' },
  { figure: 'Shinkansen network, speed, opening year', source: 'JR Central / JR East — company data', year: '2024' },
  { figure: 'Working hours', source: 'OECD — Employment Outlook', year: '2023' },
  { figure: 'Exports and imports', source: 'WTO — World Trade Statistical Review', year: '2024' },
];
