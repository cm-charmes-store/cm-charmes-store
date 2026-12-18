const $ = (s) => document.querySelector(s);
function el(tag, props = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props))
    k in n ? (n[k] = v) : n.setAttribute(k, v);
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
const CATS = {
  all: "Toda Coleção",
  vestidos: "Vestidos Midi & Longos",
  conjuntos: "Conjuntos & Alfaiataria",
  saias: "Saias & Blusas",
};
// [nome, categoria, preço, preço antigo, novidade, comprimento, tecido, imagem]
const P = [
  ["Look C&M 01", "vestidos", 189.9, 0, 1, "Midi", "Tecido a confirmar", "./imagens/novos-looks/01-gemini-generated-image-0eb603dcb6d29133.jpg"],
  ["Look C&M 02", "vestidos", 189.9, 219.9, 1, "Midi", "Tecido a confirmar", "./imagens/novos-looks/02-gemini-generated-image-1b5dd56bee953f1e-1.jpg"],
  ["Look C&M 03", "vestidos", 189.9, 0, 1, "Midi", "Tecido a confirmar", "./imagens/novos-looks/03-gemini-generated-image-1b5dd56bee953f1e-1.jpg"],
  ["Look C&M 04", "vestidos", 189.9, 0, 1, "Midi", "Tecido a confirmar", "./imagens/novos-looks/04-gemini-generated-image-1b5dd56bee953f1e-2.jpg"],
  ["Look C&M 05", "vestidos", 189.9, 0, 1, "Midi", "Tecido a confirmar", "./imagens/novos-looks/05-gemini-generated-image-1b5dd56bee953f1e.jpg"],
  ["Look C&M 06", "vestidos", 189.9, 0, 1, "Midi", "Tecido a confirmar", "./imagens/novos-looks/06-gemini-generated-image-24b2cf50f9933e7b-1.jpg"],
  ["Look C&M 07", "vestidos", 189.9, 219.9, 1, "Midi", "Tecido a confirmar", "./imagens/novos-looks/07-gemini-generated-image-24b2cf50f9933e7b-1.jpg"],
  ["Look C&M 08", "vestidos", 189.9, 0, 1, "Midi", "Tecido a confirmar", "./imagens/novos-looks/08-gemini-generated-image-24b2cf50f9933e7b-2.jpg"],
  ["Look C&M 09", "vestidos", 189.9, 0, 1, "Midi", "Tecido a confirmar", "./imagens/novos-looks/09-gemini-generated-image-24b2cf50f9933e7b-3.jpg"],
  ["Look C&M 10", "vestidos", 189.9, 0, 1, "Midi", "Tecido a confirmar", "./imagens/novos-looks/10-gemini-generated-image-24b2cf50f9933e7b.jpg"],
  ["Look C&M 11", "vestidos", 189.9, 0, 1, "Midi", "Tecido a confirmar", "./imagens/novos-looks/11-gemini-generated-image-51382cf8d5e914f2-1-1.jpg"],
  ["Look C&M 12", "vestidos", 189.9, 0, 1, "Midi", "Tecido a confirmar", "./imagens/novos-looks/12-gemini-generated-image-51382cf8d5e914f2-1.jpg"],
  ["Look C&M 13", "vestidos", 189.9, 0, 0, "Midi", "Tecido a confirmar", "./imagens/novos-looks/13-gemini-generated-image-51382cf8d5e914f2-2.jpg"],
  ["Look C&M 14", "vestidos", 189.9, 219.9, 0, "Midi", "Tecido a confirmar", "./imagens/novos-looks/14-gemini-generated-image-51382cf8d5e914f2.jpg"],
  ["Look C&M 15", "vestidos", 189.9, 0, 0, "Midi", "Tecido a confirmar", "./imagens/novos-looks/15-sem-t-tulo.webp"],
  ["Look C&M 16", "vestidos", 189.9, 0, 0, "Midi", "Tecido a confirmar", "./imagens/novos-looks/16-whatsapp-image-2026-12-16-at-21-59-12-1.jpg"],
  ["Look C&M 17", "vestidos", 189.9, 219.9, 0, "Midi", "Tecido a confirmar", "./imagens/novos-looks/17-whatsapp-image-2026-12-16-at-21-59-12-3.jpg"],
  ["Look C&M 18", "vestidos", 189.9, 219.9, 0, "Midi", "Tecido a confirmar", "./imagens/novos-looks/18-whatsapp-image-2026-12-16-at-21-59-12-4.jpg"],
  ["Look C&M 19", "vestidos", 189.9, 219.9, 0, "Midi", "Tecido a confirmar", "./imagens/novos-looks/19-whatsapp-image-2026-12-16-at-21-59-19-4.jpg"],
  ["Vestido Bege 20", "vestidos", 189.9, 0, 0, "Midi", "Tecido a confirmar", "./imagens/novos-looks/20-bege.webp"],
  ["Look Branco 21", "vestidos", 209.9, 249.9, 0, "Longo", "Tecido a confirmar", "./imagens/novos-looks/21-branco.webp"],
  ["Camisa 22", "saias", 129.9, 159.9, 0, "Midi", "Tecido a confirmar", "./imagens/novos-looks/22-camisas.webp"],
  ["Look Choque 23", "vestidos", 189.9, 0, 0, "Midi", "Tecido a confirmar", "./imagens/novos-looks/23-choque.webp"],
  ["Conjunto 24", "conjuntos", 239.9, 0, 0, "Midi", "Tecido a confirmar", "./imagens/novos-looks/24-conjunto.webp"],
  ["Conjuntos 25", "conjuntos", 239.9, 279.9, 0, "Midi", "Tecido a confirmar", "./imagens/novos-looks/25-conjuntos.webp"],
  ["Macacão 26", "saias", 199.9, 239.9, 0, "Longo", "Tecido a confirmar", "./imagens/novos-looks/26-macacaqo.webp"],
  ["Look C&M 27", "vestidos", 189.9, 219.9, 0, "Midi", "Tecido a confirmar", "./imagens/novos-looks/27-o.webp"],
  ["Roupa 28", "saias", 169.9, 0, 0, "Midi", "Tecido a confirmar", "./imagens/novos-looks/28-roupa.webp"],
  ["Vestido Roxo 29", "vestidos", 189.9, 219.9, 0, "Midi", "Tecido a confirmar", "./imagens/novos-looks/29-roxo.webp"],
  ["Saia Vinho 30", "saias", 149.9, 0, 0, "Midi", "Tecido a confirmar", "./imagens/novos-looks/30-saiavinho.webp"],
  ["Vestido 31", "vestidos", 199.9, 0, 0, "Midi", "Tecido a confirmar", "./imagens/novos-looks/31-vestido.jpg"],
  ["Vestido Rosa 32", "vestidos", 199.9, 0, 0, "Midi", "Tecido a confirmar", "./imagens/novos-looks/32-vestidorosa.webp"],
  ["Vestido Rosé 33", "vestidos", 199.9, 0, 0, "Midi", "Tecido a confirmar", "./imagens/novos-looks/33-vestidorose.webp"],
].map((a, id) => ({
  id, nome: a[0], cat: a[1], preco: a[2], antes: a[3], novo: a[4], comp: a[5], tec: a[6], img: a[7],
}));

const WHATSAPP_LOJA = "5591983950691";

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
        const p = P[i.id] || {};
        const nome = p.nome || `Peça #${i.id}`;
        const preco = Number(p.preco) || 0;
        const qtd = Number(i.q) || 1;
        return `• ${nome} (${i.t || "Único"}) x${qtd} — ${brl(preco * qtd)}`;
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
    if (!janela) {
      window.location.href = url;
    }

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

function aplicarImagemComFallback(img, src, fallbackEl) {
  if (!img) return;

  const ativarFallback = () => {
    img.removeAttribute("src");
    img.style.display = "none";
    if (fallbackEl) {
      fallbackEl.style.display = "flex";
    }
    img.parentElement?.classList.add("no-image");
  };

  img.onerror = ativarFallback;

  img.onload = () => {
    img.style.display = "";
    if (fallbackEl) {
      fallbackEl.style.display = "none";
    }
    img.parentElement?.classList.remove("no-image");
  };

  if (!src) {
    ativarFallback();
    return;
  }

  img.src = src;
}

// Ordem das 4 fotos da faixa (#strip) abaixo do letreiro:
// Ex.: [12, 3, 31, 19] -> Look C&M 13, Look C&M 04, Vestido Rosa 32, Vestido Bege 20
const STRIP_IDS = [12, 3, 31, 19];
const DESTAQUES = [4, 30, 2];
const state = { cat: "all", tag: "all", sort: "", q: "" },
  picked = {};
let cart = [];
try {
  const s = JSON.parse(localStorage.getItem("cm-carrinho") || localStorage.getItem("cm-sacola"));
  if (Array.isArray(s)) {
    cart = s
      .filter((i) => i && P[i.id] && Number(i.q) > 0)
      .map((i) => ({ id: i.id, t: "Único", q: Number(i.q) }));
  }
} catch (e) {}
let tt;
function toast(m) {
  const t = $("#toast");
  if (!t) return;
  t.textContent = m;
  t.classList.add("see");
  clearTimeout(tt);
  tt = setTimeout(() => t.classList.remove("see"), 2600);
}
function add(p, tamanho = "Único") {
  const t = tamanho || "Único";
  const i = cart.find((c) => c.id === p.id && c.t === t);
  i ? i.q++ : cart.push({ id: p.id, t, q: 1 });
  save();
  const b = $("#bag");
  if (b) {
    b.classList.remove("pulse");
    void b.offsetWidth;
    b.classList.add("pulse");
  }
  if (typeof renderBag === "function") renderBag();
  toast(`${p.nome} (${t}) adicionado ao carrinho`);
  return true;
}
function prices(p) {
  return [
    el(
      "div",
      { className: "price" },
      el("b", { textContent: brl(p.preco) }),
      p.antes ? el("s", { textContent: brl(p.antes) }) : null,
    ),
    el("div", {
      className: "pix",
      textContent: brl(p.preco * 0.95) + " no Pix",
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
    t.append(
      el("tr", {}, ...r.map((c) => el(i ? "td" : "th", { textContent: c }))),
    ),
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
    loading: "eager",
  });
  img.src = src;
  img.onload = () => box.classList.add("loaded");
  img.onerror = () => box.classList.add("img-error");
  box.append(img);
  return box;
}
function open(p) {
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
        el("small", { textContent: `100% forrado • ${p.comp} • ${p.tec} • Peça única` }),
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
  if (typeof m.showModal === "function" && !m.open) {
    m.showModal();
  } else {
    m.setAttribute("open", "");
  }
}
function list() {
  const q = norm(state.q);
  const r = P.filter(
    (p) =>
      (state.cat === "all" || p.cat === state.cat) &&
      (state.tag === "all" || (state.tag === "new" ? p.novo : p.antes)) &&
      norm([p.nome, p.tec, p.comp, CATS[p.cat]].join(" ")).includes(q),
  );
  if (state.sort)
    r.sort((a, b) => (a.preco - b.preco) * (state.sort === "asc" ? 1 : -1));
  return r;
}
const norm = (s) =>
  s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
function render() {
  const r = list();
  const found = $("#found");
  if (found)
    found.textContent =
      `${r.length} ${r.length === 1 ? "peça encontrada" : "peças encontradas"}`;
  const grid = $("#grid");
  if (grid) {
    grid.replaceChildren(
      ...r.map((p) => {
        const ph = photo(p, "button", {
          type: "button",
          onclick: () => open(p),
          "aria-label": "Ver " + p.nome,
        });
        if (p.antes || p.novo)
          ph.append(
            el("span", {
              className: p.antes ? "seal" : "seal new",
              textContent: p.antes ? "Promoção" : "Novidade",
            }),
          );
        return el(
          "article",
          { className: "card" },
          ph,
          el("h3", { textContent: p.nome }),
          el("small", { textContent: `100% forrado • ${p.comp}` }),
          ...prices(p),
          el("span", { className: "badge-unica", textContent: "Peça única" }),
          btn("Ver Detalhes", () => open(p)),
          btn("Adicionar", () => add(p, "Único"), "main"),
        );
      }),
    );
    if (!r.length)
      grid.append(
        el(
          "div",
          { className: "empty" },
          el("p", { textContent: "Nenhuma peça com essa combinação." }),
          btn("Limpar filtros", clear, "main"),
        ),
      );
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
if ($("#cats")) {
  Object.entries(CATS).forEach(([k, v], n) => {
    const b = filter("cat", k, v);
    const sample = P[[15, 4, 10, 12][n]] || P[0];
    b.prepend(photo({ img: sample.img, nome: "" }, "span"));
    $("#cats").append(b);
  });
}
if ($("#feature")) {
  $("#feature").replaceWith(photo({ img: P[7]?.img, nome: "Look em destaque" }));
}if ($("#strip")) {
  $("#strip").replaceChildren();
  STRIP_IDS.forEach((idx) => {
    const item = P[idx];
    if (item) {
      $("#strip").append(photo({ img: item.img, nome: item.nome }));
    }
  });
}
if ($("#sort")) {
  [
    ["all", "Todos"],
    ["new", "Novidades"],
    ["sale", "Promoções"],
  ].forEach(([k, v]) => $("#sort").before(filter("tag", k, v)));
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
          open(p);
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
let heroSlide = 0;
function setHero(n) {
  heroSlide = ((n % DESTAQUES.length) + DESTAQUES.length) % DESTAQUES.length;
  const idx = DESTAQUES[heroSlide];
  hero = idx;
  const p = P[idx] || P[0];
  const ph = photo(p, "button", { type: "button", onclick: () => open(p) });
  ph.classList.add("in");
  ph.addEventListener("animationend", () => ph.classList.remove("in"));
  if ($("#heroImg")) $("#heroImg").replaceChildren(ph);
  if ($("#heroName")) $("#heroName").textContent = p.nome;
  if ($("#heroPrice"))
    $("#heroPrice").textContent =
      `${brl(p.preco)} • ${brl(p.preco * 0.95)} no Pix`;
  if ($(".hero"))
    $(".hero").style.setProperty("--c", ["#B0245F", "#B4456F", "#93276B"][heroSlide] || "#B0245F");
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
if ($("#heroBuy")) $("#heroBuy").onclick = () => open(P[hero] || P[0]);
let pay = "Pix",
  sending = false;
const form = {},
  msg = el("p", { role: "status" });
function save() {
  try {
    localStorage.setItem("cm-carrinho", JSON.stringify(cart));
  } catch (e) {}
  if ($("#count")) $("#count").textContent = cart.reduce((a, i) => a + i.q, 0);
}
function totals() {
  const sub =
      cart.reduce((a, i) => a + Math.round(P[i.id].preco * 100) * i.q, 0) / 100,
    desc = pay === "Pix" ? Math.round(sub * 5) / 100 : 0,
    frete = sub >= 299 ? 0 : 19.9;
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
function drawer() {
  const d = $("#drawer");
  if (!d) return;
  const t = totals(),
    line = (a, b) =>
      el(
        "div",
        { className: "row" },
        el("span", { textContent: a }),
        el("b", { textContent: b }),
      );
  const head = el(
    "div",
    { className: "row" },
    el("h2", { textContent: "Seu carrinho" }),
    btn("✕", () => d.close()),
  );
  if (!cart.length) {
    d.replaceChildren(
      head,
      el("p", {
        textContent: "Seu carrinho está vazio. Que tal escolher o próximo look?",
      }),
      msg,
      btn(
        "Ver a coleção",
        () => {
          d.close();
          if ($("#colecao")) $("#colecao").scrollIntoView();
        },
        "main",
      ),
    );
    return;
  }
  const items = cart.map((i) => {
    const p = P[i.id];
    return el(
      "div",
      { className: "item" },
      photo(p),
      el(
        "div",
        {},
        el("b", { textContent: p.nome }),
        el("div", { textContent: `${i.t} • ${brl(p.preco * i.q)}` }),
        el(
          "div",
          { className: "row" },
          el(
            "div",
            {},
            btn("−", () => change(i, -1)),
            el("span", { textContent: ` ${i.q} ` }),
            btn("+", () => change(i, 1)),
          ),
          btn("Remover", () => change(i, -i.q)),
        ),
      ),
    );
  });
  const f = el(
    "form",
    { onsubmit: send },
    el("h3", { textContent: "Finalizar pedido" }),
  );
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
    ...["Pix", "Cartão de crédito", "Dinheiro na entrega"].map((x) =>
      el("option", { textContent: x, value: x }),
    ),
  );
  sel.value = pay;
  f.append(
    sel,
    line("Subtotal", brl(t.subtotal)),
    line("Desconto Pix 5%", "− " + brl(t.desconto)),
    line("Frete", t.frete ? brl(t.frete) : "Grátis"),
    line("Total", brl(t.total)),
    el("button", {
      className: "main",
      textContent: sending ? "Enviando…" : "Enviar pedido",
      disabled: sending,
    }),
    msg,
  );
  d.replaceChildren(
    head,
    el("p", {
      textContent: t.frete
        ? `Faltam ${brl(299 - t.subtotal)} para o Frete Grátis`
        : "Você ganhou Frete Grátis!",
    }),
    el("progress", {
      max: 299,
      value: Math.min(t.subtotal, 299),
      "aria-label": "Progresso do frete grátis",
    }),
    ...items,
    f,
  );
}
if ($("#bag")) {
  $("#bag").onclick = () => {
    msg.textContent = "";
    drawer();
    if ($("#drawer") && typeof $("#drawer").showModal === "function")
      $("#drawer").showModal();
  };
}
document.querySelectorAll("dialog").forEach((d) =>
  d.addEventListener("click", (e) => {
    if (e.target === d) {
      const r = d.getBoundingClientRect();
      if (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      )
        d.close();
    }
  }),
);
const home = toast;
toast = (m) => {
  const t = $("#toast");
  if (!t) return;
  (document.querySelector("dialog[open]") || document.body).append(t);
  home(m);
};
if ($("#modal")) {
  $("#modal").addEventListener("close", () => {
    if ($("#toast")) document.body.append($("#toast"));
  });
}
if ($("#guide")) $("#guide").append(table());
setHero(0);
render();
save();