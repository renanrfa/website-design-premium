---
name: website-design-premium
description: Transforma qualquer site, rascunho ou ideia em um site premium de alto nível (HTML, CSS e JS puros), com copy de conversão, direção visual forte e acabamento de equipe sênior. Use quando pedirem para criar, refazer, redesenhar ou "deixar premium/bonito/profissional" um site institucional ou landing page, ou para avaliar por que um site parece amador ou "feito por IA".
---

# Website Design Premium

Método extraído de sites reais que convertem e foram aprovados pelo dono, não de tendências.
O resultado precisa parecer feito por uma equipe sênior: uma ação clara, títulos fortes, informação útil na própria página e nenhum enfeite sem função.

## Princípios (não negociáveis)

1. **Uma ação principal por página.** Tudo leva a ela (agendar, pedir diagnóstico, comprar). Ela aparece no topo, no meio e no fim com o **mesmo texto**.
2. **Copy antes do layout.** Escreva a página inteira em texto antes de qualquer CSS. Se o texto não convence sozinho, o design não salva.
3. **Fatos, nunca invenção.** Preços, números, depoimentos, clientes e prazos só entram se vierem da fonte. Sem prova real, deixe o espaço marcado como pendência; não invente.
4. **A página trabalha pelo visitante.** Pelo menos uma seção é uma ferramenta: busca, filtro, simulador, grade de horários, autoavaliação. É isso que separa o site premium do folheto.
5. **A marca manda.** Use as cores, o logo e o tom do cliente. A skill entrega o método; a identidade é dele.
6. **Ousadia em um lugar só.** Um elemento marcante (o título gigante, a foto de fundo, a ferramenta) e o resto contido.
7. **Cada seção cabe em uma tela** no computador e no celular, sem rolar para ver a informação inteira.

## Fluxo

Siga na ordem. Cada etapa tem uma referência; leia-a quando chegar nela.

1. **Coletar.** Se houver site, extraia o texto inteiro, links, imagens (com resolução), fontes e cores. Se for ideia, pergunte só o essencial: o que vende, para quem, qual a ação e que provas existem.
2. **Diagnosticar.** Liste em linguagem simples o que deixa o original fraco. Use a lista de sinais de site amador em `references/checklist.md`.
3. **Briefing de uma tela.** Preencha: oferta, público, ação principal, objeção principal, provas disponíveis, ferramenta útil possível, tom de voz. Sem isso, não siga.
4. **Copy.** Escreva todos os textos com as fórmulas de `references/copy.md`. Corte jargão, siglas e marcas registradas do título.
5. **Arquitetura.** Monte a sequência de seções com `references/secoes.md`. Normalmente 6 a 9 seções; nunca repita a mesma seção com outro nome.
6. **Direção visual.** Escolha um dos dois modos de `references/design.md` (Escuro forte ou Claro luminoso) e ajuste às cores da marca. Defina tokens antes do primeiro componente.
7. **Construir.** Parta de `assets/starter/` (HTML, CSS e JS puros, comentados). Textos variáveis (preço, telefone, links, horários) ficam em um só lugar no JS de configuração.
8. **Movimento por último.** Aplique só o que está em `references/movimento.md`. Movimento acompanha a leitura; não decora.
9. **Verificar.** Rode `scripts/checar.py <url>`: 6 tamanhos, rolagem horizontal, botão principal visível na primeira tela, seções que cabem na tela, erros no console e imagens quebradas. Depois faça a autocrítica com `references/checklist.md`.
10. **Entregar.** Mostre antes × depois lado a lado, a lista do que mudou, o que é pendência do cliente (provas, fotos, dados) e o que não foi testado.

## Saída esperada

- Pasta do site pronta: `index.html`, `css/`, `js/` (com `config.js`), `img/`, `politica-de-privacidade.html`, `robots.txt`, `sitemap.xml`, `llms.txt`.
- Relatório curto: diagnóstico do original, decisões de copy e design, pendências e resultado da verificação.

## O que não fazer

- Não troque a identidade do cliente por uma estética da moda.
- Não use rótulo cheio de siglas e separadores ("ANÁLISE | CRM | LEADS"), numeração "01 / 02" decorativa, seta em todo botão, cartões idênticos em grade, ícones genéricos, gradiente sem função ou texto com "®" no título.
- Não crie mais de uma ação concorrendo no topo (no máximo uma primária e uma secundária discreta).
- Não publique nada no site do cliente sem aprovação.
