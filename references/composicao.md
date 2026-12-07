# Composição: energia do setor, arranjos provados e mídia

Este arquivo existe porque um site pode ter boa tipografia, boas cores e bom movimento e ainda assim parecer amador: espaço morto, mídia pequena, seções todas com o mesmo peso. Composição não se improvisa. Escolha arranjos desta lista e cumpra as medidas.

## 1. Energia do setor (decida antes de cor e fonte)

O vício mais comum é cair sempre no mesmo tom ("escuro, contido, elegante"). O tom sai do setor e da marca, não do gosto do designer.

| Setor | Energia | Contraste | Título | Imagem | Movimento | Armadilha |
|---|---|---|---|---|---|---|
| Academia, esporte, luta | alta | muito alto; cor da marca em blocos grandes | condensado ou expandido, pesado, grande | corpo em ação, suor, ferro; sangrada | rápido, cortes secos, ritmo de batida | ficar "chique e calmo" e perder o impacto |
| Clínica, saúde, bem-estar | baixa a média | suave; muito branco | humanista, peso médio | gente real, luz natural | lento, esmaecimentos | parecer hospital frio ou spa genérico |
| Advocacia, consultoria, finanças | média | alto, sóbrio | serifa editorial ou grotesca firme | pouca; dados e documentos como imagem | contido, preciso | bege genérico e banco de imagem de aperto de mão |
| Restaurante, bar, café | média a alta | quente | com personalidade (display) | comida de perto, textura | sensorial, zoom lento | cardápio em PDF e fotos escuras |
| Imobiliário, arquitetura | média | alto, espaço vazio intencional | fino e grande | foto grande de espaço, sem gente | lento, revelações por recorte | grade de cartões de imóvel sem hierarquia |
| Tecnologia, SaaS, B2B | média | alto | grotesca geométrica | produto na tela, diagramas | interações e transições de estado | gradiente roxo e ícones genéricos |
| Beleza, estética, moda | média a alta | variável | display elegante ou ousado | rosto e detalhe, direção de arte forte | fluido, galeria | excesso de rosa e de script |
| Educação, cursos | média | alto e claro | amigável e legível | pessoas aprendendo, resultado | progressivo | parecer plataforma genérica |
| Varejo, loja | alta | alto | forte | produto isolado e em uso | rápido, carrossel nativo | vitrine sem foco |

Escreva no `DESIGN.md` (Overview) a linha `- **Energia:** alta|média|baixa` e confira: se o setor pede energia alta e a página está calma, refaça antes de seguir.

## 2. Medidas obrigatórias da primeira tela

- **Computador:** a mídia principal (foto, vídeo ou elemento gráfico) ocupa **pelo menos 50% da área** da primeira tela. Janela pequena de vídeo em um canto não é topo de estúdio.
- **Celular:** a mídia ocupa **pelo menos 40%** da primeira tela e o botão principal continua visível.
- Sem mídia boa, use o arranjo tipográfico (T4): o título ocupa pelo menos 60% da largura e um elemento gráfico grande da marca faz o papel da imagem.
- O título da página é pelo menos 4 vezes maior que o texto corrido.
- `scripts/checar.py` mede a área da maior mídia na primeira tela e avisa abaixo dessas marcas.

## 3. Arranjos provados

### Topo (escolha 1)
| Código | Arranjo | Quando usar |
|---|---|---|
| T1 | Mídia sangrada em tela cheia, título sobreposto com película só onde está o texto | energia alta, mídia boa e grande |
| T2 | Tela dividida 50/50, mídia **sangrando até a borda** da janela (não dentro da margem) | produto ou espaço que precisa de texto ao lado |
| T3 | Título gigante em cima, faixa larga de mídia embaixo (≥ 45% da altura) | marca forte em palavras e boa foto horizontal |
| T4 | Tipográfico: título enorme + elemento gráfico da marca | sem mídia boa, ou marca muito tipográfica |
| T5 | Mosaico assimétrico de 3 mídias de tamanhos diferentes | muitos espaços ou produtos para mostrar |

### Meio da página (nunca o mesmo arranjo em duas seções seguidas)
| Código | Arranjo |
|---|---|
| M1 | Galeria horizontal que corre com a rolagem ou com o dedo (fotos grandes, ≥ 60% da altura da tela) |
| M2 | Grade editorial assimétrica 7/5 ou 8/4: mídia grande de um lado, texto curto do outro |
| M3 | Número-herói: um dado real gigante com uma linha de contexto |
| M4 | Lista com mídia que acompanha (lista de um lado, imagem presa do outro, trocando com o item) |
| M5 | Cena presa (`data-scene`) para contar passos ou espaços |
| M6 | Faixa de cor cheia da marca com chamada e ação |
| M7 | Bento: blocos de tamanhos diferentes (um grande e 2 a 4 menores), nunca grade igual |
| M8 | Citação gigante que acende ao rolar |
| M9 | Ferramenta (comparador, simulador, grade de horários) ocupando a tela |
| M10 | Mapa ou endereço com dados vivos (aberto agora, rotas) |

Registre no `DESIGN.md` (Layout) a sequência escolhida, por exemplo `T1 · M1 · M8 · M4 · M3 · M6 · M9 · M10`.

## 4. Regras de espaço

- **Nada de coluna vazia:** se uma coluna tem conteúdo só no pé e o resto vazio na altura da coluna vizinha, mude o arranjo (o texto sobe, a mídia cresce ou a coluna some).
- **Contraste de densidade:** depois de uma seção cheia, uma seção com uma frase só; depois de uma seção escura, uma clara ou de cor.
- **Listas não são seções.** Uma lista de linhas finas com títulos iguais vira, no máximo, uma seção por página. As outras precisam de mídia, número ou cor.
- **Peso desigual:** em todo grupo há um protagonista claramente maior. Dois cartões iguais lado a lado só em comparação de planos, e mesmo assim o recomendado é maior ou em outra cor.
- **Grade de 12 colunas** e as margens iguais em toda a página; a mídia pode sangrar até a borda da tela, o texto nunca.

## 5. Mídia: qualidade antes de tudo

- **Nunca ampliar além da resolução.** A largura natural da imagem ou do vídeo precisa ser pelo menos a largura exibida (× 1,5 no topo, pelos celulares de tela densa). `scripts/checar.py` acusa a mídia ampliada.
- Vídeo de rede social (Reels, Stories) costuma vir com legenda gravada e em baixa resolução: peça o original. Se não houver, use o vídeo só em tamanho pequeno ou troque por foto boa.
- Mesma luz e mesma cor em todas as mídias (aplique um tratamento único se preciso).
- Imagem gerada por IA só quando o cliente aceitar, marcada como ilustrativa, e nunca no lugar do espaço real do cliente.
- Sem mídia boa, prefira o arranjo tipográfico e os elementos gráficos da marca. Um site só com tipografia forte parece de estúdio; um site com vídeo borrado em tela cheia, não.
