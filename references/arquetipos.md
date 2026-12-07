# Arquétipos

Biblioteca para montar direções diferentes. Combine 1 item de cada lista; não repita a combinação do projeto anterior. Para ver como marcas de ponta resolvem cada eixo (fonte, peso, tamanho, raio, cor), use `biblioteca.md`.

## 12 composições de topo

1. **Título gigante sobre foto** – título ocupando a largura, apoio e botão embaixo à esquerda, foto de fundo com véu.
2. **Pôster saturado** – fundo inteiro na cor da marca, título em caixa alta enorme, uma foto recortada (P&B) invadindo o título.
3. **Tela dividida** – metade texto, metade objeto (foto, interface em CSS, ilustração); a divisão pode ser assimétrica (5/7).
4. **Objeto central** – um elemento assinatura grande no centro (maquete, produto, diagrama vivo) e o texto em volta.
5. **Tipografia pura** – sem imagem; o título é o desenho (palavras empilhadas em tamanhos diferentes, recortes, sublinhados).
6. **Editorial de revista** – título em serifa grande, colunas, fio fino, legenda, número de página, foto em proporção de revista.
7. **Ficha técnica** – fundo de papel, grade fina, anotações em fonte mono, cotas e medidas, desenho em linha.
8. **Moldura/janela** – a imagem aparece dentro de uma forma (arco, janela, letra, recorte) sobre fundo liso.
9. **Mosaico** – 3 a 5 blocos de tamanhos diferentes (foto, número real, frase, botão), estilo bento, sem bordas iguais.
10. **Vídeo em tela cheia** – vídeo real do lugar com título mínimo e botão; só com vídeo bom.
11. **Interface viva** – a primeira tela já é a ferramenta (busca, simulador, agenda), com título curto acima.
12. **Rolagem narrativa** – o topo é a primeira cena de uma sequência que se monta ao rolar (usar com moderação e sem sequestrar a rolagem).

## 10 pares tipográficos (Google Fonts)

| Tom | Título | Texto |
|---|---|---|
| Força, esporte | Big Shoulders Display 800 | Hanken Grotesk |
| Cartaz, impacto | Anton | Inter |
| Moderno, preciso | Inter Tight 700–800 | Inter |
| Técnico, engenharia | IBM Plex Sans Condensed 600 | IBM Plex Mono / IBM Plex Sans |
| Editorial, autoridade | Newsreader / Fraunces 500 | Instrument Sans |
| Luxo discreto | Cormorant Garamond 500 | Manrope |
| Tecnologia, amplo | Archivo (largura 125) 700 | Archivo |
| Limpo, saúde | Geist 600 | Geist |
| Jovem, gráfico | Bricolage Grotesque 700 | Bricolage Grotesque |
| Artesanal, comida | DM Serif Display | DM Sans |

Evite usar sempre os mesmos: escolha pelo tom do negócio e pela composição.

## 8 estratégias de cor

1. **Escuro + 1 destaque** (90/8/2).
2. **Claro + 1 destaque** (85/12/3).
3. **Marca saturada como fundo** com texto preto ou branco.
4. **Papel quente + tinta** (creme, grafite, uma cor de carimbo).
5. **Monocromático** (5 tons de uma só cor).
6. **Duotone** em todas as fotos (escuro da marca + claro da marca).
7. **Preto e branco + 1 cor só no elemento assinatura.**
8. **Degradê luminoso** suave no fundo, cor sólida nos botões.

Confira o contraste (4,5:1 em texto; 3:1 em título grande).

## 12 elementos assinatura (exemplos para adaptar)

- Linha do mundo do cliente que estrutura a página (treliça, trilho, fio de ECG).
- Vídeo dentro das letras da marca.
- Tabela do setor que se preenche (espelho de vendas, grade de aulas, cardápio do dia).
- Desenho técnico que se desenha ao entrar (planta, fachada, peça).
- Funil tipográfico (palavras diminuindo até a palavra-objetivo).
- Contador ou relógio real (horário de funcionamento, próxima turma).
- Mapa/bairro desenhado em linha com o endereço.
- Foto em forma de arco ou janela que abre ao rolar.
- Objeto em CSS que responde ao mouse/toque (cartão, ficha, chave).
- Faixa corrida de fatos reais em tipografia vazada.
- Selo ou carimbo que "bate" na página ao chegar na oferta.
- Antes × depois arrastável.

## 10 assinaturas de movimento (uma por direção, nunca repetir na mesma rodada)

| Assinatura | Como (motor `assets/motion/`) | Combina com |
|---|---|---|
| **A rolagem preenche** (tabela, mapa, prédio que enche) | `data-scene` + evento `scene` | ficha técnica, B2B, imobiliário |
| **Tipografia cinética** (letras caem, funil encolhe) | `data-split="chars" data-anim="slam"` + `data-scrub` | tipografia pura, suíço |
| **Impacto** (carimbo bate, página treme uma vez) | classe com keyframe + `--ease-slam` | cartaz, evento, varejo |
| **Luz viva** (janelas, estrelas, pontos que acendem) | canvas + `Motion.tick` + cursor | noite, luxo, tecnologia |
| **Trilho horizontal** (etapas ou produtos correm de lado) | `data-scene` + `data-hscroll` | portfólio, processo |
| **Desenho de linha** (planta, mapa, assinatura) | `data-draw` | arquitetura, engenharia, saúde |
| **Cortina e profundidade** (fotos abrem e flutuam) | `data-reveal="curtain"` + `data-parallax` | moda, gastronomia, turismo |
| **Linhas opostas** (frases correm em sentidos contrários) | `data-scrub="x 6% -22%"` | cartaz, editorial |
| **Pensamento** (frases trocam com desfoque) | passos com `filter: blur` | serifa, luxo, saúde |
| **Objeto que responde** (cartão inclina, botão atrai) | `data-tilt`, `data-magnetic`, `data-spotlight` | produto, tecnologia |

## Variações por seção (para não repetir sempre o mesmo desenho)

| Seção | Variação 1 | Variação 2 | Variação 3 |
|---|---|---|---|
| Ferramenta | abas por dia | busca com resultado na hora | autoavaliação com gráfico |
| Como funciona | galeria sanfona com fotos | linha do tempo horizontal | lista tipográfica numerada gigante |
| Prova social | nota gigante + carrossel | parede de citações em colunas | 1 caso real em formato de revista |
| Conversão | cartão com 3 passos na cor da marca | formulário em tela dividida | uma frase gigante + botão único |
| Preços | cartões lado a lado | tabela comparativa | abas por perfil |
| Perguntas | título à esquerda, sanfona à direita | 2 colunas de perguntas abertas | busca nas perguntas |
| Rodapé | linha mínima | nome da marca gigante | cartão de contato com horário vivo |
