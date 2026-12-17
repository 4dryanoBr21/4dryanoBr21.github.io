/* =========================================================
   AVFX — Portfólio | script.js
   - CONTATOS: seus links de contato e redes sociais
   - PROJETOS: lista de vídeos exibidos no portfólio
   - Filtro por abas (nav-pills) e player no Modal
     (YouTube, Instagram Reels e TikTok tocam DENTRO do site)
   ========================================================= */

/* ---------------------------------------------------------
   1) CONTATOS E REDES SOCIAIS
   Troque os valores abaixo pelos seus. Eles são aplicados
   automaticamente em todos os botões com data-contato="...".
   --------------------------------------------------------- */
// WhatsApp: só números, com DDI 55 + DDD (usado nos botões e nos planos)
const WHATSAPP = "5548991291396";

const CONTATOS = {
  // WhatsApp: só números, com DDI 55 + DDD. Ex.: 5511999999999
  whatsapp: "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent("Olá! Vi seu portfólio e quero um orçamento de edição."),
  // Telegram: seu @usuario sem o @
  telegram: "", // ex.: "https://t.me/seu_usuario" (vazio = botão escondido)
  // E-mail
  email: "mailto:adrianocanto462@gmail.com?subject=" + encodeURIComponent("Orçamento de edição de vídeo"),
  // Redes sociais — deixe "" (vazio) para ESCONDER o ícone do site
  youtube: "",   // ex.: "https://www.youtube.com/@seucanal"
  instagram: "https://www.instagram.com/adriano.vfx/",
  tiktok: "",    // ex.: "https://www.tiktok.com/@seu_usuario"
  linkedin: "",  // ex.: "https://www.linkedin.com/in/seu-perfil"
};

/* ---------------------------------------------------------
   2) PROJETOS — ONDE COLAR NOVOS VÍDEOS NO DIA A DIA
   Copie um bloco { ... }, cole no topo da categoria e edite.
   Campos:
     titulo      → nome do projeto
     cliente     → cliente ou canal
     formato     → duração/formato (ex.: "12 min · 16:9", "45 s · 9:16")
     categoria   → "youtube" | "shorts" | "motion"  (define a aba do filtro)
     url         → COLE AQUI O LINK DO VÍDEO (a plataforma é detectada sozinha)
                   • YouTube: youtube.com/watch?v=..., youtu.be/..., /shorts/...
                     → thumbnail automática; Shorts abrem no player vertical.
                   • Instagram: use o link "/reel/CÓDIGO/".
                     ⚠ Links "instagram.com/share/..." NÃO funcionam no player:
                       abra o link no navegador e copie o endereço final
                       (https://www.instagram.com/reel/CÓDIGO/).
                   • TikTok: link completo "tiktok.com/@usuario/video/NÚMERO".
                     (links curtos vm.tiktok.com: abra e copie o endereço final)
     capa        → (opcional) imagem de capa. Recomendado para Instagram/TikTok,
                   que não fornecem thumbnail automática. Exporte um frame do
                   vídeo, salve leve (JPG ~100 KB) em "img/capas/" e use
                   ex.: capa: "img/capas/whey.jpg"
     ferramentas → badges, ex.: ["DaVinci Resolve", "Blender", "FFmpeg"]
   --------------------------------------------------------- */
const PROJETOS = [
  // ===== YOUTUBE (vídeos longos) =====
  {
    titulo: "GTA 6 vai chegar e muita gente pode ficar de fora?!",
    cliente: "Games Safari",
    formato: "2:42 · 16:9",
    categoria: "youtube",
    url: "https://youtu.be/R7eIAQJabU4",
    ferramentas: [], // ← adicione as ferramentas usadas, ex.: ["Premiere Pro"]
  },
  {
    titulo: "Bulinando players no Bedwars do Kaizen!",
    cliente: "NOKEPII",
    formato: "11:13 · 16:9",
    categoria: "youtube",
    url: "https://youtu.be/xvejpyYVBTg",
    ferramentas: [],
  },
  {
    titulo: "Itália Vlog — Roma, Anghiari, Florença + pedido de namoro",
    cliente: "Duda Camposi (Camposiart)",
    formato: "9:11 · 16:9",
    categoria: "youtube",
    url: "https://youtu.be/iRHyuf0CoEI",
    ferramentas: [],
  },

  // ===== MOTION & VFX =====
  {
    titulo: "VFX: um whey de 3 metros",
    cliente: "@adriano.vfx · projeto autoral",
    formato: "Reels · 9:16",
    categoria: "motion",
    url: "https://www.instagram.com/reel/DKxrJ4vvvo4/",
    capa: "img/capas/whey-vfx.jpg",
    ferramentas: [],
  },

  // ===== SHORTS / REELS / TIKTOK =====
  {
    titulo: "Reels para criador de conteúdo",
    cliente: "@tiagodomkt",
    formato: "Reels · 9:16",
    categoria: "shorts",
    url: "https://www.instagram.com/reel/DUBd-EqgbeU/",
    capa: "img/capas/tiagodomkt.jpg",
    ferramentas: [],
  },
  {
    titulo: "Reels institucional com motion de marca",
    cliente: "@nobresentregas",
    formato: "Reels · 9:16",
    categoria: "shorts",
    url: "https://www.instagram.com/reel/DE77q_wRJjx/",
    capa: "img/capas/nobres-entregas.jpg",
    ferramentas: [],
  },
];

/* =========================================================
   A partir daqui não é preciso editar nada no dia a dia.
   ========================================================= */

const PLATAFORMAS = {
  youtube: { nome: "YouTube", icone: "bi-youtube" },
  instagram: { nome: "Instagram", icone: "bi-instagram" },
  tiktok: { nome: "TikTok", icone: "bi-tiktok" },
};

/* Descobre plataforma, player embutido e formato a partir do link */
function analisarLink(url) {
  const u = String(url || "");
  let m;

  // YouTube (watch, youtu.be, embed, shorts, live)
  if ((m = u.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/))) {
    const id = m[1];
    return {
      plataforma: "youtube",
      vertical: /\/shorts\//.test(u),
      embed: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`,
      thumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      link: `https://www.youtube.com/watch?v=${id}`,
    };
  }
  // Instagram (reel, p, tv) — embed oficial do Instagram
  if ((m = u.match(/instagram\.com\/(?:[\w.]+\/)?(reels?|p|tv)\/([\w-]+)/))) {
    const tipo = m[1] === "reels" ? "reel" : m[1];
    return {
      plataforma: "instagram",
      vertical: true,
      embed: `https://www.instagram.com/${tipo}/${m[2]}/embed/`,
      link: `https://www.instagram.com/${tipo}/${m[2]}/`,
    };
  }
  // TikTok — player oficial
  if ((m = u.match(/tiktok\.com\/.*\/video\/(\d+)/))) {
    return {
      plataforma: "tiktok",
      vertical: true,
      embed: `https://www.tiktok.com/player/v1/${m[1]}?autoplay=1&rel=0`,
      link: u,
    };
  }
  // Link não reconhecido (ex.: instagram.com/share/...) → abre em nova aba
  const plataforma = /instagram/.test(u) ? "instagram" : /tiktok/.test(u) ? "tiktok" : "youtube";
  return { plataforma, vertical: false, embed: null, link: u };
}

/* Escapa texto antes de inserir no HTML */
function esc(texto) {
  const div = document.createElement("div");
  div.textContent = texto == null ? "" : String(texto);
  return div.innerHTML;
}

/* Aplica os links de CONTATOS; remove do site os que estiverem vazios */
function aplicarContatos() {
  document.querySelectorAll("[data-contato]").forEach((el) => {
    const link = CONTATOS[el.dataset.contato];
    if (link) el.href = link;
    else el.remove();
  });
}

/* Botões dos planos: abrem o WhatsApp já citando o plano escolhido */
function aplicarPlanos() {
  document.querySelectorAll("[data-plano]").forEach((el) => {
    el.href = "https://wa.me/" + WHATSAPP + "?text=" +
      encodeURIComponent(`Olá! Vi seu portfólio e quero o plano ${el.dataset.plano}.`);
  });
}

/* Lista "Já editei para" com os clientes dos PROJETOS (sem repetir) */
function listarClientes() {
  const nomes = [...new Set(
    PROJETOS.filter((p) => !/autoral/i.test(p.cliente)) // projetos próprios não entram
      .map((p) => p.cliente.split(" · ")[0].trim())
  )];
  // Cada nome fica inteiro; a quebra de linha acontece entre os nomes
  document.getElementById("lista-clientes").innerHTML = nomes
    .map((n) => `<span class="text-nowrap">${esc(n)}</span>`)
    .join(' <span class="sep" aria-hidden="true">/</span> ');
}

/* Monta o HTML de um card de projeto */
function criarCard(p, indice) {
  const info = analisarLink(p.url);
  const { nome, icone } = PLATAFORMAS[info.plataforma];
  const interno = Boolean(info.embed);

  // Thumbnail: "capa" → automática do YouTube → capa padrão com o ícone
  const capa = p.capa || info.thumb || "";
  const midia = capa
    ? `<img src="${esc(capa)}" alt="Capa do projeto: ${esc(p.titulo)}" loading="lazy" decoding="async" class="w-100 h-100 object-fit-cover">`
    : `<div class="thumb-placeholder ${info.vertical ? "vertical" : ""} w-100 h-100">
         <span class="conta"><i class="bi ${icone} me-1" aria-hidden="true"></i>${esc(p.cliente)}</span>
       </div>`;

  const badges = (p.ferramentas || [])
    .map((f) => `<span class="badge badge-tool">${esc(f)}</span>`)
    .join("");

  const avisoExterno = interno
    ? ""
    : `<span class="badge thumb-externo"><i class="bi bi-box-arrow-up-right me-1" aria-hidden="true"></i>Abre no ${esc(nome)}</span>`;

  const col = document.createElement("div");
  col.className = "col projeto-col";
  col.innerHTML = `
    <article class="card project-card h-100 ${info.vertical ? "project-card-vertical flex-row" : ""}" tabindex="0" role="button" data-indice="${indice}"
      aria-label="${esc(p.titulo)} — ${interno ? "assistir vídeo" : "abrir no " + esc(nome) + " em nova aba"}">
      <div class="thumb ratio ${info.vertical ? "ratio-9x16 flex-shrink-0" : "ratio-16x9"} position-relative">
        ${midia}
        <div class="thumb-overlay">
          <span class="icone"><i class="bi ${interno ? "bi-play-fill" : "bi-box-arrow-up-right"}" aria-hidden="true"></i></span>
        </div>
      </div>
      <span class="badge badge-tipo thumb-tag"><i class="bi ${icone} me-1" aria-hidden="true"></i>${esc(nome)}</span>
      ${avisoExterno}
      <div class="card-body d-flex flex-column">
        <h3 class="card-title mb-1">${esc(p.titulo)}</h3>
        <p class="project-meta ${badges ? "mb-3" : "mb-0"}">${esc(p.cliente)} · ${esc(p.formato)}</p>
        ${badges ? `<div class="d-flex flex-wrap gap-2 mt-auto">${badges}</div>` : ""}
      </div>
    </article>`;
  return col;
}

/* Renderiza os grids conforme o filtro ativo:
   vídeos horizontais (16:9) num grid e verticais (Reels/TikTok/Shorts, 9:16) em outro */
function renderizar(filtro = "todos") {
  const grid = document.getElementById("grid-projetos");
  grid.innerHTML = "";
  const itens = PROJETOS
    .map((p, i) => ({ p, i, vertical: analisarLink(p.url).vertical }))
    .filter(({ p }) => filtro === "todos" || p.categoria === filtro)
    .sort((a, b) => a.vertical - b.vertical); // horizontais primeiro, mantendo a ordem da lista
  itens.forEach(({ p, i }) => grid.appendChild(criarCard(p, i)));
  document.getElementById("sem-projetos").classList.toggle("d-none", itens.length > 0);
}

/* Abre o projeto no modal (ou em nova aba se o link não tiver player) */
function abrirProjeto(p) {
  const info = analisarLink(p.url);
  if (!info.embed) {
    window.open(info.link, "_blank", "noopener,noreferrer");
    return;
  }
  const { nome } = PLATAFORMAS[info.plataforma];

  // Horizontal → modal-xl + ratio 16:9 | Vertical → modal estreito + altura fixa
  document.getElementById("modalVideoDialog").className =
    "modal-dialog modal-dialog-centered " + (info.vertical ? "modal-vertical" : "modal-xl");
  document.getElementById("playerWrap").className = info.vertical ? "player-vertical" : "ratio ratio-16x9";

  document.getElementById("modalVideoTitulo").textContent = p.titulo;
  document.getElementById("modalVideoInfo").textContent = `${p.cliente} · ${p.formato}`;
  document.getElementById("modalVideoLink").href = info.link;
  document.getElementById("modalVideoLinkTexto").textContent = `Abrir no ${nome}`;
  document.getElementById("playerVideo").src = info.embed;
  bootstrap.Modal.getOrCreateInstance(document.getElementById("modalVideo")).show();
}

/* Fumaça azul: uma nuvem sobre cada divisão entre seções, alternando os lados,
   mais uma menor do lado oposto. Recalcula quando a altura da página muda. */
function posicionarFumaca() {
  const camada = document.getElementById("fumaca");
  if (!camada) return;
  const divisoes = ["#portfolio", "#servicos", "#contato", "footer"]
    .map((sel) => document.querySelector(sel))
    .filter(Boolean)
    .map((el) => el.getBoundingClientRect().top + window.scrollY);
  const largura = document.documentElement.clientWidth;
  const mobile = largura < 768;

  // [y do centro, lado (0 = esquerda, 1 = direita), escala, opacidade]
  const nuvens = [[document.querySelector(".hero").offsetHeight * 0.15, 1, 0.8, 0.6]];
  divisoes.forEach((y, i) => {
    const lado = i % 2;
    nuvens.push([y, lado, 1, 1]);                // principal, sobre a divisão
    nuvens.push([y + 80, 1 - lado, 0.6, 0.6]);   // menor, do outro lado
  });

  camada.innerHTML = "";
  nuvens.forEach(([y, lado, escala, opacidade], i) => {
    const w = (mobile ? largura * 1.3 : Math.max(620, largura * 0.55)) * escala;
    const h = (mobile ? 380 : 560) * escala;
    const n = document.createElement("div");
    n.className = "fumaca-nuvem";
    Object.assign(n.style, {
      width: `${w}px`,
      height: `${h}px`,
      top: `${y - h / 2}px`,
      left: lado ? `${largura - w * 0.7}px` : `${-w * 0.3}px`,
      opacity: opacidade,
      backgroundPosition: `${i * 173}px ${i * 97}px`, // cada nuvem com um desenho diferente
      animationDelay: `${-i * 9}s`,
    });
    camada.appendChild(n);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  aplicarContatos();
  aplicarPlanos();
  // Fumaça: posiciona agora e sempre que o layout mudar (filtros, imagens, redimensionar)
  let fumacaTimer;
  const agendarFumaca = () => { clearTimeout(fumacaTimer); fumacaTimer = setTimeout(posicionarFumaca, 120); };
  new ResizeObserver(agendarFumaca).observe(document.querySelector("main"));
  window.addEventListener("resize", agendarFumaca);
  window.addEventListener("load", posicionarFumaca);
  listarClientes();
  renderizar();
  document.getElementById("ano").textContent = new Date().getFullYear();
  posicionarFumaca();

  // Filtro pelas abas
  const filtros = document.getElementById("filtros");
  filtros.addEventListener("click", (e) => {
    const botao = e.target.closest("[data-filtro]");
    if (!botao) return;
    filtros.querySelectorAll("[data-filtro]").forEach((b) => {
      b.classList.toggle("active", b === botao);
      b.setAttribute("aria-pressed", b === botao ? "true" : "false");
    });
    renderizar(botao.dataset.filtro);
  });

  // Clique / teclado nos cards
  const grid = document.getElementById("portfolio");
  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".project-card");
    if (card) abrirProjeto(PROJETOS[card.dataset.indice]);
  });
  grid.addEventListener("keydown", (e) => {
    const card = e.target.closest(".project-card");
    if (card && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      abrirProjeto(PROJETOS[card.dataset.indice]);
    }
  });

  // Para o vídeo ao fechar o modal (remove o src do iframe)
  document.getElementById("modalVideo").addEventListener("hidden.bs.modal", () => {
    document.getElementById("playerVideo").src = "about:blank";
  });

  // Fecha o menu mobile ao clicar em um link de âncora
  const menu = document.getElementById("menu");
  menu.querySelectorAll("a.nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
    });
  });
});
