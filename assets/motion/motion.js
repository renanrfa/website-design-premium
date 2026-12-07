/* =====================================================================
   WEBSITE DESIGN PREMIUM · motion.js  (sem dependências, ~10 KB)
   Motor de animação por atributos. Regras de acabamento (Emil Kowalski):
   - só transform, opacity, clip-path e filter leve;
   - curvas fortes; nada nasce de scale(0);
   - transições que podem ser interrompidas; molas para o que segue o mouse;
   - hover só com mouse; prefers-reduced-motion vira fade ou estado final;
   - nada bloqueia o clique; tudo para quando sai da tela.

   API (atributos no HTML):
   data-split="words|chars|lines" + data-anim="rise|blur|slam"   texto cinético
   data-reveal="rise|fade|scale|blur|clip-up|clip-down|clip-left|clip-right|curtain"
   data-delay="120"            atraso (ms) de um data-reveal ou data-split
   data-stagger                filhos com data-reveal entram em onda (atrasos desiguais)
   data-parallax="-0.15"       profundidade ao rolar (negativo sobe mais devagar)
   data-scrub="scale 1 .7; opacity 1 .2; y 0 -40; x 0 -30%; blur 0 6; rotate 0 -4; clipx 12 0; clipy 8 0"
                               liga propriedades à posição do elemento na tela
   data-highlight           frase acende palavra por palavra ao rolar (texto longo de impacto)
   data-scrub-range="0.2 0.8"  trecho da passagem pela tela; "here" = a partir de onde está ao carregar
   data-scene                  seção presa (sticky) com progresso 0→1:
     [data-scene-steps] > [data-step]   ativa um passo por vez (classe is-active)
     [data-hscroll]                     trilho que corre na horizontal
     evento "scene" (detail = progresso) para efeitos próprios
   data-count="60"             conta até o número ao aparecer (data-suffix, data-prefix)
   data-draw                   desenha os traços de um SVG ao aparecer
   data-marquee="40"           faixa infinita; acelera e muda de sentido com a rolagem
   data-magnetic="0.3"         botão atraído pelo cursor (mola)
   data-tilt="8"               cartão inclina em 3D seguindo o cursor (mola)
   data-spotlight              luz que segue o cursor (--mx/--my no próprio elemento)
   data-scramble               texto embaralha e assenta (ao aparecer e no hover)
   ===================================================================== */
(() => {
  const root = document.documentElement;
  root.classList.add('mo');
  setTimeout(() => root.classList.add('mo-safe'), 3500); // se algo falhar, tudo aparece

  const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const EASE = {
    out: 'cubic-bezier(0.23, 1, 0.32, 1)',      // entradas e saídas
    inOut: 'cubic-bezier(0.77, 0, 0.175, 1)',   // movimento na tela
    drawer: 'cubic-bezier(0.32, 0.72, 0, 1)',
    slam: 'cubic-bezier(0.34, 1.45, 0.64, 1)',  // passada curta (só em cartaz/tipografia)
  };
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  // Atraso desigual: os intervalos encolhem ao longo do grupo (lê como onda, não metrônomo)
  const wave = (i, step = 60) => Math.round(step * Math.pow(i, 0.82));

  /* ---------- Laço único de animação (para sozinho quando nada se mexe) ---------- */
  const tickers = new Set();
  let raf = 0, last = 0;
  const loop = (t) => {
    const dt = Math.min(0.05, (t - (last || t)) / 1000); last = t;
    tickers.forEach(fn => { if (fn(dt, t) === false) tickers.delete(fn); });
    raf = tickers.size ? requestAnimationFrame(loop) : 0;
    if (!raf) last = 0;
  };
  const tick = (fn) => { tickers.add(fn); if (!raf) raf = requestAnimationFrame(loop); };

  /* ---------- Mola (velocidade preservada ao ser interrompida) ---------- */
  const spring = (k = 170, c = 22) => ({
    x: 0, v: 0, to: 0,
    step(dt) { const a = -k * (this.x - this.to) - c * this.v; this.v += a * dt; this.x += this.v * dt; return Math.abs(this.v) > 0.01 || Math.abs(this.x - this.to) > 0.01; },
  });

  /* ---------- Entra na tela uma vez ---------- */
  const once = (els, fn, margin = '0px 0px -12% 0px') => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); fn(e.target); } }), { rootMargin: margin });
    els.forEach(el => io.observe(el));
  };

  /* ===================== 1. Texto cinético ===================== */
  const splitText = (el) => {
    const mode = el.dataset.split || 'words';
    if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    const units = [];
    const walk = (node) => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span'); w.className = 'mo-w'; w.setAttribute('aria-hidden', 'true');
            if (mode === 'chars') {
              [...part].forEach(ch => { const c = document.createElement('span'); c.className = 'mo-c'; c.textContent = ch; w.appendChild(c); units.push(c); });
            } else { const i = document.createElement('span'); i.className = 'mo-wi'; i.textContent = part; w.appendChild(i); units.push(i); }
            frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
      });
    };
    walk(el);
    if (mode === 'lines') { // agrupa palavras por linha visual depois do layout
      const ws = $$('.mo-wi', el); let top = null, line = -1;
      ws.forEach(w => { const t = w.offsetTop; if (t !== top) { top = t; line++; } w.dataset.line = line; });
    }
    el.classList.add('mo-split');
    return units;
  };
  const playSplit = (el, units) => {
    const anim = el.dataset.anim || 'rise', base = +el.dataset.delay || 0;
    const byLine = el.dataset.split === 'lines';
    units.forEach((u, i) => {
      const idx = byLine ? +u.dataset.line : i;
      const d = base + wave(idx, el.dataset.split === 'chars' ? 28 : byLine ? 110 : 70);
      if (REDUCE) { u.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: base, fill: 'both' }); return; }
      const kf = anim === 'blur'
        ? [{ opacity: 0, filter: 'blur(10px)', transform: 'translateY(30%)' }, { opacity: 1, filter: 'blur(0)', transform: 'none' }]
        : anim === 'slam'
          ? [{ transform: 'translateY(105%) rotate(6deg)' }, { transform: 'none' }]
          : [{ transform: 'translateY(110%)' }, { transform: 'none' }];
      u.animate(kf, { duration: anim === 'slam' ? 620 : 900, delay: d, easing: anim === 'slam' ? EASE.slam : EASE.out, fill: 'both' });
    });
    el.classList.add('is-in');
  };
  // Espera as fontes (até 1,2 s) para partir o texto com as quebras de linha certas
  const fontsReady = document.fonts ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1200))]) : Promise.resolve();
  fontsReady.then(() => {
    $$('[data-split]').map(el => [el, splitText(el)]).forEach(([el, units]) => {
      // Primeira tela: toca já. Abaixo: ao aparecer.
      if (el.getBoundingClientRect().top < innerHeight) playSplit(el, units);
      else once([el], () => playSplit(el, units));
    });
  });

  /* ===================== 2. Revelações ===================== */
  $$('[data-stagger]').forEach(g => $$('[data-reveal]', g).forEach((c, i) => {
    if (!c.dataset.delay) c.dataset.delay = (+g.dataset.delay || 0) + wave(i, +g.dataset.stagger || 80);
  }));
  $$('[data-reveal]').forEach(el => { if (el.dataset.delay) el.style.transitionDelay = el.dataset.delay + 'ms'; });
  once($$('[data-reveal]'), el => el.classList.add('is-in'), '0px 0px -8% 0px');

  /* ===================== 3. Contagem ===================== */
  once($$('[data-count]'), el => {
    const to = parseFloat(el.dataset.count), pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
    const fmt = (n) => pre + Math.round(n).toLocaleString('pt-BR') + suf;
    if (REDUCE) { el.textContent = fmt(to); return; }
    const dur = +el.dataset.dur || 1400, t0 = performance.now();
    tick(() => { const p = clamp((performance.now() - t0) / dur); el.textContent = fmt(to * (1 - Math.pow(1 - p, 4))); return p < 1; });
  });

  /* ===================== 4. Desenho de SVG ===================== */
  $$('[data-draw]').forEach(svg => $$('path, line, polyline, polygon, rect, circle', svg).forEach(p => {
    const len = p.getTotalLength ? p.getTotalLength() : 0; if (!len) return;
    p.style.strokeDasharray = len; p.style.strokeDashoffset = REDUCE ? 0 : len;
  }));
  once($$('[data-draw]'), svg => {
    if (REDUCE) return;
    $$('path, line, polyline, polygon, rect, circle', svg).forEach((p, i) => {
      const len = parseFloat(p.style.strokeDasharray); if (!len) return;
      p.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: +svg.dataset.dur || 1600, delay: wave(i, 40), easing: EASE.inOut, fill: 'both' });
    });
  });

  /* ===================== 5. Rolagem: parallax, scrub e cenas ===================== */
  const parse = (s) => s.split(';').map(x => x.trim()).filter(Boolean).map(x => { const [k, a, b] = x.split(/\s+/); return { k, a, b }; });
  const val = (s, p) => { const u = /%$/.test(s.a) ? '%' : 'px'; return lerp(parseFloat(s.a), parseFloat(s.b), p) + (['scale', 'opacity'].includes(s.k) ? '' : s.k === 'rotate' ? 'deg' : s.k === 'blur' ? 'px' : u); };
  const applyScrub = (el, specs, p) => {
    let tf = '', op = null, fl = '', cx = null, cy = null;
    specs.forEach(s => {
      if (s.k === 'clipx' || s.k === 'clipy') { const v = lerp(parseFloat(s.a), parseFloat(s.b), p); if (s.k === 'clipx') cx = v; else cy = v; return; }
      const v = val(s, p);
      if (s.k === 'x') tf += `translateX(${v}) `; else if (s.k === 'y') tf += `translateY(${v}) `;
      else if (s.k === 'scale') tf += `scale(${v}) `; else if (s.k === 'rotate') tf += `rotate(${v}) `;
      else if (s.k === 'opacity') op = v; else if (s.k === 'blur') fl = `blur(${v})`;
    });
    el.style.transform = tf; if (op !== null) el.style.opacity = op; if (fl) el.style.filter = fl;
    if (cx !== null || cy !== null) el.style.clipPath = `inset(${(cy || 0).toFixed(2)}% ${(cx || 0).toFixed(2)}% round var(--clip-r, 28px))`;
  };
  const scrubs = REDUCE ? [] : $$('[data-scrub]').map(el => ({ el, specs: parse(el.dataset.scrub), r: el.dataset.scrubRange === 'here' ? null : (el.dataset.scrubRange || '0 1').split(' ').map(Number), cur: null }));
  const pars = REDUCE ? [] : $$('[data-parallax]').map(el => ({ el, f: parseFloat(el.dataset.parallax), y: 0 }));
  const scenes = $$('[data-scene]').map(el => ({
    el, steps: $$('[data-step]', el), track: el.querySelector('[data-hscroll]'), p: 0, cur: -1,
  }));
  // Frase que acende palavra por palavra enquanto passa pela tela (ritmo de leitura)
  const hls = $$('[data-highlight]').map(el => {
    if (REDUCE) return null;
    const words = []; const walk = (n) => [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) f.append(t); else { const w = document.createElement('span'); w.className = 'mo-hl'; w.textContent = t; words.push(w); f.append(w); } }); c.replaceWith(f); }
      else if (c.nodeType === 1) walk(c);
    });
    el.setAttribute('aria-label', el.textContent.trim()); walk(el); el.classList.add('mo-hl-on');
    return { el, words, p: 0 };
  }).filter(Boolean);
  const visible = new Set();
  const vio = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)); onScroll(); }, { rootMargin: '20% 0px' });
  [...scrubs, ...pars, ...scenes, ...hls].forEach(o => vio.observe(o.el));

  // Uma única função no laço (o Set evita duplicar a cada evento de rolagem)
  const scrollTick = () => {
    const vh = innerHeight; let moving = false;
    scrubs.forEach(o => {
      if (!visible.has(o.el)) return;
      const r = o.el.getBoundingClientRect();
      const raw = clamp((vh - r.top) / (vh + r.height));
      // 'here': o efeito começa da posição em que o elemento está ao carregar (bom para a primeira tela)
      if (!o.r) o.r = [Math.min(raw, 0.95), 1];
      const p = clamp((raw - o.r[0]) / (o.r[1] - o.r[0]));
      o.cur = o.cur === null ? p : lerp(o.cur, p, 0.18);
      if (Math.abs(o.cur - p) > 0.001) moving = true;
      applyScrub(o.el, o.specs, o.cur);
    });
    pars.forEach(o => {
      if (!visible.has(o.el)) return;
      const r = o.el.getBoundingClientRect();
      const target = (r.top + r.height / 2 - vh / 2) * o.f;
      o.y = lerp(o.y, target, 0.14); if (Math.abs(o.y - target) > 0.2) moving = true;
      o.el.style.transform = `translate3d(0, ${o.y.toFixed(2)}px, 0)`;
    });
    hls.forEach(o => {
      if (!visible.has(o.el)) return;
      const r = o.el.getBoundingClientRect();
      // começa quando o topo passa 85% da tela e termina quando o fim chega a 45%
      const p = clamp((vh * .85 - r.top) / Math.max(1, r.height + vh * .4));
      o.p = lerp(o.p, p, 0.2); if (Math.abs(o.p - p) > 0.001) moving = true;
      const n = o.words.length, x = o.p * (n + 2);
      o.words.forEach((w, i) => { w.style.opacity = (0.16 + 0.84 * clamp(x - i)).toFixed(3); });
    });
    scenes.forEach(s => {
      if (!visible.has(s.el)) return;
      const r = s.el.getBoundingClientRect();
      const p = clamp(-r.top / Math.max(1, r.height - vh));
      s.p = REDUCE ? p : lerp(s.p, p, 0.2); if (Math.abs(s.p - p) > 0.0005) moving = true;
      if (s.steps.length) {
        const i = Math.min(s.steps.length - 1, Math.floor(p * s.steps.length));
        if (i !== s.cur) { s.cur = i; s.steps.forEach((st, k) => { st.classList.toggle('is-active', k === i); st.classList.toggle('is-past', k < i); }); s.el.dataset.step = i; }
      }
      if (s.track && !REDUCE) {
        const dist = s.track.scrollWidth - s.track.parentElement.clientWidth;
        s.track.style.transform = `translate3d(${(-dist * s.p).toFixed(1)}px, 0, 0)`;
      }
      s.el.dispatchEvent(new CustomEvent('scene', { detail: s.p }));
    });
    return moving;
  };
  const onScroll = () => tick(scrollTick);
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* ===================== 6. Faixa infinita ligada à rolagem ===================== */
  let lastY = scrollY, vel = 0, dir = 1;
  addEventListener('scroll', () => { const d = scrollY - lastY; lastY = scrollY; vel = clamp(Math.abs(d) / 6, 0, 6); if (Math.abs(d) > 2) dir = d > 0 ? 1 : -1; }, { passive: true });
  $$('[data-marquee]').forEach(m => {
    const track = m.firstElementChild; if (!track || REDUCE) return;
    track.innerHTML += track.innerHTML; // duas cópias para o laço
    $$(':scope > *', track).slice(track.children.length / 2).forEach(c => c.setAttribute('aria-hidden', 'true'));
    let x = 0, on = false; const speed = +m.dataset.marquee || 40;
    new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) tick(run); }).observe(m);
    function run(dt) {
      if (!on) return false;
      vel = lerp(vel, 0, 0.06);
      x -= dt * speed * (1 + vel) * dir;
      const half = track.scrollWidth / 2; if (x <= -half) x += half; if (x > 0) x -= half;
      track.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;
    }
  });

  /* ===================== 7. Cursor: ímã, inclinação e luz ===================== */
  if (FINE && !REDUCE) {
    $$('[data-magnetic]').forEach(el => {
      const f = +el.dataset.magnetic || 0.3, sx = spring(220, 18), sy = spring(220, 18);
      const run = (dt) => { const a = sx.step(dt), b = sy.step(dt); el.style.translate = `${sx.x.toFixed(2)}px ${sy.x.toFixed(2)}px`; return a || b; };
      el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); sx.to = (e.clientX - r.left - r.width / 2) * f; sy.to = (e.clientY - r.top - r.height / 2) * f; tick(run); });
      el.addEventListener('pointerleave', () => { sx.to = 0; sy.to = 0; tick(run); });
    });
    $$('[data-tilt]').forEach(el => {
      const max = +el.dataset.tilt || 8, rx = spring(150, 16), ry = spring(150, 16);
      el.style.transformStyle = 'preserve-3d';
      const run = (dt) => { const a = rx.step(dt), b = ry.step(dt); el.style.transform = `perspective(900px) rotateX(${rx.x.toFixed(2)}deg) rotateY(${ry.x.toFixed(2)}deg)`; return a || b; };
      el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); ry.to = ((e.clientX - r.left) / r.width - 0.5) * 2 * max; rx.to = -((e.clientY - r.top) / r.height - 0.5) * 2 * max; tick(run); });
      el.addEventListener('pointerleave', () => { rx.to = 0; ry.to = 0; tick(run); });
    });
    $$('[data-spotlight]').forEach(el => {
      el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); el.style.setProperty('--mx', (e.clientX - r.left) + 'px'); el.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
    });
  }

  /* ===================== 8. Texto embaralhado ===================== */
  const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+';
  const scramble = (el) => {
    if (REDUCE || el._busy) return; el._busy = true;
    const final = el.dataset.text || (el.dataset.text = el.textContent); const t0 = performance.now(), dur = 520;
    tick(() => {
      const p = clamp((performance.now() - t0) / dur), n = Math.floor(final.length * p);
      el.textContent = final.slice(0, n) + [...final.slice(n)].map(ch => ch === ' ' ? ' ' : GLYPHS[(Math.random() * GLYPHS.length) | 0]).join('');
      if (p >= 1) { el.textContent = final; el._busy = false; return false; }
    });
  };
  once($$('[data-scramble]'), scramble);
  if (FINE) $$('[data-scramble]').forEach(el => el.addEventListener('pointerenter', () => scramble(el)));

  /* API para efeitos próprios da página */
  window.Motion = { tick, spring, once, wave, EASE, REDUCE, FINE, clamp, lerp };
})();
