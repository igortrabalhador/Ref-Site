/* Ref: telas e comportamento. Dados em data.js, textos simples em content.js, ilustrações em demos.js. */

/* ---------- Ajudantes ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (v) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const norm = (v) => String(v ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const slug = (t) => norm(String(t).split(" (")[0]).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem("ref." + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem("ref." + k, JSON.stringify(v)); } catch { /* navegação privada: segue sem salvar */ } },
};

const ICONS = {
  home: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  heart: '<path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',
  build: '<rect x="4" y="3" width="16" height="5" rx="1"/><rect x="4" y="11" width="7" height="10" rx="1"/><path d="M17.5 12v8M13.5 16h8"/>',
  check: '<path d="M4 6l1.5 1.5L8 5M4 13l1.5 1.5L8 12M4 20l1.5 1.5L8 19M12 6h9M12 13h9M12 20h9"/>',
  book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
  photo: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
  play: '<path d="M7 4l13 8-13 8z"/>', pause: '<path d="M8 4v16M16 4v16"/>',
  out: '<path d="M8 16L17 7M9 7h8v8"/>', back: '<path d="M12 19l-7-7 7-7M19 12H5"/>', next: '<path d="M12 5l7 7-7 7M5 12h14"/>',
  up: '<path d="m18 15-6-6-6 6"/>', down: '<path d="m6 9 6 6 6-6"/>', close: '<path d="M5 5l14 14M19 5L5 19"/>', plus: '<path d="M12 5v14M5 12h14"/>',
  zoom: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>', redo: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/>', code: '<path d="m18 16 4-4-4-4M6 8l-4 4 4 4M14.5 4l-5 16"/>',
};
const icon = (n, s = 16) => `<svg class="ico" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;
const extLink = (l) => `<a class="link-pill ${l.subtle ? "subtle" : ""}" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ${icon("out", 11)}</a>`;

const COPIES = [];
const copyBtn = (text, label = "Copiar", cls = "copy-btn") => `<button type="button" class="${cls}" data-act="copy" data-copy="${COPIES.push(text) - 1}">${label}</button>`;

/* ---------- Modelo: junta tudo numa lista só ---------- */
DATA.topics.push(ESSENCIAIS);
DATA.topics.sort((a, b) => a.num - b.num);

/* As tabelas de skills instaladas viram fichas. Linha nova na tabela vira ficha nova, já com ilustração. */
(() => {
  const t = DATA.topics.find((x) => x.id === "skills-instaladas");
  const isSkillTable = (b) => b.type === "table" && b.headers[0] === "Skill";
  t.cards = [];
  for (const k of ["blocks", "blocksAfter"]) {
    (t[k] || []).filter(isSkillTable).forEach((b) => b.rows.forEach((r) => {
      const col = (h) => r[b.headers.indexOf(h)];
      t.cards.push({ num: String(t.cards.length + 1), title: r[0], subtitle: b.title.replace(/ \(.*/, ""), lead: col("O que faz"), when: col("Quando usar"), confuse: col("Não confunda com"), ask: `Use a skill ${r[0].split(" (")[0]} para [descreva a tarefa].` });
    }));
    if (t[k]) t[k] = t[k].filter((b) => !isSkillTable(b));
  }
})();

const TOPIC = new Map(DATA.topics.map((t) => [t.id, t]));
const ITEMS = new Map();
DATA.topics.forEach((t) => (t.cards || []).forEach((c) => {
  let s = slug(c.title), n = 2;
  while (ITEMS.has(`${t.id}/${s}`)) s = `${slug(c.title)}-${n++}`;
  const key = `${t.id}/${s}`;
  const sk = t.id === "skills" ? SKILL_SIMPLE[s] : t.id === "skills-instaladas" ? INSTALLED[s] : null;
  const isSkill = t.id.startsWith("skills");
  const it = {
    key, t, c, isSkill,
    simple: c.simple || (sk ? sk[0] : SIMPLE[key]?.[0]) || c.lead || c.howText || c.appears || c.when || "",
    avoid: c.avoid || SIMPLE[key]?.[1] || "",
    ask: sk?.[1] || c.ask || "",
    scene: DEMOS[c.demo] ? c.demo : DEMOS[key] ? key : DEMOS[sk?.[2]] ? sk[2] : autoScene(`${c.title} ${c.subtitle || ""} ${c.lead || c.howText || ""}`),
  };
  it.nTitle = norm(c.title);
  it.nAll = norm([JSON.stringify(c), it.simple, it.avoid, it.ask, t.short].join(" "));
  ITEMS.set(key, it);
}));
const itemsOf = (id) => [...ITEMS.values()].filter((i) => i.t.id === id);
const PART = new Map(PAGE_PARTS.map((p) => [p.id, p]));
const TOPIC_PART = { servicos: "servicos", portfolio: "portfolio", "como-funciona": "processo", hero: "hero", footer: "footer", imagem: "galeria", menus: "menu" };
const partOf = (key) => PAGE_PARTS.find((p) => p.picks.includes(key))?.id || TOPIC_PART[key.split("/")[0]] || null;
const isImpact = (it) => it.t.id === "efeitos" || /alta/i.test(it.c.difficulty || "");

const NAV = [
  { label: "Início", to: "#/" },
  { label: "Seções", topics: ["essenciais", "menus", "hero", "servicos", "portfolio", "como-funciona", "imagem", "footer", "paineis"] },
  { label: "Animações", topics: ["scroll", "passagens", "detalhes", "transicoes", "texto", "microinteracoes", "efeitos", "cenas-3d", "rapidez"] },
  { label: "Marca", topics: ["marca", "fontes", "video"] },
  { label: "Pós-site", topics: ["pos-site"] },
  { label: "Bibliotecas", topics: ["bibliotecas", "premiados", "alternativas"] },
  { label: "Skills", topics: ["skills", "skills-instaladas"] },
  { label: "Código", to: "#/codigo" },
  { label: "Aprender", subs: [["Guia de uso", "#/t/guia"], ["Regras de design", "#/t/livros"], ["Economia de tokens", "#/t/economia"], ["Glossário", "#/glossario"], ["Cores e fontes", "#/estilos"], ["Checklist", "#/checklist"]] },
];
const SHORT = { guia: "Guia", essenciais: "Essenciais", servicos: "Serviços", portfolio: "Portfólio", "como-funciona": "Processo", hero: "Hero", footer: "Rodapé", imagem: "Imagem", scroll: "Scroll", transicoes: "Transição", texto: "Texto", microinteracoes: "Micro", efeitos: "Efeitos", bibliotecas: "Bibliotecas", skills: "Skills", "skills-instaladas": "Instaladas", alternativas: "Gratuitas", video: "Vídeo", economia: "Economia", premiados: "Premiadas", menus: "Menus", passagens: "Passagens", detalhes: "Detalhes", marca: "Marca", fontes: "Fontes", "cenas-3d": "3D", paineis: "Painéis", rapidez: "Rapidez", "pos-site": "Pós-site" };

const state = { diff: "all", media: store.get("media", "demo"), part: "hero", gloss: "Todos", glossQ: "", motion: store.get("motion", true), base: null, collection: [] };
const storedList = (k) => { const v = store.get(k, []); return Array.isArray(v) ? v : []; };
let favs = storedList("favs").filter((k) => ITEMS.has(k));
let checks = storedList("checks");

const howOf = (it) => (it.c.steps?.length ? it.c.steps.join(" ") : it.c.howText || it.c.appears || it.c.lead || it.simple);
function itemPrompt(it) {
  if (it.ask) return it.ask;
  if (it.t.id === "alternativas") return `Quero usar o ${it.c.title.split(" (")[0]} (${it.c.subtitle.replace(/^N/, "n")}).\n\nPara que serve: ${it.simple}\nO que evitar: ${it.avoid}\n${it.c.tech}\n\nLeia o repositório oficial (${it.c.links.at(-1).url}) e me diga, em português simples:\n1. O passo a passo para instalar no [Windows ou Mac].\n2. O que vou pagar por mês, se houver algo.\n3. Se posso usar em [uso pessoal ou trabalho de cliente].\nNão instale nada antes de eu confirmar.`;
  const c = it.c, steps = c.steps?.length ? c.steps.map((s, i) => `${i + 1}. ${s}`).join("\n") : howOf(it);
  return `Implemente o padrão "${c.title}" (${it.t.short}).\n\nIdeia em uma frase: ${it.simple}\n\nComo funciona:\n${steps}${c.tech ? `\n\nTécnica sugerida: ${c.tech}` : ""}\n\nRequisitos:\n- Cores, fontes e cantos vêm da identidade da marca, não do exemplo.\n- Funciona com toque no celular e com teclado.\n- Respeita prefers-reduced-motion, com uma versão parada completa.\n- Conteúdo real. Onde faltar, deixe um aviso entre colchetes.`;
}

/* ---------- Peças de tela ---------- */
const demo = (scene, label, auto) => `<div class="stage" ${auto ? "data-auto" : ""}>${demoSvg(scene, `Ilustração: ${label}`)}</div>`;
function diffBadge(d) {
  if (!d) return "";
  const n = norm(d), cls = n.includes("muito alta") ? "muito-alta" : n.includes("alta") ? "alta" : n.includes("baixa") ? "baixa" : "media";
  return `<span class="badge diff-${cls}" title="Dificuldade de fazer">${esc(d)}</span>`;
}
function mediaClass(id, img) {
  if (["imagem", "scroll", "efeitos"].includes(id)) return "wide";
  if (id === "texto") return "text-anim";
  if (id === "skills") return img.includes("previews/") ? "og-card" : "tall contain";
  return id === "bibliotecas" ? "light-stage" : "";
}
const favBtn = (key, cls = "round-btn") => { const on = favs.includes(key); return `<button type="button" class="${cls} ${on ? "on" : ""}" data-act="fav" data-key="${key}" aria-pressed="${on}" aria-label="Favoritar ${esc(ITEMS.get(key).c.title)}" title="Favoritar">${icon("heart", 15)}</button>`; };

function card(it, h = 2) {
  const { c, t, key } = it, print = state.media === "print" && c.img;
  return `<article class="card" data-demo>
    <div class="card-media ${print ? mediaClass(t.id, c.img) : "is-demo"}">${print ? `<img src="${esc(c.img)}" alt="Print de ${esc(c.title)}" loading="lazy" />` : demo(it.scene, c.title)}</div>
    <div class="card-top"><div><h${h} class="card-title"><a class="card-link" href="#/t/${key}">${esc(c.title)}</a></h${h}>${c.subtitle ? `<div class="card-subtitle">${esc(c.subtitle)}</div>` : ""}</div>${diffBadge(c.difficulty)}</div>
    <p class="card-summary">${esc(it.simple)}</p>
    <div class="card-footer"><div class="card-links-inline">${(c.links || []).slice(0, 2).map(extLink).join("")}</div><div class="card-tools">${favBtn(key)}</div></div>
  </article>`;
}
const grid = (list, h) => { state.collection = list.map((i) => i.key); return `<div class="cards-grid">${list.map((i) => card(i, h)).join("")}</div>`; };
const mini = (key) => { const it = ITEMS.get(key); return `<a class="mini" href="#/t/${key}" data-demo>${demo(it.scene, it.c.title)}<span>${esc(it.c.title)}</span></a>`; };
const sub = (t) => `<h2 class="subhead">${esc(t)}</h2>`;
const empty = (h, p, a = "") => `<div class="empty-state"><h2>${h}</h2><p>${p}</p>${a}</div>`;

/* Blocos de texto, tabela e prompt vindos do data.js */
const hit = (v, q) => !q || q.split(" ").every((w) => norm(typeof v === "string" ? v : JSON.stringify(v)).includes(w));
function blockInner(b, q) {
  if (b.type === "list" || b.type === "callout") {
    const li = b.items.filter((i) => hit(i, q));
    return li.length && [plural(li.length, "ponto", "pontos"), `<ul class="prose-list ${b.numbered ? "numbered" : ""}">${li.map((i) => `<li>${i}</li>`).join("")}</ul>`];
  }
  if (b.type === "recipes") { const r = b.items.filter((i) => hit(i, q)); return r.length && [plural(r.length, "receita", "receitas"), `<div class="recipes-grid">${r.map((x) => `<div class="recipe-card"><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></div>`).join("")}</div>`]; }
  if (b.type === "prompt") return hit(b, q) && ["pronto para copiar", `<div class="prompt-box"><div class="prompt-head"><span class="prompt-label">${esc(b.label || "Prompt")}</span>${copyBtn(b.text, "Copiar prompt")}</div><pre class="prompt-body" tabindex="0">${esc(b.text)}</pre></div>`];
  /* Vídeo do Instagram: só carrega depois do clique */
  if (b.type === "watch") return hit(b, q) && [plural(b.items.length, "vídeo", "vídeos"), `<div class="watch-grid">${b.items.map((v) => `<article class="watch" data-demo><div class="watch-view">${demo(v.scene, v.label)}<button type="button" class="btn-primary" data-act="watch" data-v="${esc(v.code)}" data-title="${esc(v.label)}">${icon("play", 14)} Assistir aqui</button></div><div class="watch-info"><h3>${esc(v.label)}</h3><p>${esc(v.text)}</p><div class="pill-row">${extLink({ label: "Abrir no Instagram", url: `https://www.instagram.com/p/${v.code}/` })}</div></div></article>`).join("")}</div><p class="hint">O vídeo toca direto do Instagram, depois do clique. Se o autor apagar o post, ele deixa de abrir, mas o que está escrito e desenhado aqui continua.</p>`];
  const rows = b.rows.filter((r) => hit(r, q));
  if (!rows.length) return "";
  const cell = (v, h) => {
    const lbl = `data-label="${esc(h)}"`, url = TABLE_DOMAIN_URLS[String(v ?? "").trim()];
    if (/^Dificuldade/.test(h)) return `<td ${lbl}>${diffBadge(v)}</td>`;
    return `<td ${lbl}>${url ? `<a class="table-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(v)}</a>` : esc(v)}</td>`;
  };
  const body = b.type === "indexTable"
    ? rows.map((r) => `<tr><td data-label="Aba"><a class="table-link" href="#/t/${esc(r.jump)}">${esc(r.label)}</a></td><td data-label="O que tem">${esc(r.what)}</td><td data-label="Use para">${esc(r.use)}</td></tr>`)
    : rows.map((r) => `<tr>${r.map((v, i) => cell(v, b.headers[i] || "")).join("")}</tr>`);
  return [plural(rows.length, "linha", "linhas"), `${b.note ? `<p class="prose">${esc(b.note)}</p>` : ""}<div class="table-wrap" tabindex="0"><table><thead><tr>${b.headers.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${body.join("")}</tbody></table></div>`];
}
const acc = (title, meta, body, open) => `<details class="acc" ${open ? "open" : ""}><summary><span>${esc(title)} <span class="acc-meta">${esc(meta)}</span></span>${icon("plus", 16)}</summary><div class="acc-body">${body}</div></details>`;
function block(b, q, asAcc) { const r = blockInner(b, q); return !r ? "" : asAcc ? acc(b.title, r[0], r[1], !!q) : sub(b.title) + r[1]; }
function originAcc(o) {
  if (!o?.fields?.length && !o?.links?.length) return "";
  return acc("De onde veio esta referência", o.links?.length ? plural(o.links.length, "link", "links") : "", `<dl class="origin">${(o.fields || []).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>${o.note ? `<p class="prose">${esc(o.note)}</p>` : ""}${o.links?.length ? `<div class="pill-row">${o.links.map(extLink).join("")}</div>` : ""}`);
}
const siteCard = (s, h = 3) => `<a class="site-card" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${SITE_PREVIEW_IMAGES[s.domain] ? `<div class="site-card-thumb"><img src="${esc(SITE_PREVIEW_IMAGES[s.domain])}" alt="Tela de ${esc(s.title)}" loading="lazy" /></div>` : ""}<div class="site-card-domain">${esc(s.domain)} ${icon("out", 11)}</div><h${h} class="site-card-title">${esc(s.title)}</h${h}><p class="site-card-desc">${esc(s.desc)}</p></a>`;

/* ---------- Telas ---------- */
const VIEWS = {};
const main = $("#contentRoot"), heroBand = $("#heroBand"), filterArea = $("#filterArea"), info = $("#resultsInfo");
function head(title, subtitle, right = "", back = true) {
  document.title = title === "O que você vai criar hoje?" ? "Ref: central para criar sites" : `${title} · Ref`;
  heroBand.innerHTML = `<div class="hero-left">${back ? `<a class="back-btn" href="#/" aria-label="Voltar ao início">${icon("back", 17)}</a>` : ""}<div><h1 class="hero-title" tabindex="-1">${esc(title)}</h1><p class="hero-sub">${subtitle}</p></div></div>${right}`;
}
function subnav(cur, extra = "") {
  const g = NAV.find((n) => n.topics?.includes(cur) || n.subs?.some((s) => s[1] === cur || s[1] === "#/t/" + cur));
  const links = g?.subs ? g.subs : g?.topics?.length > 1 ? g.topics.map((id) => [SHORT[id], "#/t/" + id]) : [];
  filterArea.innerHTML = links.length || extra ? `<div class="filter-strip">${links.map(([l, to]) => { const on = to === cur || to === "#/t/" + cur; return `<a class="chip ${on ? "active" : ""}" href="${to}" ${on ? 'aria-current="page"' : ""}>${esc(l)}</a>`; }).join("")}${extra}</div>` : "";
}
const mediaToggle = () => `<div class="view-toggle" role="group" aria-label="Como mostrar as fichas">${[["demo", "Ilustração"], ["print", "Print real"]].map(([v, l]) => `<button type="button" class="${state.media === v ? "active" : ""}" aria-pressed="${state.media === v}" data-act="media" data-v="${v}" data-k="media-${v}">${l}</button>`).join("")}</div>`;

function anatomy() {
  const p = PART.get(state.part);
  return `<div class="anatomy"><div class="wire" role="group" aria-label="Partes da página">${PAGE_PARTS.map((x) => `<button type="button" class="wire-part ${x.id === p.id ? "active" : ""}" style="--h:${x.h}" aria-pressed="${x.id === p.id}" data-act="part" data-v="${x.id}" data-k="part-${x.id}">${x.name}</button>`).join("")}</div>
    <div class="wire-info"><h3>${p.name}</h3><p>${p.why}</p><div class="mini-grid">${p.picks.map(mini).join("")}</div></div></div>`;
}

/* um ícone por aba, para o painel da tela inicial */
const TILE_ICONS = {
  rapidez: '<circle cx="12" cy="13" r="8"/><path d="M12 13l3.5-3.5M9 2h6M12 2v3"/>',
  essenciais: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 9v12"/>',
  menus: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  hero: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h10M9 13h6"/><path d="M10 17h4"/>',
  servicos: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18"/>',
  portfolio: '<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/>',
  "como-funciona": '<circle cx="5" cy="6" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M7.5 6H15a3 3 0 010 6H9a3 3 0 000 6h7.5"/>',
  imagem: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',
  footer: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 15h18M7 18h4"/>',
  paineis: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  scroll: '<rect x="7" y="3" width="10" height="18" rx="5"/><path d="M12 7v4"/>',
  passagens: '<path d="M3 8h14l-3-3M21 16H7l3 3"/>',
  detalhes: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M10.5 8v5M8 10.5h5"/>',
  transicoes: '<rect x="3" y="7" width="11" height="14" rx="2"/><path d="M9 4h10a2 2 0 012 2v11"/>',
  texto: '<path d="M4 7V4h16v3M12 4v16M8 20h8"/>',
  microinteracoes: '<path d="M9 9l10 4-4.5 1.5L13 19z"/><path d="M5 3v3M3 5h3M13 4l-1 2M4 13l2-1"/>',
  efeitos: '<path d="M12 3l2 5.5L20 10l-6 1.5L12 17l-2-5.5L4 10l6-1.5z"/><path d="M19 16v4M17 18h4"/>',
  "cenas-3d": '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
  marca: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/>',
  fontes: '<path d="M3 19L8.5 5 14 19M5 14h7"/><circle cx="18" cy="15.5" r="3"/><path d="M21 12v7"/>',
  video: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3z"/>',
  "pos-site": '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  bibliotecas: '<path d="M4 4v16M8 4v16M13 5l5 15"/>',
  premiados: '<path d="M8 4h8v5a4 4 0 01-8 0zM8 6H5a3 3 0 003 4M16 6h3a3 3 0 01-3 4M12 13v4M8 20h8"/>',
  alternativas: '<rect x="3" y="9" width="18" height="12" rx="1"/><path d="M12 9v12M3 13h18M12 9c-5 0-5-6 0-2 5-4 5 2 0 2"/>',
  skills: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
  "skills-instaladas": '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 12l3 3 5-6"/>',
  guia: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  livros: '<path d="M12 6c-2-1.500-5-2-9-1v14c4-1 7-.5 9 1 2-1.500 5-2 9-1V5c-4-1-7-.5-9 1zM12 6v14"/>',
  economia: '<circle cx="12" cy="12" r="9"/><path d="M15 9c-.5-1-1.5-1.5-3-1.500-2 0-3 1-3 2s1 1.8 3 2.300 3 1.200 3 2.400-1.200 2.300-3 2.300c-1.500 0-2.700-.6-3.200-1.800M12 5.5v13"/>',
  codigo: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16"/>',
  glossario: '<path d="M5 4h12a2 2 0 012 2v14H7a2 2 0 01-2-2z"/><path d="M9 9h6M9 13h4"/>',
  estilos: '<path d="M12 3a9 9 0 100 18c2 0 1.5-2 1.5-3s1-2 2.500-2H18a3 3 0 003-3c0-5-4-10-9-10z"/><circle cx="7.5" cy="11" r="1"/><circle cx="11" cy="7.500" r="1"/><circle cx="16" cy="9" r="1"/>',
  checklist: '<path d="M10 6h11M10 12h11M10 18h11M3 6l1.500 1.500L7 5M3 12l1.500 1.500L7 11M3 18l1.500 1.500L7 17"/>',
  favoritos: '<path d="M12 20s-8-4.800-8-10.500A4.300 4.300 0 0112 7a4.300 4.300 0 018 2.500C20 15.2 12 20 12 20z"/>',
  tudo: '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>'
};
function tiles() {
  const tile = (key, label, to, n) => `<a class="big-tile" href="${to}"><svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TILE_ICONS[key] || TILE_ICONS.tudo}</svg><span>${esc(label)}</span>${n ? `<small>${n}</small>` : ""}</a>`;
  const names = { rapidez: "Parecer rápido", "cenas-3d": "Cenas 3D", "como-funciona": "Como funciona", microinteracoes: "Microinterações", transicoes: "Transições", "skills-instaladas": "Skills instaladas", alternativas: "Gratuitas", premiados: "Sites premiados", "pos-site": "Pós-site", livros: "Regras de design", economia: "Economia de tokens", guia: "Guia de uso" };
  const topic = (id) => { const t = DATA.topics.find((x) => x.id === id), n = itemsOf(id).length; return tile(id, names[id] || SHORT[id] || t.short, "#/t/" + id, n ? n + (n > 1 ? " fichas" : " ficha") : ""); };
  const groups = NAV.filter((g) => g.topics).map((g) => [g.label, g.topics.map(topic)]);
  const merged = [];
  for (const [label, list] of groups) { // grupos pequenos ficam lado a lado numa mesma fileira
    if (label === "Pós-site") merged[merged.length - 1][0] += " e pós-site", merged[merged.length - 1][1].push(...list);
    else if (label === "Skills") merged[merged.length - 1][0] += " e skills", merged[merged.length - 1][1].push(...list);
    else merged.push([label, list]);
  }
  const used = new Set(NAV.flatMap((g) => g.topics || []));
  merged.push(["Aprender e consultar", [...DATA.topics.filter((t) => !used.has(t.id)).map((t) => topic(t.id)), tile("codigo", "Código pronto", "#/codigo", SNIPPETS.length + " códigos"), tile("estilos", "Cores e fontes", "#/estilos"), tile("glossario", "Glossário", "#/glossario"), tile("checklist", "Checklist", "#/checklist", checks.length ? checks.length + " marcados" : ""), tile("favoritos", "Favoritos", "#/favoritos", favs.length ? plural(favs.length, "guardado", "guardados") : ""), tile("tudo", "Ver tudo", "#/tudo")]]);
  return merged.map(([label, list]) => `<section class="tile-group"><h2>${esc(label)}</h2><div class="big-tiles">${list.join("")}</div></section>`).join("");
}

VIEWS.home = () => {
  const skills = [...ITEMS.values()].filter((i) => i.isSkill).length;
  const kpi = (n, l) => `<div class="kpi-item"><span class="kpi-val">${n}</span><span class="kpi-cap">${l}</span></div>`;
  head("O que você vai criar hoje?", "Procure uma ideia, abra a ficha e copie o prompt pronto.", `<div class="kpi-strip">${kpi(ITEMS.size - skills, "fichas ilustradas")}${kpi(skills, "skills explicadas")}${kpi(SNIPPETS.length, "códigos prontos")}</div>`, false);
  filterArea.innerHTML = "";
  const easy = ["essenciais/hero-dividido", "servicos/interactive-list", "texto/subir-da-mascara", "efeitos/clip-path-reveal", "essenciais/perguntas-em-sanfona", "microinteracoes/origin-aware-menu"];
  const deck = [["texto", "Animações de texto"], ["efeitos", "Efeitos de site"], ["scroll", "Movimento ao rolar"], ["bibliotecas", "Peças prontas"], ["skills", "Skills para a IA"]];
  main.innerHTML = `
    <section class="bento-card start"><form class="big-search" data-search role="search"><label for="homeSearch">Procurar no acervo</label><div>${icon("search", 18)}<input id="homeSearch" name="q" type="search" placeholder="Exemplo: depoimento, menu, botão" autocomplete="off" /><button class="btn-primary" type="submit">Buscar</button></div></form>
    </section>
    ${tiles()}
    <section class="bento-card anatomy-card"><div class="bento-head"><h2 class="bento-title">Ou clique numa parte da página</h2></div><div id="anatomy">${anatomy()}</div></section>
    <section class="bento-card"><div class="bento-head"><h2 class="bento-title">Coleções</h2></div><div class="history-deck">${deck.map(([id, title], i) => { const n = itemsOf(id).length; return `<a class="deck-card ${i ? "" : "featured"}" href="#/t/${id}" data-demo>${demo(itemsOf(id)[i ? 0 : 7].scene, title)}<div><h3 class="deck-title">${title}</h3><p class="deck-desc">${esc(TOPIC_TIPS[id][0])}</p></div><span class="deck-metric">${n}</span></a>`; }).join("")}</div></section>
    ${sub("Fáceis de fazer, com bom resultado")}${grid(easy.map((k) => ITEMS.get(k)), 3)}
    ${sub("Sites para buscar inspiração")}<div class="sites-grid">${SITE_REFS.slice(0, 8).map((s) => siteCard(s)).join("")}</div>`;
};

function topicBody(t, list, q, h) {
  const has = (t.cards || []).length > 0, plain = !q && state.diff === "all";
  const blocks = state.diff === "all" ? [...(t.blocks || []), ...(t.blocksAfter || [])].map((b) => block(b, q, has)).join("") : "";
  const sites = t.id === "bibliotecas" && state.diff === "all" ? SITE_REFS.filter((s) => hit(s, q)) : [];
  const pyramid = t.id === "skills" && plain ? `${sub("Pirâmide de 40 skills")}<button type="button" class="feature-image-box" data-act="zoom" data-src="${IMG_BASE}img-108.webp" data-title="Pirâmide de 40 skills" data-sub="Imagem original, p. 125"><img src="${IMG_BASE}img-108.webp" alt="Pirâmide com 40 skills organizadas por nível" width="2160" height="2700" loading="lazy" /><span class="feature-image-caption">Clique para ampliar</span></button>` : "";
  const extra = (plain ? originAcc(t.origin) : "") + blocks;
  const first = plain && t.first ? `<div class="first">${t.first.map((b) => block(b, "", false)).join("")}</div>${sub(`As ${list.length} fichas`)}` : "";
  return `${first}${list.length ? grid(list, h) : ""}${sites.length ? sub("Todos os sites citados") + `<div class="sites-grid">${sites.map((s) => siteCard(s)).join("")}</div>` : ""}${pyramid}${extra ? (has ? `<div class="accordion-group">${extra}</div>` : extra) : ""}`;
}
const byDiff = (i) => state.diff === "all" || norm(i.c.difficulty || "") === state.diff;
const diffChips = (list) => { const d = ["Baixa", "Média", "Alta", "Muito alta"].filter((x) => list.some((i) => norm(i.c.difficulty) === norm(x))); return d.length < 2 ? "" : `<span class="chip-sep"></span><span class="chip-label">Dificuldade</span>${["Todas", ...d].map((x) => { const v = x === "Todas" ? "all" : norm(x); return `<button type="button" class="chip ${state.diff === v ? "active" : ""}" aria-pressed="${state.diff === v}" data-act="diff" data-v="${v}" data-k="diff-${v}">${x}</button>`; }).join("")}`; };

VIEWS.topic = (id) => {
  const t = TOPIC.get(id), all = itemsOf(id), list = all.filter(byDiff), tip = TOPIC_TIPS[id], start = tip && ITEMS.get(`${id}/${tip[1]}`);
  head(t.short, `${esc(tip?.[0] || t.desc)}${start ? ` Comece por <a class="text-link" href="#/t/${start.key}">${esc(start.c.title)}</a>.` : ""}`);
  subnav(id, all.length ? diffChips(all) + (all.some((i) => i.c.img) ? mediaToggle() : "") : "");
  main.innerHTML = `<section>${all.length && tip ? `<p class="prose topic-desc">${esc(t.desc)}</p>` : ""}${topicBody(t, list, "", 2)}</section>`;
};
VIEWS.all = () => {
  head("Tudo", `${ITEMS.size} fichas em ${DATA.topics.length} assuntos.`);
  subnav("", diffChips([...ITEMS.values()]) + mediaToggle());
  main.innerHTML = DATA.topics.map((t) => { const l = itemsOf(t.id).filter(byDiff); return l.length ? `<section class="topic-section"><div class="topic-head"><div><h2>${esc(t.short)}</h2><p>${esc(TOPIC_TIPS[t.id]?.[0] || t.desc)}</p></div><a class="text-link" href="#/t/${t.id}">Abrir assunto</a></div>${grid(l, 3)}</section>` : ""; }).join("");
  state.collection = [...ITEMS.values()].filter(byDiff).map((i) => i.key);
};
VIEWS.photos = () => {
  const imgs = [...ITEMS.values()].filter((i) => i.c.img);
  head("Só fotos", `${imgs.length} prints dos vídeos, posts e sites originais. Clique para ampliar.`);
  filterArea.innerHTML = "";
  main.innerHTML = `<div class="gallery-grid">${imgs.map((i) => `<button type="button" class="gallery-item" data-act="zoom" data-src="${esc(i.c.img)}" data-title="${esc(i.c.title)}" data-sub="${esc(i.t.short)}"><img src="${esc(i.c.img)}" alt="Print de ${esc(i.c.title)}" loading="lazy" /><span class="gallery-item-cap"><span class="gallery-item-title">${esc(i.c.title)}</span><span class="gallery-item-tag">${esc(SHORT[i.t.id])}</span></span></button>`).join("")}</div>`;
};
VIEWS.favs = () => {
  head("Favoritos", favs.length ? `${plural(favs.length, "item guardado", "itens guardados")} neste navegador.` : "Suas ideias guardadas ficam aqui.");
  filterArea.innerHTML = favs.length ? `<div class="filter-strip">${mediaToggle()}</div>` : "";
  main.innerHTML = favs.length ? grid(favs.map((k) => ITEMS.get(k))) : empty("Nada guardado ainda", "Toque no coração de qualquer ficha para guardar aqui.", '<a class="btn-primary" href="#/t/essenciais">Ver blocos essenciais</a>');
};
VIEWS.search = (raw) => {
  const q = norm(raw).trim().replace(/\s+/g, " "), ws = q.split(" ");
  const res = [...ITEMS.values()].filter((i) => ws.every((w) => i.nAll.includes(w))).map((i) => [ws.every((w) => i.nTitle.includes(w)) ? 0 : ws.every((w) => norm(i.simple).includes(w)) ? 1 : 2, i]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const gl = GLOSSARY.filter((g) => hit(g.slice(0, 3).join(" "), q)), sn = SNIPPETS.filter((s) => hit(`${s.title} ${s.how}`, q)), si = SITE_REFS.filter((s) => hit(s, q));
  const bl = DATA.topics.map((t) => [t, [...(t.first || []), ...(t.blocks || []), ...(t.blocksAfter || [])].map((b) => block(b, q, true)).join("")]).filter((x) => x[1]);
  const n = res.length + gl.length + sn.length + si.length + bl.length;
  head(`Busca: ${raw}`, res.length ? plural(res.length, "ficha encontrada", "fichas encontradas") + "." : "Nenhuma ficha com esse termo.");
  filterArea.innerHTML = res.length ? `<div class="filter-strip">${mediaToggle()}</div>` : "";
  main.innerHTML = !n ? empty("Nada encontrado", "Tente uma palavra mais simples, como “foto”, “botão” ou “preço”.", '<a class="btn-primary" href="#/tudo">Ver tudo</a>')
    : `${gl.length ? sub("No glossário") + `<div class="gloss-grid">${gl.slice(0, 6).map((g) => gloss(g)).join("")}</div>` : ""}${res.length ? sub("Fichas") + grid(res.slice(0, 60), 3) : ""}${sn.length ? sub("Código pronto") + `<div class="pill-row">${sn.map((s) => `<a class="chip" href="#/codigo/${s.id}">${esc(s.title)}</a>`).join("")}</div>` : ""}${si.length ? sub("Sites") + `<div class="sites-grid">${si.map((s) => siteCard(s)).join("")}</div>` : ""}${bl.length ? sub("Em guias e tabelas") + bl.map(([t, x]) => `<h3 class="mini-head">${esc(t.short)}</h3><div class="accordion-group">${x}</div>`).join("") : ""}`;
};

/* Glossário */
const gloss = ([t, g, d, s]) => `<article class="gloss" id="g-${slug(t)}" data-demo>${demo(s, t)}<div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></article>`;
function glossList() {
  const q = norm(state.glossQ).trim(), l = GLOSSARY.filter((g) => (state.gloss === "Todos" || g[1] === state.gloss) && hit(g.slice(0, 3).join(" "), q)).sort((a, b) => a[0].localeCompare(b[0], "pt"));
  return l.length ? `<div class="gloss-grid">${l.map(gloss).join("")}</div>` : empty("Termo não encontrado", "Confira a grafia ou escolha “Todos”.");
}
VIEWS.gloss = (term) => {
  if (term) { state.gloss = "Todos"; state.glossQ = ""; }
  head("Glossário", `${GLOSSARY.length} termos explicados sem complicação.`);
  subnav("#/glossario");
  main.innerHTML = `<h2 class="sr-only">Termos</h2><div class="filter-strip"><label class="field-inline"><span class="sr-only">Procurar termo</span><input type="search" id="glossQ" placeholder="Procurar termo" value="${esc(state.glossQ)}" autocomplete="off" /></label>${["Todos", ...new Set(GLOSSARY.map((g) => g[1]))].map((g) => `<button type="button" class="chip ${state.gloss === g ? "active" : ""}" aria-pressed="${state.gloss === g}" data-act="gloss" data-v="${g}" data-k="gloss-${g}">${g}</button>`).join("")}</div><div id="glossList">${glossList()}</div>`;
  if (term) mark($(`#g-${CSS.escape(term)}`));
};
function mark(el) { if (!el) return; el.classList.add("marked"); requestAnimationFrame(() => el.scrollIntoView({ block: "center" })); }

/* Código */
const snippetDoc = (s) => `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>html{scrollbar-color:#555 #0d0d0d}${CB}${s.demo}\n${s.css}</style><body>${s.html}${s.js ? `<script>${s.js}<\/script>` : ""}</body></html>`;
/* Os códigos rodam numa página isolada (assets/demo), sem acesso ao resto do site */
function runSnippet(f) {
  const s = SNIPPETS.find((x) => x.id === f.dataset.snip);
  f.onload = () => { f.onload = null; f.contentWindow.postMessage(snippetDoc(s), "*"); };
  f.src = "assets/demo/index.html";
}
const snippetAll = (s) => `<!-- ${s.title} -->\n${s.html}\n\n<style>\n${s.css}\n</style>${s.js ? `\n\n<script>\n${s.js}\n<\/script>` : ""}`;
VIEWS.code = (id) => {
  head("Código pronto", `${SNIPPETS.length} efeitos em HTML, CSS e JavaScript puros. Teste, copie e cole no seu site.`);
  filterArea.innerHTML = `<nav class="filter-strip" aria-label="Códigos">${SNIPPETS.map((s) => `<a class="chip ${s.id === id ? "active" : ""}" href="#/codigo/${s.id}">${esc(s.title)}</a>`).join("")}</nav>`;
  main.innerHTML = `<div class="snips">${SNIPPETS.map((s) => `<article class="snip" id="c-${s.id}"><div class="snip-view"><iframe title="Demonstração: ${esc(s.title)}" sandbox="allow-scripts" data-snip="${s.id}"></iframe><button type="button" class="round-btn solid" data-act="rerun" data-v="${s.id}" aria-label="Repetir ${esc(s.title)}" title="Repetir">${icon("redo", 15)}</button></div>
    <div class="snip-info"><h2>${esc(s.title)}</h2><p>${esc(s.how)}</p>${s.scroll ? '<p class="hint">Role dentro da demonstração.</p>' : ""}<div class="pill-row">${copyBtn(snippetAll(s), "Copiar código", "btn-primary")}<a class="chip" href="#/t/${s.ref}">Ver explicação</a></div>
    ${["html", "css", "js"].filter((k) => s[k]).map((k) => acc(k.toUpperCase(), plural(s[k].split("\n").length, "linha", "linhas"), `<div class="code-box">${copyBtn(s[k])}<pre tabindex="0"><code>${esc(s[k])}</code></pre></div>`)).join("")}</div></article>`).join("")}</div>`;
  if (id) mark($(`#c-${CSS.escape(id)}`));
};

/* Cores e fontes */
const lum = (h) => { const v = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const ratioTxt = (r) => r.toFixed(1).replace(".", ",") + " para 1";
const onColor = (h) => (ratio(h, "#000000") > ratio(h, "#FFFFFF") ? "#000000" : "#FFFFFF");
const fontUrl = "https://fonts.googleapis.com/css2?" + [...new Map(STYLES.flatMap((s) => [[s.f[0], s.w], [s.f[1], null]]).filter(([f, w]) => w || !STYLES.some((x) => x.f[0] === f))).entries()].map(([f, w]) => `family=${f.replace(/ /g, "+")}${w && w !== 400 ? `:wght@400;${w}` : ""}`).join("&") + "&display=swap";
function loadFonts() { if ($("#styleFonts")) return; const l = document.createElement("link"); l.id = "styleFonts"; l.rel = "stylesheet"; l.href = fontUrl; document.head.append(l); }
const styleCss = (s) => `:root {\n  --fundo: ${s.c[0]};\n  --texto: ${s.c[1]};\n  --destaque: ${s.c[2]};\n  --sobre-destaque: ${onColor(s.c[2])};\n  --apoio: ${s.c[3]};\n  --fonte-titulo: "${s.f[0]}", sans-serif;\n  --fonte-texto: "${s.f[1]}", sans-serif;\n}`;
const contrastBox = (a, b) => { const r = ratio(a, b), ok = r >= 4.5; return `<div class="contrast-sample" style="background:${b};color:${a}">Texto de exemplo para ler</div><p><strong>${ratioTxt(r)}</strong> ${ok ? "Bom para qualquer texto." : r >= 3 ? "Só para títulos grandes." : "Difícil de ler. Troque uma das cores."}</p>`; };
VIEWS.styles = () => {
  loadFonts();
  head("Cores e fontes", `${STYLES.length} combinações prontas, com contraste calculado.`);
  subnav("#/estilos");
  main.innerHTML = `<div class="style-grid">${STYLES.map((s) => { const [bg, tx, ac, sp] = s.c; return `<article class="style-card"><div class="specimen" style="background:${bg};color:${tx};font-family:'${s.f[1]}',sans-serif"><p class="spec-title" style="font-family:'${s.f[0]}',serif;font-weight:${s.w}">Um título que convida</p><p>Este é o texto de apoio, no tamanho em que as pessoas vão ler.</p><span class="spec-btn" style="background:${ac};color:${onColor(ac)}">Botão principal</span><span class="spec-line" style="background:${sp}"></span></div>
    <div class="style-info"><h2>${s.name}</h2><p>${s.mood}</p><div class="swatches">${s.c.map((c, i) => `<button type="button" class="swatch" data-act="copy" data-copy="${COPIES.push(c.toUpperCase()) - 1}" aria-label="Copiar ${c}, cor de ${["fundo", "texto", "destaque", "apoio"][i]}"><i style="background:${c}"></i><span>${c.toUpperCase()}</span></button>`).join("")}</div><p class="hint">${s.f[0] === s.f[1] ? `Fonte: ${s.f[0]}` : `Título: ${s.f[0]}. Texto: ${s.f[1]}`}. Contraste do texto: ${ratioTxt(ratio(bg, tx))}.</p><div class="pill-row">${copyBtn(styleCss(s), "Copiar CSS", "btn-primary")}<a class="chip" href="#/t/fontes">Ver fontes para baixar</a></div></div></article>`; }).join("")}</div>
    ${sub("Teste a sua combinação")}<section class="bento-card contrast"><div class="field"><label for="cTxt">Cor do texto</label><input type="color" id="cTxt" value="#1d2a35" /></div><div class="field"><label for="cBg">Cor do fundo</label><input type="color" id="cBg" value="#f6f5f1" /></div><div id="cOut" aria-live="polite">${contrastBox("#1d2a35", "#f6f5f1")}</div></section>
    ${sub("Três regras que resolvem quase tudo")}<ul class="prose-list numbered"><li>Uma cor de destaque só, usada no que a pessoa pode clicar.</li><li>Uma família de fonte já basta. Duas só quando o contraste entre elas for claro.</li><li>Texto corrido com 16 px ou mais e linhas de até 75 letras.</li></ul>`;
};

/* Checklist */
const checkTotal = CHECKLIST.reduce((n, g) => n + g.items.length, 0);
const checkBar = () => `<div class="progress"><div class="progress-bar" role="progressbar" aria-label="Itens concluídos" aria-valuemin="0" aria-valuemax="${checkTotal}" aria-valuenow="${checks.length}"><i style="transform:scaleX(${checks.length / checkTotal})"></i></div><span>${checks.length} de ${checkTotal}</span>${checks.length ? '<button type="button" class="chip" data-act="check-reset">Recomeçar</button>' : ""}</div>`;
VIEWS.check = () => {
  head("Checklist", "Do primeiro rascunho ao site no ar. O que você marcar fica salvo neste navegador.");
  subnav("#/checklist");
  main.innerHTML = `<div id="checkBar">${checkBar()}</div><div class="check-grid">${CHECKLIST.map((g) => `<section class="bento-card check-card" data-demo>${demo(g.scene, g.name)}<h2 class="bento-title">${g.name}</h2><ul>${g.items.map(([t, d]) => { const id = slug(g.name + " " + t); return `<li><input type="checkbox" id="k-${id}" data-check="${id}" ${checks.includes(id) ? "checked" : ""} /><label for="k-${id}">${esc(t)}${d ? `<small>${esc(d)}</small>` : ""}</label></li>`; }).join("")}</ul></section>`).join("")}</div>`;
};

/* ---------- Ficha completa ---------- */
const drawer = $("#drawer"), lightbox = $("#lightbox");
const GLOSS_RE = GLOSSARY.map((g) => [g, new RegExp(`(^|[^a-z0-9])${norm(g[0]).replace(/[^a-z0-9 -]/g, ".")}s?([^a-z0-9]|$)`)]);
function openItem(it) {
  const { c, t, key } = it, sec = (l, b) => (b ? `<section class="drawer-section"><h3 class="drawer-label">${l}</h3>${b}</section>` : ""), para = (x) => (x ? `<p class="drawer-text">${esc(x)}</p>` : "");
  const text = norm([c.lead, c.howText, c.appears, c.when, c.tech, ...(c.steps || [])].join(" "));
  const terms = GLOSS_RE.filter(([g, re]) => re.test(text) && !(t.id === "economia" && g[0] === "Token")).map(([g]) => g).slice(0, 6), snip = SNIPPETS.find((s) => s.ref === key), prompt = itemPrompt(it);
  let coll = state.collection.includes(key) ? state.collection : itemsOf(t.id).map((i) => i.key);
  const at = coll.indexOf(key), prev = coll[at - 1], next = coll[at + 1], part = partOf(key);
  const related = (part ? PART.get(part).picks : itemsOf(t.id).map((i) => i.key)).filter((k) => k !== key).slice(0, 3);
  drawer.innerHTML = `<div class="drawer-in"><header class="drawer-head"><div><p class="drawer-sub">${esc(t.short)}</p><h2 class="drawer-title" tabindex="-1">${esc(c.title)}</h2>${c.subtitle ? `<p class="drawer-sub">${esc(c.subtitle)}</p>` : ""}</div><div class="card-tools">${favBtn(key)}<button type="button" class="round-btn" data-act="close" aria-label="Fechar ficha">${icon("close", 15)}</button></div></header>
    <div class="drawer-demo">${demo(it.scene, c.title, true)}<button type="button" class="round-btn solid" data-act="play" aria-label="Pausar ou tocar a ilustração" title="Pausar ou tocar">${icon("pause", 15)}</button></div>
    <p class="drawer-simple">${esc(it.simple)}</p>
    <div class="drawer-actions">${copyBtn(prompt, it.isSkill ? "Copiar pedido" : "Copiar prompt", "btn-primary")}${snip ? `<a class="chip" href="#/codigo/${snip.id}">Ver código pronto</a>` : ""}${c.difficulty ? `<span class="badge">Dificuldade ${esc(c.difficulty.toLowerCase())}</span>` : ""}</div>
    ${it.isSkill && it.ask ? sec("Como pedir", `<p class="ask">${esc(it.ask)}</p>`) : ""}
    ${sec(esc(c.stepsTitle || "Como funciona"), c.steps?.length ? `<ol class="drawer-list">${c.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>` : para(c.howText))}
    ${sec("O que aparece na tela", para(c.appears))}${c.lead && c.lead !== it.simple ? sec("Em detalhes", para(c.lead)) : ""}
    ${c.when || it.avoid ? `<div class="two">${sec("Quando usar", para(c.when))}${sec("Evite", para(it.avoid))}</div>` : ""}
    ${sec("Não confunda com", para(c.confuse))}
    ${c.img ? sec("Referência original", `<button type="button" class="drawer-img-wrap ${t.id === "bibliotecas" ? "light-stage" : ""}" data-act="zoom" data-src="${esc(c.img)}" data-title="${esc(c.title)}" data-sub="${esc(t.short)}" aria-label="Ampliar print de ${esc(c.title)}"><img src="${esc(c.img)}" alt="Print de ${esc(c.title)}" loading="lazy" /></button>`) : ""}
    ${sec("Links", c.links?.length ? `<div class="pill-row">${c.links.map(extLink).join("")}</div>` : "")}
    ${sec("Para quem vai programar", c.tech ? `<p class="drawer-text mono">${esc(c.tech)}</p>` : "")}
    ${sec("Palavras difíceis", terms.length ? `<dl class="terms">${terms.map((g) => `<div><dt><a class="text-link" href="#/glossario/${slug(g[0])}">${esc(g[0])}</a></dt><dd>${esc(g[2])}</dd></div>`).join("")}</dl>` : "")}
    ${it.isSkill ? "" : sec("Prompt para copiar", `<pre class="prompt-body boxed" tabindex="0">${esc(prompt)}</pre>`)}
    ${sec("Parecidos", related.length ? `<div class="mini-grid three">${related.map(mini).join("")}</div>` : "")}
    <nav class="drawer-nav" aria-label="Outras fichas">${prev ? `<a class="chip" href="#/t/${prev}">${icon("back", 13)} ${esc(ITEMS.get(prev).c.title)}</a>` : "<span></span>"}${next ? `<a class="chip" href="#/t/${next}">${esc(ITEMS.get(next).c.title)} ${icon("next", 13)}</a>` : ""}</nav></div>`;
  if (!drawer.open) drawer.showModal();
  drawer.scrollTop = 0;
  $(".drawer-title", drawer).focus({ preventScroll: true });
  document.title = `${c.title} · Ref`;
  watch(drawer);
}

/* ---------- Movimento ---------- */
const reduce = matchMedia("(prefers-reduced-motion: reduce)"), touch = matchMedia("(hover: none)");
const canMove = () => state.motion && !reduce.matches;
function play(svg, on) {
  if (!svg || svg.classList.contains("play") === on) return;
  svg.classList.toggle("play", on);
  svg.getAnimations({ subtree: true }).forEach((a) => { a.currentTime = 0; });
}
const eye = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.target.matches("iframe")) { if (e.isIntersecting && !e.target.getAttribute("src")) runSnippet(e.target); return; }
  play($(".demo", e.target), e.isIntersecting && canMove());
}), { threshold: 0.35 });
/* Letras da aba Fontes: só baixam quando uma ficha de fonte aparece */
function loadShelf() {
  if ($("#shelfFonts")) return;
  const fam = ["Onest", "Instrument Serif", "Instrument Sans", "Mulish", "Host Grotesk", "Schibsted Grotesk", "Space Grotesk", "Funnel Display", "Bricolage Grotesque", "Chakra Petch", "Inter Tight", "Geist", "Italiana", "Unbounded"].map((f) => "family=" + f.replace(/ /g, "+")).join("&");
  ["https://fonts.googleapis.com/css2?" + fam + "&display=swap", ...["general-sans", "satoshi"].map((f) => "https://api.fontshare.com/v2/css?f[]=" + f + "@400,700&display=swap")].forEach((href, i) => { const l = document.createElement("link"); l.id = "shelfFonts" + (i || ""); l.rel = "stylesheet"; l.href = href; document.head.append(l); });
}
function watch(root) { if ($("[data-ff]", root)) loadShelf(); $$(touch.matches ? ".stage" : "[data-auto]", root).forEach((el) => eye.observe(el)); $$("iframe[data-snip]", root).forEach((el) => eye.observe(el)); }
let hot = null;
function setHot(host) { if (host === hot) return; if (hot) play($(".demo", hot), false); hot = host; if (hot && canMove()) play($(".demo", hot), true); }
if (!touch.matches) document.addEventListener("pointerover", (e) => setHot(e.target.closest("[data-demo]")));
document.addEventListener("focusin", (e) => { if (e.target.matches(":focus-visible")) setHot(e.target.closest("[data-demo]")); });
function motionUi() { const b = $("#motionBtn"); b.innerHTML = icon(state.motion ? "pause" : "play"); b.dataset.tip = state.motion ? "Pausar ilustrações" : "Animar ilustrações"; b.setAttribute("aria-label", b.dataset.tip); }

/* ---------- Aviso rápido, cópia e foto ampliada ---------- */
let toastT, undoFn;
function toast(msg, undo) {
  const el = $("#toast"); undoFn = undo;
  (lightbox.open ? lightbox : drawer.open ? drawer : document.body).append(el);
  el.innerHTML = `<span>${esc(msg)}</span>${undo ? '<button type="button" data-act="undo">Desfazer</button>' : ""}`;
  el.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("show"), undo ? 7000 : 2600);
}
async function copyText(text, btn) {
  let ok = true;
  try { await navigator.clipboard.writeText(text); } catch {
    const ta = document.createElement("textarea"); ta.value = text; (drawer.open ? drawer : document.body).append(ta); ta.select(); ok = document.execCommand("copy"); ta.remove();
  }
  toast(ok ? "Copiado. Agora é só colar." : "O navegador bloqueou a cópia. Selecione o texto e copie.");
  if (ok && btn) { btn.classList.add("copied"); setTimeout(() => btn.classList.remove("copied"), 1500); }
}
let lbList = [], lbAt = 0;
function showPhoto(i) {
  lbAt = (i + lbList.length) % lbList.length;
  const d = lbList[lbAt].dataset;
  $("#lbStage").innerHTML = `<img class="lightbox-img" src="${esc(d.src)}" alt="${esc(d.title)}" />`;
  $("#lbTitle").textContent = d.title;
  $("#lbSub").textContent = lbList.length > 1 ? `${d.sub}, ${lbAt + 1} de ${lbList.length}` : d.sub;
  $("#lbPrev").hidden = $("#lbNext").hidden = lbList.length < 2;
  if (!lightbox.open) lightbox.showModal();
}

/* ---------- Rotas ---------- */
const ROUTES = { "": "home", glossario: "gloss", codigo: "code", estilos: "styles", checklist: "check", favoritos: "favs", fotos: "photos", tudo: "all", busca: "search" };
const decode = (v) => { try { return decodeURIComponent(v); } catch { return v; } };
function renderBase(hash, opts = {}) {
  const [a = "", ...rest] = hash.replace(/^#\/?/, "").split("/"), arg = decode(rest.join("/"));
  if (state.base?.split("/")[1] !== hash.split("/")[1] || a === "t") state.diff = opts.keep ? state.diff : "all";
  state.base = hash; info.textContent = ""; hot = null; eye.disconnect();
  if (a === "t" && TOPIC.has(arg)) VIEWS.topic(arg);
  else if (a === "busca" && arg) VIEWS.search(arg);
  else if (Object.hasOwn(ROUTES, a) && a !== "busca") VIEWS[ROUTES[a]](arg);
  else { head("Página não encontrada", "O endereço mudou ou foi digitado errado."); filterArea.innerHTML = ""; main.innerHTML = empty("Não há nada aqui", "Volte ao início ou use a busca.", '<a class="btn-primary" href="#/">Voltar ao início</a>'); }
  $$("#topNav a, .dock a").forEach((l) => {
    const n = NAV.find((x) => x.label === l.dataset.nav), on = n ? n.to === state.base || (n.to && n.to !== "#/" && state.base.startsWith(n.to)) || n.topics?.includes(arg) && a === "t" || n.subs?.some((s) => state.base.startsWith(s[1])) : l.getAttribute("href") === "#/" ? state.base === "#/" : state.base.startsWith(l.getAttribute("href"));
    l.classList.toggle("active", !!on); on ? l.setAttribute("aria-current", "page") : l.removeAttribute("aria-current");
  });
  watch(main);
}
/* Redesenha a tela atual sem perder o foco nem a rolagem */
function refresh() {
  const k = document.activeElement?.dataset?.k, y = scrollY;
  renderBase(state.base, { keep: true });
  scrollTo({ top: y, behavior: "instant" });
  if (k) $(`[data-k="${CSS.escape(k)}"]`)?.focus({ preventScroll: true });
}
let first = true;
function route() {
  const hash = location.hash && location.hash !== "#" ? location.hash : "#/", m = hash.match(/^#\/t\/([^/]+)\/([^/]+)$/), it = m && ITEMS.get(`${m[1]}/${m[2]}`);
  if (it) { if (!state.base) renderBase("#/t/" + it.t.id); openItem(it); first = false; return; }
  const closing = drawer.open;
  if (closing) { drawer.close(); eye.disconnect(); watch(main); }
  if (closing && state.base === hash) { syncTools(); return; }
  renderBase(hash);
  if (!/^#\/(codigo|glossario)\/./.test(hash)) scrollTo({ top: 0, behavior: "instant" });
  if (!first && !document.activeElement?.matches("#searchInput")) $(".hero-title")?.focus({ preventScroll: true });
  first = false;
}
/* Atualiza os corações que já estão na tela */
function syncTools() {
  $$('[data-act="fav"]').forEach((b) => { const on = favs.includes(b.dataset.key); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
}
const closeItem = () => { if (location.hash !== state.base) location.hash = state.base; else drawer.close(); };

/* ---------- Ações ---------- */
const ACT = {
  copy: (b) => copyText(COPIES[+b.dataset.copy], b),
  fav(b) { const k = b.dataset.key, on = favs.includes(k); favs = on ? favs.filter((x) => x !== k) : [k, ...favs]; store.set("favs", favs); if (state.base === "#/favoritos" && !drawer.open) refresh(); else syncTools(); toast(on ? "Saiu dos favoritos." : "Guardado nos favoritos."); },
  undo() { undoFn?.(); undoFn = null; $("#toast").classList.remove("show"); refresh(); syncTools(); },
  media(b) { state.media = b.dataset.v; store.set("media", state.media); refresh(); },
  diff(b) { state.diff = b.dataset.v; refresh(); },
  part(b) { state.part = b.dataset.v; $("#anatomy").innerHTML = anatomy(); $(`[data-k="part-${state.part}"]`).focus({ preventScroll: true }); watch($("#anatomy")); },
  gloss(b) { state.gloss = b.dataset.v; refresh(); },
  rerun(b) { const f = $(`iframe[data-snip="${b.dataset.v}"]`); runSnippet(f); },
  play(b) { const s = $(".drawer-demo .demo", drawer), on = !s.classList.contains("play"); play(s, on); b.innerHTML = icon(on ? "pause" : "play", 15); },
  watch(b) { const v = b.closest(".watch-view"), a = b.dataset; v.classList.add("on"); v.innerHTML = `<iframe src="https://www.instagram.com/p/${a.v}/embed/" title="Vídeo: ${esc(a.title)}" sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox" allow="autoplay; encrypted-media; fullscreen" tabindex="0"></iframe>`; $("iframe", v).focus(); },
  zoom(b) { lbList = $$('[data-act="zoom"]', drawer.open ? drawer : main); showPhoto(lbList.indexOf(b)); },
  close: closeItem,
  motion() { state.motion = !state.motion; store.set("motion", state.motion); motionUi(); $$(".demo.play").forEach((s) => play(s, false)); eye.disconnect(); watch(main); toast(state.motion ? "As ilustrações se movem ao passar o mouse." : "Ilustrações paradas."); },
  search: () => { $("#searchWrap").classList.add("open"); $("#searchInput").focus(); },
  "search-close": () => { $("#searchWrap").classList.remove("open"); $("#searchInput").value = ""; if (state.base.startsWith("#/busca")) location.hash = "#/"; },
  "check-reset"() { const old = checks; checks = []; store.set("checks", checks); refresh(); toast("Checklist zerado.", () => { checks = old; store.set("checks", checks); }); },
  skip: () => $(".hero-title").focus(),
  top: () => scrollTo({ top: 0, behavior: "smooth" }),
};
document.addEventListener("click", (e) => { const b = e.target.closest("[data-act]"); if (b && !b.disabled) ACT[b.dataset.act](b); });
document.addEventListener("input", (e) => {
  const t = e.target;
  if (t.id === "glossQ") { state.glossQ = t.value; $("#glossList").innerHTML = glossList(); watch($("#glossList")); }
  else if (t.id === "cTxt" || t.id === "cBg") $("#cOut").innerHTML = contrastBox($("#cTxt").value, $("#cBg").value);
  else if (t.id === "searchInput") { clearTimeout(searchT); searchT = setTimeout(() => runSearch(t.value), 160); }
});
let searchT;
function runSearch(v) { const q = v.trim(), h = q ? "#/busca/" + encodeURIComponent(q) : "#/"; if (state.base === h) return; const was = state.base.startsWith("#/busca"); history[was ? "replaceState" : "pushState"](null, "", h); renderBase(h); }
document.addEventListener("change", (e) => {
  const t = e.target;
  if (t.dataset.check) { checks = t.checked ? [...checks, t.dataset.check] : checks.filter((x) => x !== t.dataset.check); store.set("checks", checks); $("#checkBar").innerHTML = checkBar(); }
});
document.addEventListener("submit", (e) => { if (!e.target.matches("[data-search]")) return; e.preventDefault(); const q = new FormData(e.target).get("q").trim(); if (q) { $("#searchWrap").classList.add("open"); $("#searchInput").value = q; location.hash = "#/busca/" + encodeURIComponent(q); } else e.target.q.focus(); });
document.addEventListener("keydown", (e) => {
  if (lightbox.open) { if (e.key === "ArrowLeft") showPhoto(lbAt - 1); if (e.key === "ArrowRight") showPhoto(lbAt + 1); return; }
  if (drawer.open) return;
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName);
  if ((e.key === "/" && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) { e.preventDefault(); ACT.search(); }
  else if (e.key === "Escape" && document.activeElement?.id === "searchInput") { ACT["search-close"](); $("#searchBtn").focus(); }
});
drawer.addEventListener("cancel", (e) => { e.preventDefault(); closeItem(); });
drawer.addEventListener("click", (e) => { if (e.target === drawer) closeItem(); });
lightbox.addEventListener("click", (e) => { if (e.target === lightbox || e.target.id === "lbStage") lightbox.close(); });
$("#lbClose").addEventListener("click", () => lightbox.close());
$("#lbPrev").addEventListener("click", () => showPhoto(lbAt - 1));
$("#lbNext").addEventListener("click", () => showPhoto(lbAt + 1));
[drawer, lightbox].forEach((d) => d.addEventListener("close", () => document.body.append($("#toast"))));
addEventListener("scroll", () => { const h = document.documentElement.scrollHeight - innerHeight; $("#scrollProgress").style.transform = `scaleX(${h > 0 ? Math.min(1, scrollY / h) : 0})`; $("#backTop").classList.toggle("show", scrollY > 420); }, { passive: true });
addEventListener("hashchange", route);

/* ---------- Início ---------- */
$("#topNav").innerHTML = NAV.map((n) => `<a class="topnav-btn" data-nav="${n.label}" href="${n.to || (n.topics ? "#/t/" + n.topics[0] : n.subs[0][1])}">${n.label}</a>`).join("");
$$("[data-icon]").forEach((el) => { el.innerHTML = icon(el.dataset.icon, 17); });
motionUi();
$("#fonts").media = "all";
history.scrollRestoration = "manual";
route();
