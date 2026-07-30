# Armadilhas

Coisas que já custaram tempo aqui. Sintoma → causa → correção.

---

## URL relativa dentro de custom property resolve contra o CSS, não contra o documento

**Sintoma.** Nenhum ícone aparecia. Sem erro no console — os elementos ocupavam o
espaço certo, só que invisíveis.

**Causa.** O componente Icon guarda o caminho numa custom property
(`--icon-url: url("assets/icons/heart.svg")`) que é consumida por `mask` em
`assets/css/itinerante.css`. URL relativa em CSS resolve contra a **folha de estilo que
a usa**, não contra o documento — mesmo quando a property foi escrita via
`element.style.setProperty`. Resultado: o navegador pediu
`/assets/css/assets/icons/heart.svg` e levou 404 em todos.

**Correção.** `assets/js/icons.js` resolve para URL absoluta antes de escrever:
`new URL(base + "/" + nome + ".svg", document.baseURI).href`.

**Como pegar isso rápido.** O log do `python -m http.server` mostra os 404 com o caminho
duplicado na cara. Console do navegador não mostra nada.

---

## `--virtual-time-budget` do Chrome headless não serve para conferir animação GSAP

**Sintoma.** Screenshot com `--virtual-time-budget=7000` pegava o preloader em 100%;
com `=20000`, pegava em 89%. Mais tempo, estado mais atrasado.

**Causa.** O relógio virtual não anda em sincronia com `requestAnimationFrame` do GSAP.
O instante da captura é imprevisível.

**Correção.** Duas saídas:
- Layout estático: `--force-prefers-reduced-motion` faz o JS pular o preloader e revelar
  a página inteira de imediato. Bom para conferir composição.
- Comportamento real (pin, scrub, scroll): dirigir o Chrome por CDP. Node 24 já tem
  `WebSocket` global, então dá para fazer sem dependência —
  `chrome --headless=new --remote-debugging-port=9222`, pegar o alvo em
  `http://127.0.0.1:9222/json`, e usar `Page.navigate` → `setTimeout` real →
  `Runtime.evaluate("window.scrollTo(...)")` → `Page.captureScreenshot`.

---

## `--dump-dom` do Chrome headless devolveu string vazia

**Sintoma.** Checagens do tipo `if ($dom -match "pin-spacer")` davam "ausente" para tudo,
inclusive para coisas que existiam. Vazio casa com nada e parece resposta negativa.

**Correção.** Conferir `($dom | Out-String).Length` antes de acreditar em qualquer
`-match`. Para inspecionar DOM pós-JS, usar `Runtime.evaluate` via CDP com
`returnByValue: true`.

---

## `(prefers-reduced-motion: no-preference)` dentro de `gsap.matchMedia()`

**Sintoma.** O pin do trilho horizontal simplesmente não ligava em ambientes headless.

**Causa.** Ambiente que não reporta preferência nenhuma não casa com `reduce` **nem** com
`no-preference`. A condição composta `(min-width: 901px) and (prefers-reduced-motion:
no-preference)` nunca ficava verdadeira.

**Correção.** Deixar no `matchMedia` só a largura, e tratar movimento reduzido em JS com
`matchMedia("(prefers-reduced-motion: reduce)").matches`, que é uma pergunta binária.
