/* Roteador simples por hash: #/curriculo · #/cases · #/cases/<id> */
const BASE = window.SITE, C = window.CASES, app = document.getElementById("app");
/* Idiomas: PT é o conteúdo original (SITE); EN é a tradução (SITE_EN) aplicada sobre a mesma estrutura. */
function buildEn() {
  const E = window.SITE_EN || {}, en = Object.assign({}, BASE, E);
  en.experiencia = BASE.experiencia.map((e, i) => Object.assign({}, e, (E.experiencia || [])[i]));
  en.historia = Object.assign({}, BASE.historia, E.historia, { capitulos: BASE.historia.capitulos.map((c, i) => Object.assign({}, c, ((E.historia || {}).capitulos || [])[i])) });
  const keys = E.ferramentasKeys || [];
  en.ferramentas = Object.fromEntries(Object.entries(BASE.ferramentas).map(([k, v], i) => [keys[i] || k, v]));
  return en;
}
const LANGS = { pt: BASE, en: buildEn() };
let lang = "pt"; try { lang = localStorage.getItem("lang") === "en" ? "en" : "pt"; } catch (e) {}
let S = LANGS[lang], U = window.I18N[lang];
const CATS = ["Produto", "Growth", "Dados", "Estratégia", "Monetização"];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const GEO = `<svg viewBox="0 0 400 400" fill="none" stroke="#8fb0d9" stroke-width="1" aria-hidden="true"><circle cx="200" cy="200" r="190" opacity=".25"/><circle cx="200" cy="200" r="130" opacity=".35"/><circle cx="200" cy="200" r="70" opacity=".5"/><path d="M10 200h380M200 10v380M66 66l268 268M334 66L66 334" opacity=".18"/><rect x="130" y="130" width="140" height="140" rx="6" opacity=".4"/></svg>`;
const todo = v => (v && v.length) ? v : null;
const txt = v => v ? `<p>${esc(v)}</p>` : `<p class="todo">A preencher.</p>`;



function heroArt() {
  const bars = [60,95,80,130,110,165,140,190,170,225,200,250,225,280].map((v, i) => `<rect class="bar" style="animation-delay:${i * 90}ms" x="${60 + i * 78}" y="${520 - v}" width="38" height="${v}" rx="6"/>`).join("");
  const nodes = [[170,330],[330,270],[520,300],[690,190],[860,215],[1030,120],[1150,80]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="7" fill="#b9d0ec"/><circle class="pulse" style="animation-delay:${i * 420}ms" cx="${x}" cy="${y}" r="18" stroke="#8fb0d9" stroke-opacity=".7"/>`).join("");
  const P = "M0 400 C120 380 150 340 170 330 S300 290 330 270 S480 320 520 300 S650 210 690 190 S820 240 860 215 S990 140 1030 120 S1120 95 1150 80 L1200 70";
  return `<svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMin slice" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="ha" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fb0d9" stop-opacity=".35"/><stop offset="1" stop-color="#8fb0d9" stop-opacity="0"/></linearGradient>
      <linearGradient id="hb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3b5b8c" stop-opacity=".2"/><stop offset="1" stop-color="#b9d0ec" stop-opacity=".9"/></linearGradient>
      <linearGradient id="hs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8fb0d9" stop-opacity="0"/><stop offset=".5" stop-color="#b9d0ec" stop-opacity=".28"/><stop offset="1" stop-color="#8fb0d9" stop-opacity="0"/></linearGradient>
      <radialGradient id="hg"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#a3c1e6" stop-opacity=".8"/><stop offset="1" stop-color="#3b5b8c" stop-opacity="0"/></radialGradient>
    </defs>
    <g stroke="#8fb0d9" stroke-opacity=".12">${[100,200,300,400,500].map(y => `<path d="M0 ${y}H1200"/>`).join("")}${[200,400,600,800,1000].map(x => `<path d="M${x} 0V600"/>`).join("")}</g>
    <rect class="sweep" x="-300" y="0" width="300" height="600" fill="url(#hs)"/>
    <g fill="#8fb0d9" fill-opacity=".16">${bars}</g>
    <path d="${P} V600 H0Z" fill="url(#ha)"/>
    <path id="lp" class="ln" d="${P}" stroke="url(#hb)" stroke-width="3" stroke-linecap="round"/>
    ${nodes}
    <g class="trav"><circle r="26" fill="url(#hg)"><animateMotion dur="8s" begin="3s" repeatCount="indefinite"><mpath href="#lp"/></animateMotion></circle></g>
    <circle class="spin" cx="980" cy="330" r="170" stroke="#a3c1e6" stroke-opacity=".35" stroke-dasharray="3 12"/>
    <circle class="spin r" cx="980" cy="330" r="100" stroke="#8fb0d9" stroke-opacity=".4" stroke-dasharray="40 14"/>
  </svg>`;
}

const ICONS = {
  alvo: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  dados: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  growth: '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
  produto: '<path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5"/>',
  ia: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>'
};
const TRI_ICONS = [
  '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18"/>',
  '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
  '<path d="M4 20v-6M10 20v-10M16 20v-6M3 20h18M4 10l5-4 4 3 6-5M15 4h4v4"/>'
];
const CH_ICONS = {
  alvo: '<svg viewBox="0 0 32 32" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13v6a1.5 1.5 0 0 0 1.5 1.5H9l9 5.5V6.5L9 12H6.5A1.5 1.5 0 0 0 5 13z" fill="url(#icoF)" stroke="url(#icoG)"/><path d="M9 20.5l1.6 5a1.2 1.2 0 0 0 1.2.8h1a1.2 1.2 0 0 0 1.1-1.6L12.5 22" stroke="url(#icoG)"/><path d="M22 11.5a6 6 0 0 1 0 9M25.5 8.5a10.5 10.5 0 0 1 0 15" stroke="url(#icoG)"/></svg>',
  dados: '<svg viewBox="0 0 32 32" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="17" width="4.5" height="9" rx="1.2" fill="url(#icoF)" stroke="url(#icoG)"/><rect x="13.75" y="11.5" width="4.5" height="14.5" rx="1.2" fill="url(#icoF)" stroke="url(#icoG)"/><rect x="22.5" y="14" width="4.5" height="12" rx="1.2" fill="url(#icoF)" stroke="url(#icoG)"/><path d="M5 9.5l6-4 6 3.5 9-5.5" stroke="url(#icoG)"/><circle cx="11" cy="5.5" r="1.5" fill="url(#icoG)" stroke="none"/><circle cx="17" cy="9" r="1.5" fill="url(#icoG)" stroke="none"/></svg>',
  growth: '<svg viewBox="0 0 32 32" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11.5" cy="21" r="7.2" fill="url(#icoF)" stroke="url(#icoG)"/><text x="11.5" y="24.2" text-anchor="middle" font-size="9.5" font-weight="700" font-family="Sora,Arial,sans-serif" fill="url(#icoG)" stroke="none">$</text><path d="M16.5 12.5l5-5 4 4 5.5-6.5M25 5h6v6" stroke="url(#icoG)"/></svg>',
  produto: '<svg viewBox="0 0 32 32" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 3.5l11 6.2v12.6L16 28.5 5 22.3V9.7L16 3.5z" fill="url(#icoF)" stroke="url(#icoG)"/><path d="M16 3.5l11 6.2-11 6.3L5 9.7 16 3.5z" fill="url(#icoG)" fill-opacity=".38" stroke="none"/><path d="M5 9.7l11 6.3 11-6.3M16 16v12.5" stroke="url(#icoG)"/></svg>',
  ia: '<svg viewBox="0 0 32 32" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="16" height="16" rx="3.2" fill="url(#icoF)" stroke="url(#icoG)"/><path d="M12.5 4v4M16 4v4M19.5 4v4M12.5 24v4M16 24v4M19.5 24v4M4 12.5h4M4 16h4M4 19.5h4M24 12.5h4M24 16h4M24 19.5h4" stroke="url(#icoG)"/><path d="M16 11.5l1.3 3.2 3.2 1.3-3.2 1.3L16 20.5l-1.3-3.2-3.2-1.3 3.2-1.3L16 11.5z" fill="url(#icoG)" stroke="none"/></svg>'
};
const ICO_DEFS = '<svg class="ico-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs><linearGradient id="icoG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#8fb8ff"/></linearGradient><linearGradient id="icoF" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a9c9ff" stop-opacity=".78"/><stop offset="1" stop-color="#3f7be8" stop-opacity=".32"/></linearGradient></defs></svg>';
let chapIdx = 0;
function story() {
  const H = S.historia, svg = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${k}</svg>`;
  const tabs = H.capitulos.map((c, i) => `
    <button class="hcol rv" role="tab" id="tab-${i}" aria-controls="pan-${i}" aria-label="${esc(c.titulo)}" type="button"><span class="hnum">${c.n}</span>
      <span class="hico">${CH_ICONS[c.icone]}</span><h3>${esc(c.titulo)}</h3></button>`).join("");
  const pans = H.capitulos.map((c, i) => `
    <article class="hpan" role="tabpanel" id="pan-${i}" aria-labelledby="tab-${i}">
      <div class="hp-l"><span class="hp-eye">${U.chapter} ${c.n}${c.eyebrow ? ` · ${esc(c.eyebrow)}` : ""}</span>
        <h3 class="hp-t">${esc(c.titulo)}</h3><p class="hp-tag">${esc(c.tag)}</p><p class="hp-desc">${esc(c.desc)}</p></div>
      <div class="hp-r"><ul class="hp-bul">${c.destaques.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
        ${c.resultados ? `<div class="hp-res">${c.resultados.map(r => `<div><b>${esc(r.n)}</b><span>${esc(r.t)}</span></div>`).join("")}</div>` : ""}
        <p class="hp-msg">${esc(c.msg)}</p></div>
    </article>`).join("");
  const [fa, ...fr] = H.conclusao.frase.split(": "), fb = fr.join(": ");
  const tri = U.triad || ["Negócio", "Usuário", "Dados"], vc = ["a", "b", "c"];
  return `<section id="trajetoria">${ICO_DEFS}<div class="wrap"><h2>${U.h2story}</h2>
    <div class="hrow" role="tablist" aria-label="${esc(U.h2story)}">${tabs}</div>
    <div class="hpanels">${pans}</div>
    <div class="fin rv"><p class="fin-q">${esc(fa)}${fb ? `: <b>${esc(fb)}</b>` : ""}</p>
      <div class="venn">${tri.map((t, i) => `<div class="vn ${vc[i]}"><span>${svg(TRI_ICONS[i])}<em>${esc(t)}</em></span></div>`).join("")}<i class="vcore"></i></div></div>
    <p class="fin-c rv">${esc(H.conclusao.complemento)}</p></div></section>`;
}
function wireStory() {
  const tabs = [...app.querySelectorAll(".hrow .hcol")], pans = [...app.querySelectorAll(".hpan")];
  if (!tabs.length) return;
  const pick = i => {
    chapIdx = i;
    tabs.forEach((t, k) => { t.classList.toggle("on", k === i); t.setAttribute("aria-selected", String(k === i)); t.tabIndex = k === i ? 0 : -1; });
    pans.forEach((p, k) => p.classList.toggle("on", k === i));
  };
  tabs.forEach((t, i) => {
    t.onclick = () => pick(i);
    t.onkeydown = e => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const n = (i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length; pick(n); tabs[n].focus();
    };
  });
  pick(chapIdx);
}

function curriculo() {
  const ex = S.experiencia.map((e, i) => `
    <article class="tl rv ${i === 0 ? "open" : ""}">
      <button aria-expanded="${i === 0}"><div class="eh">${e.logo ? `<img class="elogo${e.logoWide ? " wide" : ""}" src="${e.logo}" alt="">` : ""}<div><h3>${esc(e.empresa)}</h3><div class="cg">${esc(e.cargo)}</div></div></div><span class="per">${esc(e.periodo)}</span></button>
      <div class="body">${(e.cases || []).length ? `<div class="cchips">${e.cases.map(id => { const k = C.find(x => x.id === id); return k ? `<a class="chip casechip" href="${k.pdf}" target="_blank" rel="noopener">${U.caseLbl}: ${esc(k.titulo)} →</a>` : ""; }).join("")}</div>` : ""}<ul class="list">${e.itens.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
    </article>`).join("");
  const tools = Object.entries(S.ferramentas).map(([k, v]) => `<div class="tgroup"><h4>${esc(k)}</h4><div class="tags">${v.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div></div>`).join("");
  return `
  <section class="hero" id="capa"><div class="hero-art">${heroArt()}</div><div class="wrap hero-txt">
    <h1>${esc(S.nome.split(" ")[0])}<br>${esc(S.nome.split(" ").slice(1).join(" "))}</h1>
    <p class="cargo">${esc(S.cargo)}</p>
    <p class="story-title">${esc(S.historia.titulo)}</p>
    <p class="lead">${esc(S.historia.subtitulo)}</p>
    <div class="chips"><span>${U.passed}</span>${S.empresas.map(e => `<span class="chip">${esc(e)}</span>`).join("")}</div>
  </div></section>
  ${story()}
  <section id="resumo"><div class="wrap"><h2>${U.h2resumo}</h2><div class="cols">
    <div>${S.resumoLongo.map(p => `<p class="rv" style="margin-bottom:14px">${esc(p)}</p>`).join("")}<h3 style="margin:30px 0 14px">${U.specs}</h3><ul class="list rv">${S.especialidades.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
    <div><h3 style="margin-bottom:14px">${U.diffs}</h3><ul class="list rv">${S.diferenciais.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
  </div></div></section>
  <section id="experiencia"><div class="wrap"><h2>${U.h2exp}</h2><div class="timeline">${ex}</div></div></section>
  <section id="competencias"><div class="wrap"><h2>${U.h2skills}</h2><div class="grid">${S.competencias.map(c => `<div class="card rv"><h4>${esc(c[0])}</h4><p>${esc(c[1])}</p></div>`).join("")}</div></div></section>
  <section id="ferramentas"><div class="wrap"><h2>${U.h2tools}</h2><div class="tools rv">${tools}</div></div></section>
  <section id="formacao"><div class="wrap"><h2>${U.h2edu}</h2><div class="cols">
    <div class="grid" style="grid-template-columns:1fr">${S.formacao.map(f => `<div class="card rv"><h4>${esc(f.t)}</h4><p>${esc(f.i)}${f.s ? " · " + esc(f.s) : ""}</p></div>`).join("")}</div>
    <div class="grid" style="grid-template-columns:1fr">${S.idiomas.map(f => `<div class="card rv"><h4>${esc(f[0])}</h4><p>${esc(f[1])}</p></div>`).join("")}</div>
  </div></div></section>
  <section id="contato"><div class="wrap contact"><h2>${U.h2contact}</h2>
    <a class="big" href="mailto:${S.email}">${esc(S.email)}</a>
    <div class="cta"><a href="mailto:${S.email}?subject=Contato%20pelo%20portf%C3%B3lio"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/></svg><span>${U.send}</span></a><a href="${S.linkedin}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.06c.53-1 1.82-2 3.74-2 4 0 4.9 2.6 4.9 6V21h-4v-4.9c0-1.2 0-2.7-1.7-2.7s-1.9 1.3-1.9 2.6V21h-4z"/></svg><span>${U.connect || (lang === "en" ? "Connect" : "Conectar")}</span></a></div>
  </div></section>`;
}

function card(c) {
  return `<a class="case mini rv" href="${c.pdf}" target="_blank" rel="noopener" aria-label="${U.openCase} ${esc(c.titulo)}">
    <h3>${esc(c.titulo)}</h3><span class="go">${U.openCase} <i>→</i></span></a>`;
}

function cases() {
  app.innerHTML = `<div class="wrap"><div class="page-head"><h1 style="font-size:clamp(34px,6vw,68px)">${U.casesTitle}</h1>
    <p>${U.casesSub}</p></div>
    <div class="cases mini-grid" style="margin-top:34px">${C.map(card).join("")}</div></div>`;
}

function secao(t, body) { return `<div class="cd-sec"><h3>${t}</h3><div>${body}</div></div>`; }
function lista(a) { return todo(a) ? `<ul class="list">${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : `<p class="todo">A preencher.</p>`; }
function midia(m) {
  if (!todo(m)) return `<p class="todo">Adicione imagens, gráficos, vídeos ou links em <code>js/data.js</code>.</p>`;
  return `<div class="media">${m.map(x => x.tipo === "video" ? `<figure><iframe src="${x.src}" allowfullscreen loading="lazy" title="${esc(x.legenda || "Vídeo")}"></iframe><figcaption>${esc(x.legenda || "")}</figcaption></figure>`
    : x.tipo === "link" ? `<a class="btn" href="${x.src}" target="_blank" rel="noopener">${esc(x.legenda || "Abrir link")}</a>`
    : `<figure><img src="${x.src}" alt="${esc(x.legenda || "")}" loading="lazy"><figcaption>${esc(x.legenda || "")}</figcaption></figure>`).join("")}</div>`;
}

function caseDetail(id) {
  const i = C.findIndex(c => c.id === id); if (i < 0) return location.hash = "#/cases";
  const c = C[i], p = C[i - 1], n = C[i + 1];
  app.innerHTML = `<div class="wrap"><a class="btn back" href="#/cases">Todos os cases</a>
    <div class="cd-hero"><span class="chip">${esc(c.categoria)}</span><h1>${esc(c.titulo)}</h1><p class="muted">${esc(c.descricao)}</p></div>
    ${c.pdf ? secao("Apresentação completa", `<div class="row" style="margin-bottom:16px"><a class="btn primary" href="${c.pdf}" target="_blank" rel="noopener">Abrir case completo (PDF)</a></div><div class="pdfwrap"><iframe src="${c.pdf.replace(/\/view.*$/, "/preview")}" title="${esc(c.titulo)}" loading="lazy" allow="fullscreen"></iframe></div>`) : ""}
    ${secao("Contexto do projeto", txt(c.contexto))}
    ${secao("Problema identificado", txt(c.problema || c.desafio))}
    ${secao("Oportunidade", txt(c.oportunidade))}
    ${secao("Estratégia adotada", txt(c.estrategia))}
    ${secao("Minha participação", txt(c.participacao))}
    ${secao("Solução desenvolvida", txt(c.solucao))}
    ${secao("Ferramentas utilizadas", todo(c.ferramentas) ? `<div class="tags">${c.ferramentas.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>` : '<p class="todo">A preencher.</p>')}
    ${secao("Indicadores e KPIs", lista(c.kpis))}
    ${secao("Resultados alcançados", lista(c.resultados))}
    ${secao("Aprendizados", txt(c.aprendizados))}
    ${secao("Imagens, gráficos e links", midia(c.media))}
    <div class="pn">${p ? `<a class="btn" href="#/cases/${p.id}">Anterior: ${esc(p.titulo)}</a>` : "<span></span>"}${n ? `<a class="btn" href="#/cases/${n.id}">Próximo: ${esc(n.titulo)}</a>` : ""}</div></div>`;
}

function reveal() {
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: .12 });
  app.querySelectorAll(".rv").forEach((el, i) => { el.style.transitionDelay = Math.min((i % 6) * 70, 350) + "ms"; io.observe(el); });
}

function sizeOpen() { app.querySelectorAll(".tl.open .body").forEach(b => { b.style.maxHeight = b.scrollHeight + "px"; }); }
addEventListener("resize", sizeOpen);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(sizeOpen);
function applyChrome() {
  document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
  document.getElementById("nav-cv").textContent = U.navCv;
  document.getElementById("nav-cases").textContent = U.navCases;
  document.getElementById("country").textContent = U.country;
  document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
}
function setLang(l) {
  lang = l; S = LANGS[l]; U = window.I18N[l];
  try { localStorage.setItem("lang", l); } catch (e) {}
  applyChrome(); route(true);
}
document.querySelectorAll(".lang button").forEach(b => { b.onclick = () => setLang(b.dataset.lang); });

function route(keep) {
  const parts = (location.hash || "#/curriculo").replace("#/", "").split("/");
  const page = parts[0] || "curriculo";
  document.querySelectorAll(".menu a").forEach(a => a.classList.toggle("on", a.dataset.route === page));
  if (page === "cases") parts[1] ? caseDetail(parts[1]) : cases();
  else {
    app.innerHTML = curriculo();
    app.querySelectorAll(".tl button").forEach(b => b.onclick = () => {
      const t = b.parentElement, o = t.classList.toggle("open"), bd = t.querySelector(".body"); b.setAttribute("aria-expanded", o); bd.style.maxHeight = o ? bd.scrollHeight + "px" : "";
    });
    app.querySelectorAll("[data-scroll]").forEach(b => b.onclick = () => document.getElementById(b.dataset.scroll).scrollIntoView({ behavior: "smooth" }));
  }
  if (!keep) { window.scrollTo(0, 0); app.classList.remove("pg"); void app.offsetWidth; app.classList.add("pg"); }
  reveal(); closeMenu(); counters(); sizeOpen(); wireStory();
  document.title = page === "cases" ? U.navCases + " — " + S.nome : S.nome + " — " + U.docTitle;
}


/* ---------- Efeitos ---------- */
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, fine = matchMedia("(hover: hover)").matches;
function counters() {
  if (calm) return;
  app.querySelectorAll(".stats b").forEach(el => {
    const m = el.textContent.match(/^(\D*)(\d+)(.*)$/); if (!m) return;
    const end = +m[2], t0 = performance.now();
    (function step(t) {
      const p = Math.min((t - t0) / 1400, 1), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
      el.textContent = m[1] + v + m[3]; if (p < 1) requestAnimationFrame(step);
    })(t0);
  });
}
addEventListener("scroll", () => {
  const h = document.documentElement, max = h.scrollHeight - innerHeight;
  document.getElementById("prog").style.width = (max > 0 ? scrollY / max * 100 : 0) + "%";
  document.getElementById("nav").classList.toggle("scrolled", scrollY > 8);
}, { passive: true });
if (fine) {
  document.addEventListener("pointermove", e => {
    const t = e.target.closest && e.target.closest(".card,.case,.tl"); if (!t) return;
    const r = t.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    t.style.setProperty("--mx", x + "px"); t.style.setProperty("--my", y + "px");
    if (!calm && t.classList.contains("case"))
      t.style.transform = `perspective(900px) rotateX(${(-(y / r.height - .5) * 7).toFixed(2)}deg) rotateY(${((x / r.width - .5) * 7).toFixed(2)}deg) translateY(-4px)`;
  });
  document.addEventListener("pointerout", e => {
    const t = e.target.closest && e.target.closest(".case");
    if (t && !t.contains(e.relatedTarget)) t.style.transform = "";
  });
}

const burger = document.getElementById("burger"), menu = document.getElementById("menu");
function closeMenu() { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
burger.onclick = () => burger.setAttribute("aria-expanded", menu.classList.toggle("open"));
document.getElementById("lnk").href = S.linkedin;
document.getElementById("year").textContent = new Date().getFullYear();
window.addEventListener("hashchange", () => route());
applyChrome();
route();
