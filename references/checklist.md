# Checklist

## Sinais de site amador ou "feito por IA" (use no diagnóstico e na autocrítica)

- [ ] Título genérico que serve para qualquer empresa ("Soluções inovadoras para o seu negócio").
- [ ] Jargão, siglas e "®" nos títulos; nomes de produto antes do benefício.
- [ ] Rótulo em caixa alta com separadores acima de cada título ("ANÁLISE | CRM | LEADS").
- [ ] Números de exemplo apresentados como reais (painéis falsos, "R$ 284M", "12,4%").
- [ ] Diagramas abstratos (círculos, órbitas, radar) que não explicam nada.
- [ ] Grade de cartões idênticos com ícone + título + 1 linha, repetida em várias seções.
- [ ] Muitas seções dizendo a mesma coisa com outro nome (método, framework, sistema, ecossistema).
- [ ] Itens "em breve" ocupando espaço de venda.
- [ ] Nenhuma prova real (cliente, número, depoimento) ou prova inventada.
- [ ] Várias ações concorrendo; botão com "Saiba mais".
- [ ] Fonte padrão sem personalidade em tudo, ou 3+ famílias misturadas.
- [ ] Fotos de banco de imagens sem tratamento; logo de ferramenta de geração visível ("Edit with…").
- [ ] Página longa demais (mais de 10 telas) sem ferramenta útil.
- [ ] Links quebrados ou que apontam para "#".

## Antes de entregar

- [ ] `DESIGN.md` na raiz, validado com `npx -y @google/design.md lint` (0 erros, 0 avisos de contraste), descrevendo o que está no ar; `css/tokens.css` gerado dele.
- [ ] Direções comparadas com `scripts/comparar.py` (todo par com 4 ou mais eixos diferentes).

### Copy
- [ ] A ação principal tem o mesmo texto em toda a página.
- [ ] Todo número, preço, horário e endereço foi conferido com a fonte.
- [ ] Nenhum depoimento, nota ou cliente inventado; pendências listadas no relatório.
- [ ] As 4 objeções (preço, como funciona, é para mim, e se não gostar) têm resposta.

### Visual
- [ ] Passou no teste do estúdio (`acabamento.md`): 8 critérios com nota ≥ 4, conferidos em vídeo e em print ampliado.
- [ ] Passou no teste de semelhança: difere do modelo inicial e do projeto anterior em 4 dos 6 eixos (luz, tipo, composição, assinatura, imagem, movimento).
- [ ] Um elemento assinatura só, vindo do mundo do cliente; o resto contido.
- [ ] Tokens em `:root`; nenhuma cor ou tamanho solto no meio do CSS.
- [ ] Contraste AA em todo texto (4,5:1; 3:1 em título grande).
- [ ] Fotos tratadas com a mesma cor; nenhuma esticada ou pixelada.

### Tela e usabilidade
- [ ] Sem rolagem horizontal em 360, 375, 390, 820, 1366 e 1440 px.
- [ ] Botão principal visível na primeira tela em todos os tamanhos.
- [ ] Cada seção cabe em uma tela (no celular, com abas, carrossel ou sanfona).
- [ ] Alvo de toque com 44 px ou mais; foco visível no teclado.
- [ ] Estados de carregando, vazio, erro e sucesso nas ferramentas e formulários.

### Técnica
- [ ] Sem erros no console; sem imagens ou arquivos 404.
- [ ] `title`, `description`, Open Graph, dados estruturados (LocalBusiness/Organization, FAQPage), `sitemap.xml`, `robots.txt`, `llms.txt`.
- [ ] Pixels e tags só depois do consentimento de cookies.
- [ ] Imagens comprimidas, com largura e altura; fontes com `display=swap`.
- [ ] `prefers-reduced-motion` respeitado; conteúdo visível sem JavaScript.

### Entrega
- [ ] Prints antes × depois na mesma área (topo no computador e no celular).
- [ ] Lista do que mudou, pendências do cliente e o que não foi testado.
- [ ] Prévia servida de uma exportação limpa (sem `.git` nem arquivos internos).
