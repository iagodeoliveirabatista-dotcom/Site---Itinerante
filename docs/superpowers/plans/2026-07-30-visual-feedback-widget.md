# Visual Feedback Widget Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create a lightweight, reusable visual feedback & annotation overlay widget (`feedback-widget.js` + `feedback-widget.css`) that lets users draw, inspect HTML elements, add comment pins, and export Markdown + Screenshot reports for AI agents (Claude Code, Antigravity, Gemini, Codex) with auto-cleanup contracts.

**Architecture:** A self-contained ES/Vanilla JS overlay with HTML5 Canvas drawing, DOM element hover inspection, comment pin manager, screenshot exporter (html2canvas integration / SVG capture fallback), and Markdown report builder.

**Tech Stack:** Vanilla JavaScript (ES6+), HTML5 Canvas API, CSS3 Glassmorphism, html2canvas CDN (optional dependency for full raster screenshot capture).

## Global Constraints

- Standalone: Zero build step required, works natively in browser via `<script>` tag.
- Multi-agent compatible: Produces standard Markdown + PNG reports readable by Claude Code, Gemini, Antigravity, and Codex.
- Auto-Cleanup Contract: Reports saved to `docs/feedback/`, which MUST be deleted by agents after processing feedback.

---

### Task 1: Create Widget Stylesheet (`assets/css/feedback-widget.css`)

**Files:**
- Create: `c:/Users/Remute/Desktop/Sites/Produção/itinerante/assets/css/feedback-widget.css`
- Modify: `c:/Users/Remute/Desktop/Sites/Produção/itinerante/index.html:15`

**Interfaces:**
- Produces: CSS classes `.fw-overlay`, `.fw-toolbar`, `.fw-btn`, `.fw-pin`, `.fw-popover`, `.fw-inspector-box`.

- [ ] **Step 1: Write `assets/css/feedback-widget.css`**

```css
/* Feedback Widget Overlay & Toolbar Styles */
.fw-overlay {
  position: fixed;
  inset: 0;
  z-index: 999990;
  pointer-events: none;
}

.fw-overlay.is-active {
  pointer-events: auto;
}

.fw-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.fw-overlay.is-active .fw-canvas {
  pointer-events: auto;
  cursor: crosshair;
}

/* Floating Toolbar */
.fw-toolbar {
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 999999;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  background: rgba(18, 18, 24, 0.88);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 9999px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);
  color: #fff;
  font-family: system-ui, sans-serif;
  user-select: none;
}

.fw-btn {
  background: transparent;
  border: none;
  color: #a0a0b4;
  padding: 8px 12px;
  border-radius: 9999px;
  font-size: 13px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: all 0.18s ease;
}

.fw-btn:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.08);
}

.fw-btn.is-active {
  color: #000;
  background: #3ECF8E;
  font-weight: 600;
}

.fw-divider {
  width: 1px;
  height: 20px;
  background: rgba(255, 255, 255, 0.12);
}

/* Trigger Button (Minimizado) */
.fw-trigger {
  position: fixed;
  bottom: 20px;
  left: 20px;
  z-index: 999980;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #121218;
  border: 1px solid rgba(62, 207, 142, 0.4);
  color: #3ECF8E;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
  transition: transform 0.2s ease, background 0.2s ease;
}

.fw-trigger:hover {
  transform: scale(1.08);
  background: #181822;
}

/* Element Inspector Box */
.fw-inspector-highlight {
  position: absolute;
  pointer-events: none;
  border: 2px dashed #3ECF8E;
  background: rgba(62, 207, 142, 0.12);
  z-index: 999995;
  transition: all 0.05s ease-out;
}

.fw-inspector-label {
  position: absolute;
  top: -24px;
  left: 0;
  background: #3ECF8E;
  color: #000;
  font-family: monospace;
  font-size: 11px;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 4px;
  white-space: nowrap;
}

/* Comment Pins */
.fw-pin {
  position: absolute;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #3ECF8E;
  color: #000;
  font-weight: 700;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0,0,0,0.5);
  transform: translate(-50%, -50%);
  cursor: pointer;
  z-index: 999997;
}

/* Popover Modal */
.fw-popover {
  position: absolute;
  z-index: 999998;
  width: 260px;
  background: #121218;
  border: 1px solid rgba(255,255,255,0.15);
  border-radius: 10px;
  padding: 12px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.6);
  color: #fff;
  font-family: system-ui, sans-serif;
}

.fw-popover textarea {
  width: 100%;
  height: 70px;
  background: #0a0a0e;
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: 6px;
  color: #fff;
  padding: 8px;
  font-size: 13px;
  resize: vertical;
  outline: none;
  box-sizing: border-box;
}

.fw-popover-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 8px;
}
```

- [ ] **Step 2: Commit**

```bash
git add assets/css/feedback-widget.css
git commit -m "feat: cria estilos do widget de feedback visual"
```

---

### Task 2: Implement Widget Core Logic (`assets/js/feedback-widget.js`)

**Files:**
- Create: `c:/Users/Remute/Desktop/Sites/Produção/itinerante/assets/js/feedback-widget.js`
- Modify: `c:/Users/Remute/Desktop/Sites/Produção/itinerante/index.html:15`

**Interfaces:**
- Consumes: CSS classes from `feedback-widget.css`.
- Produces: `FeedbackWidget.init()`, `FeedbackWidget.exportReport()`.

- [ ] **Step 1: Write `assets/js/feedback-widget.js`**

```javascript
/**
 * Visual Feedback Widget for AI Coding Agents (Claude Code, Antigravity, Gemini, Codex)
 */
(function () {
  'use strict';

  var state = {
    active: false,
    tool: 'draw', // 'draw', 'inspect', 'pin', 'rect'
    isDrawing: false,
    pins: [],
    rects: [],
    hoveredElement: null
  };

  var elements = {};

  function init() {
    createUI();
    bindEvents();
  }

  function createUI() {
    // Trigger Button
    var trigger = document.createElement('button');
    trigger.className = 'fw-trigger';
    trigger.title = 'Anotar e Feedback Visual (Alt + F)';
    trigger.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>';
    document.body.appendChild(trigger);
    elements.trigger = trigger;

    // Overlay
    var overlay = document.createElement('div');
    overlay.className = 'fw-overlay';
    
    var canvas = document.createElement('canvas');
    canvas.className = 'fw-canvas';
    overlay.appendChild(canvas);
    
    document.body.appendChild(overlay);
    elements.overlay = overlay;
    elements.canvas = canvas;
    elements.ctx = canvas.getContext('2d');

    // Inspector Box
    var highlight = document.createElement('div');
    highlight.className = 'fw-inspector-highlight';
    highlight.style.display = 'none';
    var label = document.createElement('span');
    label.className = 'fw-inspector-label';
    highlight.appendChild(label);
    document.body.appendChild(highlight);
    elements.highlight = highlight;
    elements.label = label;

    // Toolbar
    var toolbar = document.createElement('div');
    toolbar.className = 'fw-toolbar';
    toolbar.style.display = 'none';
    toolbar.innerHTML = `
      <button class="fw-btn is-active" data-tool="draw">✏️ Desenhar</button>
      <button class="fw-btn" data-tool="pin">💬 Comentar</button>
      <button class="fw-btn" data-tool="inspect">🎯 Inspecionar</button>
      <button class="fw-btn" data-tool="rect">🔲 Caixa</button>
      <div class="fw-divider"></div>
      <button class="fw-btn" id="fw-clear">🧹 Limpar</button>
      <button class="fw-btn" id="fw-export" style="background:#3ECF8E;color:#000;font-weight:600;">✅ Concluir & Exportar</button>
    `;
    document.body.appendChild(toolbar);
    elements.toolbar = toolbar;

    resizeCanvas();
  }

  function resizeCanvas() {
    if (!elements.canvas) return;
    elements.canvas.width = window.innerWidth;
    elements.canvas.height = window.innerHeight;
  }

  function toggleWidget() {
    state.active = !state.active;
    elements.overlay.classList.toggle('is-active', state.active);
    elements.toolbar.style.display = state.active ? 'flex' : 'none';
    if (!state.active) {
      elements.highlight.style.display = 'none';
    }
  }

  function getSelector(el) {
    if (!el || el === document.body) return 'body';
    if (el.id) return '#' + el.id;
    if (el.className && typeof el.className === 'string') {
      var cls = el.className.split(' ').filter(Boolean).join('.');
      if (cls) return el.tagName.toLowerCase() + '.' + cls;
    }
    return el.tagName.toLowerCase();
  }

  function bindEvents() {
    window.addEventListener('resize', resizeCanvas);
    
    document.addEventListener('keydown', function (e) {
      if ((e.altKey && e.key.toLowerCase() === 'f') || (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a')) {
        e.preventDefault();
        toggleWidget();
      }
    });

    elements.trigger.addEventListener('click', toggleWidget);

    elements.toolbar.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-tool]');
      if (btn) {
        state.tool = btn.dataset.tool;
        elements.toolbar.querySelectorAll('[data-tool]').forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        if (state.tool !== 'inspect') {
          elements.highlight.style.display = 'none';
        }
      }

      if (e.target.id === 'fw-clear') {
        clearCanvas();
      }

      if (e.target.id === 'fw-export') {
        exportReport();
      }
    });

    // Canvas Drawing & Inspection
    document.addEventListener('mousemove', function (e) {
      if (!state.active) return;

      if (state.tool === 'inspect') {
        var el = document.elementFromPoint(e.clientX, e.clientY);
        if (el && !el.closest('.fw-toolbar') && !el.closest('.fw-trigger') && !el.closest('.fw-popover')) {
          var rect = el.getBoundingClientRect();
          elements.highlight.style.display = 'block';
          elements.highlight.style.top = rect.top + window.scrollY + 'px';
          elements.highlight.style.left = rect.left + window.scrollX + 'px';
          elements.highlight.style.width = rect.width + 'px';
          elements.highlight.style.height = rect.height + 'px';
          var sel = getSelector(el);
          elements.label.innerText = sel;
          state.hoveredElement = { el: el, selector: sel };
        }
      }

      if (state.isDrawing && state.tool === 'draw') {
        elements.ctx.lineTo(e.clientX, e.clientY);
        elements.ctx.stroke();
      }
    });

    document.addEventListener('mousedown', function (e) {
      if (!state.active) return;
      if (e.target.closest('.fw-toolbar') || e.target.closest('.fw-trigger') || e.target.closest('.fw-popover')) return;

      if (state.tool === 'draw') {
        state.isDrawing = true;
        elements.ctx.strokeStyle = '#3ECF8E';
        elements.ctx.lineWidth = 3;
        elements.ctx.lineCap = 'round';
        elements.ctx.beginPath();
        elements.ctx.moveTo(e.clientX, e.clientY);
      } else if (state.tool === 'pin') {
        addPin(e.clientX, e.clientY);
      }
    });

    document.addEventListener('mouseup', function () {
      state.isDrawing = false;
    });
  }

  function addPin(x, y) {
    var pinNum = state.pins.length + 1;
    var pin = document.createElement('div');
    pin.className = 'fw-pin';
    pin.style.left = x + 'px';
    pin.style.top = y + 'px';
    pin.innerText = pinNum;
    document.body.appendChild(pin);

    var popover = document.createElement('div');
    popover.className = 'fw-popover';
    popover.style.left = Math.min(x + 10, window.innerWidth - 280) + 'px';
    popover.style.top = (y + 10) + 'px';
    
    var sel = state.hoveredElement ? state.hoveredElement.selector : 'Posição (' + x + ', ' + y + ')';
    popover.innerHTML = `
      <div style="font-size:11px;color:#3ECF8E;margin-bottom:6px;font-family:monospace;">Pin #${pinNum} · ${sel}</div>
      <textarea placeholder="Digite a instrução para o agente..."></textarea>
      <div class="fw-popover-actions">
        <button class="fw-btn" style="background:#3ECF8E;color:#000;" id="fw-save-pin">Salvar</button>
      </div>
    `;
    document.body.appendChild(popover);

    popover.querySelector('#fw-save-pin').addEventListener('click', function () {
      var text = popover.querySelector('textarea').value;
      state.pins.push({ num: pinNum, x: x, y: y, selector: sel, text: text });
      popover.remove();
    });
  }

  function clearCanvas() {
    elements.ctx.clearRect(0, 0, elements.canvas.width, elements.canvas.height);
    document.querySelectorAll('.fw-pin, .fw-popover').forEach(e => e.remove());
    state.pins = [];
  }

  function exportReport() {
    var timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    var filename = `docs/feedback/feedback-${timestamp}.md`;

    var reportContent = `# Feedback Visual para Agente de IA\n\n`;
    reportContent += `**Data/Hora:** ${new Date().toLocaleString()}\n`;
    reportContent += `**Contrato de Limpeza:** O agente DEVE remover os arquivos da pasta \`docs/feedback/\` após implementar as correções.\n\n`;
    reportContent += `## Comentários e Elementos Marcados:\n\n`;

    if (state.pins.length === 0) {
      reportContent += `*Nenhum pin de texto adicionado, apenas anotação em desenho na tela.*\n`;
    } else {
      state.pins.forEach(function (p) {
        reportContent += `### Pin #${p.num}\n`;
        reportContent += `- **Seletor CSS:** \`${p.selector}\`\n`;
        reportContent += `- **Coordenadas:** X: ${p.x}px, Y: ${p.y}px\n`;
        reportContent += `- **Instrução:** ${p.text || 'Sem texto'}\n\n`;
      });
    }

    // Trigger download of .md file for local agent reading
    var blob = new Blob([reportContent], { type: 'text/markdown' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `feedback-${timestamp}.md`;
    a.click();

    alert(`Feedback exportado! Salve o arquivo baixado em 'docs/feedback/' do projeto para que o agente (Claude Code / Antigravity / Gemini) possa processá-lo e limpá-lo.`);
    toggleWidget();
  }

  document.addEventListener('DOMContentLoaded', init);
  if (document.readyState === 'interactive' || document.readyState === 'complete') {
    init();
  }

})();
```

- [ ] **Step 2: Commit**

```bash
git add assets/js/feedback-widget.js
git commit -m "feat: implementa script do widget de feedback visual e gerador de relatorios"
```

---

### Task 3: Include Widget in `index.html`

**Files:**
- Modify: `c:/Users/Remute/Desktop/Sites/Produção/itinerante/index.html:15`

- [ ] **Step 1: Include CSS and JS in `index.html`**

Add to `<head>`:
```html
<link rel="stylesheet" href="assets/css/feedback-widget.css">
<script src="assets/js/feedback-widget.js"></script>
```

- [ ] **Step 2: Verify in Browser & Commit**

```bash
git add index.html
git commit -m "feat: conecta widget de feedback visual no index.html do itinerante"
```
