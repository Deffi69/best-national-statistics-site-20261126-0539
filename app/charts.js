// Charts for Japan in Numbers — every chart is drawn in code on a <canvas>.
// No chart library, no images, no network. Colours come from the site's
// Japanese-minimal palette: vermillion for women / highlights, indigo for
// men / series, ink for text, warm paper for the background.

export const INK = '#211a13';
export const MUTED = '#6f6355';
export const VERMILLION = '#c8401f';
export const INDIGO = '#1f3a5f';
export const GRID = '#e2d9c6';
export const PAPER = '#f7f2e7';

// Size a canvas to the width its CSS gives it (crisp on retina screens),
// then hand back a 2d context already scaled to CSS pixels.
export function fitCanvas(canvas, heightCss) {
  const width = canvas.clientWidth || canvas.parentElement.clientWidth || 800;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(heightCss * dpr);
  canvas.style.height = `${heightCss}px`;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, heightCss);
  return { ctx, width, height: heightCss };
}

function axisLabel(ctx, text, x, y, align = 'center') {
  ctx.fillStyle = MUTED;
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}

// The signature visual: Japan's population pyramid, 2024. Youngest at the
// bottom, as usual — the shape is upside down by itself: the widest rows
// are the 45–74 year olds, the narrowest are the children at the bottom.
// mode is 'count' (thousands of people) or 'share' (percent of population).
export function drawPyramid(canvas, cohorts, mode) {
  const rowH = 21;
  const top = 8;
  const height = top + cohorts.length * rowH + 26;
  const { ctx, width } = fitCanvas(canvas, height);
  const total = cohorts.reduce((s, c) => s + c.total, 0);
  const maxVal = Math.max(...cohorts.map((c) => (mode === 'share' ? (c.total / total) * 100 : c.total)));
  const centre = width / 2;
  const half = (width - 150) / 2; // room for the age labels in the middle
  const scale = half / (maxVal * 1.08);

  cohorts.forEach((c, i) => {
    const y = top + i * rowH;
    const male = c.total * c.maleShare;
    const female = c.total - male;
    const mv = mode === 'share' ? (male / total) * 100 : male;
    const fv = mode === 'share' ? (female / total) * 100 : female;
    const mw = Math.max(1, mv * scale);
    const fw = Math.max(1, fv * scale);
    ctx.fillStyle = INDIGO;
    ctx.fillRect(centre - 26 - mw, y + 2, mw, rowH - 4);
    ctx.fillStyle = VERMILLION;
    ctx.fillRect(centre + 26, y + 2, fw, rowH - 4);
    ctx.fillStyle = INK;
    ctx.font = '11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(c.age, centre, y + rowH / 2);
    // Value labels on the widest rows only, so the chart stays readable.
    if (c.total >= 8000) {
      ctx.font = '10px system-ui, sans-serif';
      ctx.fillStyle = MUTED;
      ctx.textAlign = 'right';
      ctx.fillText(mode === 'share' ? `${((male / total) * 100).toFixed(1)}%` : `${(male / 1000).toFixed(1)}m`, centre - 30 - mw, y + rowH / 2);
      ctx.textAlign = 'left';
      ctx.fillText(mode === 'share' ? `${((female / total) * 100).toFixed(1)}%` : `${(female / 1000).toFixed(1)}m`, centre + 30 + fw, y + rowH / 2);
    }
  });

  ctx.font = 'bold 11px system-ui, sans-serif';
  ctx.fillStyle = INDIGO;
  ctx.textAlign = 'right';
  ctx.fillText('◀ Men', centre - 56, height - 10);
  ctx.fillStyle = VERMILLION;
  ctx.textAlign = 'left';
  ctx.fillText('Women ▶', centre + 56, height - 10);
}

// A plain line chart with labelled points: used for GDP and population.
export function drawLine(canvas, points, opts) {
  const { unit, color, decimals } = opts;
  const height = 260;
  const { ctx, width } = fitCanvas(canvas, height);
  const padL = 52;
  const padR = 16;
  const padT = 18;
  const padB = 28;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const min = Math.min(...points.map((p) => p.value));
  const max = Math.max(...points.map((p) => p.value));
  const lo = min - (max - min) * 0.15;
  const hi = max + (max - min) * 0.15;
  const x = (i) => padL + (i / (points.length - 1)) * plotW;
  const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * plotH;

  ctx.strokeStyle = GRID;
  ctx.lineWidth = 1;
  for (let g = 0; g <= 4; g += 1) {
    const gy = padT + (g / 4) * plotH;
    ctx.beginPath();
    ctx.moveTo(padL, gy);
    ctx.lineTo(width - padR, gy);
    ctx.stroke();
    const gv = hi - (g / 4) * (hi - lo);
    axisLabel(ctx, gv.toFixed(decimals), padL - 8, gy, 'right');
  }

  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  points.forEach((p, i) => (i === 0 ? ctx.moveTo(x(i), y(p.value)) : ctx.lineTo(x(i), y(p.value))));
  ctx.stroke();

  points.forEach((p, i) => {
    ctx.fillStyle = PAPER;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x(i), y(p.value), 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(p.value.toFixed(decimals), x(i), y(p.value) - 12);
    axisLabel(ctx, String(p.year), x(i), height - 12);
  });
  axisLabel(ctx, unit, width - padR, padT - 8, 'right');
}

// Vertical bars: used for the 65+ share over time and the top prefectures.
export function drawBars(canvas, items, opts) {
  const { color, format } = opts;
  const height = 240;
  const { ctx, width } = fitCanvas(canvas, height);
  const padL = 44;
  const padR = 12;
  const padT = 22;
  const padB = 30;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const max = Math.max(...items.map((d) => d.value)) * 1.12;
  const slot = plotW / items.length;
  const bw = Math.min(56, slot * 0.62);

  ctx.strokeStyle = GRID;
  for (let g = 0; g <= 4; g += 1) {
    const gy = padT + (g / 4) * plotH;
    ctx.beginPath();
    ctx.moveTo(padL, gy);
    ctx.lineTo(width - padR, gy);
    ctx.stroke();
    axisLabel(ctx, format((max * (1 - g / 4)) | 0), padL - 8, gy, 'right');
  }

  items.forEach((d, i) => {
    const bx = padL + i * slot + (slot - bw) / 2;
    const bh = (d.value / max) * plotH;
    ctx.fillStyle = color;
    ctx.fillRect(bx, padT + plotH - bh, bw, bh);
    ctx.fillStyle = INK;
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(format(d.value), bx + bw / 2, padT + plotH - bh - 8);
    axisLabel(ctx, d.label, bx + bw / 2, height - 12);
  });
}

// Horizontal bars: used for land use.
export function drawHbars(canvas, items) {
  const rowH = 34;
  const height = items.length * rowH + 16;
  const { ctx, width } = fitCanvas(canvas, height);
  const padL = 90;
  const padR = 44;
  const plotW = width - padL - padR;
  const max = 100;
  items.forEach((d, i) => {
    const y = 8 + i * rowH;
    ctx.fillStyle = INK;
    ctx.font = '12px system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(d.label, padL - 10, y + 12);
    ctx.fillStyle = i === 0 ? VERMILLION : INDIGO;
    ctx.fillRect(padL, y, (d.value / max) * plotW, 22);
    ctx.fillStyle = INK;
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`${d.value}%`, padL + (d.value / max) * plotW + 8, y + 12);
  });
}
