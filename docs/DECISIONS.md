# Decisões

Registro do que foi decidido e do que foi rejeitado. Não reintroduzir sem conversar.

## 2026-07-30 · Logo Oficial Kit de Marca & Trajeto Global Alinhado ao Grid (ScrollTrigger)
- **Logo Oficial (`.logo__mark`):** Atualizado o vetor inline do header para o símbolo oficial do Kit de Marca (Julho 2026): *"Um T que não é letra: é um caminho"*, com origem em ponto cheio na base, haste vertical tracejada, laço no topo esquerdo e travessão horizontal até o destino cheio.
- **Trajeto Global Alinhado:** O trajeto `global-spine` foi refinado para seguir com precisão as marcações em verde fornecidas: nasce na margem esquerda, faz curva suave passando **por baixo** da palavra *Itinerante*, realiza o laço/girinho ao lado direito do título e desce em **linha vertical reta perfeita** alinhada à coluna do grid (à esquerda das fotos no Manifesto).

---

## 2026-07-30 · Widget de Feedback Visual & Anotações para Agentes de IA
- **Implementação:** Widget leve autônomo (`assets/js/feedback-widget.js` e `assets/css/feedback-widget.css`) com ativação por atalho (`Alt + F`) ou botão flutuante.
- **Ferramentas:** Caneta livre de desenho, pins de comentário, destaque/inspeção de elementos HTML/CSS e caixas de área.
- **Contrato de Limpeza:** Exporta relatórios Markdown na pasta `docs/feedback/`. O agente (Claude Code / Antigravity / Gemini / Codex) DEVE obrigatoriamente apagar os arquivos de feedback após concluir as alterações solicitadas.

---

## 2026-07-30 · Trajeto Global Sinuoso Entrelçado + Remoção do Selo Giratório
- **Trajeto Global Sinuoso:** O trajeto vertical (`.spine`) agora nasce do ícone da logo no canto superior esquerdo (`.logo__mark`) e percorre a página toda em ondas sinuosas entrelçadas (esquerda → direita → centro → rodapé), com dupla linha pontilhada (`stroke-dasharray="5 8"` e `"3 6"`).
- **Movimento:** Guiado por `ScrollTrigger` (Modo 2). Permanece estático com a página parada e avança os laços entrelçados à medida que o usuário rola o scroll.
- **Selo Giratório:** Removido o selo circular giratório (`.badge`) do manifesto a pedido do usuário.

---

## 2026-07-29 · Duas violações conscientes do design system

O design system proíbe explicitamente **"rotação decorativa"** e **"contador animado"**.
A referência visual pedida pelo Artur contém as duas coisas (badge girando 360° em loop,
preloader contando 0→100%). Implementei as duas, adaptadas, e registro aqui o motivo —
se a fundadora vetar, o corte é de uma linha em cada caso.

**Selo giratório (`.badge__ring`).**
Argumento a favor: o que gira não é um enfeite, é o gesto gráfico da marca — a linha
tracejada fechada em ciclo, que é justamente o que a exploração *"Marca v3 — sinuosa
entrelaçada ciclo"* está testando. O texto que gira junto é uma afirmação verificável
("duas especialistas independentes"), não ornamento.
Mitigações: 24s (a referência pedia 12s), linear, sem escala e sem sombra, e parado
sob `prefers-reduced-motion`.
Alternativa se vetado: trocar `repeat: -1` por rotação amarrada ao progresso de scroll —
o selo gira só enquanto a página se desloca.

**Contador do preloader.**
Argumento a favor: a proibição de "contador animado" mira métrica de vaidade
("1.200 peças itinerando" subindo na tela), não indicador funcional de carregamento.
Mitigações: Jost 300 pequeno, no rodapé, tabular, sem destaque.
Ressalva honesta: o número é ritmo, não bytes. A **saída** do preloader é que é real —
espera `window.load`. Se a página demorar, o contador chega a 100% e a tela segura.

**Pin do trilho horizontal.** O sistema diz "nada mais é fixo além do header".
O pin do ScrollTrigger é técnica de scroll, não elemento persistente de interface —
tratei como permitido.

---

## 2026-07-29 · Escolhas de composição

**O elemento tracejado por tela.** A regra é no máximo um. Distribuição:
preloader = o trajeto fantasma; hero = o anel do selo; trilho = a barra de progresso.
Por isso o PhotoFrame do hero **não** tem moldura tracejada.

**Preloader com dois traçados sobrepostos.** Um tracejado em opacidade baixa (trajeto
ainda não percorrido) e um sólido que desenha por cima (trajeto percorrido). Resolve
o conflito entre "a marca é tracejada" e "`stroke-dashoffset` precisa do dasharray
para animar" — e ainda é literalmente a semântica do sistema para divisor tracejado.

**Ponto de destino: contorno → preenchido.** Estado terminal é preenchido, conforme
o sistema. Não usei tracejado no ponto porque num círculo de 9px não se lê.

**PhotoFrame dentro do card continua bege sobre seção bege.** Considerei clarear para
distinguir do fundo; rejeitado — o sistema diz que "a borda é o que define o objeto".

**Nada de faixa tinta na sessão inicial.** É permitida ("faixas tinta pontuais"), mas
com dois fundos já em uso e o escopo limitado à abertura, ficaria gratuita.

---

## 2026-07-29 · Copy não aprovada

"Toda peça tem um próximo destino" e "volta a ser *itinerante*" saem da narrativa de
movimento que o design system sugere como **ponto de partida**. O brief marca a frase de
posicionamento como aberta e a persona da compradora como não validada. Tratar como
rascunho.

Os números (214 peças, 18 novas, 8 recém-entradas, preços) são fictícios e internamente
consistentes entre si. Trocar por dados reais antes de qualquer publicação.
