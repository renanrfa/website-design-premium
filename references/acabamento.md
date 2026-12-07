# Acabamento de estúdio

**Objetivo:** quem abre o site pensa "isso foi feito por um estúdio de ponta". Não é sobre parecer com a marca X ou Y. Cada site tem a sua direção (`direcao-criativa.md`). O que muda é o nível de cuidado em cada detalhe, e é isso que separa o profissional do amador.

O amador acerta a ideia e erra os detalhes. O profissional acerta os dois. Use as 12 marcas abaixo em toda direção, seja ela clara, escura, cartaz ou editorial.

## As 12 marcas de um site feito por profissional

1. **Uma ideia só, levada até o fim.** A metáfora (ex.: "cada janela acesa é uma venda") aparece no topo, volta no meio e fecha no fim. Nada de seção que parece de outro site.
2. **Tipografia afinada.**
   - Títulos grandes com espaçamento entre letras negativo e proporcional ao tamanho: −0,02em acima de 64px, −0,01em entre 32px e 64px, e 0 no texto corrido.
   - Entrelinha curta no título (0,95 a 1,05) e confortável no texto (1,5 a 1,6).
   - `text-wrap: balance` nos títulos e `pretty` nos parágrafos: nenhuma palavra sozinha na última linha.
   - Números com `tabular-nums`, para não pularem quando mudam.
   - No máximo 2 famílias e 3 tamanhos de texto por tela.
3. **Escala de tamanhos com contraste forte.** A diferença entre o título (5 a 7rem) e o texto (17 a 19px) é grande e intencional. O amador usa tudo médio.
4. **Grade e alinhamento exatos.** Tudo começa na mesma margem. Linhas finas de 1px com 10% de opacidade separam conteúdo, sem caixas e sombras pesadas. Confira com print ampliado: nada fica desalinhado por 2px.
5. **Cor contida.** Neutro em 85 a 90% da página, uma cor de destaque usada com parcimônia (palavra-chave, número, botão) e tons de cinza com a temperatura da paleta, nunca cinza puro.
6. **Imagem dirigida.** As fotos têm a mesma luz, o mesmo clima e o mesmo tratamento. Recorte intencional (`object-position`), cantos e molduras iguais em toda a página. Nada de banco de imagem genérico misturado com foto real.
7. **Ritmo entre seções.** Alterne densidade (seção cheia, depois uma frase sozinha com muito ar) e luz (fundo 1, depois fundo 2 um tom acima). Espaço vertical generoso: 120 a 220px entre seções no computador.
8. **Um momento memorável por tela.** Cada seção tem um único protagonista:
   - a cena que acende;
   - a frase que acende ao rolar (`data-highlight`);
   - a imagem que abre até a tela cheia (`data-scrub="clipx 13 0; clipy 6 0"`);
   - a lista que se revela.
   Nunca dois disputando atenção.
9. **Interações com resposta física.**
   - O botão afunda ao toque (`scale(.97)`) e a seta anda 3px no hover.
   - Os links ganham sublinhado que cresce da esquerda.
   - O FAQ abre com altura animada.
   - Os cartões respondem ao cursor.
   Tudo em 150 a 400ms com a curva de saída (`movimento.md`).
10. **Navegação que acompanha.**
    - Topo transparente que fica sólido com desfoque ao rolar.
    - Barra fina de progresso de leitura.
    - Trilho de etapas clicável nas cenas longas.
    - `scroll-padding-top` para as âncoras não ficarem sob o topo.
11. **Os detalhes que ninguém pede.**
    - Cor de seleção de texto da marca.
    - Anel de foco visível (`:focus-visible`) e link "Pular para o conteúdo".
    - `theme-color`.
    - Imagens com `width`/`height`, `loading="lazy"` e `decoding="async"`.
    - Rodapé desenhado (marca grande, contato e notas), não esquecido.
12. **Honestidade visível.** Dado ilustrativo marcado como tal, sem números inventados, e conteúdo real do cliente. Um estúdio sério não mente na página.

## Texto sobre foto (erro comum, confira sempre)

- A película escura fica **entre** a foto e o texto. Se a foto e a película usam `z-index` negativo, a foto precisa de um valor menor (ex.: foto `-2`, película `-1`); senão a foto cobre a película e o texto some.
- Escureça só onde o texto está (degradê lateral ou de baixo) e deixe a foto respirar no resto.
- Confira o contraste no print, nos pontos mais claros da foto, no computador e no celular.

## Aviso de cookies sem estragar a abertura

- O aviso nunca cobre a primeira tela nem a cena de abertura: aparece quando a cena termina ou na primeira rolagem (ou depois de um tempo parado). Pixels e tags continuam bloqueados até o "Aceitar".
- No celular, versão compacta (texto curto à esquerda, botões empilhados à direita), sem tampar o botão principal.

## Vícios de amador (procure e elimine)

- Rótulo em caixa alta com espaçamento largo acima de todo título.
- Seta "→" em todo link, ícone em todo cartão, emoji.
- Cartões idênticos em grade 3×1 para tudo.
- Gradiente roxo-azul, brilho neon e sombra preta pesada.
- Texto centralizado em parágrafos longos.
- Vários tamanhos de título parecidos.
- Animação igual em todos os elementos (tudo sobe 20px com o mesmo tempo).
- Imagem esticada ou cortada sem critério.
- Rodapé com 4 colunas de links vazios.
- Seção de números com dados inventados.

## Teste do estúdio (antes de mostrar ao cliente)

Dê nota de 1 a 5 em cada item. Só mostre com **todas as notas ≥ 4**. O que ficar abaixo volta para ajuste.

| Critério | Pergunta |
|---|---|
| Ideia | A metáfora se entende em 5 segundos e volta ao longo da página? |
| Tipografia | Títulos afinados, sem palavras sozinhas no fim da linha, hierarquia clara? |
| Grade | Margens e alinhamentos exatos no print ampliado (computador e celular)? |
| Cor e imagem | Paleta contida, fotos coerentes entre si? |
| Ritmo | As seções alternam densidade e luz, sem monotonia? |
| Movimento | Um protagonista por tela, curvas certas, nada repetitivo? |
| Detalhes | Foco, seleção, topo com desfoque, rodapé desenhado, estados de hover e toque? |
| Celular | A experiência é tão boa quanto no computador, não uma versão espremida? |

Para dar a nota:
- Grave com `scripts/gravar.py` (computador e `--celular`).
- Tire prints de cada seção.
- Compare lado a lado com 2 ou 3 marcas da `biblioteca.md` de tom parecido (abra o site real e a ficha). Não para copiar, e sim para calibrar o olhar: "o meu está nesse nível de cuidado?". Confira também os números medidos lá (tamanho e espaçamento do título, peso, raio).
