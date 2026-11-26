// Japan in Numbers — router and chart wiring.
//
// Hash routes: #/ overview, #/prefectures, #/economy, #/society, #/nature,
// #/life, #/sources. Each route renders its view, then draws its charts.
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { COHORTS, POPULATION_TREND, GDP_TREND, AGEING_TREND, LAND_USE } from './data.js';
import { drawPyramid, drawLine, drawBars, drawHbars } from './charts.js';
import * as views from './views.js';
import { initExplorer } from './prefectures.js';

const app = document.getElementById('app');

const ROUTES = {
  '/': views.overview,
  '/prefectures': views.prefectures,
  '/economy': views.economy,
  '/society': views.society,
  '/nature': views.nature,
  '/life': views.life,
  '/sources': views.sources,
};

let pyramidMode = 'count';
let gdpRange = 'all';

function drawForRoute(route) {
  if (route === '/') {
    const pyramid = document.getElementById('pyramid');
    if (pyramid) drawPyramid(pyramid, COHORTS, pyramidMode);
    const trend = document.getElementById('poptrend');
    if (trend) {
      drawLine(trend, POPULATION_TREND, { unit: 'millions', color: '#1f3a5f', decimals: 1 });
    }
  } else if (route === '/economy') {
    const gdp = document.getElementById('gdp');
    if (gdp) {
      const points = gdpRange === 'recent' ? GDP_TREND.filter((p) => p.year >= 2010) : GDP_TREND;
      drawLine(gdp, points, { unit: 'US$ trillion', color: '#c8401f', decimals: 2 });
    }
  } else if (route === '/society') {
    const ageing = document.getElementById('ageing');
    if (ageing) {
      drawBars(ageing, AGEING_TREND.map((p) => ({ label: String(p.year), value: p.value })), {
        color: '#c8401f',
        format: (v) => `${v.toFixed(1)}%`,
      });
    }
  } else if (route === '/nature') {
    const land = document.getElementById('landuse');
    if (land) drawHbars(land, LAND_USE);
  } else if (route === '/prefectures') {
    initExplorer();
  }
}

function wireToggles(route) {
  if (route === '/') {
    document.querySelectorAll('[data-pyramid-mode]').forEach((btn) => {
      btn.classList.toggle('on', btn.dataset.pyramidMode === pyramidMode);
      btn.addEventListener('click', () => {
        pyramidMode = btn.dataset.pyramidMode;
        document.querySelectorAll('[data-pyramid-mode]').forEach((b) => b.classList.toggle('on', b === btn));
        const pyramid = document.getElementById('pyramid');
        if (pyramid) drawPyramid(pyramid, COHORTS, pyramidMode);
      });
    });
  }
  if (route === '/economy') {
    document.querySelectorAll('[data-gdp-range]').forEach((btn) => {
      btn.classList.toggle('on', btn.dataset.gdpRange === gdpRange);
      btn.addEventListener('click', () => {
        gdpRange = btn.dataset.gdpRange;
        document.querySelectorAll('[data-gdp-range]').forEach((b) => b.classList.toggle('on', b === btn));
        drawForRoute('/economy');
      });
    });
  }
}

function render() {
  window.__shotReady = false;
  const route = (location.hash.match(/^#(\/[^?]*)/) || [null, '/'])[1];
  const view = ROUTES[route] || views.notFound;
  document.title = `${route === '/' ? 'Japan in Numbers' : `${route.slice(1)[0].toUpperCase()}${route.slice(2)} | Japan in Numbers`}`;
  app.innerHTML = view();
  document.querySelectorAll('header nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${route}`);
  });
  drawForRoute(route);
  wireToggles(route);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
window.addEventListener('resize', () => {
  const route = (location.hash.match(/^#(\/[^?]*)/) || [null, '/'])[1];
  drawForRoute(route);
});
render();
