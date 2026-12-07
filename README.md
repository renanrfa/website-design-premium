# Website Design Premium

Skill para agentes de IA (Claude Code, Claude, Codex e outros compatíveis com Agent Skills) que transforma **qualquer site, rascunho ou ideia** em um site premium de alto nível, com copy de conversão e direção visual de equipe sênior, em HTML, CSS e JavaScript puros.

O método foi extraído de sites reais em produção (uma academia e uma clínica) e testado refazendo um site B2B do zero.

## O que ela faz

1. Lê o site atual (ou a ideia) e lista, em linguagem simples, o que o deixa amador.
2. Monta um briefing de uma tela: oferta, público, ação principal, objeção e provas.
3. Escreve a copy antes do layout, com fórmulas testadas (título em duas batidas, botão que diz o que acontece, perguntas reais).
4. Escolhe a arquitetura de seções.
5. **Cria 3 direções criativas bem diferentes** (luz, tipografia, composição, elemento assinatura, imagem e movimento), do zero a partir do mundo do cliente ou extraindo o DNA das referências enviadas, sem copiar. O cliente escolhe uma. Calibra com o DNA de **121 marcas de ponta** e prova a diferença entre as direções com um **teste objetivo de 6 eixos**.
6. Escreve o **DESIGN.md** do projeto (formato aberto do Google), valida o contraste automaticamente, gera os tokens de CSS e constrói a direção escolhida na página inteira, usando um modelo inicial só como base técnica (tokens, acessibilidade, menu, abas, sanfonas, formulário, cookies).
7. **Dá movimento de verdade**, com um motor de animação próprio e sem dependências: texto cinético, cenas que acontecem ao rolar, trilhos horizontais, contagens, desenhos de linha, ímã, inclinação 3D, luz que segue o cursor e troca de página. Tudo com o acabamento de Emil Kowalski (curvas, toque, interrupção, coreografia, menos movimento) e uma assinatura de movimento diferente por direção.
8. **Acabamento de estúdio.** 12 marcas de profissional de ponta (tipografia afinada, grade exata, imagem dirigida, ritmo, detalhes) e um teste com nota mínima antes de mostrar ao cliente. O site fica com cara de estúdio sem imitar a marca de ninguém.
9. Verifica em 6 tamanhos de tela com um script automático e entrega antes × depois.

## Regras de ouro

- Uma ação principal, com o mesmo texto em toda a página.
- Copy antes do layout.
- Nenhum número, depoimento ou cliente inventado.
- Pelo menos uma seção que trabalha pelo visitante (busca, grade, simulador, autoavaliação).
- O método é fixo; a aparência é sempre nova. Um elemento assinatura por página.
- A marca do cliente manda.
- Movimento conta a história; acabamento de Emil Kowalski em cada detalhe.
- Cada seção cabe em uma tela.

## Estrutura

```
SKILL.md                 fluxo e princípios (o agente lê primeiro)
references/
  copy.md                regras e fórmulas de texto
  direcao-criativa.md    como criar 3 direções, com ou sem referências
  arquetipos.md          12 composições, 10 pares de fontes, 8 estratégias de cor, 12 assinaturas
  design.md              régua de qualidade, tokens e dois modos de exemplo
  secoes.md              catálogo de seções, em ordem
  movimento.md           sistema de movimento: base Emil Kowalski + efeitos para sites
  acabamento.md          as 12 marcas de um site feito por estúdio de ponta + teste do estúdio
  design-md.md           o DESIGN.md do projeto: quando escrever, como escrever bem, validar e exportar
  biblioteca.md          DNA de 121 marcas de ponta por setor + o que elas ensinam em números
  checklist.md           sinais de site amador + checklist de entrega
assets/DESIGN.template.md modelo de DESIGN.md (formato Google, validado) com assinatura, movimento, imagem e voz
assets/motion/           motor de animação (motion.css + motion.js, sem dependências)
assets/starter/          modelo inicial (index.html, css/base.css, css/marca.css, js/base.js, js/config.js)
scripts/checar.py        verificação em 6 tamanhos de tela (Playwright)
scripts/gravar.py        grava a página (topo + rolagem) em vídeo para rever as animações
scripts/comparar.py      teste de semelhança objetivo entre direções (6 eixos)
scripts/referencia.py    baixa a ficha DESIGN.md de uma marca da biblioteca
```

## Instalação

**Claude Code:** copie a pasta para `~/.claude/skills/website-design-premium/` (ou `.claude/skills/` do projeto).

```bash
git clone https://github.com/renanrfa/website-design-premium ~/.claude/skills/website-design-premium
```

Depois peça, por exemplo: *"Refaça o site https://exemplo.com.br usando a skill website-design-premium."*

## Verificação

```bash
uv run --with playwright python scripts/checar.py http://127.0.0.1:8080/ --prints prints/
```

Mede rolagem horizontal, botão principal visível e sem nada por cima na primeira tela, seções maiores que a tela, erros no console, arquivos 404 e imagens quebradas, em 360×740, 375×667, 390×844, 820×1180, 1366×768 e 1440×900.

## Créditos

Os fundamentos de movimento (curvas, durações, interrupção, coreografia, acessibilidade) foram adaptados da filosofia de design engineering de [Emil Kowalski](https://github.com/emilkowalski/skills) (licença MIT) e estendidos para sites de marketing.

A biblioteca de referências (`references/biblioteca.md`) é um índice das fichas do [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) (VoltAgent, licença MIT). As fichas completas não são copiadas para cá; `scripts/referencia.py` as baixa sob demanda. Marcas, nomes e fontes pertencem aos seus donos.

O formato DESIGN.md e o validador são do projeto [design.md](https://github.com/google-labs-code/design.md) (Google, licença Apache 2.0), usado via `npx`.

## Licença

MIT.
