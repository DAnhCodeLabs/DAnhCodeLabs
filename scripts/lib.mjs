// Màu sắc và hàm vẽ dùng chung cho build-assets.mjs và build-activity.mjs
import { mkdirSync, writeFileSync } from 'node:fs';

const out = new URL('../assets/', import.meta.url);
mkdirSync(out, { recursive: true });

export const C = { bg: '#0e1430', deep: '#0a0f26', card: '#151d44', line: '#2f3b78', text: '#e6ebff', soft: '#b6bfe8', mute: '#7f8bbd', pink: '#ff7eb6', blue: '#82cfff', green: '#a5e075', orange: '#ffb86b', dark: '#1a1030' };
export const sans = `font-family="'Segoe UI',-apple-system,BlinkMacSystemFont,'Noto Sans',Helvetica,Arial,sans-serif"`;
export const mono = `font-family="'Cascadia Code',Consolas,Menlo,'DejaVu Sans Mono',monospace"`;
export const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
// Ước lượng bề rộng chữ (đậm) để các nhãn luôn đủ chỗ
export const tw = (s, size) => size * [...s].reduce((n, c) => n + (/[mwMW]/.test(c) ? .93 : /[A-Z0-9]/.test(c) ? .7 : /[iljt. ]/.test(c) ? .34 : .6), 0);
export const text = (x, y, s, size, fill, attr = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${attr}>${esc(s)}</text>`;
// Thẻ dự án có thêm 8px trống bên dưới để không dính nhau khi xếp dọc trên điện thoại.
// Người xem bật "giảm chuyển động" sẽ thấy ngay trạng thái cuối; chỉ còn màu của tên đổi nhẹ.
export const file = (name, w, h, title, css, body, defs = '') => writeFileSync(new URL(`${name}.svg`, out),
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h + (name.startsWith('project') ? 8 : 0)}" viewBox="0 0 ${w} ${h + (name.startsWith('project') ? 8 : 0)}" role="img" aria-label="${esc(title)}" ${sans}>
<title>${esc(title)}</title>
<style>${css}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>
<defs><clipPath id="win"><rect width="${w}" height="${h}" rx="14"/></clipPath>${defs}</defs>
<g clip-path="url(#win)"><rect width="${w}" height="${h}" fill="${C.bg}"/>
${body}</g>
<rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="14" fill="none" stroke="${C.line}"/>
</svg>
`);
export const tab = (w, name, color, others = []) => {
  const tw = name.length * 7.7 + 40;
  let x = tw + 20;
  return `<rect width="${w}" height="38" fill="${C.deep}"/><rect width="${tw}" height="38" fill="${C.bg}"/><rect class="tabline" width="${tw}" height="3" fill="${color}"/>
<g ${mono}>${text(20, 25, name, 13, C.text)}${others.map(o => { const t = text(x, 25, o, 13, C.mute); x += o.length * 7.7 + 28; return t; }).join('')}</g>`;
};
export const tabCss = `.tabline{transform-origin:0 0;animation:tl 1s ease-out both}@keyframes tl{from{transform:scaleX(0)}}`;
