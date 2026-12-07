# Direção criativa

**O método é fixo; a aparência é sempre nova.** As regras de copy, seções e verificação garantem a qualidade. A direção criativa garante que nenhum site saia parecido com o anterior nem com o modelo inicial.

## Regra de ouro

Antes de escrever CSS, gere **3 ou 4 direções** que discordam entre si, e pelo menos uma deve ser ousada (fora do que o setor costuma fazer). Mostre a primeira tela de cada uma (computador e celular) e deixe o cliente escolher. Uma direção só é aceita se for diferente das outras duas e do modelo inicial em **pelo menos 4 dos 6 eixos**:

| Eixo | Opções (exemplos) |
|---|---|
| Luz | escuro · claro · cor saturada da marca · papel/textura |
| Tipo do título | serifa · grotesca pesada · condensada em caixa alta · expandida · mono técnica |
| Composição do topo | um dos 12 arquétipos de `arquetipos.md` |
| Elemento assinatura | o objeto visual único da página (veja abaixo) |
| Imagem | foto real · recorte P&B · ilustração em linha · só tipografia · interface/objeto em CSS |
| Movimento | uma das 10 assinaturas de `arquetipos.md` (a rolagem preenche, tipografia cinética, impacto, luz viva, trilho horizontal…) |

## Sem referências: do mundo do cliente para a página

1. **Matéria-prima.** Liste 10 coisas concretas do mundo do negócio: objetos, lugares, documentos, gestos, materiais, sons, gírias do setor.
   - Academia: treliça do teto, anilhas, giz, placa de carga, cronômetro.
   - Clínica: papel de exame, ECG, prancheta, pulseira de identificação.
   - Incorporadora: planta baixa, espelho de vendas, fachada à noite, maquete, chave, tapume da obra.
2. **Metáfora.** Escolha 1 item que explique a oferta sem palavras. Ex.: o espelho de vendas (a tabela de unidades de um lançamento) enchendo de vendidas = "vender o prédio inteiro".
3. **Elemento assinatura.** Transforme a metáfora em um objeto da página, feito em HTML/CSS/SVG, que se mexe com propósito. É ele que as pessoas vão lembrar. Só um por página.
4. **Sistema em volta.** Escolha luz, tipo, cor e composição que sirvam ao elemento assinatura, com `arquetipos.md`. O resto da página fica contido para ele brilhar.
5. **Três direções, três metáforas ou três tratamentos.** Varie a metáfora ou, se a metáfora for forte, varie radicalmente o tratamento (técnico claro × cartaz saturado × editorial).

## Com referências: extrair o DNA, não copiar

Se a referência for uma marca conhecida, ela pode já estar na biblioteca (`biblioteca.md`): baixe a ficha com `python3 scripts/referencia.py <marca>` e leia os valores exatos em vez de adivinhar pelo print.

Para cada site ou imagem enviada:

1. Faça prints da primeira tela e de 2 seções (computador e celular).
2. Preencha a ficha de DNA:

| Traço | O que observar |
|---|---|
| Grade | colunas, margens, alinhamento, quanto espaço vazio |
| Tipo | família, peso, tamanho relativo do título, caixa, entrelinha |
| Cor | proporção (ex.: 80% neutro, 15% escuro, 5% destaque) |
| Densidade | muito ar ou muita informação |
| Imagem | tipo e tratamento |
| Assinatura | o elemento que faz o site ser lembrado |
| Movimento | o que se mexe e como |

3. **Pegue no máximo 2 traços de cada referência** e diga quais (ex.: "a proporção de cor da referência 1 e a tipografia expandida da referência 2").
4. Misture com a matéria-prima do cliente. A direção final tem que ser do cliente, não um clone.
5. Nunca copie layout inteiro, textos, imagens, ícones ou marca de terceiros.

Se o cliente mandar referências **e** pedir algo novo, faça 2 direções guiadas pelas referências e 1 livre, para ele comparar.

## Ficha de cada direção (entregue junto com os prints)

Escreva-a como um `DESIGN.md` curto em `direcoes/<letra>/DESIGN.md` (veja `design-md.md`), com a ficha no Overview. Ela deve trazer:

- **Nome** curto e a ideia em 1 frase.
- **Paleta** com 3 a 5 cores e o papel de cada uma (fundo, texto, destaque, apoio).
- **Par tipográfico** (título + texto) e por quê.
- **Arquétipo do topo** e **elemento assinatura**.
- **Ritmo** das seções (ex.: claro → claro → escuro → cor → claro).
- **Assinatura de movimento** (uma só, diferente das outras direções) e a **cena ao rolar** que conta a oferta.
- O que foi tirado de cada referência, se houver.

## Depois da escolha

- A direção vale para a página inteira, não só para o topo: cada seção do catálogo (`secoes.md`) ganha a versão daquela linguagem (ver variações em `arquetipos.md`).
- O modelo inicial (`assets/starter/`) é só a base técnica: tokens, acessibilidade, comportamento. Troque cores, fontes, raios, botões, composição e fundos. Se o resultado puder ser confundido com o modelo, refaça.
- Mantenha a régua de qualidade: tipografia grande e firme, contraste, ar, uma ação principal, copy curta, tudo cabendo na tela.

## Teste de semelhança (antes de mostrar)

Rode `python3 scripts/comparar.py direcoes/*/DESIGN.md <DESIGN.md do projeto anterior>`: ele compara os 6 eixos e reprova o par que diferir em menos de 4. Depois, confira a olho: coloque lado a lado a primeira tela das 3 direções e a do último projeto feito com esta skill. Se duas delas parecem do mesmo site com outra cor, refaça uma delas mudando luz, tipo e composição.
