// The prefecture explorer: search, region filter and sorting for the 47
// prefectures, plus the top-ten bar chart. Everything is computed from
// data.js in the browser; nothing is fetched.

import { PREFECTURES, REGIONS } from './data.js';
import { drawBars } from './charts.js';

const fmt = (n) => n.toLocaleString('en-US');

function density(p) {
  return p.pop * 1000 / p.area;
}

function filtered(state) {
  const q = state.query.trim().toLowerCase();
  let rows = PREFECTURES.filter((p) => {
    if (state.region !== 'All regions' && p.region !== state.region) return false;
    if (!q) return true;
    return p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q);
  });
  const by = {
    'pop-desc': (a, b) => b.pop - a.pop,
    'pop-asc': (a, b) => a.pop - b.pop,
    name: (a, b) => a.name.localeCompare(b.name),
    'density-desc': (a, b) => density(b) - density(a),
    'area-desc': (a, b) => b.area - a.area,
  }[state.sort];
  return rows.sort(by);
}

export function initExplorer() {
  const search = document.getElementById('pref-search');
  const region = document.getElementById('pref-region');
  const sort = document.getElementById('pref-sort');
  const count = document.getElementById('pref-count');
  const tbody = document.querySelector('#pref-table tbody');
  if (!search || !tbody) return;
  const state = { query: '', region: 'All regions', sort: 'pop-desc' };

  region.innerHTML = REGIONS.map((r) => `<option${r === state.region ? ' selected' : ''}>${r}</option>`).join('');

  function render() {
    const rows = filtered(state);
    count.textContent = rows.length === 47
      ? `All 47 prefectures — total population ≈ ${fmt(PREFECTURES.reduce((s, p) => s + p.pop, 0))} thousand (2024).`
      : `${rows.length} of 47 prefectures match.`;
    tbody.innerHTML = rows.map((p) => `<tr>
  <td><strong>${p.name}</strong></td><td>${p.capital}</td><td>${p.region}</td>
  <td class="num">${fmt(p.pop * 1000)}</td><td class="num">${fmt(p.area)}</td><td class="num">${Math.round(density(p))}</td>
</tr>`).join('');
  }

  search.addEventListener('input', () => { state.query = search.value; render(); });
  region.addEventListener('change', () => { state.region = region.value; render(); });
  sort.addEventListener('change', () => { state.sort = sort.value; render(); });
  render();

  const top = [...PREFECTURES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  const bars = document.getElementById('prefbars');
  if (bars) {
    drawBars(bars, top.map((p) => ({ label: p.name, value: p.pop })), {
      color: '#1f3a5f',
      format: (v) => `${(v / 1000).toFixed(1)}m`,
    });
  }
}
