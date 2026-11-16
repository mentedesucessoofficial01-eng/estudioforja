// JavaScript mínimo do site: tudo com IntersectionObserver, nada de biblioteca.
import { iniciarFaiscas } from "./faiscas";

const doc = document.documentElement;
const reduzMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;

type Conexao = { saveData?: boolean; effectiveType?: string };
const conexao: Conexao | undefined = (navigator as Navigator & { connection?: Conexao }).connection;
const economiaDeDados = !!conexao?.saveData || /(^|-)2g$/.test(conexao?.effectiveType ?? "");
const aparelhoFraco =
  (navigator.hardwareConcurrency ?? 8) <= 2 ||
  ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <= 2;

/* ---------- entradas ao rolar + palavra em brasa (só na 1ª vez) ---------- */
function revelar() {
  const alvos = document.querySelectorAll<HTMLElement>("[data-reveal], .brasa");
  const io = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
  );
  alvos.forEach((el) => io.observe(el));
}

/* ---------- celulares: borda esquenta ao entrar; 1 vídeo por vez ---------- */
function celulares() {
  const lista = [...document.querySelectorAll<HTMLElement>("[data-celular]")];
  const visibilidade = new Map<HTMLElement, number>();
  const podeVideo = !reduzMovimento && !economiaDeDados;

  const atualizarVideos = () => {
    let melhor: HTMLElement | null = null;
    let maior = 0.55;
    for (const [el, r] of visibilidade) if (r > maior) { maior = r; melhor = el; }
    for (const el of lista) {
      const v = el.querySelector<HTMLVideoElement>("video");
      if (!v) continue;
      if (el === melhor && podeVideo) {
        if (!v.src) {
          v.src = v.dataset.src!;
          v.addEventListener("playing", () => v.classList.add("is-pronto"), { once: true });
        }
        v.play().catch(() => {}); // iPhone em economia de energia: fica o poster
      } else if (!v.paused) {
        v.pause();
      }
    }
  };

  const io = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        const el = e.target as HTMLElement;
        visibilidade.set(el, e.isIntersecting ? e.intersectionRatio : 0);
        if (e.intersectionRatio >= 0.4) el.classList.add("is-quente");
      }
      atualizarVideos();
    },
    { threshold: [0, 0.25, 0.4, 0.55, 0.7, 0.85, 1] },
  );
  lista.forEach((el) => io.observe(el));
}

/* ---------- vídeo de fundo do hero ---------- */
function videoHero() {
  const box = document.querySelector<HTMLElement>("[data-hero-video]");
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  if (!box || !hero || reduzMovimento || economiaDeDados) return; // fica só o poster

  const horizontal = matchMedia("(min-aspect-ratio: 1/1)").matches;
  const v = document.createElement("video");
  v.muted = true;
  v.defaultMuted = true;
  v.loop = true;
  v.playsInline = true;
  v.setAttribute("playsinline", "");
  v.setAttribute("aria-hidden", "true");
  v.preload = "auto";
  v.src = horizontal ? box.dataset.paisagem! : box.dataset.retrato!;
  // começa no quadro do contato (o mesmo do poster): a troca poster → vídeo não tem salto
  const inicio = parseFloat((horizontal ? box.dataset.inicioPaisagem : box.dataset.inicioRetrato) ?? "0") || 0;
  v.addEventListener("loadedmetadata", () => { if (inicio) v.currentTime = inicio; }, { once: true });
  v.addEventListener("playing", () => v.classList.add("is-pronto"), { once: true });
  box.appendChild(v);

  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) v.play().catch(() => {});
    else v.pause();
  }).observe(hero);
}

/* ---------- cabeçalho: fundo ao rolar ---------- */
function cabecalho() {
  const hero = document.querySelector("[data-hero]");
  const marca = document.createElement("div");
  marca.style.cssText = "position:absolute;top:0;left:0;height:40px;width:1px;pointer-events:none";
  (hero ?? document.body).prepend(marca);
  new IntersectionObserver(([e]) => doc.classList.toggle("is-rolado", !e.isIntersecting)).observe(marca);
}

/* ---------- menu do celular ---------- */
function menu() {
  const botao = document.querySelector<HTMLButtonElement>("[data-menu-botao]");
  const painel = document.querySelector<HTMLElement>("[data-menu]");
  const topo = document.querySelector<HTMLElement>("[data-topo]");
  if (!botao || !painel || !topo) return;
  const definir = (aberto: boolean) => {
    botao.setAttribute("aria-expanded", String(aberto));
    botao.querySelector(".sr-only")!.textContent = aberto ? "Fechar menu" : "Abrir menu";
    painel.hidden = !aberto;
    topo.classList.toggle("is-aberto", aberto);
  };
  botao.addEventListener("click", () => definir(painel.hidden));
  painel.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => definir(false)));
  document.addEventListener("keydown", (e) => e.key === "Escape" && !painel.hidden && (definir(false), botao.focus()));
}

/* ---------- botão flutuante de WhatsApp (só celular) ----------
   Aparece depois do hero; some quando um CTA principal está na tela. */
function flutuante() {
  const botao = document.querySelector<HTMLElement>("[data-flutuante]");
  const hero = document.querySelector("[data-hero]");
  if (!botao || !hero) return;
  let heroVisivel = true;
  const ctasVisiveis = new Set<Element>();
  const atualizar = () => botao.classList.toggle("is-visivel", !heroVisivel && ctasVisiveis.size === 0);
  new IntersectionObserver(([e]) => { heroVisivel = e.isIntersecting; atualizar(); }, { rootMargin: "0px 0px -35% 0px" }).observe(hero);
  const io = new IntersectionObserver((entradas) => {
    for (const e of entradas) e.isIntersecting ? ctasVisiveis.add(e.target) : ctasVisiveis.delete(e.target);
    atualizar();
  });
  document.querySelectorAll("[data-cta-principal]").forEach((el) => io.observe(el));
}


/* ---------- carrossel do portfólio (celular): indicadores de posição ---------- */
function carrossel() {
  const trilho = document.querySelector<HTMLElement>("[data-carrossel]");
  const pontos = [...document.querySelectorAll<HTMLButtonElement>("[data-ponto]")];
  if (!trilho || !pontos.length) return;
  const slides = [...trilho.querySelectorAll<HTMLElement>("[data-slide]")];
  let quadro = 0;
  const atualizar = () => {
    quadro = 0;
    const x = trilho.scrollLeft;
    const max = trilho.scrollWidth - trilho.clientWidth;
    let ativo = 0;
    if (max > 0 && x >= max - 4) ativo = slides.length - 1;
    else {
      let menor = Infinity;
      slides.forEach((s, i) => {
        const d = Math.abs(s.offsetLeft - trilho.offsetLeft - x - parseFloat(getComputedStyle(trilho).scrollPaddingLeft || "0"));
        if (d < menor) { menor = d; ativo = i; }
      });
    }
    pontos.forEach((p, i) => p.classList.toggle("is-ativo", i === ativo));
  };
  trilho.addEventListener("scroll", () => { if (!quadro) quadro = requestAnimationFrame(atualizar); }, { passive: true });
  pontos.forEach((p, i) =>
    p.addEventListener("click", () => trilho.scrollTo({ left: slides[i].offsetLeft - slides[0].offsetLeft, behavior: reduzMovimento ? "auto" : "smooth" })),
  );
}

/* ---------- FAQ: uma pergunta aberta por vez (reforço para navegadores sem <details name>) ---------- */
function faq() {
  const itens = [...document.querySelectorAll<HTMLDetailsElement>("[data-faq] details")];
  itens.forEach((d) =>
    d.addEventListener("toggle", () => {
      if (d.open) itens.forEach((o) => o !== d && o.open && (o.open = false));
    }),
  );
}

revelar();
celulares();
carrossel();
faq();
cabecalho();
menu();
flutuante();

const depoisDoCarregamento = (fn: () => void) => {
  const rodar = () => ("requestIdleCallback" in window ? requestIdleCallback(fn, { timeout: 1500 }) : setTimeout(fn, 300));
  document.readyState === "complete" ? rodar() : addEventListener("load", rodar, { once: true });
};
depoisDoCarregamento(videoHero);
if (!reduzMovimento && !aparelhoFraco) depoisDoCarregamento(iniciarFaiscas);

(window as Window & { __forjaOk?: boolean }).__forjaOk = true;
