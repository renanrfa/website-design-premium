/* =====================================================================
   WEBSITE DESIGN PREMIUM · base.js
   Comportamentos comuns: menu, revelação ao rolar, abas, galeria sanfona,
   perguntas (uma aberta por vez), status "Aberto agora", cookies e ano.
   Dados do cliente (links, horários, telefones) ficam em js/config.js.
   ===================================================================== */
(function () {
  const doc = document.documentElement;
  doc.classList.add('js');
  // Segurança: se algo falhar, todo conteúdo aparece em 2,5 s.
  setTimeout(() => doc.classList.add('mo-safe'), 2500);

  const CFG = window.SITE || {};
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- Links e textos vindos do config.js ---------- */
  $$('[data-link]').forEach(a => { const v = CFG.links && CFG.links[a.dataset.link]; if (v) a.href = v; });
  $$('[data-text]').forEach(el => { const v = CFG.textos && CFG.textos[el.dataset.text]; if (v) el.textContent = v; });

  /* ---------- Menu: fundo sólido ao rolar e menu do celular ---------- */
  const header = $('.header');
  const onScroll = () => header && header.classList.toggle('is-solid', scrollY > 24);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const menuBtn = $('.menu-btn');
  if (menuBtn) {
    const toggle = (open) => { doc.classList.toggle('menu-open', open); menuBtn.setAttribute('aria-expanded', open); };
    menuBtn.addEventListener('click', () => toggle(!doc.classList.contains('menu-open')));
    $$('.mobile-nav a').forEach(a => a.addEventListener('click', () => toggle(false)));
    addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });
  }

  /* ---------- Revelação ao rolar ---------- */
  const io = new IntersectionObserver((entries) => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -12% 0px' });
  $$('.reveal, .sec').forEach(el => io.observe(el));

  /* ---------- Abas: [data-tabs] com botões [data-tab] e painéis [data-panel] ---------- */
  $$('[data-tabs]').forEach(box => {
    const btns = $$('[data-tab]', box), panels = $$('[data-panel]', box);
    const show = (id) => {
      btns.forEach(b => b.setAttribute('aria-selected', b.dataset.tab === id));
      panels.forEach(p => { p.hidden = p.dataset.panel !== id; });
    };
    btns.forEach(b => b.addEventListener('click', () => show(b.dataset.tab)));
    show(box.dataset.tabs || (btns[0] && btns[0].dataset.tab));
  });

  /* ---------- Galeria sanfona ---------- */
  $$('.accordion-gallery').forEach(g => {
    const items = $$('.ag-item', g);
    const open = (it) => items.forEach(i => { i.classList.toggle('is-open', i === it); i.setAttribute('aria-expanded', i === it); });
    items.forEach(it => {
      it.addEventListener('click', () => open(it));
      if (matchMedia('(hover: hover) and (pointer: fine)').matches) it.addEventListener('mouseenter', () => open(it));
    });
  });

  /* ---------- Perguntas: uma aberta por vez ---------- */
  $$('.faq-list').forEach(list => {
    const all = $$('details', list);
    all.forEach(d => d.addEventListener('toggle', () => { if (d.open) all.forEach(o => { if (o !== d) o.open = false; }); }));
  });

  /* ---------- Status "Aberto agora" a partir de CFG.horarios ---------- */
  // CFG.horarios = { 0: null, 1: ['08:00','18:00'], ... }  (0 = domingo). Feriados não são detectados.
  const st = $('[data-open-now]');
  if (st && CFG.horarios) {
    const now = new Date(new Date().toLocaleString('en-US', { timeZone: CFG.fuso || 'America/Sao_Paulo' }));
    const h = CFG.horarios[now.getDay()];
    const min = now.getHours() * 60 + now.getMinutes();
    const toMin = (t) => { const [a, b] = t.split(':').map(Number); return a * 60 + b; };
    const open = h && min >= toMin(h[0]) && min < toMin(h[1]);
    st.textContent = open ? `Aberto agora · até ${h[1].replace(':00', 'h')}` : 'Fechado agora';
    st.classList.add(open ? 'is-open' : 'is-closed');
  }

  /* ---------- Cookies: pixels e tags só depois do "Aceitar" ---------- */
  const ck = $('.cookie');
  if (ck) {
    const KEY = 'cookie-consent';
    const saved = localStorage.getItem(KEY);
    const apply = (v) => { if (v === 'all' && typeof CFG.onConsent === 'function') CFG.onConsent(); };
    if (saved) apply(saved);
    else if (matchMedia('(max-width: 767px)').matches) {
      // No celular o aviso cobriria o botão do topo: aparece na primeira rolagem.
      const show = () => { if (scrollY > 120) { ck.hidden = false; removeEventListener('scroll', show); } };
      addEventListener('scroll', show, { passive: true });
    } else ck.hidden = false;
    $$('[data-consent]', ck).forEach(b => b.addEventListener('click', () => {
      localStorage.setItem(KEY, b.dataset.consent); ck.hidden = true; apply(b.dataset.consent);
    }));
    $$('[data-cookie-prefs]').forEach(a => a.addEventListener('click', (e) => { e.preventDefault(); ck.hidden = false; }));
  }

  /* ---------- Ano no rodapé ---------- */
  $$('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
})();
