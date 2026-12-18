// Helpers de DOM e formatação monetária
const $ = (s) => document.querySelector(s);

function el(tag, props = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    k in n ? (n[k] = v) : n.setAttribute(k, v);
  }
  n.append(...kids.filter(Boolean));
  return n;
}

const btn = (text, fn, cls = "") =>
  el("button", {
    type: "button",
    textContent: text,
    className: cls,
    onclick: fn,
  });

function brl(v) {
  const num = Number(v);
  const seguro = Number.isFinite(num) ? num : 0;
  return seguro.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Categorias oficiais e miniaturas por chave (evita desalinhamento por índice)
const CATS = {
  all: "Toda Coleção",
  vestidos: "Vestidos Midi & Longos",
  conjuntos: "Conjuntos & Alfaiataria",
  saias: "Saias",
  blusas: "Blusas",
  acessorios: "Acessórios",
};

const CAT_SAMPLES = {
  all: 15,
  vestidos: 4,
  conjuntos: 19,
  saias: 8,
  blusas: 11,
  acessorios: 7,
};

// Catálogo de produtos (índice 24 = Peças Promoção de Natal)
// [nome, categoria, preço, preço antigo, novidade, comprimento, tecido, imagem]
const P = [
  ["Vestido Acinturado Salmon", "vestidos", 78.0, 0, 1, "Longo", "Tecido a confirmar", "./imagens/novos-looks/01-gemini-generated-image-0eb603dcb6d29133.jpg"],
  ["Blusa Estampada Verde", "blusas", 38.0, 0, 1, "Blusa", "Tecido a confirmar", "./imagens/novos-looks/02-gemini-generated-image-1b5dd56bee953f1e-1.jpg"],
  ["Saia Alfaiataria", "saias", 129.9, 0, 1, "Longo", "Tecido a confirmar", "./imagens/novos-looks/03-gemini-generated-image-1b5dd56bee953f1e-1.jpg"],
  ["Vestido Floral Azul", "vestidos", 69.0, 0, 1, "Midi", "Tecido a confirmar", "./imagens/novos-looks/04-gemini-generated-image-1b5dd56bee953f1e-2.jpg"],
  ["Vestido de Tule Floral", "vestidos", 135.0, 0, 1, "Midi", "Tule", "./imagens/novos-looks/05-gemini-generated-image-1b5dd56bee953f1e.jpg"],
  ["Vestido Social Bege", "vestidos", 145.0, 0, 1, "Longo", "Tecido a confirmar", "./imagens/novos-looks/06-gemini-generated-image-24b2cf50f9933e7b-1.jpg"],
  ["Sandálias", "acessorios", 35.0, 38.0, 1, "Midi", "Tecido a confirmar", "./imagens/novos-looks/07-gemini-generated-image-24b2cf50f9933e7b-1.jpg"],
  ["Relógios", "acessorios", 39.9, 0, 1, "Acessório", "Tecido a confirmar", "./imagens/novos-looks/08-gemini-generated-image-24b2cf50f9933e7b-2.jpg"],
  ["Saia Amarela Floral", "saias", 59.0, 0, 1, "Longa", "Tecido a confirmar", "./imagens/novos-looks/09-gemini-generated-image-24b2cf50f9933e7b-3.jpg"],
  ["Vestido Floral Vermelho", "vestidos", 89.9, 0, 1, "Longo", "Tecido a confirmar", "./imagens/novos-looks/10-gemini-generated-image-24b2cf50f9933e7b.jpg"],
  ["Camisa Estampada Bege", "blusas", 38.0, 0, 1, "Blusa", "Tecido a confirmar", "./imagens/novos-looks/11-gemini-generated-image-51382cf8d5e914f2-1-1.jpg"],
  ["Blusa Estampada Preta", "blusas", 37.9, 0, 1, "Blusa", "Tecido a confirmar", "./imagens/novos-looks/12-gemini-generated-image-51382cf8d5e914f2-1.jpg"],
  ["Vestido Roxo", "vestidos", 35.0, 0, 0, "Longo", "Canelado", "./imagens/novos-looks/13-gemini-generated-image-51382cf8d5e914f2-2.jpg"],
  ["Vestido Azul com Camadas", "vestidos", 85.0, 0, 0, "Midi", "Tecido a confirmar", "./imagens/novos-looks/14-gemini-generated-image-51382cf8d5e914f2.jpg"],
  ["Conjunto Social Preto", "conjuntos", 99.99, 0, 0, "Longo", "Tecido a confirmar", "./imagens/novos-looks/15-sem-t-tulo.webp"],
  ["Vestido Longo Verde", "vestidos", 145.0, 0, 0, "Longo", "Tecido a confirmar", "./imagens/novos-looks/16-whatsapp-image-2026-12-16-at-21-59-12-1.jpg"],
  ["Camiseta Malha Fria", "blusas", 35.0, 0, 0, "Midi", "Tecido a confirmar", "./imagens/novos-looks/17-whatsapp-image-2026-12-16-at-21-59-12-3.jpg"],
  ["Macacão Short Saia Floral", "conjuntos", 75.0, 0, 0, "Short Saia", "Tecido a confirmar", "./imagens/novos-looks/18-whatsapp-image-2026-12-16-at-21-59-12-4.jpg"],
  ["Conjunto Social", "conjuntos", 125.0, 139.0, 0, "Midi", "Tecido a confirmar", "./imagens/novos-looks/19-whatsapp-image-2026-12-16-at-21-59-19-4.jpg"],
  ["Conjunto Elegante Nude", "conjuntos", 118.9, 0, 0, "Midi", "Tecido a confirmar", "./imagens/novos-looks/20-bege.webp"],
  ["Vestido Branco", "vestidos", 49.0, 0, 0, "Midi", "Renda", "./imagens/novos-looks/21-branco.webp"],
  ["Blusa Estampada", "blusas", 29.9, 38.9, 0, "Conforto", "Tecido a confirmar", "./imagens/novos-looks/22-camisas.webp"],
  ["Vestido Rosa Choque", "vestidos", 135.0, 0, 0, "Longo", "Lesie", "./imagens/novos-looks/23-choque.webp"],
  ["Conjunto Social Bege", "conjuntos", 98.0, 0, 0, "Midi", "Tecido a confirmar", "./imagens/novos-looks/24-conjunto.webp"],
  ["Peças Promoção de Natal", "conjuntos", 49.9, 78.9, 0, "peças", "Tecido a confirmar", "./imagens/novos-looks/25-conjuntos.webp"],
  ["Macacão Alaranjado", "conjuntos", 99.0, 120.0, 0, "Longo", "Tecido a confirmar", "./imagens/novos-looks/26-macacaqo.webp"],
  ["Camisa Azul Marinho", "blusas", 38.0, 0, 0, "Blusa", "Tecido a confirmar", "./imagens/novos-looks/27-o.webp"],
  ["Vestido Rosa com Strass", "vestidos", 85.0, 0, 0, "Midi", "Tecido a confirmar", "./imagens/novos-looks/28-roupa.webp"],
  ["Camisa Manga Longa", "blusas", 38.0, 0, 0, "Blusa", "Tecido a confirmar", "./imagens/novos-looks/29-roxo.webp"],
  ["Saia Envelope Vinho", "saias", 65.0, 0, 0, "Midi", "Tecido a confirmar", "./imagens/novos-looks/30-saiavinho.webp"],
  ["Vestido Encanto Rosa", "vestidos", 149.9, 0, 0, "Longo", "Chiffon", "./imagens/novos-looks/31-vestido.jpg"],
  ["Vestido Renda Rosa", "vestidos", 135.0, 0, 0, "Midi", "Tecido a confirmar", "./imagens/novos-looks/32-vestidorosa.webp"],
  ["Vestido Rosê", "vestidos", 49.0, 0, 0, "Midi", "Renda", "./imagens/novos-looks/33-vestidorose.webp"],
].map((a, id) => ({
  id, nome: a[0], cat: a[1], preco: a[2], antes: a[3], novo: a[4], comp: a[5], tec: a[6], img: a[7],
}));

const WHATSAPP_LOJA = "5591983950691";
const STRIP_IDS = [12, 3, 31, 19];
const DESTAQUES = [4, 30, 2];
const NATAL_ID = 24; // Peças Promoção de Natal
const RELOGIO_ID = 7; // Relógios
const ESCONDER_NO_GRID = new Set([6, 7, 24]); // Sandálias, Relógios, Promoção de Natal

const OPCOES_NATAL = [
  { key: "natal-bolsa", nome: "Bolsa (Promoção de Natal)", rotulo: "Bolsa", preco: 49.9, img: P[NATAL_ID]?.img || "" },
  { key: "natal-skincare", nome: "Kit de SkinCare (Promoção de Natal)", rotulo: "Kit de SkinCare", preco: 49.99, img: P[NATAL_ID]?.img || "" },
  { key: "natal-short", nome: "Short Alfaiataria (Promoção de Natal)", rotulo: "Short Alfaiataria", preco: 78.9, img: P[NATAL_ID]?.img || "" },
];

const OPCOES_RELOGIOS = [
  { key: "relogio-couro-rosa", nome: "Relógio — Tira de couro rosa", rotulo: "Tira de couro rosa", preco: 39.9, img: P[RELOGIO_ID]?.img || "" },
  { key: "relogio-aco-dourado", nome: "Relógio — Aço dourado", rotulo: "Aço dourado", preco: 39.9, img: P[RELOGIO_ID]?.img || "" },
  { key: "relogio-couro-vermelho", nome: "Relógio — Tira de couro vermelho", rotulo: "Tira de couro vermelho", preco: 39.9, img: P[RELOGIO_ID]?.img || "" },
];

const state = { cat: "all", tag: "all", sort: "", q: "" };
let cart = [];

try {
  const s = JSON.parse(localStorage.getItem("cm-carrinho") || localStorage.getItem("cm-sacola"));
  if (Array.isArray(s)) {
    cart = s
      .filter((i) => i && Number(i.q) > 0 && (i.custom || P[i.id]))
      .map((i) =>
        i.custom
          ? {
              key: i.key || i.nome,
              custom: true,
              nome: String(i.nome || "Item personalizado"),
              preco: Number(i.preco) || 0,
              img: i.img || "",
              t: i.t || "Único",
              q: Number(i.q),
            }
          : {
              key: `p-${i.id}-${i.t || "Único"}`,
              id: Number(i.id),
              t: i.t || "Único",
              q: Number(i.q),
            },
      );
  }
} catch (e) {}

function itemInfo(i) {
  if (i.custom) {
    return { nome: i.nome, preco: Number(i.preco) || 0, img: i.img || "" };
  }
  const p = P[i.id] || {};
  return { nome: p.nome || `Peça #${i.id}`, preco: Number(p.preco) || 0, img: p.img || "" };
}

let tt;
function toast(m) {
  const t = $("#toast");
  if (!t) return;
  t.textContent = m;
  t.classList.add("see");
  clearTimeout(tt);
  tt = setTimeout(() => t.classList.remove("see"), 2600);
}

const showToast = toast;
toast = (m) => {
  const t = $("#toast");
  if (!t) return;
  (document.querySelector("dialog[open]") || document.body).append(t);
  showToast(m);
};

function save() {
  try {
    localStorage.setItem("cm-carrinho", JSON.stringify(cart));
  } catch (e) {}
  if ($("#count")) $("#count").textContent = cart.reduce((a, i) => a + i.q, 0);
}

function pulseBag() {
  const b = $("#bag");
  if (!b) return;
  b.classList.remove("pulse");
  void b.offsetWidth;
  b.classList.add("pulse");
}

function add(p, tamanho = "Único") {
  const t = tamanho || "Único";
  const key = `p-${p.id}-${t}`;
  const i = cart.find((c) => !c.custom && c.key === key);
  i ? i.q++ : cart.push({ key, id: p.id, t, q: 1 });
  save();
  pulseBag();
  toast(`${p.nome} (${t}) adicionado ao carrinho`);
  return true;
}

function addCustom(op, tamanho = "Único") {
  const t = tamanho || "Único";
  const key = `${op.key}-${t}`;
  const i = cart.find((c) => c.custom && c.key === key);
  i ? i.q++ : cart.push({
    key,
    custom: true,
    nome: op.nome,
    preco: Number(op.preco) || 0,
    img: op.img || "",
    t,
    q: 1,
  });
  save();
  pulseBag();
  toast(`${op.nome} adicionado ao carrinho`);
}

function prices(p) {
  const preco = Number(p?.preco) || 0;
  const antes = Number(p?.antes) || 0;
  return [
    el(
      "div",
      { className: "price" },
      el("b", { textContent: brl(preco) }),
      antes ? el("s", { textContent: brl(antes) }) : null,
    ),
    el("div", {
      className: "pix",
      textContent: brl(preco * 0.95) + " no Pix",
    }),
  ];
}

function table() {
  const t = el("table");
  [
    ["Tam.", "Busto", "Cintura", "Quadril"],
    ["P", "84–90", "66–72", "92–98"],
    ["M", "90–96", "72–78", "98–104"],
    ["G", "96–102", "78–84", "104–110"],
    ["GG", "102–110", "84–92", "110–118"],
  ].forEach((r, i) =>
    t.append(el("tr", {}, ...r.map((c) => el(i ? "td" : "th", { textContent: c })))),
  );
  return t;
}

function photo(p, tag = "div", extra = {}) {
  const box = el(tag, { className: "ph", ...extra });
  const src =
    typeof p?.img === "string"
      ? p.img
      : `./imagens/novos-looks/${String(p?.img ?? 1).padStart(2, "0")}-look.jpg`;
  const img = el("img", {
    alt: p?.nome || "Look C&M Charmes",
    loading: "lazy",
  });
  img.src = src;
  img.onload = () => box.classList.add("loaded");
  img.onerror = () => box.classList.add("img-error");
  box.append(img);
  return box;
}

function openModal(p) {
  const m = $("#modal");
  if (!m) return;
  m.replaceChildren(
    el(
      "div",
      { className: "row" },
      el("h2", { textContent: p.nome }),
      btn("✕", () => m.close()),
    ),
    el(
      "div",
      { className: "cols" },
      photo(p, "div", { className: "qv-photo" }),
      el(
        "div",
        { className: "qv-details" },
        // Em openModal(p):
        el("small", { textContent: `${p.comp} • ${p.tec} • Peça única` }),
        ...prices(p),
        btn(
          "Adicionar ao Carrinho",
          () => {
            add(p, "Único");
            m.close();
          },
          "main",
        ),
      ),
    ),
  );
  if (typeof m.showModal === "function" && !m.open) m.showModal();
  else m.setAttribute("open", "");
}

function openVariacoes(titulo, subtitulo, opcoes) {
  const m = $("#modal");
  if (!m || !opcoes.length) return;
  let escolhida = opcoes[0];

  // Foto principal grande
  const mainImg = el("img", {
    src: escolhida.img || "",
    alt: escolhida.nome,
    className: "qv-main-img",
  });

  // Preço e Pix
  const precoEl = el("div", { className: "qv-price-big", textContent: brl(escolhida.preco) });
  const pixEl = el("div", { className: "qv-pix", textContent: `${brl(escolhida.preco * 0.95)} no Pix` });
  const subInfo = el("div", { className: "qv-sub", textContent: escolhida.rotulo });

  // Atualiza tudo ao trocar de opção
  let thumbs = [];
  let pills = [];

  function selecionar(idx) {
    escolhida = opcoes[idx];
    mainImg.src = escolhida.img || "";
    mainImg.alt = escolhida.nome;
    precoEl.textContent = brl(escolhida.preco);
    pixEl.textContent = `${brl(escolhida.preco * 0.95)} no Pix`;
    subInfo.textContent = escolhida.rotulo;

    thumbs.forEach((t, i) => t.classList.toggle("active", i === idx));
    pills.forEach((p, i) => p.classList.toggle("active", i === idx));
  }

  // Coluna de miniaturas na vertical (esquerda)
  thumbs = opcoes.map((op, idx) => {
    const t = el(
      "button",
      {
        type: "button",
        className: "qv-thumb" + (idx === 0 ? " active" : ""),
        onclick: () => selecionar(idx),
        "aria-label": op.rotulo,
      },
      el("img", { src: op.img || "", alt: op.rotulo })
    );
    return t;
  });

  // Botões em formato de pílula (direita)
  pills = opcoes.map((op, idx) =>
    btn(`${op.rotulo} · ${brl(op.preco)}`, () => selecionar(idx), "qv-pill" + (idx === 0 ? " active" : ""))
  );

  m.className = "qv-modal-shein";
  m.replaceChildren(
    btn("✕", () => m.close(), "qv-close"),
    el(
      "div",
      { className: "qv-layout" },
      // Esquerda: miniaturas
      el("div", { className: "qv-thumbs" }, ...thumbs),
      // Centro: foto grande
      el("div", { className: "qv-stage" }, mainImg),
      // Direita: título, preço, pílulas e botão CONFIRMAR
      el(
        "div",
        { className: "qv-info" },
        el("h2", { className: "qv-title", textContent: titulo }),
        el("div", { className: "qv-sku", textContent: subtitulo }),
        precoEl,
        pixEl,
        el("hr", { className: "qv-divider" }),
        el("div", { className: "qv-label" }, el("strong", { textContent: "Opção: " }), subInfo),
        el("div", { className: "qv-pills" }, ...pills),
        btn(
          "CONFIRMAR",
          () => {
            addCustom(escolhida, "Único");
            m.close();
            drawer();
            if ($("#drawer") && typeof $("#drawer").showModal === "function") {
              $("#drawer").showModal();
            }
          },
          "qv-confirm"
        )
      )
    )
  );

  if (typeof m.showModal === "function" && !m.open) m.showModal();
  else m.setAttribute("open", "");
}

const norm = (s) =>
  String(s || "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();

function list() {
  const q = norm(state.q);
  const r = P.filter(
    (p) =>
      !ESCONDER_NO_GRID.has(p.id) &&
      (state.cat === "all" || p.cat === state.cat) &&
      (state.tag === "all" || (state.tag === "new" ? p.novo : p.antes)) &&
      norm([p.nome, p.tec, p.comp, CATS[p.cat]].join(" ")).includes(q),
  );
  if (state.sort) {
    r.sort((a, b) => (a.preco - b.preco) * (state.sort === "asc" ? 1 : -1));
  }
  return r;
}

function filter(k, v, label) {
  const b = btn(label, () => {
    state[k] = v;
    render();
    if (k === "cat" && $("#colecao")) $("#colecao").scrollIntoView();
  });
  b.dataset.k = k;
  b.dataset.v = v;
  return b;
}

function renderCats() {
  const box = $("#cats");
  if (!box) return;
  box.replaceChildren();
  Object.entries(CATS).forEach(([k, v]) => {
    const b = filter("cat", k, v);
    const sample = P[CAT_SAMPLES[k]] || P[0];
    b.prepend(photo({ img: sample.img, nome: "" }, "span"));
    box.append(b);
  });
}

function renderRelogios() {
  const target = $("#feature");
  const rel = P[RELOGIO_ID];
  if (target && rel) {
    target.replaceWith(
      photo(rel, "button", {
        type: "button",
        className: "ph relogio-photo-btn",
        onclick: () => openVariacoes("Relógios", "Escolha o modelo ou pulseira", OPCOES_RELOGIOS),
        "aria-label": "Escolher modelo de relógio",
      })
    );
  }
  const cta = $("#relogiosComprar");
  if (cta) {
    cta.onclick = () => openVariacoes("Relógios", "Escolha o modelo ou pulseira", OPCOES_RELOGIOS);
  }
  const addBtn = $("#relogiosAdd");
  if (addBtn) {
    addBtn.onclick = () => {
      addCustom(OPCOES_RELOGIOS[0], "Único");
      drawer();
      if ($("#drawer") && typeof $("#drawer").showModal === "function") $("#drawer").showModal();
    };
  }
}

function renderNatal() {
  const target = $("#natalFeature");
  const promo = P[NATAL_ID];
  if (target && promo) {
    target.replaceChildren(
      photo(promo, "button", {
        type: "button",
        className: "ph natal-photo-btn",
        onclick: () => openVariacoes("Promoção de Natal", "Escolha a peça desejada", OPCOES_NATAL),
        "aria-label": "Escolher peça da Promoção de Natal",
      })
    );
  }
  const cta = $("#natalComprar");
  if (cta) {
    cta.onclick = () => openVariacoes("Promoção de Natal", "Escolha a peça desejada", OPCOES_NATAL);
  }
  const addBtn = $("#natalAdd");
  if (addBtn) {
    addBtn.onclick = () => {
      addCustom(OPCOES_NATAL[0], "Único");
      drawer();
      if ($("#drawer") && typeof $("#drawer").showModal === "function") $("#drawer").showModal();
    };
  }
}

function render() {
  const r = list();
  const found = $("#found");
  if (found) {
    found.textContent = `${r.length} ${r.length === 1 ? "peça encontrada" : "peças encontradas"}`;
  }
  const grid = $("#grid");
  if (grid) {
    grid.replaceChildren(
      ...r.map((p) => {
        const ph = photo(p, "button", {
          type: "button",
          onclick: () => openModal(p),
          "aria-label": "Ver " + p.nome,
        });
        if (p.antes || p.novo) {
          ph.append(
            el("span", {
              className: p.antes ? "seal" : "seal new",
              textContent: p.antes ? "Promoção" : "Novidade",
            }),
          );
        }
        return el(
          "article",
          { className: "card" },
          ph,
          el("h3", { textContent: p.nome }),
          el("small", { textContent: `${p.comp} • ${p.tec}` }),
          ...prices(p),
          el("span", { className: "badge-unica", textContent: "Peça única" }),
          btn("Ver Detalhes", () => openModal(p)),
          btn("Adicionar", () => add(p, "Único"), "main"),
        );
      }),
    );
    if (!r.length) {
      grid.append(
        el(
          "div",
          { className: "empty" },
          el("p", { textContent: "Nenhuma peça com essa combinação." }),
          btn("Limpar filtros", clear, "main"),
        ),
      );
    }
  }
  document.querySelectorAll("[data-k]").forEach((b) => {
    const on = state[b.dataset.k] === b.dataset.v;
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on);
  });
}

function clear() {
  Object.assign(state, { cat: "all", tag: "all", sort: "", q: "" });
  if ($("#q")) $("#q").value = "";
  if ($("#sort")) $("#sort").value = "";
  if ($("#sug")) $("#sug").replaceChildren();
  render();
}

let hero = DESTAQUES[0];
let heroSlide = 0;

function setHero(n) {
  heroSlide = ((n % DESTAQUES.length) + DESTAQUES.length) % DESTAQUES.length;
  const idx = DESTAQUES[heroSlide];
  hero = idx;
  const p = P[idx] || P[0];
  const ph = photo(p, "button", { type: "button", onclick: () => openModal(p) });
  ph.classList.add("in");
  ph.addEventListener("animationend", () => ph.classList.remove("in"));
  if ($("#heroImg")) $("#heroImg").replaceChildren(ph);
  if ($("#heroName")) $("#heroName").textContent = p.nome;
  if ($("#heroPrice")) {
    $("#heroPrice").textContent = `${brl(p.preco)} • ${brl(p.preco * 0.95)} no Pix`;
  }
  if ($(".hero")) {
    $(".hero").style.setProperty("--c", ["#B0245F", "#B4456F", "#93276B"][heroSlide] || "#B0245F");
  }
  if ($("#dots")) {
    $("#dots").replaceChildren(
      ...DESTAQUES.map((prodIdx, i) => {
        const item = P[prodIdx] || P[0];
        const b = btn("", () => setHero(i));
        b.append(photo(item, "span"));
        b.setAttribute("aria-label", "Ver look " + (i + 1));
        b.setAttribute("aria-pressed", i === heroSlide);
        return b;
      }),
    );
  }
}

let pay = "Pix";
let sending = false;
const form = {};
const msg = el("p", { role: "status" });

function totals() {
  const sub =
    cart.reduce((a, i) => {
      const preco = Number(itemInfo(i).preco);
      const qtd = Number(i.q) || 0;
      return a + Math.round((Number.isFinite(preco) ? preco : 0) * 100) * qtd;
    }, 0) / 100;
  const desc = pay === "Pix" ? Math.round(sub * 5) / 100 : 0;
  const frete = sub >= 299 ? 0 : 19.9;
  return {
    subtotal: sub,
    desconto: desc,
    frete,
    total: Math.round((sub - desc + frete) * 100) / 100,
  };
}

function change(i, d) {
  i.q += d;
  if (i.q < 1) cart = cart.filter((c) => c !== i);
  save();
  drawer();
}

async function send(e) {
  e.preventDefault();
  if (sending || !cart.length) return;

  sending = true;
  msg.textContent = "Abrindo WhatsApp…";
  drawer();

  try {
    const t = totals();
    const itensTexto = cart
      .map((i) => {
        const info = itemInfo(i);
        const qtd = Number(i.q) || 1;
        return `• ${info.nome} (${i.t || "Único"}) x${qtd} — ${brl(info.preco * qtd)}`;
      })
      .join("\n");

    const mensagem = [
      "*Novo pedido — C&M Charmes*",
      "",
      `*Cliente:* ${form.nome || ""}`,
      `*WhatsApp:* ${form.whatsapp || ""}`,
      `*Endereço:* ${form.endereco || ""}`,
      `*Pagamento:* ${pay || ""}`,
      "",
      "*Itens:*",
      itensTexto,
      "",
      `Subtotal: ${brl(t.subtotal)}`,
      `Desconto Pix 5%: − ${brl(t.desconto)}`,
      `Frete: ${t.frete ? brl(t.frete) : "Grátis"}`,
      `*Total: ${brl(t.total)}*`,
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_LOJA}?text=${encodeURIComponent(mensagem)}`;
    const janela = window.open(url, "_blank", "noopener,noreferrer");
    if (!janela) window.location.href = url;

    cart = [];
    save();
    msg.textContent = "Pedido preparado para o WhatsApp!";
  } catch (err) {
    console.error(err);
    msg.textContent = "Não foi possível abrir o WhatsApp. Seu carrinho continua salvo.";
  } finally {
    sending = false;
    drawer();
  }
}

function drawer() {
  const d = $("#drawer");
  if (!d) return;
  const t = totals();
  const line = (a, b) =>
    el("div", { className: "row" }, el("span", { textContent: a }), el("b", { textContent: b }));
  const head = el("div", { className: "row" }, el("h2", { textContent: "Seu carrinho" }), btn("✕", () => d.close()));

  if (!cart.length) {
    d.replaceChildren(
      head,
      el("p", { textContent: "Seu carrinho está vazio. Que tal escolher o próximo look?" }),
      msg,
      btn("Ver a coleção", () => {
        d.close();
        if ($("#colecao")) $("#colecao").scrollIntoView();
      }, "main"),
    );
    return;
  }

  const items = cart.map((i) => {
    const info = itemInfo(i);
    return el(
      "div",
      { className: "item" },
      photo(info),
      el(
        "div",
        {},
        el("b", { textContent: info.nome }),
        el("div", { textContent: `${i.t} • ${brl(info.preco * i.q)}` }),
        el(
          "div",
          { className: "row" },
          el("div", {}, btn("−", () => change(i, -1)), el("span", { textContent: ` ${i.q} ` }), btn("+", () => change(i, 1))),
          btn("Remover", () => change(i, -i.q)),
        ),
      ),
    );
  });

  const f = el("form", { onsubmit: send }, el("h3", { textContent: "Finalizar pedido" }));
  [
    ["nome", "Nome", "name", 2],
    ["whatsapp", "WhatsApp com DDD", "tel", 10],
    ["endereco", "Endereço e CEP", "street-address", 10],
  ].forEach(([k, l, ac, min]) =>
    f.append(
      el("input", {
        placeholder: l,
        "aria-label": l,
        autocomplete: ac,
        required: true,
        minLength: min,
        value: form[k] || "",
        name: k,
        oninput: (e) => (form[k] = e.target.value),
      }),
    ),
  );

  const sel = el(
    "select",
    {
      "aria-label": "Forma de pagamento",
      onchange: (e) => {
        pay = e.target.value;
        drawer();
      },
    },
    ...["Pix", "Cartão de crédito", "Dinheiro na entrega"].map((x) => el("option", { textContent: x, value: x })),
  );
  sel.value = pay;

  f.append(
    sel,
    line("Subtotal", brl(t.subtotal)),
    line("Desconto Pix 5%", "− " + brl(t.desconto)),
    line("Frete", t.frete ? brl(t.frete) : "Grátis"),
    line("Total", brl(t.total)),
    el("button", { className: "main", textContent: sending ? "Enviando…" : "Enviar pedido", disabled: sending }),
    msg,
  );

  d.replaceChildren(
    head,
    el("p", {
      textContent: t.frete ? `Faltam ${brl(299 - t.subtotal)} para o Frete Grátis` : "Você ganhou Frete Grátis!",
    }),
    el("progress", { max: 299, value: Math.min(t.subtotal, 299), "aria-label": "Progresso do frete grátis" }),
    ...items,
    f,
  );
}

// Eventos e inicialização única
if ($("#strip")) {
  $("#strip").replaceChildren();
  STRIP_IDS.forEach((idx) => {
    const item = P[idx];
    if (item) $("#strip").append(photo({ img: item.img, nome: item.nome }));
  });
}
if ($("#sort")) {
  [["all", "Todos"], ["new", "Novidades"], ["sale", "Promoções"]].forEach(([k, v]) =>
    $("#sort").before(filter("tag", k, v)),
  );
  $("#sort").onchange = (e) => {
    state.sort = e.target.value;
    render();
  };
}
if ($("#q")) {
  $("#q").oninput = (e) => {
    state.q = e.target.value;
    state.cat = state.tag = "all";
    render();
    if (!$("#sug")) return;
    const h = norm(state.q) ? list().slice(0, 4) : [];
    $("#sug").replaceChildren(
      ...h.map((p) =>
        btn(p.nome + " · " + brl(p.preco), () => {
          $("#sug").replaceChildren();
          openModal(p);
        }),
      ),
    );
  };
  $("#q").onkeydown = (e) => {
    if (e.key === "Enter" || e.key === "Escape") {
      if ($("#sug")) $("#sug").replaceChildren();
      if (e.key === "Enter" && $("#colecao")) $("#colecao").scrollIntoView();
    }
  };
}
document.addEventListener("click", (e) => {
  if (!e.target.closest(".search") && $("#sug")) $("#sug").replaceChildren();
});
if ($("#heroBuy")) $("#heroBuy").onclick = () => openModal(P[hero] || P[0]);
if ($("#bag")) {
  $("#bag").onclick = () => {
    msg.textContent = "";
    drawer();
    if ($("#drawer") && typeof $("#drawer").showModal === "function") $("#drawer").showModal();
  };
}
document.querySelectorAll("dialog").forEach((d) =>
  d.addEventListener("click", (e) => {
    if (e.target === d) {
      const r = d.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
    }
  }),
);
if ($("#modal")) {
  $("#modal").addEventListener("close", () => {
    if ($("#toast")) document.body.append($("#toast"));
  });
}
if ($("#guide")) $("#guide").append(table());

renderCats();
renderRelogios();
renderNatal();
setHero(0);
render();
save();