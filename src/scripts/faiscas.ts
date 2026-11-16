// Faíscas leves do hero: poucas partículas, em "batidas" espaçadas, como o martelo no aço.
// Pausa fora da tela e com a aba escondida. Não roda com movimento reduzido nem em aparelho fraco.

type Faisca = { x: number; y: number; vx: number; vy: number; vida: number; max: number; tam: number };

export function iniciarFaiscas() {
  const canvas = document.querySelector<HTMLCanvasElement>("[data-faiscas]");
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  if (!canvas || !hero) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let W = 0;
  let H = 0;
  const medir = () => {
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  medir();
  new ResizeObserver(medir).observe(canvas);

  const faiscas: Faisca[] = [];
  const MAX = 26;
  let proximaBatida = performance.now() + 900;

  // ponto da batida: no celular, perto da base; no computador, à direita (lado do celular)
  const pontoDaBatida = () => {
    const largo = W >= 900;
    return {
      x: W * (largo ? 0.6 + Math.random() * 0.12 : 0.2 + Math.random() * 0.6),
      y: H * (largo ? 0.78 + Math.random() * 0.1 : 0.62 + Math.random() * 0.1),
    };
  };

  const batida = () => {
    const p = pontoDaBatida();
    const n = 6 + Math.floor(Math.random() * 6);
    for (let i = 0; i < n && faiscas.length < MAX; i++) {
      const ang = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
      const vel = 2.2 + Math.random() * 4.2;
      faiscas.push({
        x: p.x,
        y: p.y,
        vx: Math.cos(ang) * vel,
        vy: Math.sin(ang) * vel,
        vida: 0,
        max: 38 + Math.random() * 40,
        tam: 0.8 + Math.random() * 1.3,
      });
    }
  };

  let rodando = false;
  let ultimo = 0;
  const quadro = (t: number) => {
    if (!rodando) return;
    const dt = Math.min((t - ultimo) / 16.67, 2.5) || 1;
    ultimo = t;
    if (t > proximaBatida) {
      batida();
      proximaBatida = t + 3200 + Math.random() * 2600;
    }
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = "lighter";
    for (let i = faiscas.length - 1; i >= 0; i--) {
      const f = faiscas[i];
      f.vida += dt;
      f.vy += 0.09 * dt; // gravidade
      f.vx *= 0.985;
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      const k = 1 - f.vida / f.max;
      if (k <= 0) {
        faiscas.splice(i, 1);
        continue;
      }
      // rastro curto: do ponto atual para trás, na direção do movimento
      const rx = f.x - f.vx * 2.6;
      const ry = f.y - f.vy * 2.6;
      const g = ctx.createLinearGradient(f.x, f.y, rx, ry);
      g.addColorStop(0, `rgba(255,${190 + 50 * k | 0},${120 * k | 0},${k})`);
      g.addColorStop(1, "rgba(255,94,26,0)");
      ctx.strokeStyle = g;
      ctx.lineWidth = f.tam;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(f.x, f.y);
      ctx.lineTo(rx, ry);
      ctx.stroke();
    }
    requestAnimationFrame(quadro);
  };

  const ligar = (sim: boolean) => {
    if (sim && !rodando) {
      rodando = true;
      ultimo = performance.now();
      requestAnimationFrame(quadro);
    } else if (!sim) {
      rodando = false;
    }
  };

  let visivel = false;
  new IntersectionObserver(([e]) => {
    visivel = e.isIntersecting;
    ligar(visivel && !document.hidden);
  }).observe(hero);
  document.addEventListener("visibilitychange", () => ligar(visivel && !document.hidden));
}
