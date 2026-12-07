# Movimento

Movimento acompanha a leitura e responde ao toque. Ele nunca é o assunto.

## O que usar

- **Título do topo entrando por linhas:** cada linha sobe de dentro de uma máscara (`overflow: hidden`), 0,9 s, com atraso de 80 ms entre linhas. Uma vez só.
- **Troca de palavra no título** (modo claro): a palavra sai com desfoque e entra a próxima; no máximo 3 ciclos e para na principal.
- **Revelação ao rolar:** opacidade + deslocamento de 16 a 24 px, 0,7 a 1 s, `cubic-bezier(.2,.7,.2,1)`. Só opacidade e transform (nunca desfoque em transição de seção).
- **Linha que acende** no topo da seção ao entrar (2 px na cor da marca, de 0 a 100% da largura).
- **Faixa corrida** contínua e lenta; para com redução de movimento.
- **Botão:** resposta em até 160 ms (`transform: scale(.98)` no toque); no mouse, subir 2 px e um brilho que atravessa o botão.
- **Sanfona e abas:** altura e opacidade, 250 a 350 ms.

## O que evitar

- Loop infinito perto do botão principal (tira a atenção dele).
- Abertura (intro) repetida a cada visita: no máximo uma vez por sessão e com menos de 2,5 s.
- Hover que fica preso depois do toque no celular: coloque todo hover dentro de `@media (hover: hover) and (pointer: fine)`.
- Paralaxe pesada, rolagem sequestrada e cursor personalizado.
- Desfoque (`backdrop-filter`) em muitos cartões ao mesmo tempo: use cor translúcida sólida.

## Obrigatório

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; scroll-behavior: auto !important; }
}
```

- Conteúdo visível sem JavaScript: a classe que esconde para revelar só entra quando o JS carrega (`.js .reveal`), e um temporizador de segurança mostra tudo se algo falhar.
- Vídeo de fundo com botão de pausa e `muted playsinline`; só carrega quando visível.
