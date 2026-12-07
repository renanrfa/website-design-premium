# Movimento

Um site premium se mexe. Mas cada movimento tem motivo, ritmo e acabamento.
Esta referência junta a disciplina de acabamento de Emil Kowalski (curvas, propriedades, interrupção, coreografia, acessibilidade) com o que ela não cobre: **efeitos de impacto para sites de marketing**, onde a pessoa vê a página uma vez e o movimento faz parte da mensagem.

Use o motor `assets/motion/` (`motion.css` + `motion.js`, sem dependências). Ele aplica as regras abaixo por padrão; você escolhe os efeitos por atributo no HTML.

## 1. Fundamentos (Emil Kowalski, mantidos)

- **Só `transform`, `opacity`, `clip-path`** (e `filter: blur` leve, até 12 px). Nunca animar `width`, `height`, `top`, `margin`.
- **Curvas fortes, nunca as do navegador:**
  - `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` para entradas e saídas.
  - `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` para movimento na tela e desenho.
  - Nunca `ease-in` em interface.
- **Nada nasce do nada:** começa de `scale(.94)` + `opacity: 0`, nunca `scale(0)`.
- **Toque responde em 100–160 ms** (`scale(.97)` no `:active`). Hover e abas: 150–250 ms.
- **Transição, não keyframe, no que pode ser repetido rápido** (abas, hover, sanfona): transição retoma de onde está; keyframe recomeça do zero.
- **Mola no que segue o cursor** (ímã, inclinação): carrega a velocidade quando interrompida e parece físico.
- **Hover só com mouse:** `@media (hover: hover) and (pointer: fine)`.
- **Menos movimento ≠ nenhum:** com `prefers-reduced-motion`, troque deslocamentos por fade curto e mantenha o que explica.
- **Desfoque mascara trocas imperfeitas:** 2 a 8 px durante uma troca de conteúdo junta os dois estados em um.

## 2. Coreografia (Emil, mantida)

Para todo momento com várias peças (o topo, a troca de um passo), escreva a linha do tempo antes do código:

| Peça | Papel | Começa | Duração | Movimento |
|---|---|---|---|---|
| Título | Protagonista | 0 ms | 900 ms | palavras sobem de dentro da máscara |
| Apoio | Coadjuvante | 250 ms | 700 ms | sobe 12 px com fade |
| Botões | Coadjuvante | 380 ms | 600 ms | fade + 8 px |
| Elemento assinatura | Protagonista 2 | 500 ms | 1,5–3 s | o efeito próprio da direção |
| Fundo | Estático | — | — | — |

- Um protagonista por momento. Se dois querem ser, a página tem problema de hierarquia.
- **Atrasos desiguais** (onda): os intervalos encolhem ao longo do grupo. Atraso igual parece metrônomo. O motor faz isso com `wave(i)`.
- Uma entrada por bloco: se o cartão entra, o conteúdo dele já está lá.
- Nada bloqueia o clique: o botão pode ser clicado mesmo durante a entrada.

## 3. O que mudou para sites (melhorias sobre o Emil)

A regra do Emil "não anime o que se vê muitas vezes" continua valendo para interface. Em site de marketing, **a primeira visita é o momento raro**, e aí está o orçamento de encantamento:

| Onde | Orçamento |
|---|---|
| Primeira tela | 1 entrada coreografada (até ~1,2 s no total) + o elemento assinatura |
| Rolagem | revelações em todas as seções + **1 a 2 cenas** de impacto (cena presa, trilho horizontal, scrub) |
| Interação | ímã ou inclinação em no máximo 2 tipos de elemento; resposta de toque em todos os botões |
| Repetição | menu, abas, perguntas e formulário: rápidos e discretos (150–250 ms), sem encenação |

Regras novas:

- **Assinatura de movimento por direção.** Cada direção criativa tem um movimento que é dela (o carimbo que bate, o funil que encolhe ao rolar, o espelho que enche, as janelas que acendem). Duas direções não podem ter a mesma assinatura.
- **Movimento conta a história.** O efeito de impacto explica a oferta (ex.: rolar = unidades sendo vendidas). Efeito que não explica nada é decoração; corte primeiro.
- **A rolagem é do visitante.** Cena presa sim; sequestrar a rolagem (rolagem "suave" artificial, travar a página) não.
- **Celular é primeira classe.** Toda cena funciona com o dedo: sem ímã nem inclinação, mas com scrub, cenas e revelações. Cenas presas ficam mais curtas (até ~250 svh).
- **Orçamento de desempenho:** até 3 efeitos ligados à rolagem por tela; laço de animação único que para quando nada se mexe e quando sai da tela; nada de biblioteca pesada para o que o CSS e o motor fazem.
- **Grave e reveja.** Grave a página (topo + rolagem) com `scripts/gravar.py` e assista em câmera lenta antes de entregar. Uma onda e uma fila parecem iguais na cabeça e diferentes na gravação.

### Trocas de imagem no celular (aprendido na prática)

No celular, o que parece natural é o que o dedo já conhece. Cortina presa à rolagem, vídeo que encolhe da tela cheia até uma janela e troca de enquadramento no meio do caminho parecem artificiais no toque.

- **Troca de imagens = deslize nativo.** Galeria com `overflow-x: auto` + `scroll-snap-type: x mandatory`, uma imagem por vez (≈ 86% da largura, a próxima aparecendo na borda), indicador de posição. O dedo manda; nada de JS para arrastar.
- **Troca automática = esmaecimento** de 400 a 600 ms entre mídias do **mesmo enquadramento** (mesma proporção e posição). Nunca recorte animado entre vídeos diferentes.
- **Elemento que muda de tamanho** (tela cheia → janela) só se a mídia mantiver o mesmo corte durante todo o caminho (anime `clip-path` sobre a **mesma** mídia, nunca troque de elemento no meio).
- **Pré-carregue antes de mostrar.** Vídeo ou imagem só aparece depois de pronta (`canplay`/`decode()`); até lá fica a capa no mesmo enquadramento. Nunca pisca capa → vídeo.
- **Cena presa no celular** só para texto e números; para mídia, prefira a galeria com deslize.
- **Assista à gravação do celular inteira em velocidade normal** (`scripts/gravar.py --celular`), não só a quadros soltos. Pulos, piscadas e cortes estranhos só aparecem no movimento.

## 4. Catálogo de efeitos (motor `assets/motion/`)

| Efeito | Atributo | Bom para | Cuidado |
|---|---|---|---|
| Título por palavras saindo da máscara | `data-split="words"` | quase todo topo | já é o padrão; troque em direções ousadas |
| Letras que batem com passada | `data-split="chars" data-anim="slam"` | cartaz, esporte, evento | só em títulos curtos |
| Linhas que sobem em sequência | `data-split="lines"` | editorial, luxo | precisa de fonte carregada antes |
| Palavras saindo do desfoque | `data-anim="blur"` | saúde, tecnologia, calma | não em títulos enormes |
| Cortina na imagem | `data-reveal="curtain"` | fotos grandes | uma por seção |
| Recorte lateral | `data-reveal="clip-left"` | faixas, cartões | — |
| Onda em grupo | `data-stagger` + `data-reveal` | listas, cartões | até ~8 itens |
| Profundidade | `data-parallax="-0.12"` | fotos, camadas, letras gigantes | fator entre -0,3 e 0,3 |
| Scrub | `data-scrub="scale 1 .7; blur 0 6"` | encolher, girar, apagar ao rolar | só transform, opacity e blur |
| Cena presa com passos | `data-scene` + `data-step` | contar um processo | 3 a 6 passos |
| Trilho horizontal | `data-scene` + `data-hscroll` | portfólio, etapas, produtos | indicar que rola de lado |
| Contagem | `data-count` | **só números reais** | nunca inventar número |
| Desenho de linha | `data-draw` | plantas, mapas, diagramas, assinaturas | traço único e limpo |
| Faixa que reage à rolagem | `data-marquee` | fatos curtos | uma por página |
| Ímã | `data-magnetic` | botão principal | só mouse |
| Inclinação 3D | `data-tilt` | cartões, produto | máx. 8°, só mouse |
| Luz que segue o cursor | `data-spotlight` | fundos escuros, grades | sutil |
| Texto embaralhado | `data-scramble` | rótulos técnicos, menu | nunca em texto longo |
| Troca de página | `@view-transition` | sites com várias páginas | já incluso no CSS |
| Efeito próprio | `Motion.tick`, `Motion.spring`, evento `scene` | o elemento assinatura | seguir as mesmas regras |

## 5. Antes de entregar

- [ ] Linha do tempo do topo escrita; um protagonista.
- [ ] Assinatura de movimento diferente das outras direções.
- [ ] Nenhum `transition: all`, `ease-in`, `scale(0)` ou propriedade de layout animada.
- [ ] Hover atrás de `(hover: hover) and (pointer: fine)`; botões com `:active`.
- [ ] `prefers-reduced-motion` testado: tudo aparece, nada desliza.
- [ ] Sem JavaScript, o conteúdo aparece (o motor só esconde com `.mo`).
- [ ] Gravação revista em câmera lenta (`scripts/gravar.py`).
- [ ] Rolagem fluida no celular (sem pulos, sem travar).
- [ ] Trocas de mídia no celular por deslize nativo ou esmaecimento; nenhuma mídia pisca ao entrar (pré-carregada).
- [ ] Gravação do celular assistida inteira em velocidade normal.

## Efeitos de acabamento (novos)

| Efeito | Atributo | Quando usar |
|---|---|---|
| Frase que acende palavra por palavra ao rolar | `data-highlight` | uma frase-manifesto por página, em tamanho grande |
| Imagem que abre até a largura total | `data-scrub="clipx 13 0; clipy 6 0"` + `data-scrub-range="0 .55"` (e `scale 1.14 1` na imagem de dentro) | a imagem mais importante da página, uma vez |
| Topo sólido com desfoque + barra de progresso | receita em `acabamento.md` | páginas longas |
| Trilho de etapas clicável sincronizado com a cena | evento `scene` → `--fill` em cada etapa | cenas com 4 ou mais etapas |
