# Itinerante — índice do projeto

Brechó de luxo por consignação. Este repositório tem **só a sessão inicial do site**
(preloader, header, hero, trilho horizontal de catálogo).

Leia antes de codar: [docs/DECISIONS.md](docs/DECISIONS.md) e [docs/ARMADILHAS.md](docs/ARMADILHAS.md).

## Estado atual

Verificado rodando em Chrome 1440×900 e 390×844 (screenshots via CDP), servido em
`python -m http.server`.

| Peça | Estado |
|---|---|
| Preloader (linha tracejada percorrida + contador) | ✅ funciona, sai após `window.load` |
| Header sticky + Logo + Drawer Mobile | ✅ logo oficial com símbolo T caminho do Kit de Marca + menu responsivo |
| Hero / Abertura ("Deslize Lateral" GSAP) | ✅ palavra *Itinerante* + sublinha limpa passando por baixo das letras + girinho no canto direito |
| Manifesto, Consignação (3 passos), FAQ e Rodapé | ✅ estruturado com tipografia Instrument Serif + Jost |
| Selo circular giratório | ❌ removido a pedido do usuário |
| Trajeto Global (Spine + ScrollTrigger) | ✅ trajeto alinhado às 3 capturas (margem esquerda -> sublinha sob *Itinerante* -> girinho -> descida vertical limpa alinhada às fotos no Manifesto) |
| Trilho horizontal com pin + scrub | ✅ desktop; vira scroll nativo com snap abaixo de 901px |
| Barra de progresso tracejada → sólida | ✅ acompanha o scrub |
| Componente Icon (máscara CSS + Lucide) | ✅ 20 ícones em `assets/icons/` |
| Tokens Papel & Tinta | ✅ `assets/css/tokens.css` |
| Widget de Feedback Visual | ⚠️ desligado do `index.html` a pedido do usuário — os arquivos `assets/js/feedback-widget.js` e `assets/css/feedback-widget.css` continuam no repo, mas nada os carrega. O site não embute ferramenta nenhuma. |

## Não construído

- Resto do site: sacola/checkout, conta, portal do consignante.
- `assets/logo*.svg` — a marca vive inline no componente Logo (`index.html`),
  como o design system recomenda em produto. Não há arquivo SVG de lockup.
- Fotografia real. Todo slot é `PhotoFrame` (bloco bege com ícone e legenda).

## Próximos passos

1. Fechar o símbolo da marca com a cliente (S1–S4 / E1–E3 / C1–C4). O arco tracejado
   inline é proposta, não decisão.
2. Validar com a fundadora as duas violações conscientes do design system
   (giro do selo e contador do preloader) — ver DECISIONS.md.
3. Copy: "Toda peça tem um próximo destino" e "volta a ser *itinerante*" são
   ponto de partida, não copy aprovada. O brief marca a frase de posicionamento como aberta.

## Como rodar

```
cd "Produção/itinerante"
python -m http.server 8123
# http://127.0.0.1:8123
```

Abrir via `file://` funciona, mas GSAP e as fontes vêm de CDN — precisa de rede.

## Estrutura

```
index.html              markup da sessão inicial
assets/css/tokens.css   Papel & Tinta, raios, sombras, movimento, layout
assets/css/itinerante.css  componentes
assets/js/icons.js      componente Icon (máscara CSS sobre SVG Lucide)
assets/js/main.js       preloader, entrada do hero, selo, trilho horizontal
assets/icons/*.svg      14 ícones Lucide, cópia literal (nunca desenhar à mão)
```
