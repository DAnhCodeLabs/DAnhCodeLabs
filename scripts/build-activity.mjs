// Vẽ khung hoạt động GitHub từ dữ liệu công khai. Chạy: node scripts/build-activity.mjs
// GitHub Actions chạy file này mỗi ngày (.github/workflows/activity.yml).
import { C, mono, text, file, tab, tabCss } from './lib.mjs';

const user = 'DAnhCodeLabs', firstYear = 2025;
const get = async (url, headers = {}) => {
  const r = await fetch(url, { headers: { 'User-Agent': 'profile-readme', ...headers }, signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r;
};

/* ---------- DỮ LIỆU ---------- */
async function contributions(query) {
  const html = await (await get(`https://github.com/users/${user}/contributions${query}`)).text();
  const counts = new Map([...html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contribution/g)].map(m => [m[1], m[2] === 'No' ? 0 : +m[2].replace(/,/g, '')]));
  const days = [...html.matchAll(/<td[^>]*\bdata-date="[^>]*>/g)].map(([td]) => {
    const at = n => td.match(new RegExp(`\\b${n}="([^"]*)"`))?.[1];
    return { date: at('data-date'), level: +at('data-level'), count: counts.get(at('id')) };
  });
  // Dừng lại thay vì vẽ số sai nếu GitHub đổi cấu trúc trang
  if (days.length < 300 || days.some(d => !(d.level >= 0) || d.count === undefined)) throw new Error('Không đọc được lịch đóng góp');
  return days.sort((a, b) => a.date.localeCompare(b.date));
}
const recent = await contributions('');
const today = recent.at(-1).date;
const all = new Map();
const years = Array.from({ length: +today.slice(0, 4) - firstYear + 1 }, (_, i) => firstYear + i);
for (const days of await Promise.all(years.map(y => contributions(`?from=${y}-01-01&to=${y}-12-31`)))) for (const d of days) if (d.date <= today) all.set(d.date, d.count);
for (const d of recent) all.set(d.date, d.count);
const counts = [...all].sort(([a], [b]) => a.localeCompare(b)).map(([, n]) => n);
const total = counts.reduce((a, b) => a + b, 0);
let longest = 0, run = 0;
for (const n of counts) { run = n ? run + 1 : 0; longest = Math.max(longest, run); }
// Hôm nay chưa có đóng góp thì chuỗi vẫn tính đến hôm qua
let current = 0;
for (let i = counts.length - (counts.at(-1) ? 1 : 2); i >= 0 && counts[i]; i--) current++;

const auth = process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {};
const repos = (await (await get(`https://api.github.com/users/${user}/repos?per_page=100`, auth)).json()).filter(r => !r.fork);
const bytes = {};
for (const l of await Promise.all(repos.map(async r => (await get(r.languages_url, auth)).json()))) for (const [k, n] of Object.entries(l)) bytes[k] = (bytes[k] ?? 0) + n;
const sum = Object.values(bytes).reduce((a, b) => a + b, 0);
const langs = Object.entries(bytes).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([n, b]) => [n, b / sum * 100]);
const rest = 100 - langs.reduce((a, [, p]) => a + p, 0);
if (rest >= .05) langs.push(['Khác', rest]);

/* ---------- VẼ ---------- */
const ramp = ['#1a2350', '#2f6150', '#4f9160', '#7abf69', '#a5e075'];
const vn = n => n.toLocaleString('vi-VN'), pct = p => p.toLocaleString('vi-VN', { maximumFractionDigits: 1 }) + '%';
function panel(name, m) {
  const w = m ? 420 : 840, pad = m ? 16 : 22, inner = w - pad * 2;
  const css = tabCss + `
.col{animation:in .5s ease-out both}@keyframes in{from{opacity:0;transform:translateY(-10px)}}
.on{animation:on 5s ease-in-out infinite}@keyframes on{0%,16%,100%{filter:none}7%{filter:brightness(1.7)}}
.lang{transform-origin:${pad}px 0;animation:lang 1.4s cubic-bezier(.2,.8,.2,1) both}@keyframes lang{from{transform:scaleX(0)}}
.flame{transform-box:fill-box;transform-origin:50% 100%;animation:fl 1.3s ease-in-out infinite}@keyframes fl{50%{transform:scale(1.12,.92)}}`;
  // Ba số liệu
  const gap = m ? 8 : 12, cw = (inner - gap * 2) / 3, y0 = 54;
  let b = [[vn(total), 'Tổng đóng góp', C.blue], [`${vn(current)} ngày`, 'Chuỗi hiện tại', C.pink], [`${vn(longest)} ngày`, 'Chuỗi dài nhất', C.orange]].map(([n, l, c], i) => {
    const x = pad + i * (cw + gap), cx = x + cw / 2;
    return `<rect x="${x}" y="${y0}" width="${cw}" height="78" rx="10" fill="${C.card}"/>${text(cx, y0 + 38, n, m ? 23 : 28, c, 'font-weight="800" text-anchor="middle"')}${text(cx, y0 + 61, l, m ? 12.5 : 14, C.soft, 'text-anchor="middle"')}`
      + (i === 1 && !m ? `<path class="flame" d="M${x + 34} ${y0 + 22}c2 8 12 11 12 22a12 12 0 0 1-24 0c0-6 4-8 5-13 3 2 4 4 4 7 3-4 4-9 3-16z" fill="${C.orange}"/>` : '');
  }).join('');
  // Lịch đóng góp: mỗi cột là một tuần, bắt đầu từ Chủ nhật
  const weeks = [];
  for (const d of recent) { const wd = new Date(d.date + 'T00:00Z').getUTCDay(); if (!wd || !weeks.length) weeks.push([]); weeks.at(-1).push({ ...d, wd }); }
  const shown = weeks.slice(m ? -26 : -53), step = inner / shown.length, cell = step - (m ? 3 : 3), y1 = y0 + 128;
  let last = '', lastX = -99;
  shown.forEach((wk, i) => {
    const x = pad + i * step, mo = wk[0].date.slice(5, 7);
    if (mo !== last) { if (x - lastX > 44 && x < w - 50) { b += text(x, y1 - 10, `Th ${+mo}`, 12, C.mute); lastX = x; } last = mo; }
    b += `<g class="col" style="animation-delay:${(i * .02).toFixed(2)}s">${wk.map(d => `<rect${d.level ? ` class="on" style="animation-delay:${(1.5 + i * (m ? .1 : .05) + d.wd * .04).toFixed(2)}s"` : ''} x="${x.toFixed(1)}" y="${(y1 + d.wd * step).toFixed(1)}" width="${cell.toFixed(1)}" height="${cell.toFixed(1)}" rx="3" fill="${ramp[d.level]}"/>`).join('')}</g>`;
  });
  let y = y1 + 7 * step + 18;
  b += text(pad, y, m ? '6 tháng gần đây' : '12 tháng gần đây', 12.5, C.soft) + text(w - pad - 5 * 16 - 48, y, 'Ít', 12.5, C.soft, 'text-anchor="end"') + ramp.map((c, i) => `<rect x="${w - pad - 5 * 16 - 42 + i * 16}" y="${y - 11}" width="13" height="13" rx="3" fill="${c}"/>`).join('') + text(w - pad, y, 'Nhiều', 12.5, C.soft, 'text-anchor="end"');
  // Ngôn ngữ
  y += 38; b += text(pad, y, 'Ngôn ngữ sử dụng', 15, '#fff', 'font-weight="700"'); y += 14;
  const cols = [C.orange, C.blue, C.green, C.pink, C.mute];
  let x = pad;
  b += `<clipPath id="lb"><rect x="${pad}" y="${y}" width="${inner}" height="12" rx="6"/></clipPath><g clip-path="url(#lb)"><rect x="${pad}" y="${y}" width="${inner}" height="12" fill="${C.card}"/><g class="lang">${langs.map(([, p], i) => { const lw = inner * p / 100, r = `<rect x="${x.toFixed(1)}" y="${y}" width="${lw.toFixed(1)}" height="12" fill="${cols[i]}"/>`; x += lw; return r; }).join('')}</g></g>`;
  y += 36;
  const per = m ? 2 : langs.length;
  langs.forEach(([n, p], i) => { const lx = pad + (i % per) * (inner / per), ly = y + Math.floor(i / per) * 24; b += `<circle cx="${lx + 6}" cy="${ly - 5}" r="5" fill="${cols[i]}"/><text x="${lx + 18}" y="${ly}" font-size="13.5" fill="${C.text}">${n} <tspan fill="${C.soft}">${pct(p)}</tspan></text>`; });
  const h = Math.round(y + (Math.ceil(langs.length / per) - 1) * 24 + 20);
  file(name, w, h, `Hoạt động trên GitHub: ${vn(total)} đóng góp, chuỗi hiện tại ${current} ngày, chuỗi dài nhất ${longest} ngày. Ngôn ngữ: ${langs.map(([n, p]) => `${n} ${pct(p)}`).join(', ')}.`, css, tab(w, 'activity.log', C.green) + b);
}
panel('activity', false);
panel('activity-mobile', true);
console.log({ today, total, current, longest, langs });
