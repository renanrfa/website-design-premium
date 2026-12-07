# Design: régua de qualidade e tokens

Os dois modos abaixo são **exemplos testados em produção**, não um molde. Eles mostram o nível de acabamento esperado. A aparência de cada projeto vem da direção criativa (`direcao-criativa.md` + `arquetipos.md`); use estes modos como ponto de partida só quando a direção escolhida pedir algo parecido.

## Modo A: Escuro forte

Para academia, esporte, automotivo, bar, B2B de alto valor, tecnologia. Sensação: energia, noite, palco.

- **Fundo:** quase preto e quente, nunca preto puro (`#151311`), com uma seção alternada um tom acima (`#1E1B18`).
- **Texto:** osso, não branco (`#F3EEE6`); secundário acinzentado (`#A8A096`).
- **Destaque:** a cor da marca, uma só, em versões normal, profunda e clara (ex.: `#B3161C`, `#7E0E13`, `#E0383D`). Ela aparece no botão principal, numa seção inteira de conversão e em detalhes pequenos.
- **Pausa clara:** uma seção em tom de concreto (`#E2DBD0`) para os planos ou preços, que quebra o ritmo escuro.
- **Título:** display condensado em caixa alta e peso alto (ex.: Big Shoulders Display, Anton, Bebas Neue), entrelinha ~0,85.
- **Texto:** grotesca neutra e legível (ex.: Hanken Grotesk, Inter, Geist), 17 px.
- **Imagem:** foto ou vídeo real em tela cheia, com tratamento de cor da marca (duotone ou véu) para tudo parecer uma coisa só.

## Modo B: Claro luminoso

Para saúde, clínica, educação, serviços, finanças pessoais. Sensação: limpo, confiável, moderno.

- **Fundo:** branco azulado (`#F6F9FF`) com manchas de luz suaves (degradês radiais grandes e fixos).
- **Texto:** azul-marinho profundo (`#0A1633`), secundário `#4B5875`.
- **Destaque:** degradê da marca só em duas coisas: a segunda batida do título e o botão principal.
- **Superfícies:** cartões de vidro (branco translúcido, borda branca, sombra longa e azulada). Em listas grandes, use cor sólida translúcida em vez de desfoque em tempo real.
- **Título:** sans geométrica moderna em peso semi-negrito, entrelinha ~1, tracking levemente negativo (ex.: Geist, Inter Display, Manrope).
- **Rótulo pequeno** acima do título (uma palavra, caixa alta, espaçado) é aceito aqui, sempre com uma palavra só.

## Tokens (obrigatórios em qualquer modo)

Defina tudo em `:root` antes do primeiro componente. Mudou ali, muda o site todo.

```css
:root {
  /* Escala de fontes fluida */
  --fs-hero:  clamp(2.6rem, 11.4vw, 6rem);
  --fs-h2:    clamp(2.5rem, 1.5rem + 3vw, 4.25rem);   /* 40 → 68 px */
  --fs-h3:    clamp(1.5rem, 1.15rem + .9vw, 2rem);    /* 24 → 32 px */
  --fs-stat:  clamp(3.75rem, 2.5rem + 3.5vw, 6rem);   /* preço, nota */
  --fs-lead:  clamp(1.0625rem, 1rem + .3vw, 1.25rem); /* 17 → 20 px */
  --fs-body:  1.0625rem;  --fs-sm: .9375rem;  --fs-xs: .8125rem;

  /* Espaçamento em base 8 */
  --sp-1: 4px; --sp-2: 8px; --sp-3: 12px; --sp-4: 16px;
  --sp-5: 24px; --sp-6: 32px; --sp-7: 48px; --sp-8: 64px; --sp-9: 96px;

  /* Raios: poucos e consistentes */
  --r-sm: 12px; --r-md: 20px; --r-lg: 28px; --r-pill: 999px;

  /* Layout */
  --maxw: 1360px;  --gutter: 20px;  /* 32 px no tablet, 56 px no computador */
  --ease: cubic-bezier(.2, .7, .2, 1);
}
```

## Composição

- **Cabeçalho de seção dividido:** título grande à esquerda, frase de apoio curta à direita (no celular, um embaixo do outro).
- **Seção = uma tela.** No computador, `min-height: 100svh` com conteúdo centralizado; no celular, o conteúdo se compacta (abas, carrossel, itens recolhíveis) em vez de crescer.
- **Topo:** título enorme ocupando a largura, apoio + botão embaixo à esquerda, mídia de fundo. Nada de ilustração genérica.
- **Faixa corrida** logo abaixo do topo, com fatos reais (endereço, horário, diferenciais), alternando texto cheio e texto vazado.
- **Ritmo de cores:** escuro → escuro alternado → cor da marca (conversão) → claro (preços) → escuro. Em modo claro: branco → vidro → degradê forte (oferta) → branco.
- **Botões em pílula**, altura mínima 48 px (44 px no menu). Primário cheio; secundário só com contorno ou vidro.
- **Grade de 12 colunas** com respiro lateral generoso; texto corrido no máximo em 34 a 60 caracteres por linha.

## Imagem

- Foto real do cliente vale mais que qualquer banco de imagens. Peça fotos grandes (mín. 2000 px de largura para fundo).
- Trate todas as fotos com a mesma cor (véu, duotone ou degradê) para parecerem de uma sessão só.
- Vídeo vertical do cliente: mostre-o no centro com o mesmo vídeo desfocado ao fundo e "Clique e assista".
- Comprima tudo (WebP/AVIF), declare largura e altura e carregue fora da primeira tela com `loading="lazy"`.

## Detalhes que dão o acabamento

- Status ao vivo útil ("Aberto agora", com bolinha verde) a partir dos horários do `config.js`.
- Mapa carregado só no clique ("Carregar mapa"), com foto da fachada no lugar.
- Botão flutuante de WhatsApp discreto quando o atendimento é por lá.
- Aviso de cookies pequeno, no canto, com "Recusar" e "Aceitar" do mesmo tamanho.
- Ícones finos e do mesmo conjunto; nunca emoji como ícone.
