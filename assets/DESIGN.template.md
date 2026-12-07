---
# DESIGN.md do projeto (formato do Google: github.com/google-labs-code/design.md)
# Troque TODOS os valores de exemplo. Os nomes das cores dizem o PAPEL, não a cor.
# Valide:  npx -y @google/design.md lint DESIGN.md
# Gere o CSS:  npx -y @google/design.md export --format css-vars DESIGN.md > css/tokens.css
version: alpha
name: Exemplo · Direção Noite
description: Exemplo ilustrativo. Uma frase que descreve a direção inteira, como um diretor de arte falaria (luz, tipo, cor e a ideia que amarra tudo).
colors:
  canvas: "#07090D"        # fundo base (85-90% da página)
  canvas-2: "#0B0E14"      # seção alternada, um tom acima
  ink: "#F1ECE2"           # texto principal (nunca branco puro no escuro, nunca preto puro no claro)
  ink-2: "#B9B4A9"         # texto de apoio
  muted: "#7E818A"         # legendas, rótulos
  primary: "#E2B95E"        # a ÚNICA cor de ação: botão cheio, palavra-chave, número
  primary-hover: "#F4D896"
  on-primary: "#15110A"     # texto sobre o botão
  hairline: "#262A31"      # linhas de 1px
typography:
  display:
    fontFamily: Instrument Serif
    fontSize: 110px
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: -0.022em
  headline:
    fontFamily: Instrument Serif
    fontSize: 80px
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: -0.018em
  title:
    fontFamily: Instrument Serif
    fontSize: 40px
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: '"ss01", "cv11"'
  body:
    fontFamily: Inter
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: '"ss01", "cv11"'
  label:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.3
  button:
    fontFamily: Inter
    fontSize: 15.5px
    fontWeight: 600
    lineHeight: 1
rounded:
  sm: 6px
  md: 22px
  full: 999px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 96px
  section: 160px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 0 28px
    height: 54px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  button-ghost:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
  card:
    backgroundColor: "{colors.canvas-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: 32px
  caption:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
  body-secondary:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-2}"
    typography: "{typography.body}"
  rule:
    backgroundColor: "{colors.hairline}"
    textColor: "{colors.ink}"
---

# Exemplo · Direção Noite

<!-- Títulos das seções padrão ficam em inglês (o validador lê). O texto é em português.
     As seções depois de "Do's and Don'ts" são extensões desta skill. -->

## Overview

A ideia em uma frase: **cada janela acesa é uma venda que não escapou.** A página é uma noite na cidade: escura, calma, com um único dourado que acende conforme a oferta avança.

**Ficha da direção** (lida por `scripts/comparar.py`; uma linha por eixo):

- **Luz:** escuro
- **Composição do topo:** objeto central vivo à direita, texto à esquerda
- **Elemento assinatura:** fachada de torres em canvas cujas janelas acendem
- **Imagem:** fotos noturnas reais com a mesma luz azul e dourada
- **Movimento:** luz viva (janelas acendem com a rolagem e com o cursor)
- **Energia:** média (setor imobiliário: impacto contido, espaço vazio intencional)
- **Arranjos:** T2 · M5 · M8 · M2 · M6 · M9 · M10 (`references/composicao.md`)

**Régua** (`references/regua.md`): site atual do cliente, `stripe`, `linear.app` e um site de incorporadora premiado.

**Características-chave:**
- Um dourado só, para ação e destaque; nunca como fundo de seção.
- Títulos em serifa grande com espaçamento negativo; texto em sans neutra.
- Linhas de 1px no lugar de caixas e sombras.

## Colors

- **Canvas** (`{colors.canvas}`): fundo de 85-90% da página. Quase preto e frio, nunca `#000`.
- **Canvas 2** (`{colors.canvas-2}`): seção alternada para dar ritmo.
- **Ink / Ink 2 / Muted:** texto principal, apoio e legenda. Osso quente no lugar de branco puro.
- **Primary** (`{colors.primary}`): **um botão cheio por faixa**, a palavra-chave do título e os números. Nunca em parágrafo nem em fundo grande.
- **Hairline:** separadores de 1px.

## Typography

| Papel | Token | Uso |
|---|---|---|
| Título da página | `{typography.display}` | 1 por página, na primeira tela |
| Título de seção | `{typography.headline}` | abre cada seção |
| Título de item | `{typography.title}` | passos, cartões, perguntas |
| Texto | `{typography.body}` / `{typography.body-lg}` | parágrafos, até 46 caracteres por linha no destaque |
| Rótulo | `{typography.label}` | legendas e etapas, em caixa normal |

Princípios: `text-wrap: balance` nos títulos; números com `tabular-nums`; no celular o display cai para 44-48px.
Substitutas (se a fonte não carregar): título em Georgia, texto em system-ui.

## Layout

- Grade de 12 colunas, conteúdo até 1320px, margem lateral `clamp(20px, 4.2vw, 64px)`.
- Espaço entre seções de 120 a 220px no computador e de 90 a 120px no celular.
- Densidade alterna: uma seção cheia, depois uma frase sozinha com muito ar.

## Elevation & Depth

Sem sombras de caixa. A profundidade vem da luz (brilho dourado atrás do botão, névoa no canvas) e de camadas com desfoque no topo fixo.

## Shapes

- Botões em pílula (`{rounded.full}`), cartões e molduras de foto com 22px (`{rounded.md}`), campos com 6px.
- O mesmo raio em toda a página.

## Components

- **button-primary:** pílula dourada de 54px; no hover clareia e ganha um brilho; ao toque afunda para `scale(.97)`; a seta anda 3px.
- **button-ghost:** contorno de 1px na cor do texto com 18% de opacidade.
- **card:** fundo `canvas-2`, linha de 1px e luz que segue o cursor (só com mouse).

## Do's and Don'ts

**Fazer**
- Um dourado por tela, no lugar que mais importa.
- Foto noturna com a mesma luz em toda a página.

**Não fazer**
- Rótulo em caixa alta espaçada acima de todo título.
- Mais de uma cor de ação. Gradiente roxo ou neon.

## Assinatura

O que as pessoas vão lembrar e onde ela aparece: topo (a cena), meio (a frase que acende) e fim (o rodapé com a marca grande). Só uma por página.

## Movimento

- **Assinatura:** luz viva. Uma só por direção, diferente das outras direções da rodada.
- **Cena ao rolar que conta a oferta:** 6 etapas da jornada; cada uma acende mais janelas.
- **Linha do tempo do topo:** rótulo 0ms → título por linha 0-600ms → texto 520ms → botões 680ms.
- **Curvas e tempos:** `--ease-out` para entradas; 160ms no toque, 220ms em hover, 600 a 900ms em revelação.
- **Menos movimento:** cena estática no estado final; trocas viram esmaecimento.

## Imagem

- Tipo: fotos reais noturnas (escritório, sala de reunião, torres ao entardecer).
- Tratamento: azul profundo e dourado, contraste alto, sem filtros diferentes entre fotos.
- Geometria: molduras 4:3 com 22px de raio; foto de fundo sempre com película **entre** a foto e o texto.
- Pendências: quais fotos são do cliente e quais são provisórias.

## Voz

- Tom: direto, calmo e seguro. Frases curtas, em duas batidas ("Não vendemos marketing. Construímos operações.").
- Ação principal (mesmo texto em toda a página): "Solicitar diagnóstico".

## Responsivo

| Faixa | O que muda |
|---|---|
| ≥ 1024px | menu completo; cena com texto à esquerda e torres à direita |
| 900-1023px | menu recolhe; mesma composição |
| < 900px | torres ao fundo, texto embaixo; legendas acima do texto; botões com 20px de padding |
| < 700px de altura | o texto de apoio do topo some para o botão caber |

Toque: alvos com pelo menos 44px. Hover só com mouse.

## Decisões do cliente

Cada escolha confirmada nas rodadas de feedback, com o motivo (`references/feedback.md` §5). Ex.:

| Rodada | O cliente disse | Decisão |
|---|---|---|
| 1 | "o topo parece vazio" | vídeo do salão ocupa 60% do topo |

## Como evoluir

1. Mude um componente por vez e cite o token (`{colors.primary}`, `{rounded.md}`).
2. Cor nova só com papel novo; nunca uma segunda cor de ação.
3. Depois de editar, rode o validador e gere o `css/tokens.css` de novo.
4. Antes de mudar algo, leia **Decisões do cliente**: não desfaça uma escolha dele sem perguntar.
