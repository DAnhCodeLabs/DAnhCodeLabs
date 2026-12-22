// Tạo các ảnh SVG động trong assets/. Sửa chữ ở phần NỘI DUNG rồi chạy: node scripts/build-assets.mjs
import { mkdirSync, writeFileSync } from 'node:fs';

const out = new URL('../assets/', import.meta.url);
mkdirSync(out, { recursive: true });

/* ---------- NỘI DUNG ---------- */
const profile = [
  ['name', '"Lê Đình Anh"'],
  ['role', '"Aspiring Fullstack Developer"'],
  ['stack', '["React", "Node.js", "MongoDB"]'],
  ['learning', '["API", "UI/UX"]'],
  ['location', '"Việt Nam"'],
  ['remote', 'true'],
];
const skills = [
  ['Giao diện', ['React', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3']],
  ['Máy chủ', ['Node.js', 'Express', 'Socket.IO', 'Python']],
  ['Dữ liệu', ['MongoDB']],
  ['Công cụ', ['Git', 'GitHub', 'npm', 'Postman', 'Figma', 'VS Code']],
];
const goals = [
  ['Hiện đang làm', ['Dự án web thực tiễn', 'Luyện kỹ năng React và Node.js', 'Tích cực đẩy code lên GitHub']],
  ['Đang học', ['Triển khai fullstack', 'Xây dựng API với MongoDB', 'Tối ưu UI/UX']],
  ['Mục tiêu', ['Trở thành lập trình viên fullstack', 'Làm việc ở môi trường chuyên nghiệp', 'Đóng góp mã nguồn mở']],
];
const email = 'danhcodelabs@gmail.com';

/* ---------- DÙNG CHUNG ---------- */
const C = { bg: '#0e1430', deep: '#0a0f26', card: '#151d44', line: '#2f3b78', text: '#e6ebff', soft: '#b6bfe8', mute: '#7f8bbd', pink: '#ff7eb6', blue: '#82cfff', green: '#a5e075', orange: '#ffb86b', dark: '#1a1030' };
const sans = `font-family="'Segoe UI',-apple-system,BlinkMacSystemFont,'Noto Sans',Helvetica,Arial,sans-serif"`;
const mono = `font-family="'Cascadia Code',Consolas,Menlo,'DejaVu Sans Mono',monospace"`;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
// Ước lượng bề rộng chữ (đậm) để các nhãn luôn đủ chỗ
const tw = (s, size) => size * [...s].reduce((n, c) => n + (/[mwMW]/.test(c) ? .93 : /[A-Z0-9]/.test(c) ? .7 : /[iljt. ]/.test(c) ? .34 : .6), 0);
const text = (x, y, s, size, fill, attr = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${attr}>${esc(s)}</text>`;
// Thẻ dự án có thêm 8px trống bên dưới để không dính nhau khi xếp dọc trên điện thoại.
// Người xem bật "giảm chuyển động" sẽ thấy ngay trạng thái cuối; chỉ còn màu của tên đổi nhẹ.
const file = (name, w, h, title, css, body, defs = '') => writeFileSync(new URL(`${name}.svg`, out),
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
const tab = (w, name, color, others = []) => {
  const tw = name.length * 7.7 + 40;
  let x = tw + 20;
  return `<rect width="${w}" height="38" fill="${C.deep}"/><rect width="${tw}" height="38" fill="${C.bg}"/><rect class="tabline" width="${tw}" height="3" fill="${color}"/>
<g ${mono}>${text(20, 25, name, 13, C.text)}${others.map(o => { const t = text(x, 25, o, 13, C.mute); x += o.length * 7.7 + 28; return t; }).join('')}</g>`;
};
const tabCss = `.tabline{transform-origin:0 0;animation:tl 1s ease-out both}@keyframes tl{from{transform:scaleX(0)}}`;

/* ---------- 1. MÀN HÌNH CODE ---------- */
const tokens = v => [...v.matchAll(/"[^"]*"|true|[[\],\s]+/g)].map(([t]) => `<tspan fill="${t[0] === '"' ? C.green : t === 'true' ? C.pink : C.text}">${esc(t)}</tspan>`).join('');
function editor(name, m) {
  const w = m ? 420 : 840, h = m ? 622 : 380;
  const size = m ? 13 : 14, adv = m ? 7.6 : 8.2, step = 30, top = 76, left = m ? 42 : 58;
  const rows = [
    { n: 13, html: `<tspan fill="${C.pink}">const</tspan><tspan fill="${C.orange}"> dev</tspan><tspan fill="${C.text}"> = {</tspan>` },
    ...profile.map(([k, v]) => ({ key: k, n: k.length + v.length + 5, html: `<tspan fill="${C.blue}">\u00a0\u00a0${k}</tspan><tspan fill="${C.text}">: </tspan>${tokens(v)}<tspan fill="${C.text}">,</tspan>` })),
    { n: 2, html: `<tspan fill="${C.text}">};</tspan>` },
  ];
  let t = 0.5, css = tabCss + `
.cover{transform-box:fill-box;transform-origin:100% 50%;transform:scaleX(0)}
@keyframes type{from{transform:scaleX(1)}to{transform:scaleX(0)}}
.caret{opacity:0}@keyframes show{0%,100%{opacity:1}}
.blink{animation:show2 .01s both,blink 1.1s steps(1) infinite}@keyframes show2{from{opacity:0}}@keyframes blink{50%{opacity:0}}
.scan{animation:scan 16s steps(1) infinite}
@keyframes scan{${rows.map((_, i) => `${(i * 100 / rows.length).toFixed(1)}%{transform:translateY(${i * step}px)}`).join('')}}
.up{animation:up .7s cubic-bezier(.2,1.3,.4,1) both}@keyframes up{from{opacity:0;transform:translateY(16px)}}
.orb{animation:orb 11s ease-in-out infinite alternate}@keyframes orb{to{transform:translate(-70px,46px) scale(1.25)}}
.orb2{animation:orb2 13s ease-in-out infinite alternate}@keyframes orb2{to{transform:translate(80px,-40px)}}
.dot{animation:dot 1.8s ease-in-out infinite}@keyframes dot{50%{opacity:.25}}
.ring{transform-box:fill-box;transform-origin:center;animation:ring 1.8s ease-out infinite}@keyframes ring{from{opacity:.8}to{opacity:0;transform:scale(3.2)}}
.bar{animation:bar 6s linear infinite}@keyframes bar{from{transform:translateX(-200px)}to{transform:translateX(${w}px)}}`;
  const done = {};
  const code = rows.map((r, i) => {
    const y = top + i * step, len = r.n * adv, d = Math.max(.2, r.n * .026), s = t;
    t += d + .14; if (r.key) done[r.key] = (s + d).toFixed(2);
    css += `\n#l${i}{animation:type ${d.toFixed(2)}s steps(${r.n}) ${s.toFixed(2)}s backwards}#c${i}{animation:show ${d.toFixed(2)}s linear ${s.toFixed(2)}s,mv${i} ${d.toFixed(2)}s steps(${r.n}) ${s.toFixed(2)}s}@keyframes mv${i}{to{transform:translateX(${len.toFixed(1)}px)}}`;
    return `${text(left - 14, y, String(i + 1), size - 1, '#5b689f', 'text-anchor="end"')}<text x="${left}" y="${y}" font-size="${size}" textLength="${len.toFixed(1)}" lengthAdjust="spacingAndGlyphs">${r.html}</text>
<rect class="cover" id="l${i}" x="${left - 1}" y="${y - 17}" width="${(len + 3).toFixed(1)}" height="25" fill="${C.bg}"/><rect class="caret" id="c${i}" x="${left}" y="${y - 14}" width="8" height="18" fill="${C.orange}"/>`;
  }).join('\n');
  const end = t.toFixed(2), lastY = top + (rows.length - 1) * step;
  const px = m ? 16 : 500, py = m ? 312 : 58, pw = m ? 388 : 322, ph = m ? 264 : 266;
  const at = (key, body, extra = 0) => `<g class="up" style="animation-delay:${(+done[key] + extra).toFixed(2)}s">${body}</g>`;
  let cx = px + 24;
  const chips = profile[2][1].match(/[^[\]", ][^"]*(?=")/g).filter(s => /\w/.test(s)).map((s, i) => {
    const cw = Math.round(tw(s, 14) + 26), col = [C.blue, C.green, C.orange][i % 3], g = at('stack', `<rect x="${cx}" y="${py + 170}" width="${cw}" height="32" rx="16" fill="${col}"/>${text(cx + cw / 2, py + 191, s, 14, C.dark, 'font-weight="700" text-anchor="middle"')}`, i * .15);
    cx += cw + 8; return g;
  }).join('');
  css += `\n#fin{animation-delay:${end}s,${end}s}`;
  file(name, w, h, 'Lê Đình Anh, Aspiring Fullstack Developer. Turning ideas into web apps.', css, `
<rect class="scan" x="0" y="${top - 20}" width="${m ? w : 484}" height="${step}" fill="${C.card}" opacity=".55"/>
${tab(w, 'profile.js', C.pink, m ? ['skills.css'] : ['projects.json', 'skills.css'])}
<g ${mono} xml:space="preserve">${code}<rect id="fin" class="blink" x="${left + 2 * adv + 3}" y="${lastY - 14}" width="8" height="18" fill="${C.orange}"/></g>
<g clip-path="url(#pv)"><rect x="${px}" y="${py}" width="${pw}" height="${ph}" fill="#1b2558"/>
<circle class="orb" cx="${px + pw - 40}" cy="${py + 70}" r="120" fill="url(#o1)"/><circle class="orb2" cx="${px + 40}" cy="${py + ph - 10}" r="130" fill="url(#o2)"/>
<rect x="${px}" y="${py}" width="${pw}" height="30" fill="${C.deep}" opacity=".7"/><rect x="${px + pw / 2 - 90}" y="${py + 7}" width="180" height="16" rx="8" fill="#33407f"/>${text(px + pw / 2, py + 19, 'localhost:3000', 11, '#d5dcff', 'text-anchor="middle"')}</g>
<rect x="${px + .5}" y="${py + .5}" width="${pw - 1}" height="${ph - 1}" rx="12" fill="none" stroke="#4d5ba8"/>
${at('name', text(px + 23, py + 92, 'Lê Đình Anh', 46, 'url(#nm)', 'font-weight="800" letter-spacing="-1"'))}
${at('role', text(px + 24, py + 124, 'Aspiring Fullstack Developer', 17, '#fff', 'font-weight="600"') + text(px + 24, py + 148, 'Turning ideas into web apps', 14, '#cdd3fa'))}
${chips}
${at('remote', `<circle class="ring" cx="${px + 31}" cy="${py + 226}" r="5" fill="${C.green}"/><circle cx="${px + 31}" cy="${py + 226}" r="5" fill="${C.green}"/>${text(px + 46, py + 231, 'Việt Nam, sẵn sàng làm việc từ xa', 14, '#fff')}`)}
<rect y="${h - 30}" width="${w}" height="30" fill="${C.pink}"/><rect class="bar" y="${h - 30}" width="200" height="30" fill="url(#sh)"/>
<g ${mono}>${text(18, h - 10, 'main', 13, C.dark, 'font-weight="700"')}${text(w - 18, h - 10, m ? 'JavaScript' : 'JavaScript · UTF-8', 13, C.dark, 'text-anchor="end"')}</g>`,
  `<clipPath id="pv"><rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="12"/></clipPath>
<radialGradient id="o1"><stop stop-color="${C.pink}" stop-opacity=".6"/><stop offset="1" stop-color="${C.pink}" stop-opacity="0"/></radialGradient><radialGradient id="o2"><stop stop-color="#4aa8ff" stop-opacity=".55"/><stop offset="1" stop-color="#4aa8ff" stop-opacity="0"/></radialGradient>
<linearGradient id="sh"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="nm" gradientUnits="userSpaceOnUse" x1="${px}" x2="${px + 280}" y1="0" y2="0" spreadMethod="reflect"><stop stop-color="${C.blue}"/><stop offset="1" stop-color="${C.pink}"/><animateTransform attributeName="gradientTransform" type="translate" from="0" to="560" dur="7s" repeatCount="indefinite"/></linearGradient>`);
}

/* ---------- 2. DỰ ÁN ---------- */
const cardCss = tabCss + `
.go{animation:go 1.4s ease-in-out infinite}@keyframes go{50%{transform:translateX(6px)}}`;
const cardText = (title, lines, tech, col) => {
  let x = 22;
  return text(22, 232, title, 21, '#fff', 'font-weight="700"') + lines.map((l, i) => text(22, 257 + i * 20, l, 14, C.soft)).join('')
    + tech.map(t => { const w = Math.round(tw(t, 12.5) + 22), s = `<rect x="${x}" y="296" width="${w}" height="26" rx="13" fill="${C.card}" stroke="${C.line}"/>${text(x + w / 2, 313.5, t, 12.5, col, 'font-weight="600" text-anchor="middle"')}`; x += w + 6; return s; }).join('')
    + `<g class="go"><path d="M372 225h16M382 219l7 6-7 6" fill="none" stroke="${col}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g>`;
};
function docbooking() {
  // Vòng lặp 8 giây: con trỏ chọn giờ khám → đặt thành công → chatbot trả lời
  const css = cardCss + `
.cur{animation:cur 8s ease-in-out infinite}@keyframes cur{0%{transform:translate(-120px,70px)}18%,24%{transform:none}21%{transform:scale(.88)}40%,100%{transform:translate(40px,74px)}}
.cur{transform-origin:178px 118px}
.pick{transform-box:fill-box;transform-origin:center;animation:pick 8s infinite}@keyframes pick{0%,21%{transform:scale(0)}26%{transform:scale(1.18)}29%,94%{transform:scale(1);opacity:1}100%{opacity:0}}
.tick{stroke-dasharray:26;animation:tick 8s infinite}@keyframes tick{0%,26%{stroke-dashoffset:26}34%,94%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}}
.q{animation:q 8s infinite}@keyframes q{0%,36%{opacity:0;transform:translateY(10px)}41%,94%{opacity:1;transform:none}100%{opacity:0}}
.think{animation:th 8s infinite}@keyframes th{0%,45%{opacity:0}47%,60%{opacity:1}62%,100%{opacity:0}}
.ans{animation:ans 8s infinite}@keyframes ans{0%,61%{opacity:0;transform:translateY(10px)}66%,94%{opacity:1;transform:none}100%{opacity:0}}
.d{animation:d .9s ease-in-out infinite}@keyframes d{50%{transform:translateY(-4px)}}`;
  let cal = `<rect x="22" y="56" width="206" height="140" rx="10" fill="${C.card}" stroke="${C.line}"/><path d="M22 66a10 10 0 0 1 10-10h186a10 10 0 0 1 10 10v16H22z" fill="${C.blue}"/>${text(34, 74, 'Chọn giờ khám', 12.5, C.dark, 'font-weight="700"')}`;
  ['08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '14:00', '14:30', '15:00'].forEach((s, i) => {
    const x = 32 + (i % 3) * 64, y = 91 + Math.floor(i / 3) * 34, off = i === 1 || i === 6;
    cal += `<rect x="${x}" y="${y}" width="58" height="27" rx="6" fill="${off ? C.deep : '#26326b'}"/>${text(x + 29, y + 18, s, 12.5, off ? '#5b689f' : C.text, 'text-anchor="middle"')}`;
    if (i === 5) cal += `<g class="pick"><rect x="${x}" y="${y}" width="58" height="27" rx="6" fill="${C.green}"/></g><path class="tick" d="M${x + 20} ${y + 14}l6 6 12-12" fill="none" stroke="${C.dark}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
  });
  const chat = `<rect x="240" y="56" width="152" height="140" rx="10" fill="${C.deep}" stroke="${C.line}"/>${text(252, 76, 'Chatbot AI', 12.5, C.blue, 'font-weight="700"')}
<g class="q"><rect x="272" y="88" width="110" height="30" rx="10" fill="${C.pink}"/>${text(327, 107, 'Lịch của tôi?', 12.5, C.dark, 'text-anchor="middle" font-weight="600"')}</g>
<g class="think"><rect x="250" y="128" width="52" height="28" rx="10" fill="#26326b"/>${[0, 1, 2].map(i => `<circle class="d" style="animation-delay:${i * .15}s" cx="${265 + i * 11}" cy="143" r="3" fill="${C.text}"/>`).join('')}</g>
<g class="ans"><rect x="250" y="128" width="126" height="48" rx="10" fill="#26326b"/>${text(261, 148, 'Bạn có lịch khám', 12.5, C.text)}${text(261, 165, 'lúc 10:30.', 12.5, C.green, 'font-weight="700"')}</g>`;
  file('project-docbooking', 414, 340, 'docbooking: hệ thống đặt lịch khám bệnh online, có trang quản trị và chatbot AI. React, Node.js, MongoDB, Python.', css,
    tab(414, 'docbooking', C.blue) + cal + chat + `<path class="cur" d="M178 142l0 20 5-5 4 9 5-2-4-9h7z" transform="translate(12 0)" fill="#fff" stroke="${C.dark}" stroke-width="1.5"/>`
    + cardText('docbooking', ['Hệ thống đặt lịch khám bệnh online,', 'có trang quản trị và chatbot AI'], ['React', 'Node.js', 'MongoDB', 'Python'], C.blue));
}
function shop() {
  // Vòng lặp 6 giây: sản phẩm lần lượt bay vào giỏ, số lượng tăng dần
  const css = cardCss + `
.f0{animation:f0 6s ease-in infinite}.f1{animation:f1 6s ease-in infinite}
@keyframes f0{0%,14%{transform:none;opacity:1}18%{transform:translateY(-10px)}32%{transform:translate(276px,44px) scale(.3);opacity:1}33%,92%{transform:translate(276px,44px) scale(.3);opacity:0}93%{transform:scale(.6);opacity:0}100%{transform:none;opacity:1}}
@keyframes f1{0%,44%{transform:none;opacity:1}48%{transform:translateY(-10px)}62%{transform:translate(184px,44px) scale(.3);opacity:1}63%,92%{transform:translate(184px,44px) scale(.3);opacity:0}93%{transform:scale(.6);opacity:0}100%{transform:none;opacity:1}}
.f0,.f1,.cart,.b{transform-box:fill-box;transform-origin:center}
.cart{animation:cart 6s infinite}@keyframes cart{0%,31%,40%,61%,70%,100%{transform:none}35%,65%{transform:scale(1.14) rotate(-5deg)}}
.n0{animation:n0 6s steps(1) infinite}@keyframes n0{0%{opacity:1}32%{opacity:0}96%{opacity:1}}
.n1{opacity:0;animation:n1 6s steps(1) infinite}@keyframes n1{0%{opacity:0}32%{opacity:1}62%{opacity:0}}
.n2{opacity:0;animation:n2 6s steps(1) infinite}@keyframes n2{0%{opacity:0}62%{opacity:1}96%{opacity:0}}
.b{animation:bolt 1.2s ease-in-out infinite}@keyframes bolt{50%{transform:scale(1.25)}}
.time{animation:time 6s linear infinite}@keyframes time{from{transform:none}to{transform:scaleX(.12)}}.time{transform-origin:128px 0}`;
  const icon = [
    x => `<path d="M${x + 22} 112l13-9h10l13 9-6 11-6-4v24H${x + 34}v-24l-6 4z" fill="${C.pink}"/>`,
    x => `<path d="M${x + 16} 130c10 0 14-6 18-13l12 12c6 4 16 3 18 11v3H${x + 16}z" fill="${C.blue}"/><path d="M${x + 16} 143h48" stroke="#fff" stroke-width="3"/>`,
    x => `<rect x="${x + 27}" y="102" width="26" height="42" rx="5" fill="${C.orange}"/><rect x="${x + 31}" y="108" width="18" height="27" fill="${C.dark}"/>`,
  ];
  const items = icon.map((f, i) => { const x = 22 + i * 92; return `<rect x="${x}" y="92" width="80" height="104" rx="10" fill="${C.card}" stroke="${C.line}"/><g class="${i < 2 ? 'f' + i : ''}">${f(x)}</g><path d="M${x + 14} 162h52" stroke="${C.mute}" stroke-width="5" stroke-linecap="round"/><path d="M${x + 14} 178h30" stroke="${C.green}" stroke-width="5" stroke-linecap="round"/>`; }).join('');
  file('project-ecommerce', 414, 340, 'ecommerce-shopee: website thương mại điện tử có giỏ hàng, voucher, flash sale, chat và trang quản trị. React, Node.js, MongoDB, Socket.IO.', css,
    tab(414, 'ecommerce-shopee', C.green) + `<path class="b" d="M34 54l-10 15h7l-3 12 13-17h-8z" fill="${C.orange}"/>${text(48, 73, 'Flash Sale', 14, C.orange, 'font-weight="700"')}<rect x="128" y="64" width="158" height="8" rx="4" fill="${C.card}"/><rect class="time" x="128" y="64" width="158" height="8" rx="4" fill="${C.orange}"/>`
    + items + `<g class="cart"><circle cx="346" cy="144" r="42" fill="${C.green}"/><path d="M324 128h7l6 25h22l6-18h-31" fill="none" stroke="${C.dark}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="341" cy="162" r="4" fill="${C.dark}"/><circle cx="356" cy="162" r="4" fill="${C.dark}"/></g><circle cx="376" cy="112" r="14" fill="${C.pink}"/>${[0, 1, 2].map(n => text(376, 117, String(n), 14, C.dark, `class="n${n}" font-weight="800" text-anchor="middle"`)).join('')}`
    + cardText('ecommerce-shopee', ['Website thương mại điện tử: giỏ hàng,', 'voucher, flash sale, chat và quản trị'], ['React', 'Node.js', 'MongoDB', 'Socket.IO'], C.green));
}

/* ---------- 3. KỸ NĂNG ---------- */
function skillPanel(name, m) {
  const w = m ? 420 : 840, cols = [C.blue, C.green, C.orange, C.pink];
  let y = 58, k = 0, body = '';
  skills.forEach(([g, list], gi) => {
    const x0 = m ? 20 : 150; let x = x0;
    body += text(20, y + 22, g, 15, cols[gi], 'font-weight="700"');
    if (m) y += 34;
    for (const s of list) {
      const cw = Math.round(tw(s, 14.5) + 45);
      if (x + cw > w - 16) { x = x0; y += 42; }
      body += `<g class="pop" style="animation-delay:${(k * .07).toFixed(2)}s"><rect x="${x}" y="${y}" width="${cw}" height="34" rx="17" fill="${C.card}" stroke="${C.line}"/><rect class="glow" style="animation-delay:${(k * .35).toFixed(2)}s" x="${x}" y="${y}" width="${cw}" height="34" rx="17" fill="${cols[gi]}" fill-opacity=".2" stroke="${cols[gi]}" stroke-width="1.5"/><circle cx="${x + 17}" cy="${y + 17}" r="4.5" fill="${cols[gi]}"/>${text(x + 29, y + 22, s, 14.5, C.text, 'font-weight="600"')}</g>`;
      x += cw + 8; k++;
    }
    y += m ? 50 : 46;
  });
  const css = tabCss + `
.pop{transform-box:fill-box;transform-origin:center;animation:pop .6s cubic-bezier(.2,1.5,.4,1) both}@keyframes pop{from{opacity:0;transform:scale(.6)}}
.glow{opacity:0;animation:glow ${(k * .35).toFixed(2)}s ease-in-out infinite}@keyframes glow{0%,14%,100%{opacity:0}5%{opacity:1}}`;
  file(name, w, y + 8, 'Kỹ năng. ' + skills.map(([g, l]) => `${g}: ${l.join(', ')}`).join('. ') + '.', css, tab(w, 'skills.css', C.blue) + body);
}

/* ---------- 4. MỤC TIÊU ---------- */
function goalPanel(name, m) {
  const w = m ? 420 : 840, h = m ? 494 : 206, cols = [C.orange, C.blue, C.pink];
  const css = tabCss + `
.spin{transform-box:fill-box;transform-origin:center;animation:spin 2.4s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}
.w{animation:w 1.2s ease-in-out infinite}.w,.t{transform-box:fill-box}.w{transform-origin:50% 100%}@keyframes w{50%{transform:scaleY(.35)}}
.t{transform-origin:center;animation:t 2s ease-out infinite}@keyframes t{from{opacity:1;transform:scale(.4)}to{opacity:0;transform:scale(1.5)}}
.run{animation:run 4s ease-in-out infinite}@keyframes run{from{transform:translateX(-80px)}to{transform:translateX(${m ? 380 : 258}px)}}`;
  const icons = [
    (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="${C.line}" stroke-width="3"/><circle class="spin" cx="${x}" cy="${y}" r="9" fill="none" stroke="${C.orange}" stroke-width="3" stroke-dasharray="18 60" stroke-linecap="round"/>`,
    (x, y) => [0, 1, 2].map(i => `<rect class="w" style="animation-delay:${i * .2}s" x="${x - 10 + i * 8}" y="${y - 9}" width="5" height="18" rx="2" fill="${C.blue}"/>`).join(''),
    (x, y) => `<circle class="t" cx="${x}" cy="${y}" r="11" fill="none" stroke="${C.pink}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="5" fill="${C.pink}"/>`,
  ];
  const body = goals.map(([g, list], i) => {
    const cw = m ? 388 : 262, x = m ? 16 : 16 + i * 273, y = m ? 54 + i * 144 : 54, id = `g${i}`;
    return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${cw}" height="136" rx="10"/></clipPath><g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${cw}" height="136" fill="${C.card}"/><rect class="run" style="animation-delay:${i * -1.3}s" x="${x}" y="${y}" width="80" height="3" fill="${cols[i]}"/></g>${icons[i](x + 24, y + 28)}${text(x + 44, y + 34, g, 16, '#fff', 'font-weight="700"')}${list.map((l, j) => text(x + 16, y + 67 + j * 24, l, m ? 14.5 : 13, C.soft)).join('')}`;
  }).join('');
  file(name, w, h, goals.map(([g, l]) => `${g}: ${l.join(', ')}`).join('. ') + '.', css, tab(w, 'goals.md', C.orange) + body);
}

/* ---------- 5. LIÊN HỆ ---------- */
function contact(name, m) {
  const w = m ? 420 : 840, cmd = `mail ${email}`, adv = m ? 8.6 : 9.4, size = m ? 14.5 : 16, len = cmd.length * adv, x = 44;
  // Gõ lại lệnh mỗi 9 giây, phần lớn thời gian dòng chữ hiện đầy đủ
  const css = `
.cover{transform-box:fill-box;transform-origin:100% 50%;transform:scaleX(0);animation:c 9s steps(${cmd.length}) infinite}@keyframes c{0%{transform:scaleX(1)}18%,100%{transform:scaleX(0)}}
.k{transform:translateX(${len}px);animation:k 9s steps(${cmd.length}) infinite}@keyframes k{0%{transform:none}18%,100%{transform:translateX(${len}px)}}
.bl{animation:bl 1.1s steps(1) infinite}@keyframes bl{50%{opacity:0}}
.env{animation:env 2.6s ease-in-out infinite}@keyframes env{50%{transform:translateY(-5px)}}`;
  const h = m ? 118 : 92, bx = m ? 20 : 652, by = m ? 66 : 26, bw = m ? 380 : 168;
  file(name, w, h, `Liên hệ: ${email}. Tôi luôn sẵn sàng học hỏi và hợp tác.`, css, `<rect width="${w}" height="${h}" fill="${C.deep}"/>
<g ${mono}>${text(20, 42, '$', size, C.green, 'font-weight="700"')}<text x="${x}" y="42" font-size="${size}" fill="${C.text}" textLength="${len}" lengthAdjust="spacingAndGlyphs">${cmd}</text></g>
<rect class="cover" x="${x - 1}" y="22" width="${len + 3}" height="28" fill="${C.deep}"/><g class="k"><rect class="bl" x="${x + 3}" y="26" width="9" height="20" fill="${C.orange}"/></g>
${m ? '' : text(20, 70, 'Tôi luôn sẵn sàng học hỏi và hợp tác.', 14, C.soft)}
<rect x="${bx}" y="${by}" width="${bw}" height="40" rx="20" fill="${C.pink}"/><g class="env" fill="none" stroke="${C.dark}" stroke-width="2" stroke-linejoin="round"><rect x="${bx + bw / 2 - 54}" y="${by + 13}" width="20" height="14" rx="2"/><path d="M${bx + bw / 2 - 54} ${by + 15}l10 7 10-7"/></g>${text(bx + bw / 2 + 12, by + 25.5, 'Gửi email', 15, C.dark, 'font-weight="700" text-anchor="middle"')}`);
}

editor('editor', false); editor('editor-mobile', true);
docbooking(); shop();
skillPanel('skills', false); skillPanel('skills-mobile', true);
goalPanel('goals', false); goalPanel('goals-mobile', true);
contact('contact', false); contact('contact-mobile', true);
