# Spec de Design: Widget de Feedback Visual & Anotações para IA

## Visão Geral
Ferramenta leve de anotação e inspeção visual em tempo de execução para projetos web. Permite que o usuário desenhe livremente sobre o site, marque elementos com caixa de inspeção HTML/CSS, adicione pins de comentário e gere relatórios de feedback acompanhados de screenshot para qualquer agente de IA (Claude Code, Antigravity, Gemini, Codex).

---

## 1. Arquitetura & Integração

- **Estrutura:** Arquivo de script autônomo `feedback-widget.js` e estilo `feedback-widget.css` (sem dependências pesadas de build).
- **Inclusão:** Importação simples na página web em ambiente local/desenvolvimento:
  ```html
  <script src="assets/js/feedback-widget.js"></script>
  ```
- **Ativação:**
  - Botão flutuante discreto no canto inferior da tela (ícone de anotação/lápis).
  - Atalho de teclado rápido (`Alt + F` ou `Ctrl + Shift + A`).

---

## 2. Interface do Widget (Barra Flutuante)

Ao ativar o modo de anotação, a tela ganha uma camada transpassada (canvas de overlay) e uma barra de ferramentas suspensa com as seguintes opções:

1. ✏️ **Caneta de Desenho Livre:** Desenho manual (setas, marcações, rabiscos).
2. 💬 **Pin de Comentário:** Clique na tela → insere um pin numerado (1, 2, 3...) e abre caixa de texto para digitar a instrução/observação.
3. 🎯 **Inspetor de Elemento HTML:** Destaca o elemento sob o ponteiro com um retângulo verde (`#3ECF8E`), capturando seu seletor CSS exato (ex: `.hero__title`, `#consignar > .container`).
4. 🔲 **Caixa de Área:** Desenho de retângulos para delimitar blocos inteiros da página.
5. 🎨 **Seletor de Cor & Espessura:** Ajuste do traço de desenho.
6. ↩️ **Desfazer / Limpar:** Remove a última anotação ou limpa o canvas.
7. ✅ **Concluir & Gerar Feedback:** Finaliza a sessão e salva os arquivos.

---

## 3. Protocolo de Saída & Contrato do Agente

Ao clicar em **"Concluir & Gerar Feedback"**:

1. **Geração de Screenshot:**
   - O widget utiliza renderização de canvas nativa/`html2canvas` para capturar a página atual com as sobreposições de desenhos e pins.
   - Salva a imagem em: `docs/feedback/temp-feedback-latest.png` (ou nome carimbado por data/hora).

2. **Geração do Relatório Markdown:**
   - Cria o arquivo: `docs/feedback/temp-feedback-latest.md` contendo:
     - Título e Data/Hora.
     - Caminho do screenshot.
     - Lista numerada de comentários com posição `(X, Y)` e seletor do elemento HTML inspecionado.
     - Instruções em texto direto do usuário.

3. **Regra de Ouro do Agente (Limpeza Automática):**
   - **Contrato:** Após o agente ler o arquivo `temp-feedback-latest.md`, analisar a imagem anotada e realizar todas as alterações solicitadas no código do projeto, o agente DEVE obrigatoriamente remover/limpar a pasta temporária `docs/feedback/` para manter o repositório 100% limpo e sem resíduos.

---

## 4. Plano de Verificação

- **Teste 1:** Ativação do widget via botão flutuante e atalho `Alt + F`.
- **Teste 2:** Desenho de linha pontilhada/livre, inserção de pin de comentário e inspeção de elemento CSS.
- **Teste 3:** Geração dos arquivos `.png` e `.md` na pasta `docs/feedback/`.
- **Teste 4:** Validação do fluxo completo de leitura do feedback e remoção dos arquivos temporários pelo agente após a conclusão das tarefas.
