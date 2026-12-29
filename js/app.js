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

const VIS = [`<svg class="cv cv-g" viewBox="0 0 64 32"><polyline points="2,28 16,20 28,23 42,10 52,13 62,3"/><circle cx="62" cy="3" r="2.4"/></svg>`,`<svg class="cv cv-m" viewBox="0 0 64 32"><rect x="4" y="16" width="9" height="14"/><rect x="19" y="10" width="9" height="20"/><rect x="34" y="14" width="9" height="16"/><rect x="49" y="4" width="9" height="26"/></svg>`,`<svg class="cv cv-a" viewBox="0 0 64 32"><circle cx="32" cy="16" r="12"/><circle class="arc" cx="32" cy="16" r="12"/><circle class="dot" cx="32" cy="4" r="2.4"/></svg>`,`<svg class="cv cv-i" viewBox="0 0 64 32"><line x1="10" y1="22" x2="32" y2="8"/><line x1="32" y1="8" x2="54" y2="22"/><line x1="10" y1="22" x2="54" y2="22"/><circle cx="10" cy="22" r="3"/><circle cx="32" cy="8" r="3"/><circle cx="54" cy="22" r="3"/></svg>`];
function hero() {
  const [n1, ...n2] = S.nome.toUpperCase().split(" "), last = n2.join(" ");
  const en = lang === "en";
  return `<section class="hero hx" id="inicio" data-nav="inicio" aria-labelledby="h-name">
    <div class="hx-bg" aria-hidden="true">
      <div class="hx-beams"></div><div class="hx-glow"></div>
      <canvas class="hx-cv back"></canvas>
      <div class="hx-vig"></div>
    </div>
    <canvas class="hx-cv front" aria-hidden="true"></canvas>
    <div class="wrap hx-grid">
      <div class="hx-top"><span class="hx-pill"><i></i>Portfolio / CV</span><span class="hx-tags">Product · Growth · ${en ? "Monetization" : "Monetização"} · Analytics</span></div>
      <h1 class="hx-name" id="h-name"><span class="hx-a">${esc(n1)}</span><span class="hx-b">${esc(last)}</span></h1>
      <div class="hx-sub"><span class="bar"></span><p class="sig-1">Product Manager</p><span class="dot"></span><p class="sig-2">Growth · ${en ? "Monetization" : "Monetização"} · Product Analytics</p></div>
      <p class="hx-lead">${esc(S.resumoLongo[0])}</p>
      <div class="hx-ctas">
        <a class="cta main" href="#trajetoria">${esc(U.ctaStory)}<i>${IC.arrow}</i></a>
        <a class="tlink" href="#experiencia">${esc(U.ctaExp)}</a>
        <a class="tlink" href="#cases">${esc(U.ctaCases)}</a>
      </div>
      <a class="scrollcue hx-cue" href="#perfil" aria-label="${esc(U.scroll)}"><span>${esc(U.scroll)}</span><i></i></a>
    </div>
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

function tlPanel(c, i) {
  const comp = (S.capEmpresas[i] || []);
  const res = c.resultados ? `<div class="ch-res" aria-label="${esc(U.mainResults)}">${c.resultados.map(r => `<div><b>${esc(r.n)}</b><span>${esc(r.t)}</span></div>`).join("")}</div>` : "";
  return `<article class="tl-panel${i === 0 ? " on" : ""}" role="tabpanel" id="tp-${i}" aria-labelledby="tn-${i}" tabindex="0"${i === 0 ? "" : " hidden"}>
    <div class="tl-art" aria-hidden="true">${ART[i]()}</div>
    <div class="tl-c tl-c1">
      <p class="ch-eye"><span>${esc(U.chapter)} ${c.n}</span>${c.eyebrow ? `<span class="ch-eye2">${esc(c.eyebrow)}</span>` : ""}</p>
      <h3 class="ch-t">${esc(c.titulo)}</h3>
      <p class="ch-tag">${esc(c.tag)}</p>
      <p class="ch-desc">${esc(c.desc)}</p>
      ${c.pos ? `<div class="ch-pos"><p>${esc(c.pos)}</p>${c.posChips ? `<ul aria-hidden="true">${c.posChips.map(x => `<li>${esc(x)}</li>`).join('<li class="pl">+</li>')}</ul>` : ""}</div>` : ""}
    </div>
    <div class="tl-c tl-c2">
      <h4 class="mini">${esc(U.developed)}</h4>
      <ul class="ch-list">${c.destaques.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
    </div>
    <div class="tl-c tl-c3">
      ${res}
      ${comp.length ? `<div class="ch-co"><span>${esc(U.related)}</span>${comp.map(n => `<b class="chip">${esc(n)}</b>`).join("")}</div>` : ""}
      <p class="ch-msg">${esc(c.msg)}</p>
    </div>
  </article>`;
}

function trajetoria() {
  const H = S.historia, tri = U.triad, cs = H.capitulos;
  return `<section class="sec story tlsec" id="trajetoria" data-nav="trajetoria" aria-labelledby="h-story"><div class="wrap grid">
    <header class="sh wide"><p class="eyebrow">${esc(U.nav[1])}</p><h2 id="h-story">${esc(U.h2story)}</h2>
      <p class="story-title">${esc(H.titulo)}</p><p class="lead">${esc(H.subtitulo)}</p></header></div>
    <div class="wrap"><div class="tl rv" id="tl" data-a="0" style="--a:0;--n:${cs.length}">
      <div class="tl-rail" role="tablist" aria-label="${esc(U.h2story)}">
        <span class="tl-line" aria-hidden="true"><i class="tl-fill"></i><b class="tl-spark"></b></span>
        ${cs.map((c, i) => `<button class="tl-node${i === 0 ? " on" : ""}" type="button" role="tab" id="tn-${i}" aria-selected="${i === 0}" aria-controls="tp-${i}" tabindex="${i === 0 ? 0 : -1}" style="--i:${i}">
          <span class="tl-dot"><em>${c.n}</em></span>
          <span class="tl-lab"><small>${esc(U.chapter)} ${c.n}</small><strong>${esc(c.titulo)}</strong></span></button>`).join("")}
      </div>
      <div class="tl-stage" id="tl-stage">
        <span class="tl-ghost" id="tl-ghost" aria-hidden="true">01</span>
        ${cs.map(tlPanel).join("")}
      </div>
    </div></div>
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

/* "A, B e C." -> ["A","B","C"] (mesma redação, apresentada em bullets) */
function splitList(str) {
  const parts = String(str).replace(/\.$/, "").split(/,\s+/), conj = lang === "en" ? " and " : " e ";
  const last = parts.pop(), k = last.indexOf(conj);
  return k > 0 ? [...parts, last.slice(0, k), last.slice(k + conj.length)] : [...parts, last];
}

function competencias() {
  const tools = Object.entries(S.ferramentas).map(([k, v]) => `<div class="tgroup rv"><h4>${esc(k)}</h4><ul class="tools">${v.map(t => {
    const ic = TOOL_ICON[t]; return `<li class="tool">${ic ? `<i style="--ic:url(../assets/img/tools/${ic}.svg)" aria-hidden="true"></i>` : ""}<span>${esc(t)}</span></li>`; }).join("")}</ul></div>`).join("");
  return `<section class="sec skills" id="competencias" data-nav="competencias" aria-labelledby="h-sk"><div class="wrap">
    <header class="sh"><p class="eyebrow">${esc(U.nav[3])}</p><h2 id="h-sk">${esc(U.skillsH)}</h2></header>
    <div class="uni"><div class="uni-a"><h3 class="mini">${esc(U.h2skills)}</h3>
      <ol class="groups">${S.grupos.map((g, i) => `<li class="rv"><span class="gi">0${i + 1}</span><div><h4>${esc(g[0])}</h4><ul class="g-bul">${splitList(g[1]).map(t => `<li>${esc(t)}</li>`).join("")}</ul></div></li>`).join("")}</ol></div>
    <div class="uni-b"><h3 class="mini">${esc(U.h2tools)}</h3><div class="toolgrid">${tools}</div></div></div></div></section>`;
}

function formacao() {
  return `<section class="sec edu" id="formacao" data-nav="formacao" aria-labelledby="h-edu"><div class="wrap grid">
    <header class="sh"><p class="eyebrow">${esc(U.nav[4])}</p><h2 id="h-edu">${esc(U.eduH)}</h2></header>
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
      <a class="ct-mail" href="${mailto()}" aria-label="${esc(U.email)}: ${esc(S.email)}">${esc(S.email)}</a>
      <div class="ct-open"><p>${esc(U.openH)}</p><ul>${U.openAreas.map(a => `<li>${esc(a)}</li>`).join("")}</ul></div>
      <div class="ct-pill"><a class="ct-a" href="${mailto()}">${IC.mail}<span>${esc(U.send)}</span></a>
        <a class="ct-b" href="${esc(S.linkedin)}" target="_blank" rel="noopener">${IC.li}<span>${esc(U.connect)}</span></a></div>
</div></div></div>
    <footer class="foot"><span>© ${new Date().getFullYear()} Alex Fernandes · ${esc(U.country)}</span><a href="#inicio">${esc(U.top)} ↑</a><p class="foot-note">${esc(U.euNote)}</p></footer>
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
  chrome(); observe(); heroFx(); heroCanvas(); wireAcc(); wireCases(); wireTimeline();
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
/* ---------- Hero: assinatura luminosa (fitas translúcidas em canvas) ---------- */
let hxStop = null;
function heroCanvas() {
  if (hxStop) { hxStop(); hxStop = null; }
  const hero = document.getElementById("inicio"); if (!hero) return;
  const cvs = [...hero.querySelectorAll(".hx-cv")]; if (!cvs.length) return;
  const mobile = innerWidth < 700, dpr = Math.min(devicePixelRatio || 1, mobile ? 1.25 : 1.5);
  let W = 0, H = 0, raf = 0, vis = true, lod = 1, gap = mobile ? 33 : 0, last = 0, avg = 0, nf = 0, t0 = performance.now(), mx = .6, my = .4, tx = .6, ty = .4;
  const ctxs = cvs.map(c => c.getContext("2d"));
  const size = () => { const r = hero.getBoundingClientRect(); W = r.width; H = r.height; cvs.forEach(c => { c.width = W * dpr; c.height = H * dpr; c.style.width = W + "px"; c.style.height = H + "px"; }); ctxs.forEach(x => x.setTransform(dpr, 0, 0, dpr, 0, 0)); };
  size();
  /* feixes de fitas: cada um é uma linha-guia sinuosa + N fios que se abrem, cruzam e se fecham */
  const bundles = [
    { n: mobile ? 30 : 64, y: .50, amp: .13, sl: -.22, f: 1.05, sp: .22, spread: .26, hue: 0, w: .8, a: .34 },
    { n: mobile ? 18 : 40, y: .60, amp: .10, sl: .18, f: 1.5, sp: -.28, spread: .17, hue: 1, w: .7, a: .24 },
    { n: mobile ? 10 : 24, y: .32, amp: .08, sl: -.10, f: 1.9, sp: .34, spread: .11, hue: 2, w: .6, a: .2 }
  ];
  const col = (h, k, a) => h === 1 ? `rgba(${120 + 60 * k | 0},${175 + 40 * k | 0},255,${a})` : h === 2 ? `rgba(${200 + 40 * k | 0},${225 + 20 * k | 0},255,${a})` : `rgba(${150 + 100 * k | 0},${195 + 50 * k | 0},255,${a})`;
  const center = (b, u, t) => {
    const x = u * W, ph = t * b.sp;
    const y = H * (b.y + b.sl * (u - .5) + b.amp * Math.sin(u * b.f * Math.PI * 2 + ph) + b.amp * .45 * Math.sin(u * b.f * 4.3 + ph * 1.7 + 1.3));
    const d = (x - mx * W), g = Math.exp(-(d * d) / (2 * (W * .12) ** 2));
    return [x, y + (my * H - y) * .22 * g];
  };
  const wire = (c, b, k, t, front) => {
    const steps = Math.round((mobile ? 54 : 84) / (lod > 1 ? 1.6 : 1));
    c.beginPath();
    for (let i = 0; i <= steps; i++) {
      const u = -.08 + 1.16 * i / steps, [x, y] = center(b, u, t);
      const env = Math.sin(u * 4.1 + t * b.sp * 1.4 + b.hue) * .5 + .5;
      const sp = H * b.spread * (.18 + .82 * env) * (1 + .35 * Math.sin(u * 9 - t * .4));
      const yy = y + k * sp * Math.cos(u * 3 + k * 2.4 + t * .15);
      i ? c.lineTo(x, yy) : c.moveTo(x, yy);
    }
    c.stroke();
  };
  const draw = (now) => {
    const t = (now - t0) / 1000; mx += (tx - mx) * .05; my += (ty - my) * .05;
    ctxs.forEach((c, ci) => {
      const front = ci === 1; c.clearRect(0, 0, W, H); c.globalCompositeOperation = "lighter"; c.lineCap = "round";
      bundles.forEach((b, bi) => {
        if (front && bi > 0) return;
        for (let j = 0; j < b.n; j += (front ? 2 : 1) * lod) {
          const k = b.n === 1 ? 0 : (j / (b.n - 1)) * 2 - 1, e = 1 - Math.abs(k) * .6;
          c.lineWidth = b.w * (front ? 1.15 : 1); c.strokeStyle = col(b.hue, Math.abs(k), b.a * e * (front ? .8 : 1));
          wire(c, b, k, t, front);
        }
        /* fio-guia brilhante (a "assinatura") */
        c.save(); c.shadowColor = "rgba(110,170,255,.9)"; c.shadowBlur = front ? 0 : 10; c.lineWidth = front ? 1.1 : 1.5;
        c.strokeStyle = bi === 0 ? "rgba(235,245,255,.85)" : "rgba(160,205,255,.4)"; wire(c, b, 0, t, front); c.restore();
      });
      /* cometa dourado que viaja pela assinatura */
      const b = bundles[0], u = ((t * .075) % 1.25) - .12, [x, y] = center(b, u, t), r = Math.max(W, H) * (front ? .07 : .12);
      const g = c.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(255,236,190,${front ? .8 : .6})`); g.addColorStop(.18, "rgba(255,190,100,.42)"); g.addColorStop(.5, "rgba(255,140,50,.14)"); g.addColorStop(1, "rgba(255,120,40,0)");
      c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
      c.save(); c.shadowColor = "rgba(255,170,70,1)"; c.shadowBlur = 18; c.fillStyle = "#fff4dc";
      c.beginPath(); c.arc(x, y, front ? 3.2 : 4, 0, Math.PI * 2); c.fill(); c.restore();
    });
  };
  /* adaptativo: se o aparelho for lento, reduz fios e taxa de quadros (visual idêntico em aparelhos bons) */
  const loop = (now) => {
    raf = requestAnimationFrame(loop);
    if (!vis || document.hidden || now - last < gap) return;
    last = now; const a = performance.now(); draw(now); const d = performance.now() - a;
    avg = avg ? avg * .9 + d * .1 : d;
    if (++nf > 40 && avg > 9) { nf = 0; avg = 0; if (lod < 2) lod = 2; else if (gap < 50) gap = 50; }
  };
  const onMove = e => { const r = hero.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width; ty = (e.clientY - r.top) / r.height; };
  const io = new IntersectionObserver(es => { vis = es[0].isIntersecting; }, { threshold: 0 }); io.observe(hero);
  const onResize = () => size();
  addEventListener("resize", onResize);
  if (fine && !calm) hero.addEventListener("pointermove", onMove);
  if (calm) draw(t0 + 9000); else raf = requestAnimationFrame(loop);
  hxStop = () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", onResize); hero.removeEventListener("pointermove", onMove); };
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
function wireTimeline() {
  const tl = document.getElementById("tl"); if (!tl) return;
  const nodes = [...tl.querySelectorAll(".tl-node")], panels = [...tl.querySelectorAll(".tl-panel")];
  const ghost = document.getElementById("tl-ghost"), stage = document.getElementById("tl-stage");
  const hov = window.matchMedia && matchMedia("(hover:hover) and (pointer:fine)").matches;
  let cur = 0, t = 0;
  function go(i, focus) {
    if (i === cur || i < 0 || i >= nodes.length) { if (focus && nodes[i]) nodes[i].focus(); return; }
    tl.style.setProperty("--dir", i > cur ? 1 : -1);
    nodes.forEach((n, k) => {
      n.classList.toggle("on", k === i); n.classList.toggle("done", k < i);
      n.setAttribute("aria-selected", k === i); n.tabIndex = k === i ? 0 : -1;
    });
    panels.forEach((p, k) => { p.classList.toggle("on", k === i); p.hidden = k !== i; });
    tl.dataset.a = i; tl.style.setProperty("--a", i);
    if (ghost) { ghost.classList.remove("flip"); void ghost.offsetWidth; ghost.textContent = "0" + (i + 1); ghost.classList.add("flip"); }
    cur = i; if (focus) nodes[i].focus();
  }
  nodes.forEach((n, i) => {
    n.addEventListener("click", () => go(i));
    if (hov) { n.addEventListener("pointerenter", () => { clearTimeout(t); t = setTimeout(() => go(i), 90); }); n.addEventListener("pointerleave", () => clearTimeout(t)); }
    n.addEventListener("keydown", e => {
      const k = e.key;
      if (k === "ArrowRight" || k === "ArrowDown") { e.preventDefault(); go(Math.min(cur + 1, nodes.length - 1), true); }
      else if (k === "ArrowLeft" || k === "ArrowUp") { e.preventDefault(); go(Math.max(cur - 1, 0), true); }
      else if (k === "Home") { e.preventDefault(); go(0, true); }
      else if (k === "End") { e.preventDefault(); go(nodes.length - 1, true); }
    });
  });
  if (stage && !calm && hov) stage.addEventListener("pointermove", e => {
    const r = stage.getBoundingClientRect();
    stage.style.setProperty("--mx", (e.clientX - r.left) + "px"); stage.style.setProperty("--my", (e.clientY - r.top) + "px");
  });
}

function heroEd() {
  const h = document.getElementById("inicio"); if (!h) return;
  h.querySelectorAll(".ed-a,.ed-b").forEach((el, k) => {
    const t = el.textContent; el.setAttribute("aria-label", t); el.textContent = "";
    [...t].forEach((c, i) => { const l = document.createElement("span"); l.className = "l"; l.setAttribute("aria-hidden", "true"); l.style.setProperty("--i", i + (k ? 4 : 0)); l.textContent = c; el.appendChild(l); });
  });
  if (calm) return;
  const li = [...h.querySelectorAll(".ed-cl li")]; let n = 0, hold = false;
  const set = i => { li.forEach((x, j) => x.classList.toggle("on", j === i)); scramble(li[i].querySelector("h3")); };
  const scramble = el => { const fin = el.dataset.t || (el.dataset.t = el.textContent), ch = "ABCDEFGHIJKLMNOPQRSTUVWXYZ+·%"; let f = 0; clearInterval(el._s); el._s = setInterval(() => { f++; el.textContent = [...fin].map((c, k) => c === " " || k < f / 2 ? c : ch[(Math.random() * ch.length) | 0]).join(""); if (f / 2 >= fin.length) { clearInterval(el._s); el.textContent = fin; } }, 38); };
  set(0); setInterval(() => { if (!hold && !document.hidden) { n = (n + 1) % li.length; set(n); } }, 2600);
  li.forEach((x, i) => { x.addEventListener("pointerenter", () => { hold = true; n = i; set(i); }); x.addEventListener("pointerleave", () => { hold = false; }); });
}
function heroBand() {
  const h = document.getElementById("inicio"); if (!h) return;
  const svg = h.querySelector(".ed-band"); if (!svg) return;
  const t1 = svg.querySelector("#edt1"), t2 = svg.querySelector("#edt2"), p1 = svg.querySelector("#edp1"), p2 = svg.querySelector("#edp2"), comet = svg.querySelector("#edcomet");
  const W = ["Growth", lang === "en" ? "Monetization" : "Monetização", "Product Analytics", lang === "en" ? "Data & AI" : "Dados & IA"];
  const unit = W.map(w => w + "  ✦  ").join("");
  const text1 = svg.querySelector(".eb-main"), text2 = svg.querySelector(".eb-echo");
  const mk = n => { t1.textContent = unit.repeat(n); t2.textContent = unit.repeat(n); };
  mk(1); const C = Math.max(1200, t1.getComputedTextLength()); const N = Math.ceil(2600 / C) + 2; mk(N);
  const pts = (ph, cy, A, k, off) => { const P = []; for (let x = -200; x <= 1800; x += 100) P.push([x, cy + off + A * Math.sin(x * k + ph) + A * .35 * Math.sin(x * k * 2.3 - ph * 1.4)]); return P; };
  const bez = P => { let d = "M" + P[0][0] + " " + P[0][1]; for (let i = 0; i < P.length - 1; i++) { const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2; d += " C" + (p1[0] + (p2[0] - p0[0]) / 6).toFixed(1) + " " + (p1[1] + (p2[1] - p0[1]) / 6).toFixed(1) + "," + (p2[0] - (p3[0] - p1[0]) / 6).toFixed(1) + " " + (p2[1] - (p3[1] - p1[1]) / 6).toFixed(1) + "," + p2[0] + " " + p2[1]; } return d; };
  const frame = t => {
    const ph = t * .00042;
    p1.setAttribute("d", bez(pts(ph, 535, 38, .0046, 0)));
    p2.setAttribute("d", bez(pts(ph * .8 + 1.2, 535, 46, .0039, 40)));
    t1.setAttribute("startOffset", (-((t * .045) % C)).toFixed(1));
    t2.setAttribute("startOffset", (-(C - ((t * .028) % C))).toFixed(1));
    if (comet) { const L = p1.getTotalLength(), q = p1.getPointAtLength(L * (.12 + .76 * ((t * .00011) % 1))); comet.setAttribute("cx", q.x.toFixed(1)); comet.setAttribute("cy", q.y.toFixed(1)); }
  };
  frame(0);
  if (calm) return;
  let on = true; new IntersectionObserver(e => { on = e[0].isIntersecting; }).observe(svg);
  const loop = t => { if (on && !document.hidden) frame(t); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
}
})();
