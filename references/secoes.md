# Seções

Monte a página escolhendo destas seções, nesta ordem. Normalmente 6 a 9. Cada uma responde a uma pergunta do visitante.

| # | Seção | Pergunta que responde | Obrigatória |
|---|---|---|---|
| 1 | Topo | O que é e o que eu faço agora? | sim |
| 2 | Faixa corrida | É perto, abre quando, é sério? | quando houver fatos curtos |
| 3 | Vitrine (vídeo ou foto) | Como é por dentro? | quando houver mídia real |
| 4 | Ferramenta | Serve para mim? Tem o que eu preciso? | sim, ao menos uma |
| 5 | Prova social | Outras pessoas aprovam? | quando houver prova real |
| 6 | Conversão em passos | Como começo, e é fácil? | sim |
| 7 | Planos ou preços | Quanto custa? | quando o preço puder aparecer |
| 8 | Depois da compra | O que acontece depois? | recomendada |
| 9 | Perguntas frequentes | E as minhas dúvidas? | sim |
| 10 | Contato e localização | Onde fica, como falo com vocês? | sim |
| 11 | Rodapé | Documentos e dados legais | sim |

## 1. Topo

- Título enorme (2 linhas), apoio de 1 frase, 1 botão primário (+1 secundário discreto, opcional).
- Mídia de fundo real com véu da cor da marca; texto sempre legível.
- No celular, o botão aparece sem rolar, inclusive em 360×740.
- Menu: logo à esquerda, até 6 links, à direita "Área do cliente" (contorno) e a ação principal (cheio).

## 2. Faixa corrida

Fatos reais em loop lento (35 a 40 s por volta): endereço, horário, "Aberta todos os dias". Alterne texto cheio e vazado e separe com um ponto na cor da marca. Pausa com `prefers-reduced-motion`.

## 3. Vitrine

Vídeo do lugar em tela cheia (sem som, em loop) com "Clique e assista", que reabre com áudio. Vídeo vertical: centralizado, com cópia desfocada ao fundo. Botão de pausa visível.

## 4. Ferramenta (o que mais diferencia)

Escolha a que faz sentido para o negócio:

- **Grade com abas por dia** (aulas, agenda, cardápio do dia), abrindo no dia de hoje.
- **Busca com resultado na hora** (especialidades, exames com preço, produtos).
- **Lista em cartões clicáveis** que abre o fluxo de agendamento em janela própria (escolher → revisar → confirmar).
- **Simulador ou autoavaliação** (preço, economia, maturidade), com resultado visual e o botão principal no fim.

Sempre com estados claros: carregando, vazio ("Nenhum resultado para…"), erro e sucesso.

## 5. Prova social

Bloco com a nota real grande (ex.: "4,4" com estrelas e "com base em 82 avaliações" + "Ler todas no Google") ao lado de um depoimento em destaque gigante; embaixo, carrossel contínuo com os demais (nome + inicial em círculo + fonte).

## 6. Conversão em passos

Seção inteira na cor da marca. À esquerda, frase emocional curta e apoio. À direita, cartão claro com 3 passos numerados, botão principal largo, aviso de para onde ele leva e saída alternativa (WhatsApp).

## 7. Planos ou preços

Fundo claro de pausa. No máximo 3 opções; a recomendada em destaque na cor da marca com selo verdadeiro ("Menor valor por mês"). Preço gigante, período pequeno, condição e total embaixo; notas em letra pequena. No celular, abas para alternar entre os planos (cada um cabe na tela).

## 8. Depois da compra

Etapas do que acontece após contratar, em galeria sanfona com fotos: a etapa ativa abre larga com título e texto; as outras ficam estreitas com o título na vertical. No celular, vira carrossel.

## 9. Perguntas frequentes

Título à esquerda ("Antes de vir, talvez você queira saber."), apoio com saída para o WhatsApp, lista em sanfona à direita (uma aberta por vez). 6 a 10 perguntas reais, respostas de 1 a 3 frases. Marque com `FAQPage` em JSON-LD.

## 10. Contato e localização

Foto da fachada (o mapa só carrega no clique), endereço com "Abrir no Google Maps", "Traçar rota no Waze" e WhatsApp; horários em lista com o dia de hoje destacado e o selo "Aberto agora / Fechado". Estacionamento ou referência, se houver.

## 11. Rodapé

Uma linha: © ano e nome, política de privacidade, `llms.txt`, preferências de cookies, "Voltar ao topo". Dados legais quando a área exige (responsável técnico, CNPJ).

## Páginas de serviço B2B (consultoria, software, agência)

Mesma lógica, com trocas:

- **Ferramenta:** autoavaliação curta (5 a 6 perguntas) com resultado visual (radar ou barra) e convite ao diagnóstico.
- **Vitrine:** o "como funciona" em etapas (galeria sanfona), não um diagrama abstrato.
- **Prova:** cases com número real e nome do cliente autorizado; sem isso, mostre compromissos verificáveis (confidencialidade, prazo de retorno, o que a pessoa recebe).
- **Conversão:** formulário curto (até 6 campos) no lugar do link externo, com o que acontece depois do envio.
