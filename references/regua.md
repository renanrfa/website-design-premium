# A régua: o filtro antes de mostrar

O teste do estúdio (`acabamento.md`) mede o site contra ele mesmo. A régua mede contra os melhores sites do mesmo tom e contra o site atual do cliente. Ela é um **filtro**, não o juiz: tira os defeitos que dá para ver sem gosto pessoal (mídia pequena, buraco, título fraco, celular quebrado) antes da primeira versão chegar ao cliente. Quem decide se ficou bonito é o cliente ou o profissional que ele indicar (`feedback.md`). Uma IA revisora tende a gostar do que outra IA fez; não use a nota dela como prova de qualidade.

Funciona com ou sem referências do cliente: as marcas de comparação vêm da `biblioteca.md` e do próprio setor.

## 1. Montar a régua (uma vez por projeto, antes do código)

Escolha 4 páginas para comparar:
1. **O site atual do cliente**, se existir. Ele é o mínimo: o novo precisa ganhar dele com folga.
2. **Duas marcas da `biblioteca.md`** com a mesma energia (`composicao.md` §1).
3. **Um site de ponta do próprio setor** (procure "best <setor> website design" e escolha um de estúdio conhecido ou premiado).

Anote os 4 endereços no `DESIGN.md`, seção Overview, em `**Régua:**`.

## 2. Comparar lado a lado

```
uv run --with playwright --with pillow python scripts/regua.py <url-do-novo> <url1> <url2> <url3> [<url4>] --saida regua/
```

O script gera `regua/computador.jpg` e `regua/celular.jpg` com a primeira tela de todos lado a lado (e `--rolar 0.25,0.5` para mais pontos da página). Olhe as folhas inteiras antes de dar nota.

## 3. Dar nota com honestidade

Para cada página da régua, compare a sua em 6 critérios e marque **ganha**, **empata** ou **perde**:

| Critério | Pergunta |
|---|---|
| Impacto | Nos primeiros 3 segundos, qual dá mais vontade de continuar? |
| Composição | Qual usa melhor o espaço (mídia grande, sem buraco, hierarquia clara)? |
| Energia | Qual combina melhor com o setor e a marca? |
| Mídia | Qual tem imagem mais nítida, coerente e bem cortada? |
| Tipografia | Qual tem títulos mais afinados e escala mais forte? |
| Celular | Qual é melhor no celular, como experiência própria? |

**Passa** quando ganha ou empata em pelo menos 5 dos 6 critérios contra cada página **e** ganha do site atual do cliente em Impacto e Composição. Perdeu? Volte para a composição, não para os detalhes.

Registre a tabela no relatório, com as perdas que sobraram. Nunca diga "ficou melhor que o atual": diga o que a régua mostrou e deixe o cliente julgar.

## 4. Revisor de fora

Quem construiu se acostuma com os próprios defeitos. Antes de cada rodada fechar, entregue os prints (computador e celular, todas as seções) e a gravação a um revisor que **não participou da construção** (outro agente, com contexto limpo, ou outra pessoa). Peça assim:

> Você é diretor de arte de um estúdio premiado. Recebeu os prints e a gravação de um site de <setor> para <público>. Sem elogios: liste os 10 piores problemas, do mais grave ao menos grave, de composição (espaço vazio, mídia pequena, hierarquia), energia (combina com o setor?), mídia (nitidez, coerência), tipografia, movimento (natural? no celular?) e o que faria um cliente achar o site "amador". Para cada um, diga onde está e o que fazer. No fim, dê nota de 1 a 10 comparando com os sites em anexo (a régua).

Corrija tudo o que for grave antes da próxima rodada. Use o revisor para achar **defeitos**; ignore a nota final como aprovação: ela não substitui o olhar do cliente.

## 5. Três rodadas antes da primeira versão

| Rodada | Foco | Sai quando |
|---|---|---|
| 1. Composição | arranjos, medidas da primeira tela, espaço, energia, mídia | régua sem "perde" em Impacto, Composição e Energia |
| 2. Movimento e celular | transições, cenas, trocas de mídia, gravação no celular assistida inteira em velocidade normal | nada pula, pisca ou corta errado na gravação |
| 3. Acabamento | 12 marcas, detalhes, textos, idiomas | teste do estúdio com tudo ≥ 4 e régua passando |

Cada rodada termina com prints novos, régua e revisor. Depois da rodada 3 a primeira versão vai para o cliente, com a mensagem de feedback guiado (`feedback.md`). Daí em diante, as rodadas seguem o que o cliente disse.
