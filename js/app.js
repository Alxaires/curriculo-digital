/* Product Signature — Luxury Editorial · Digital Career Experience
   Estático, sem build. Dados: js/data.js (oficial) + js/data.extra.js (complementos do PDF).
   Rotas legadas preservadas: #/curriculo · #/cases · #/cases/<id> */
(function () {
"use strict";
const BASE = window.SITE, C = window.CASES, X = window.SITE_X, UX = window.I18N_X, app = document.getElementById("app");
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
const SECS = ["inicio", "trajetoria", "experiencia", "competencias", "formacao", "cases", "contato"];

/* ---------- Idiomas: PT = data.js, EN = SITE_EN; extras do PDF por cima ---------- */
function buildEn() {
  const E = window.SITE_EN || {}, en = Object.assign({}, BASE, E);
  en.experiencia = BASE.experiencia.map((e, i) => Object.assign({}, e, (E.experiencia || [])[i]));
  en.historia = Object.assign({}, BASE.historia, E.historia, { capitulos: BASE.historia.capitulos.map((c, i) => Object.assign({}, c, ((E.historia || {}).capitulos || [])[i])) });
  const keys = E.ferramentasKeys || [];
  en.ferramentas = Object.fromEntries(Object.entries(BASE.ferramentas).map(([k, v], i) => [keys[i] || k, v]));
  return en;
}
function withExtras(S, l) {
  const x = X[l], o = Object.assign({}, S);
  o.especialidades = S.especialidades.map(t => t.replace(/\s*\(GA4, BigQuery, SQL\)/, ""));
  o.resumoCompleto = x.resumoCompleto; o.grupos = x.grupos; o.formacao = x.formacao; o.idiomas = x.idiomas;
  o.expResultados = x.expResultados; o.capEmpresas = X.pt.capEmpresas; o.telefone = x.telefone;
  o.experiencia = S.experiencia.map((e, i) => i === 1 ? Object.assign({}, e, { itens: e.itens.map((t, k) => k === 3 ? x.globoCartola : t) }) : e);
  const keys = Object.keys(S.ferramentas), pk = Object.keys(BASE.ferramentas);
  o.ferramentas = Object.fromEntries(keys.map((k, i) => [k, S.ferramentas[k].concat((X.pt.ferramentasExtra[pk[i]] || []))]));
  return o;
}
const LANGS = { pt: withExtras(BASE, "pt"), en: withExtras(buildEn(), "en") };
let lang = "pt"; try { lang = localStorage.getItem("lang") === "en" ? "en" : "pt"; } catch (e) {}
let S = LANGS[lang], U = Object.assign({}, window.I18N[lang], UX[lang]);

/* ---------- Ícones de ferramentas (simple-icons, em máscara monocromática) ---------- */
const TOOL_ICON = { "GA4": "googleanalytics", "GTM": "googletagmanager", "BigQuery": "googlebigquery", "Python": "python", "Mixpanel": "mixpanel", "Hotjar": "hotjar", "PostHog": "posthog", "Looker Studio": "looker", "Jira": "jira", "Notion": "notion", "Confluence": "confluence", "Miro": "miro", "Google Ads": "googleads", "Meta Ads": "meta", "Salesforce": "salesforce", "Snowflake": "snowflake", "n8n": "n8n", "Make": "make", "Claude": "claude", "ChatGPT": "openai" };

/* ---------- Arte: hero ---------- */
function waves(n, y0, amp, gap, ph, op) {
  let out = "";
  for (let i = 0; i < n; i++) {
    let d = "";
    for (let x = -40; x <= 1640; x += 24) {
      const y = y0 + i * gap + Math.sin(x / 210 + ph + i * .16) * amp * (1 - i / (n * 1.6)) + Math.sin(x / 90 + i * .4) * (amp * .12);
      d += (x === -40 ? "M" : "L") + x + " " + y.toFixed(1);
    }
    out += `<path d="${d}" stroke="url(#wv)" stroke-opacity="${(op * (1 - i / (n * 1.25))).toFixed(2)}"/>`;
  }
  return out;
}
function heroBack() {
  return `<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="slab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#98BBD8" stop-opacity=".30"/><stop offset=".55" stop-color="#345A80" stop-opacity=".16"/><stop offset="1" stop-color="#091322" stop-opacity="0"/></linearGradient>
    <linearGradient id="slabE" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#EEF3FA" stop-opacity=".55"/><stop offset="1" stop-color="#98BBD8" stop-opacity="0"/></linearGradient>
    <linearGradient id="rib" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#162E4D" stop-opacity=".1"/><stop offset=".45" stop-color="#98BBD8" stop-opacity=".2"/><stop offset=".6" stop-color="#EEF3FA" stop-opacity=".1"/><stop offset="1" stop-color="#345A80" stop-opacity=".06"/></linearGradient>
    <linearGradient id="ribE" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#98BBD8" stop-opacity="0"/><stop offset=".5" stop-color="#EEF3FA" stop-opacity=".75"/><stop offset="1" stop-color="#98BBD8" stop-opacity="0"/></linearGradient>
    <linearGradient id="wv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#345A80" stop-opacity=".1"/><stop offset=".5" stop-color="#98BBD8" stop-opacity="1"/><stop offset="1" stop-color="#4C8DFF" stop-opacity=".25"/></linearGradient>
    <radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#4C8DFF" stop-opacity=".30"/><stop offset="1" stop-color="#4C8DFF" stop-opacity="0"/></radialGradient>
    <filter id="soft"><feGaussianBlur stdDeviation="14"/></filter>
  </defs>
  <ellipse cx="1060" cy="330" rx="640" ry="400" fill="url(#glow)"/>
  <ellipse cx="260" cy="900" rx="520" ry="260" fill="url(#glow)" opacity=".7"/>
  <g class="L" style="--d:10">
    <path d="M120 140 340 90 340 760 120 820Z" fill="url(#slab)"/><path d="M120 140 120 820" stroke="url(#slabE)" stroke-width="1.5"/>
    <path d="M1300 210 1520 160 1520 700 1300 760Z" fill="url(#slab)" opacity=".8"/><path d="M1300 210 1300 760" stroke="url(#slabE)" stroke-width="1.5"/>
    <path d="M520 60 700 40 700 520 520 560Z" fill="url(#slab)" opacity=".55"/><path d="M520 60 520 560" stroke="url(#slabE)" stroke-width="1"/>
  </g>
  <g class="L" style="--d:26">
    <path class="drift" d="M-120 820C240 560 520 960 900 700S1380 360 1760 120L1760 250C1380 480 1100 880 760 960S120 760 -120 960Z" fill="url(#rib)"/>
    <path d="M-120 820C240 560 520 960 900 700S1380 360 1760 120" stroke="url(#ribE)" stroke-width="1.6"/>
    <path class="drift d2" d="M700 -40C960 130 1230 90 1420 330S1520 640 1720 700L1720 780C1480 740 1330 620 1220 430S840 150 560 40Z" fill="url(#rib)" opacity=".8"/>
    <path d="M700 -40C960 130 1230 90 1420 330S1520 640 1720 700" stroke="url(#ribE)" stroke-width="1.4"/>
  </g>
  <g class="L" style="--d:44" stroke-width="1">${waves(26, 640, 60, 11, .6, .62)}</g>
  <g class="L" style="--d:50">${[[310, 700], [820, 612], [1180, 520], [1390, 586]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="3.2" fill="#EEF3FA"/><circle class="pulse" style="animation-delay:${i * 1.1}s" cx="${x}" cy="${y}" r="9" stroke="#98BBD8" stroke-opacity=".55"/>`).join("")}</g>
</svg>`;
}
function heroFront() {
  return `<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#EEF3FA" stop-opacity="0"/><stop offset=".5" stop-color="#EEF3FA" stop-opacity=".42"/><stop offset="1" stop-color="#EEF3FA" stop-opacity="0"/></linearGradient>
    <linearGradient id="fl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#98BBD8" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#4C8DFF" stop-opacity="0"/></linearGradient>
    <filter id="gl" x="-10%" y="-40%" width="120%" height="180%"><feGaussianBlur stdDeviation="5"/></filter>
  </defs>
  <g class="L" style="--d:60">
    <path d="M-60 520C260 300 620 640 960 430S1400 250 1700 330" stroke="#98BBD8" stroke-width="5" opacity=".35" filter="url(#gl)"/>
    <path d="M-60 520C260 300 620 640 960 430S1400 250 1700 330" stroke="url(#fl)" stroke-width="2"/>
    <path d="M-60 560C260 350 620 690 960 480S1400 310 1700 390" stroke="url(#fl)" stroke-width="1" opacity=".75"/>
    <path d="M200 80C420 260 620 330 900 340S1300 260 1500 40" stroke="url(#fl)" stroke-width="1.4" opacity=".85"/>
    ${[[470, 410], [760, 520], [1010, 425], [1290, 300]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="9" fill="#fff" opacity=".35" filter="url(#gl)"/><circle cx="${x}" cy="${y}" r="3.2" fill="#fff"/><circle class="pulse" style="animation-delay:${i * .8}s" cx="${x}" cy="${y}" r="10" stroke="#EEF3FA" stroke-opacity=".7"/>`).join("")}
    <rect class="sweep" x="-420" y="-100" width="260" height="1000" fill="url(#beam)" transform="skewX(-18)"/>
  </g>
</svg>`;
}

/* ---------- Arte: capítulos (abstrata, sem dados) ---------- */
const ART = [
  () => { /* 01 aquisição: ondas de expansão */
    const rings = [38, 76, 118, 164, 214, 268].map((r, i) => `<circle class="ring" style="animation-delay:${-i * 1.3}s" cx="300" cy="300" r="${r}" stroke="url(#c1g)" stroke-width="${i % 2 ? 1 : 1.6}" opacity="${(0.95 - i * .12).toFixed(2)}"/>`).join("");
    const dots = [[300, 32], [534, 214], [96, 442], [412, 560], [168, 106]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 3 : 4.5}" fill="#EEF3FA" opacity=".85"/>`).join("");
    return `<svg viewBox="0 0 600 600" fill="none" aria-hidden="true" focusable="false"><defs><linearGradient id="c1g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EEF3FA"/><stop offset=".6" stop-color="#98BBD8"/><stop offset="1" stop-color="#345A80"/></linearGradient><radialGradient id="c1f"><stop offset="0" stop-color="#98BBD8" stop-opacity=".5"/><stop offset="1" stop-color="#98BBD8" stop-opacity="0"/></radialGradient></defs>
    <circle cx="300" cy="300" r="120" fill="url(#c1f)"/>${rings}
    <ellipse class="orbit" cx="300" cy="300" rx="280" ry="96" stroke="#98BBD8" stroke-opacity=".35" stroke-dasharray="2 9" transform="rotate(-24 300 300)"/>
    <path d="M300 300 534 214M300 300 96 442M300 300 412 560" stroke="#98BBD8" stroke-opacity=".28"/>${dots}
    <circle cx="300" cy="300" r="7" fill="#fff"/></svg>`;
  },
  () => { /* 02 dados: camadas translúcidas */
    const layer = (y, o, i) => `<g class="plane" style="animation-delay:${-i * 1.6}s" transform="translate(0 ${y})"><path d="M300 40 560 160 300 280 40 160Z" fill="url(#c2f)" opacity="${o}" stroke="url(#c2s)" stroke-width="1.2"/><path d="M170 100 430 220M235 70 495 190M105 130 365 250M365 70 105 190M430 100 170 220M300 40v240" stroke="#98BBD8" stroke-opacity=".28"/></g>`;
    return `<svg viewBox="0 0 600 600" fill="none" aria-hidden="true" focusable="false"><defs><linearGradient id="c2f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EEF3FA" stop-opacity=".30"/><stop offset="1" stop-color="#345A80" stop-opacity=".12"/></linearGradient><linearGradient id="c2s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#98BBD8" stop-opacity=".3"/><stop offset=".5" stop-color="#EEF3FA"/><stop offset="1" stop-color="#98BBD8" stop-opacity=".3"/></linearGradient></defs>
    ${layer(250, .55, 3)}${layer(180, .7, 2)}${layer(110, .85, 1)}${layer(40, 1, 0)}
    <path d="M300 40V440M40 160V360M560 160V360" stroke="#EEF3FA" stroke-opacity=".18" stroke-dasharray="3 7"/>
    <circle cx="300" cy="40" r="4" fill="#fff"/><circle cx="560" cy="160" r="3" fill="#98BBD8"/><circle cx="40" cy="160" r="3" fill="#98BBD8"/></svg>`;
  },
  () => { /* 03 growth: planos ascendentes */
    const steps = [0, 1, 2, 3, 4, 5].map(i => { const x = 40 + i * 84, y = 470 - i * 66; return `<path class="step" style="animation-delay:${-i * .9}s" d="M${x} ${y + 60}L${x + 70} ${y + 30}V${y + 130}L${x} ${y + 160}Z" fill="url(#c3f)" stroke="url(#c3s)" stroke-width="1.2"/>`; }).join("");
    return `<svg viewBox="0 0 600 600" fill="none" aria-hidden="true" focusable="false"><defs><linearGradient id="c3f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EEF3FA" stop-opacity=".5"/><stop offset="1" stop-color="#345A80" stop-opacity=".1"/></linearGradient><linearGradient id="c3s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EEF3FA"/><stop offset="1" stop-color="#98BBD8" stop-opacity=".3"/></linearGradient><linearGradient id="c3l" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#98BBD8" stop-opacity="0"/><stop offset=".7" stop-color="#EEF3FA"/><stop offset="1" stop-color="#4C8DFF"/></linearGradient></defs>
    ${steps}<path d="M20 560C170 520 260 470 340 360S470 170 590 60" stroke="url(#c3l)" stroke-width="2"/><path d="M20 590C190 560 290 520 370 410S490 220 600 120" stroke="#98BBD8" stroke-opacity=".3"/>
    <circle cx="590" cy="60" r="5" fill="#fff"/><circle class="pulse" cx="590" cy="60" r="14" stroke="#98BBD8" stroke-opacity=".6"/></svg>`;
  },
  () => { /* 04 estratégia: estruturas interconectadas */
    const P = [[300, 70], [490, 180], [490, 400], [300, 510], [110, 400], [110, 180]];
    const lines = P.map((p, i) => `<path d="M${p[0]} ${p[1]}L300 290M${p[0]} ${p[1]}L${P[(i + 2) % 6][0]} ${P[(i + 2) % 6][1]}" stroke="#98BBD8" stroke-opacity=".3"/>`).join("");
    return `<svg viewBox="0 0 600 600" fill="none" aria-hidden="true" focusable="false"><defs><linearGradient id="c4f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EEF3FA" stop-opacity=".28"/><stop offset="1" stop-color="#345A80" stop-opacity=".08"/></linearGradient><linearGradient id="c4s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EEF3FA"/><stop offset="1" stop-color="#98BBD8" stop-opacity=".3"/></linearGradient></defs>
    <path class="hex" d="M300 70 490 180V400L300 510 110 400V180Z" fill="url(#c4f)" stroke="url(#c4s)" stroke-width="1.4"/>
    <path class="hex h2" d="M300 130 438 210V370L300 450 162 370V210Z" stroke="#98BBD8" stroke-opacity=".55"/>
    <path class="hex h3" d="M300 70 490 400H110Z" fill="url(#c4f)" opacity=".7" stroke="#EEF3FA" stroke-opacity=".5"/>
    ${lines}${P.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 4 : 6}" fill="#EEF3FA"/>`).join("")}<circle cx="300" cy="290" r="9" fill="#fff"/><circle class="pulse" cx="300" cy="290" r="22" stroke="#98BBD8" stroke-opacity=".6"/></svg>`;
  },
  () => { /* 05 IA: rede luminosa e superfícies fluidas */
    let f = "";
    for (let i = 0; i < 14; i++) { const o = i * 16; f += `<path class="flow" style="animation-delay:${-i * .7}s" d="M-20 ${250 + o * .9}C220 ${60 + o} 420 ${470 - o} 620 ${250 + o * .3}S980 ${40 + o * 1.2} 1220 ${260 - o * .4}" stroke="url(#c5g)" stroke-width="${i % 4 ? .8 : 1.5}" opacity="${(.9 - i * .045).toFixed(2)}"/>`; }
    const N = [[220, 150], [420, 330], [620, 190], [820, 340], [1020, 170], [330, 420], [900, 120]];
    const star = (x, y, s) => `<path d="M${x} ${y - s}L${x + s * .28} ${y - s * .28} ${x + s} ${y}L${x + s * .28} ${y + s * .28} ${x} ${y + s}L${x - s * .28} ${y + s * .28} ${x - s} ${y}L${x - s * .28} ${y - s * .28}Z" fill="#fff"/>`;
    return `<svg viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true" focusable="false"><defs><linearGradient id="c5g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#345A80" stop-opacity="0"/><stop offset=".5" stop-color="#EEF3FA"/><stop offset="1" stop-color="#4C8DFF" stop-opacity=".2"/></linearGradient></defs>
    ${f}<path d="${N.map((p, i) => (i ? "L" : "M") + p[0] + " " + p[1]).join("")}" stroke="#98BBD8" stroke-opacity=".4"/>
    ${N.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 3.5 : 5}" fill="#EEF3FA"/>`).join("")}${star(620, 190, 16)}${star(1020, 170, 10)}${star(330, 420, 9)}</svg>`;
  }
];

const IC = {
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/></svg>',
  li: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.06c.53-1 1.82-2 3.74-2 4 0 4.9 2.6 4.9 6V21h-4v-4.9c0-1.2 0-2.7-1.7-2.7s-1.9 1.3-1.9 2.6V21h-4z"/></svg>',
  pdf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12M7 11l5 5 5-5M5 20h14"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>'
};

/* ---------- Seções ---------- */
const mailto = () => `mailto:${S.email}?subject=${encodeURIComponent(lang === "en" ? "Contact via portfolio" : "Contato pelo portfólio")}`;

function logoMark(e) {
  const file = e.logo ? e.logo.split("/").pop() : "";
  if (file && (window.LOGO_FILES || []).includes(file)) return `<img class="elogo${e.logoWide ? " wide" : ""}" src="${esc(e.logo)}" alt="${esc(e.empresa)}" loading="lazy" decoding="async">`;
  return "";
}

function hero() {
  const [n1, ...n2] = S.nome.toUpperCase().split(" "), last = n2.join(" ");
  const lastHtml = last === "FERNANDES" ? "FERNAN<wbr>DES" : esc(last), lastT = last === "FERNANDES" ? "FERNAN\u200bDES" : last;
  return `<section class="hero" id="inicio" data-nav="inicio" aria-labelledby="h-name">
    <div class="hero-art back" aria-hidden="true">${heroBack()}</div>
    <div class="wrap hero-grid">
      <div class="hero-meta"><span>Portfolio / CV</span><i></i><span>Product · Growth · Data · IA</span></div>
      <div class="name-wrap"><h1 class="name" id="h-name"><span class="ln" data-t="${esc(n1)}">${esc(n1)}</span><span class="ln" data-t="${esc(lastT)}">${lastHtml}</span></h1></div>
      <div class="hero-sig"><span class="bar"></span>
        <p class="sig-1">Product Manager</p><p class="sig-2">Growth · ${lang === "en" ? "Data & AI" : "Dados & IA"}</p></div>
      <div class="hero-copy"><p class="lead">${esc(S.resumoLongo[0])}</p></div>
      <div class="hero-actions"><div class="ctas">
          <a class="cta main" href="#trajetoria">${esc(U.ctaStory)}<i>${IC.arrow}</i></a>
          <a class="tlink" href="#experiencia">${esc(U.ctaExp)}</a>
          <a class="tlink" href="#cases">${esc(U.ctaCases)}</a>
        </div>
      <a class="scrollcue" href="#perfil" aria-label="${esc(U.scroll)}"><span>${esc(U.scroll)}</span><i></i></a></div>
    </div>
    <div class="hero-art front" aria-hidden="true">${heroFront()}</div>
  </section>`;
}

function profile() {
  return `<section class="sec profile" id="perfil" data-nav="inicio" aria-labelledby="h-perfil"><div class="wrap grid">
    <header class="sh"><p class="eyebrow">${esc(U.profile)}</p><h2 id="h-perfil">${esc(U.h2resumo)}</h2></header>
    <div class="pr-id rv"><p class="cargo">${esc(S.cargo)}</p><p class="pr-sum">${esc(S.resumo)}</p><div class="chips"><span class="chips-l">${esc(U.passed)}</span>${S.empresas.map(e => `<span class="chip">${esc(e)}</span>`).join("")}</div></div>
    <div class="pr-spec rv"><h3 class="mini">${esc(U.specs)}</h3><ul class="spec-l">${S.especialidades.map((t, i) => `<li><i>${String(i + 1).padStart(2, "0")}</i><span>${esc(t)}</span></li>`).join("")}</ul></div>
    <div class="pr-diff rv"><h3 class="mini diff-h">${esc(U.diffs)}</h3><div class="diff-g">${S.diferenciais.map((t, i) => `<p class="diff"><span class="shine" aria-hidden="true"></span><i>${String(i + 1).padStart(2, "0")}</i>${esc(t)}</p>`).join("")}</div></div>
  </div></section>`;
}

function chapter(c, i) {
  const H = S.historia, comp = (S.capEmpresas[i] || []);
  const res = c.resultados ? `<div class="ch-res" aria-label="${esc(U.mainResults)}">${c.resultados.map(r => `<div><b>${esc(r.n)}</b><span>${esc(r.t)}</span></div>`).join("")}</div>` : "";
  const body = `
    <p class="ch-eye"><span>${esc(U.chapter)} ${c.n}</span>${c.eyebrow ? `<span class="ch-eye2">${esc(c.eyebrow)}</span>` : ""}</p>
    <h3 class="ch-t">${esc(c.titulo)}</h3>
    <p class="ch-tag">${esc(c.tag)}</p>
    <p class="ch-desc">${esc(c.desc)}</p>
    <h4 class="mini">${esc(U.developed)}</h4>
    <ul class="ch-list">${c.destaques.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
    ${res}
    ${comp.length ? `<div class="ch-co"><span>${esc(U.related)}</span>${comp.map(n => `<b class="chip">${esc(n)}</b>`).join("")}</div>` : ""}
    <p class="ch-msg">${esc(c.msg)}</p>`;
  return `<article class="ch ch${i + 1}" aria-labelledby="ch-${i}">
    <span class="ch-num" aria-hidden="true">${c.n}</span>
    <div class="ch-art rv" aria-hidden="true">${ART[i]()}</div>
    <div class="ch-body rv" id="ch-${i}">${body}</div>
  </article>`;
}

function trajetoria() {
  const H = S.historia, tri = U.triad;
  return `<section class="sec story" id="trajetoria" data-nav="trajetoria" aria-labelledby="h-story"><div class="wrap grid">
    <header class="sh wide"><p class="eyebrow">${esc(U.nav[1])}</p><h2 id="h-story">${esc(U.h2story)}</h2>
      <p class="story-title">${esc(H.titulo)}</p><p class="lead">${esc(H.subtitulo)}</p></header></div>
    ${H.capitulos.map(chapter).join("")}
    <div class="wrap"><div class="fin rv"><p class="fin-q">${esc(H.conclusao.frase)}</p>
      <div class="venn" aria-hidden="true"><i class="vn a"></i><i class="vn b"></i><i class="vn c"></i><span class="t a">${esc(tri[0])}</span><span class="t b">${esc(tri[1])}</span><span class="t c">${esc(tri[2])}</span></div>
      <p class="fin-c">${esc(H.conclusao.complemento)}</p></div></div>
  </section>`;
}

function experiencia() {
  const last = S.experiencia.length - 1;
  const chev = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  const rows = S.experiencia.map((e, i) => {
    const R = (S.expResultados[i] || []), open = i === 0;
    const mark = logoMark(e);
    const chips = (e.cases || []).map(id => { const k = C.find(x => x.id === id); return k ? `<a class="chip casechip" href="${esc(k.pdf)}" target="_blank" rel="noopener">${esc(U.caseLbl)}: ${esc(k.titulo)}<i>${IC.arrow}</i></a>` : ""; }).join("");
    return `<article class="exp acc rv${i === last ? " prev" : ""}${open ? " open" : ""}"><div class="exp-l"><span class="per">${esc(e.periodo)}</span>${mark}</div>
      <div class="exp-r"><h3><button class="exp-h" type="button" id="eh-${i}" aria-expanded="${open}" aria-controls="eb-${i}"><span class="exp-ht"><span class="exp-co">${esc(e.empresa)}</span><span class="role">${esc(e.cargo)}</span></span><i class="chev">${chev}</i></button></h3>
        ${R.length ? `<dl class="kpis" aria-label="${esc(U.reported)}">${R.map(r => `<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join("")}</dl>` : ""}
        <div class="exp-b" id="eb-${i}" role="region" aria-labelledby="eh-${i}"><div class="exp-bi">
          ${chips ? `<div class="cchips">${chips}</div>` : ""}
          <ul class="exp-list">${e.itens.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div></div></div></article>`;
  }).join("");
  return `<section class="sec" id="experiencia" data-nav="experiencia" aria-labelledby="h-exp"><div class="wrap">
    <header class="sh"><p class="eyebrow">${esc(U.nav[2])}</p><h2 id="h-exp">${esc(U.h2exp)}</h2></header><div class="explist">${rows}</div></div></section>`;
}

function competencias() {
  const tools = Object.entries(S.ferramentas).map(([k, v]) => `<div class="tgroup rv"><h4>${esc(k)}</h4><ul class="tools">${v.map(t => {
    const ic = TOOL_ICON[t]; return `<li class="tool">${ic ? `<i style="--ic:url(../assets/img/tools/${ic}.svg)" aria-hidden="true"></i>` : ""}<span>${esc(t)}</span></li>`; }).join("")}</ul></div>`).join("");
  return `<section class="sec skills" id="competencias" data-nav="competencias" aria-labelledby="h-sk"><div class="wrap">
    <header class="sh"><p class="eyebrow">${esc(U.nav[3])}</p><h2 id="h-sk">${esc(U.skillsH)}</h2></header>
    <div class="uni"><div class="uni-a"><h3 class="mini">${esc(U.h2skills)}</h3>
      <ol class="groups">${S.grupos.map((g, i) => `<li class="rv"><span class="gi">0${i + 1}</span><div><h4>${esc(g[0])}</h4><p>${esc(g[1])}</p></div></li>`).join("")}</ol></div>
    <div class="uni-k"><h3 class="mini">${esc(U.keySkills)}</h3>
      <ul class="keys">${S.competencias.map(c => `<li class="rv"><b>${esc(c[0])}</b><span>${esc(c[1])}</span></li>`).join("")}</ul></div>
    <div class="uni-b"><h3 class="mini">${esc(U.h2tools)}</h3><div class="toolgrid">${tools}</div></div></div></div></section>`;
}

function formacao() {
  return `<section class="sec edu" id="formacao" data-nav="formacao" aria-labelledby="h-edu"><div class="wrap grid">
    <header class="sh"><p class="eyebrow">${esc(U.nav[5])}</p><h2 id="h-edu">${esc(U.eduH)}</h2></header>
    <ul class="edu-list rv">${S.formacao.map(f => `<li><span class="ei">${esc(f.i)}</span><span class="et">${esc(f.t)}</span>${f.s ? `<em class="est">${esc(f.s)}</em>` : ""}</li>`).join("")}</ul>
    <div class="langs rv"><h3 class="mini">${esc(U.langsH)}</h3>${S.idiomas.map(l => `<div class="lg"><b>${esc(l[0])}</b><span>${esc(l[1])}</span><p>${esc(l[2] || "")}</p></div>`).join("")}</div>
  </div></section>`;
}

function cases() {
  const ctx = id => { const e = S.experiencia.find(x => (x.cases || []).includes(id)); return e ? `${esc(U.inCompany)} ${esc(e.empresa)}` : ""; };
  return `<section class="sec cases" id="cases" data-nav="cases" aria-labelledby="h-cases"><div class="wrap">
    <header class="sh"><p class="eyebrow">${esc(U.nav[5])}</p><h2 id="h-cases">${esc(U.casesTitle)}</h2><p class="lead">${esc(U.casesSub)}</p></header>
    <div class="cgrid">${C.map((c, i) => `<a class="case t${c.tom || 1} c${i + 1} rv" href="${esc(c.pdf)}" target="_blank" rel="noopener" aria-label="${esc(U.openCase)}: ${esc(c.titulo)}">
      <span class="shine" aria-hidden="true"></span><span class="cn" aria-hidden="true">0${i + 1}</span>
      <span class="cart" aria-hidden="true"><svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" fill="none"><g class="cw" stroke="#98BBD8" stroke-opacity=".5">${[0, 1, 2, 3, 4, 5, 6].map(k => `<path d="M-20 ${190 - k * 12 + (c.tom || 1) * 8}C100 ${90 + k * 8 - (c.tom || 1) * 10} 220 ${250 - k * 14} 420 ${60 + k * 10 + (c.tom || 1) * 6}" stroke-width="${k % 3 ? .6 : 1.1}"/>`).join("")}</g><circle class="cdot" cx="${90 + (c.tom || 1) * 55}" cy="${70 + (c.tom || 1) * 18}" r="3.5" fill="#EEF3FA"/></svg></span>
      <span class="cb"><small>${ctx(c.id)}</small><h3>${esc(c.titulo)}</h3><span class="go">${esc(U.openCase)}<i>${IC.arrow}</i></span></span></a>`).join("")}</div>
  </div></section>`;
}

function contato() {
  return `<section class="sec contact" id="contato" data-nav="contato" aria-labelledby="h-ct"><div class="wrap">
    <p class="eyebrow">${esc(U.nav[6])}</p>
    <div class="ct-grid"><div class="ct-art" aria-hidden="true">${contactArt()}</div>
    <div class="ct-main"><h2 id="h-ct">${esc(S.nome)}</h2><p class="ct-role">${esc(U.contactSub)}</p>
      <ul class="ct-list">
        <li><span>${esc(U.email)}</span><a href="${mailto()}">${esc(S.email)}</a></li>
      </ul>
      <div class="ctas"><a class="cta main" href="${mailto()}">${IC.mail}<span>${esc(U.send)}</span></a>
        <a class="cta" href="${esc(S.linkedin)}" target="_blank" rel="noopener">${IC.li}<span>${esc(U.connect)}</span></a>
</div></div></div>
    <footer class="foot"><span>© ${new Date().getFullYear()} Alex Fernandes · ${esc(U.country)}</span><a href="#inicio">${esc(U.top)} ↑</a></footer>
  </div></section>`;
}

function contactArt() {
  const rings = [70, 120, 172, 226].map((r, i) => `<circle class="ring" style="animation-delay:${-i * 1.4}s" cx="300" cy="300" r="${r}" stroke="url(#ctg)" stroke-width="${i % 2 ? 1 : 1.5}" opacity="${(.9 - i * .17).toFixed(2)}"/>`).join("");
  const nodes = [[96, 190], [520, 150], [548, 400], [140, 470], [330, 40]].map(([x, y], i) => `<path d="M${x} ${y}L300 300" stroke="#98BBD8" stroke-opacity=".25" stroke-dasharray="2 7"/><circle cx="${x}" cy="${y}" r="${i % 2 ? 4 : 6}" fill="#EEF3FA"/><circle class="pulse" style="animation-delay:${i * .9}s" cx="${x}" cy="${y}" r="12" stroke="#98BBD8" stroke-opacity=".6"/>`).join("");
  return `<svg viewBox="0 0 600 600" fill="none" aria-hidden="true" focusable="false"><defs>
    <linearGradient id="ctg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EEF3FA"/><stop offset=".6" stop-color="#98BBD8"/><stop offset="1" stop-color="#345A80"/></linearGradient>
    <linearGradient id="ctf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EEF3FA" stop-opacity=".42"/><stop offset="1" stop-color="#345A80" stop-opacity=".12"/></linearGradient>
    <radialGradient id="ctr"><stop offset="0" stop-color="#4C8DFF" stop-opacity=".35"/><stop offset="1" stop-color="#4C8DFF" stop-opacity="0"/></radialGradient></defs>
    <circle cx="300" cy="300" r="250" fill="url(#ctr)"/>${rings}${nodes}
    <g class="plane" style="animation-duration:11s"><path d="M170 232h260a14 14 0 0 1 14 14v116a14 14 0 0 1-14 14H170a14 14 0 0 1-14-14V246a14 14 0 0 1 14-14z" fill="url(#ctf)" stroke="url(#ctg)" stroke-width="1.6"/>
    <path d="M160 242 300 330 440 242" stroke="#EEF3FA" stroke-opacity=".85" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M160 366 266 292M440 366 334 292" stroke="#98BBD8" stroke-opacity=".4"/></g></svg>`;
}

/* ---------- Render + comportamento ---------- */
let io, spy;
function chrome() {
  document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
  document.getElementById("skip").textContent = U.skip;
  document.getElementById("menu").innerHTML = SECS.map((id, i) => `<a href="#${id}" data-sec="${id}">${esc(U.nav[i])}</a>`).join("");
  document.getElementById("burger").setAttribute("aria-label", U.menu);
  document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  document.title = S.nome + " — " + U.docTitle;
  document.getElementById("menu").querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
}
function render() {
  app.innerHTML = hero() + profile() + trajetoria() + experiencia() + competencias() + formacao() + cases() + contato();
  chrome(); observe(); heroFx(); wireAcc(); wireCases();
}
function wireAcc() {
  app.querySelectorAll(".exp-h").forEach(b => b.addEventListener("click", () => {
    const art = b.closest(".exp"), o = !art.classList.contains("open");
    art.classList.toggle("open", o); b.setAttribute("aria-expanded", String(o));
  }));
}
function wireCases() {
  if (!fine) return;
  document.querySelectorAll(".diff").forEach(c => {
    c.addEventListener("pointermove", e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty("--mx", (x * 100).toFixed(1) + "%"); c.style.setProperty("--my", (y * 100).toFixed(1) + "%");
      if (!calm) { c.style.setProperty("--ry", ((x - .5) * 7).toFixed(2) + "deg"); c.style.setProperty("--rx", ((.5 - y) * 7).toFixed(2) + "deg"); }
    });
    c.addEventListener("pointerleave", () => { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); });
  });
  const sec = document.getElementById("cases"); if (!sec) return;
  sec.addEventListener("pointermove", e => {
    const r = sec.getBoundingClientRect();
    sec.style.setProperty("--sx", (e.clientX - r.left) + "px"); sec.style.setProperty("--sy", (e.clientY - r.top) + "px");
  });
  sec.querySelectorAll(".case").forEach(c => {
    c.addEventListener("pointermove", e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty("--mx", (x * 100).toFixed(1) + "%"); c.style.setProperty("--my", (y * 100).toFixed(1) + "%");
      if (!calm) { c.style.setProperty("--ry", ((x - .5) * 9).toFixed(2) + "deg"); c.style.setProperty("--rx", ((.5 - y) * 9).toFixed(2) + "deg"); }
    });
    c.addEventListener("pointerleave", () => { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); });
  });
}
function observe() {
  if (io) io.disconnect(); if (spy) spy.disconnect();
  const root = document.documentElement;
  if ("IntersectionObserver" in window && !calm) {
    root.classList.add("anim");
    io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); if (e.target.querySelector("[data-count]")) count(e.target); io.unobserve(e.target); } }), { threshold: .1, rootMargin: "0px 0px -6% 0px" });
    app.querySelectorAll(".rv").forEach((el, i) => { el.style.transitionDelay = Math.min((i % 4) * 60, 180) + "ms"; io.observe(el); });
  } else root.classList.remove("anim");
  if ("IntersectionObserver" in window) {
    const act = new Map();
    spy = new IntersectionObserver(es => {
      es.forEach(e => act.set(e.target, e.isIntersecting ? e.intersectionRatio : 0));
      let best = null, v = 0; act.forEach((r, el) => { if (r > v) { v = r; best = el; } });
      if (best) setActive(best.dataset.nav);
    }, { threshold: [0, .15, .3, .5, .75], rootMargin: "-20% 0px -40% 0px" });
    app.querySelectorAll("[data-nav]").forEach(el => spy.observe(el));
  }
}
function setActive(id) {
  document.querySelectorAll("#menu a").forEach(a => { const on = a.dataset.sec === id; a.classList.toggle("on", on); on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); });
}
function count(box) {
  box.querySelectorAll("[data-count]").forEach(el => {
    const m = el.dataset.count.match(/^(\D*)(\d+)(.*)$/); if (!m) return;
    const end = +m[2], t0 = performance.now();
    (function step(t) { const p = Math.min((t - t0) / 1300, 1); el.textContent = m[1] + Math.round(end * (1 - Math.pow(1 - p, 3))) + m[3]; if (p < 1) requestAnimationFrame(step); else el.textContent = el.dataset.count; })(t0);
  });
}
let heroEl = null, px = 0, py = 0, tick = false;
function heroFx() {
  heroEl = document.getElementById("inicio"); if (!heroEl || calm) return;
  const lns = [...heroEl.querySelectorAll(".name .ln")];
  if (fine) heroEl.addEventListener("pointermove", e => {
    const r = heroEl.getBoundingClientRect(); px = (e.clientX - r.left) / r.width - .5; py = (e.clientY - r.top) / r.height - .5; queue();
    lns.forEach(l => { const b = l.getBoundingClientRect(); l.style.setProperty("--lx", (e.clientX - b.left) + "px"); l.style.setProperty("--ly", (e.clientY - b.top) + "px"); l.classList.add("lit"); });
  });
  if (fine) heroEl.addEventListener("pointerleave", () => lns.forEach(l => l.classList.remove("lit")));
}
function queue() { if (tick) return; tick = true; requestAnimationFrame(() => { tick = false; if (!heroEl) return; heroEl.style.setProperty("--px", px.toFixed(3)); heroEl.style.setProperty("--py", py.toFixed(3)); heroEl.style.setProperty("--sy", Math.min(scrollY, innerHeight).toFixed(0)); }); }

const burger = document.getElementById("burger"), menu = document.getElementById("menu");
function closeMenu() { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); document.body.classList.remove("menu-open"); }
burger.addEventListener("click", () => { const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", String(o)); document.body.classList.toggle("menu-open", o); if (o) { const a = menu.querySelector("a"); a && a.focus(); } });
document.addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("open")) { closeMenu(); burger.focus(); } });
document.addEventListener("click", e => { if (menu.classList.contains("open") && !e.target.closest("#menu, #burger")) closeMenu(); });

function setLang(l) {
  const y = scrollY; lang = l; S = LANGS[l]; U = Object.assign({}, window.I18N[l], UX[l]);
  try { localStorage.setItem("lang", l); } catch (e) {}
  render(); window.scrollTo(0, y);
}
document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));

const prog = document.getElementById("prog"), nav = document.getElementById("nav");
addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  prog.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
  nav.classList.toggle("scrolled", scrollY > 8);
  if (!calm && scrollY < innerHeight * 1.2) queue();
}, { passive: true });

/* Rotas legadas: #/curriculo, #/cases, #/cases/<id> → âncoras */
function legacy() {
  const h = location.hash; if (!h.startsWith("#/")) return;
  const page = h.slice(2).split("/")[0], target = page === "cases" ? "cases" : "inicio";
  history.replaceState(null, "", "#" + target);
  const el = document.getElementById(target); if (el) el.scrollIntoView();
}
addEventListener("hashchange", legacy);

render(); legacy();
})();
