---
name: website-design-premium
description: Cria do zero ou transforma qualquer site, rascunho ou ideia em um site premium de alto nível (HTML, CSS e JS puros), com direção criativa própria a cada projeto (com ou sem referências enviadas), copy de conversão e acabamento de equipe sênior. Inclui motor de animação próprio (cenas ao rolar, texto cinético, efeitos de cursor) e um teste de acabamento de estúdio. Trabalha em 3 tempos: briefing com perguntas que um leigo entende, primeira versão completa e rodadas de ajuste com feedback guiado (ensina o cliente a dizer onde, o que sente e o que esperava) que viram decisões registradas. Use quando pedirem para criar, refazer, redesenhar ou "deixar premium/bonito/profissional/com animação" um site institucional ou landing page, ou para avaliar por que um site parece amador ou "feito por IA".
---

# Website Design Premium

Método extraído de sites reais que convertem e foram aprovados pelo dono, não de tendências.
O resultado precisa parecer feito por uma equipe sênior: uma ação clara, títulos fortes, informação útil na própria página e nenhum enfeite sem função.

**Três tempos: perguntar → mostrar → ajustar.** Briefing em linguagem simples, primeira versão completa e rodadas de feedback guiado até o cliente aprovar. A IA garante o que dá para medir; o gosto final é do cliente (ou do profissional que ele indicar).

**O método é fixo; a aparência é sempre nova.** Copy, seções e verificação garantem a qualidade. A direção criativa garante que cada site tenha uma cara própria e nunca repita o anterior nem o modelo inicial.

## Princípios (não negociáveis)

1. **Uma ação principal por página.** Tudo leva a ela (agendar, pedir diagnóstico, comprar). Ela aparece no topo, no meio e no fim com o **mesmo texto**.
2. **Copy antes do layout.** Escreva a página inteira em texto antes de qualquer CSS. Se o texto não convence sozinho, o design não salva.
3. **Fatos, nunca invenção.** Preços, números, depoimentos, clientes e prazos só entram se vierem da fonte. Sem prova real, deixe o espaço marcado como pendência; não invente.
4. **A página trabalha pelo visitante.** Pelo menos uma seção é uma ferramenta: busca, filtro, simulador, grade de horários, autoavaliação. É isso que separa o site premium do folheto.
5. **A marca manda.** Use as cores, o logo e o tom do cliente. A skill entrega o método; a identidade é dele.
6. **Um elemento assinatura por página.** Um objeto visual único, vindo do mundo do cliente (a treliça do teto, o espelho de vendas, o papel do exame), que as pessoas lembram. O resto contido para ele brilhar.
7. **Cada seção cabe em uma tela** no computador e no celular, sem rolar para ver a informação inteira. Exceção: a cena presa (`data-scene`), em que a rolagem troca o conteúdo dentro de uma tela fixa; cada passo dela também cabe na tela.
8. **Acabamento de estúdio.** Quem abre o site deve pensar "foi feito por um estúdio de ponta", no estilo próprio do cliente, nunca imitando a marca de outro. As 12 marcas e o teste do estúdio estão em `references/acabamento.md`.
9. **Energia do setor antes da estética.** O tom (energia, contraste, peso do título, ritmo do movimento) sai do setor e da marca (`references/composicao.md`), nunca do gosto padrão do designer. Academia pede impacto; clínica pede calma.
10. **Composição com medidas, não no improviso.** Topo com mídia em pelo menos 50% da tela no computador (40% no celular), arranjos da lista provada, nenhuma coluna vazia, nenhum par de seções seguidas com o mesmo arranjo, nunca mídia ampliada além da resolução (`references/composicao.md`).
11. **Filtro técnico antes, gosto do cliente depois.** A primeira versão só sai depois de 3 rodadas internas, um revisor de fora e a régua (`references/regua.md`), que tiram defeitos mensuráveis. Mas nenhuma nota de IA prova que ficou bonito: quem aprova é o cliente, com feedback guiado (`references/feedback.md`).
12. **Pergunte como gente, ouça como diretor.** Briefing sem jargão, com opções e exemplos (`references/briefing.md`). Feedback sempre com lugar, sensação e expectativa; cada decisão do cliente fica registrada no `DESIGN.md` e não é desfeita sem perguntar.

## Fluxo

Siga na ordem. Cada etapa tem uma referência; leia-a quando chegar nela.

1. **Coletar.** Se houver site, extraia o texto inteiro, links, imagens (com resolução), fontes e cores. Procure também redes sociais e Google (avaliações, fotos, horários). O que dá para descobrir não vira pergunta.
2. **Diagnosticar.** Liste em linguagem simples o que deixa o original fraco. Use a lista de sinais de site amador em `references/checklist.md`.
3. **Briefing em linguagem de gente.** Faça as perguntas de `references/briefing.md` em blocos de 3 a 4, com opções e exemplos, sem termos técnicos (pule as que a coleta já respondeu). Peça os arquivos originais de fotos e vídeos. Feche com o resumo "O que entendi" para o cliente confirmar e preencha a ficha: oferta, público, ação principal, objeção, provas, ferramenta útil, tom e energia. Sem a confirmação, não siga.
4. **Copy.** Escreva todos os textos com as fórmulas de `references/copy.md`. Corte jargão, siglas e marcas registradas do título.
5. **Arquitetura e régua.** Monte a sequência de seções com `references/secoes.md` e escolha um arranjo provado para cada uma em `references/composicao.md` (ex.: `T1 · M1 · M8 · M4 · M6 · M9 · M10`). Normalmente 6 a 9 seções; nunca repita a mesma seção com outro nome nem o mesmo arranjo em seções seguidas. Defina a energia do setor e monte a régua (4 sites de comparação, incluindo o site atual do cliente) com `references/regua.md`.
6. **Direção criativa (3 direções).** Siga `references/direcao-criativa.md`: sem referências, parta da matéria-prima do negócio e da biblioteca de `references/arquetipos.md`; com referências, extraia o DNA (máx. 2 traços de cada) sem copiar. Para calibrar, consulte as 121 marcas de `references/biblioteca.md`. Escreva um `DESIGN.md` curto por direção e rode `scripts/comparar.py` (teste de semelhança objetivo, veja `references/design-md.md`). Construa a primeira tela de cada direção (computador e celular), com a assinatura de movimento de cada uma; anime a página inteira só da escolhida. **Deixe o cliente escolher**, explicando cada direção em uma frase sem jargão ("escura e forte, como vestiário de time"). Se ele quiser pular, escolha você e diga por quê.
7. **Construir a direção escolhida na página inteira.** Primeiro escreva o `DESIGN.md` completo na raiz do site (modelo em `assets/DESIGN.template.md`), valide com `npx -y @google/design.md lint DESIGN.md` e gere `css/tokens.css` com o `export`; o CSS usa só esses tokens. Use `assets/starter/` só como base técnica (tokens, acessibilidade, comportamentos) e troque cores, fontes, raios, botões, fundos e composição. `references/design.md` traz os tokens e dois modos de exemplo; não são os únicos. Textos variáveis (preço, telefone, links, horários) ficam em um só lugar no JS de configuração.
8. **Movimento.** Copie `assets/motion/` para a pasta do site (`motion/`) e siga `references/movimento.md`: linha do tempo do topo, assinatura de movimento da direção, cenas ao rolar e acabamento (curvas, toque, hover só com mouse, menos movimento). Grave com `scripts/gravar.py` e reveja em câmera lenta.
9. **Três rodadas internas (filtro técnico).** Composição → movimento e celular → acabamento (`references/regua.md` §5). Cada rodada termina com prints, `scripts/regua.py` lado a lado, nota honesta (ganha/empata/perde) e um revisor de fora com contexto limpo. Perdeu em Impacto, Composição ou Energia? Volte para a composição. Rode `scripts/checar.py <url>`: 6 tamanhos, rolagem horizontal, botão principal visível na primeira tela, seções que cabem na tela, mídia ampliada além da resolução, área da mídia na primeira tela, erros no console e imagens quebradas. Rode também o `lint` do `DESIGN.md` (0 erros, 0 avisos de contraste) e confira se ele descreve o que está no ar. Depois faça a autocrítica com `references/checklist.md` e o **teste do estúdio** de `references/acabamento.md` (todas as notas ≥ 4 antes de mostrar). Use régua e revisor para achar defeitos, não para declarar que ficou bonito.
10. **Primeira versão + feedback guiado.** Mande a prévia, vídeos curtos (computador e celular), prints por seção e 3 linhas explicando a ideia do visual. Junte a mensagem pronta de `references/feedback.md` §2 (primeira impressão em uma palavra; seção por seção: fica, muda ou sai, com onde, o que sente e o que esperava; o que mais incomoda e o que mais gostou). Nunca pergunte só "gostou?".
11. **Rodadas de ajuste.** Junte todos os comentários, traduza cada um em "disse → quis dizer → vou mudar" (`references/feedback.md` §4) e confirme quando houver dúvida. "Não parece eu" volta para a direção, não para o detalhe. Aplique, rode de novo `scripts/checar.py`, mostre antes × depois da mesma área e registre cada decisão em **Decisões do cliente** no `DESIGN.md`. Repita até aprovar; se passar de 3 rodadas sem convergir, volte ao briefing.
12. **Entregar e aprender.** Mostre antes × depois, a lista do que mudou, as decisões do cliente, o que é pendência dele (provas, fotos, dados) e o que não foi testado. Se um feedback vale para qualquer site, proponha virar regra da skill (em `composicao.md` ou `acabamento.md`), com o porquê.

## Saída esperada

- Pasta do site pronta: `DESIGN.md` (sistema de design validado), `index.html`, `css/tokens.css`, `css/`, `js/` (com `config.js`), `img/`, `politica-de-privacidade.html`, `robots.txt`, `sitemap.xml`, `llms.txt`.
- Briefing confirmado (resumo "O que entendi").
- Primeira versão com a mensagem de feedback guiado; depois, uma prévia por rodada com antes × depois.
- `DESIGN.md` com **Decisões do cliente** preenchidas.
- Relatório curto: diagnóstico do original, decisões de copy e design, pendências e resultado da verificação.

## O que não fazer

- Não troque a identidade do cliente por uma estética da moda.
- Não entregue o modelo inicial com outra cor: se o resultado puder ser confundido com ele ou com o projeto anterior, refaça a direção.
- Não pule a etapa das 3 direções em site novo ou redesenho; só pule quando o cliente pedir para manter o visual atual.
- Não use rótulo cheio de siglas e separadores ("ANÁLISE | CRM | LEADS"), numeração "01 / 02" só decorativa (numerar passos de um processo real é permitido), seta em todo botão, cartões idênticos em grade, ícones genéricos, gradiente sem função ou texto com "®" no título.
- Não crie mais de uma ação concorrendo no topo (no máximo uma primária e uma secundária discreta).
- Não publique nada no site do cliente sem aprovação.
- Não caia no tom padrão ("escuro, contido, elegante") quando o setor pede energia.
- Não use vídeo de rede social ampliado (baixa resolução, legenda gravada); peça o original ou mude o arranjo.
- Não use cortina ou recorte presos à rolagem para trocar mídias no celular; use deslize nativo ou esmaecimento.
- Não diga "ficou melhor que o atual": mostre a régua e deixe o cliente julgar. Nota de IA revisora não é aprovação.
- Não faça perguntas com jargão (paleta, tipografia, hero, CTA) nem um formulário longo de uma vez.
- Não aceite feedback vago sem perguntar de volta onde, o que sente e o que esperava.
- Não desfaça uma decisão registrada do cliente sem perguntar.
