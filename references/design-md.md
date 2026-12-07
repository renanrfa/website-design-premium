# DESIGN.md: o sistema de design do projeto em um arquivo

Todo projeto desta skill tem um `DESIGN.md` na raiz do site. Ele é a fonte da verdade do visual: cores por papel, escala tipográfica, raios, espaços, componentes, assinatura, movimento, imagem e voz. Quem continuar o site depois (você, outro agente, outro designer) mantém o padrão lendo um arquivo só.

O formato é o aberto do Google ([design.md](https://github.com/google-labs-code/design.md)), com uma ferramenta oficial que:

| Comando | Para quê |
|---|---|
| `npx -y @google/design.md lint DESIGN.md` | valida a estrutura e **o contraste** de cada componente (WCAG AA) e acusa cor sem uso |
| `npx -y @google/design.md export --format css-vars DESIGN.md > css/tokens.css` | gera as variáveis de CSS a partir dos tokens; o CSS do site usa só elas |
| `npx -y @google/design.md diff a.md b.md` | mostra o que mudou entre duas versões |

O modelo está em `assets/DESIGN.template.md`, que já passa no validador sem avisos.

## Quando escrever

1. **Na direção criativa (etapa 6):** um `DESIGN.md` **curto** por direção, em `direcoes/<letra>/DESIGN.md`. Basta o frontmatter (cores, título, raio, botão) e o Overview com a **ficha da direção** (luz, composição do topo, elemento assinatura, imagem, movimento). Rode `python3 scripts/comparar.py direcoes/*/DESIGN.md`: todo par precisa diferir em 4 dos 6 eixos.
2. **Depois da escolha (etapa 7):** a direção escolhida vira o `DESIGN.md` **completo** na raiz do site, antes do CSS. Exporte `css/tokens.css` e construa usando só os tokens.
3. **Na verificação (etapa 9):** `lint` com **0 erros e 0 avisos de contraste**. Se o site mudou durante a construção, atualize o arquivo: ele precisa descrever o que está no ar.

## Como escrever bem (o que as melhores fichas fazem)

- **Nome da cor = papel, não aparência.** `primary`, `canvas`, `ink`, `hairline`, nunca `azul-claro`. Na prosa, diga **onde** e **com que frequência** a cor aparece: "um botão cheio por faixa", "nunca como fundo de seção".
- **Cada regra com o porquê.** "Título em peso 400 porque o peso alto apaga o ar editorial" ensina mais do que "peso 400".
- **Escala tipográfica em tabela** (papel, token, uso), com espaçamento entre letras proporcional ao tamanho e as regras de números (`tabular-nums`) e de quebra (`text-wrap`).
- **Fonte substituta declarada.** Se a fonte não carregar ou for paga, diga qual a substitui e com que ajuste.
- **Características-chave:** 3 a 7 itens que tornam a direção reconhecível. Se os itens servirem para qualquer site, a direção ainda está genérica.
- **Fazer e Não fazer com números e nomes**, nunca vagos ("não usar mais de uma cor de ação", não "evitar exageros").
- **Responsivo como estratégia de recolhimento:** o que muda em cada faixa de largura e de altura, não só os pontos de quebra.
- **Como evoluir:** como mudar sem quebrar (um componente por vez, citando o token).

## Extensões desta skill (depois de "Do's and Don'ts")

O formato aceita seções extras. Use estas, nesta ordem: **Assinatura**, **Movimento** (assinatura, cena ao rolar, linha do tempo do topo, curvas, menos movimento), **Imagem** (tipo, tratamento, geometria, pendências), **Voz** (tom e texto da ação principal), **Responsivo** e **Como evoluir**. Os títulos das 8 seções padrão ficam em inglês para o validador reconhecer; o texto é em português.

## Referências de marcas

Para ler o DNA de uma marca conhecida, baixe a ficha dela com `python3 scripts/referencia.py <marca>` (lista em `biblioteca.md`). A ficha é referência, não molde: no máximo 2 traços por marca, sempre ditos por escrito.
