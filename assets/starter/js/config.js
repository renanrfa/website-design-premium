/* =====================================================================
   CONFIGURAÇÃO DO SITE
   Tudo o que muda com frequência fica aqui. O HTML usa:
   - data-link="chave"  → o href vem de SITE.links.chave
   - data-text="chave"  → o texto vem de SITE.textos.chave
   ===================================================================== */
window.SITE = {
  links: {
    acao: '',       // [link da ação principal: agenda, cadastro, checkout]
    area: '',       // [área do cliente]
    whatsapp: '',   // ex.: 'https://wa.me/5500000000000?text=Olá'
  },
  textos: {},
  fuso: 'America/Sao_Paulo',
  // Horários para o selo "Aberto agora" (0 = domingo). null = fechado.
  horarios: { 0: null, 1: ['08:00', '18:00'], 2: ['08:00', '18:00'], 3: ['08:00', '18:00'], 4: ['08:00', '18:00'], 5: ['08:00', '18:00'], 6: null },
  // Pixels e tags (Meta, Google) entram aqui: só rodam depois do "Aceitar".
  onConsent() {},
};
