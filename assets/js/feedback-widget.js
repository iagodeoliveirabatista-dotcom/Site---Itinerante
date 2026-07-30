/**
 * Visual Feedback Widget for AI Coding Agents (Claude Code, Antigravity, Gemini, Codex)
 * Vector Engine: Stores strokes in document coordinates and renders relative to viewport scroll.
 */
(function () {
  'use strict';

  var state = {
    active: false,
    tool: 'draw', // 'draw', 'pin', 'inspect', 'rect'
    isDrawing: false,
    currentStroke: null,
    strokes: [],
    pins: [],
    hoveredElement: null
  };

  var elements = {};

  function init() {
    createUI();
    bindEvents();
    renderLoop();
  }

  function createUI() {
    // Trigger Button (Bottom-Left)
    var trigger = document.createElement('button');
    trigger.className = 'fw-trigger';
    trigger.title = 'Anotar e Feedback Visual (Alt + F)';
    trigger.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>';
    document.body.appendChild(trigger);
    elements.trigger = trigger;

    // Overlay Container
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

    // Floating Glass Toolbar
    var toolbar = document.createElement('div');
    toolbar.className = 'fw-toolbar';
    toolbar.style.display = 'none';
    toolbar.innerHTML = `
      <button class="fw-btn is-active" data-tool="draw">✏️ Desenhar</button>
      <button class="fw-btn" data-tool="pin">💬 Comentar</button>
      <button class="fw-btn" data-tool="inspect">🎯 Inspecionar</button>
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
      var cls = el.className.split(' ').filter(Boolean).slice(0, 2).join('.');
      if (cls) return el.tagName.toLowerCase() + '.' + cls;
    }
    return el.tagName.toLowerCase();
  }

  function renderLoop() {
    if (elements.ctx && elements.canvas) {
      var ctx = elements.ctx;
      var scrollX = window.scrollX || window.pageXOffset || 0;
      var scrollY = window.scrollY || window.pageYOffset || 0;

      ctx.clearRect(0, 0, elements.canvas.width, elements.canvas.height);

      // Render all finished strokes
      for (var i = 0; i < state.strokes.length; i++) {
        var stroke = state.strokes[i];
        if (stroke.points.length < 2) continue;

        ctx.strokeStyle = stroke.color || '#3ECF8E';
        ctx.lineWidth = stroke.width || 3.5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();

        for (var j = 0; j < stroke.points.length; j++) {
          var pt = stroke.points[j];
          var vx = pt.x - scrollX;
          var vy = pt.y - scrollY;
          if (j === 0) {
            ctx.moveTo(vx, vy);
          } else {
            ctx.lineTo(vx, vy);
          }
        }
        ctx.stroke();
      }

      // Render current active stroke
      if (state.currentStroke && state.currentStroke.points.length > 1) {
        ctx.strokeStyle = '#3ECF8E';
        ctx.lineWidth = 3.5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        for (var k = 0; k < state.currentStroke.points.length; k++) {
          var cpt = state.currentStroke.points[k];
          var cvx = cpt.x - scrollX;
          var cvy = cpt.y - scrollY;
          if (k === 0) {
            ctx.moveTo(cvx, cvy);
          } else {
            ctx.lineTo(cvx, cvy);
          }
        }
        ctx.stroke();
      }
    }
    requestAnimationFrame(renderLoop);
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
        if (state.tool === 'inspect') {
          elements.canvas.style.pointerEvents = 'none';
        } else {
          elements.canvas.style.pointerEvents = 'auto';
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

    // Mouse events
    document.addEventListener('mousemove', function (e) {
      if (!state.active) return;

      var pageX = e.clientX + (window.scrollX || window.pageXOffset || 0);
      var pageY = e.clientY + (window.scrollY || window.pageYOffset || 0);

      if (state.tool === 'inspect') {
        var el = document.elementFromPoint(e.clientX, e.clientY);
        if (el && !el.closest('.fw-toolbar') && !el.closest('.fw-trigger') && !el.closest('.fw-popover')) {
          var rect = el.getBoundingClientRect();
          elements.highlight.style.display = 'block';
          elements.highlight.style.top = (rect.top + (window.scrollY || 0)) + 'px';
          elements.highlight.style.left = (rect.left + (window.scrollX || 0)) + 'px';
          elements.highlight.style.width = rect.width + 'px';
          elements.highlight.style.height = rect.height + 'px';
          var sel = getSelector(el);
          elements.label.innerText = sel;
          state.hoveredElement = { el: el, selector: sel };
        }
      }

      if (state.isDrawing && state.tool === 'draw' && state.currentStroke) {
        state.currentStroke.points.push({ x: pageX, y: pageY });
      }
    });

    document.addEventListener('mousedown', function (e) {
      if (!state.active) return;
      if (e.target.closest('.fw-toolbar') || e.target.closest('.fw-trigger') || e.target.closest('.fw-popover')) return;

      var pageX = e.clientX + (window.scrollX || window.pageXOffset || 0);
      var pageY = e.clientY + (window.scrollY || window.pageYOffset || 0);

      if (state.tool === 'draw') {
        state.isDrawing = true;
        state.currentStroke = {
          color: '#3ECF8E',
          width: 3.5,
          points: [{ x: pageX, y: pageY }]
        };
      } else if (state.tool === 'pin') {
        addPin(pageX, pageY);
      }
    });

    document.addEventListener('mouseup', function () {
      if (state.isDrawing && state.currentStroke) {
        state.strokes.push(state.currentStroke);
        state.currentStroke = null;
      }
      state.isDrawing = false;
    });
  }

  function addPin(pageX, pageY) {
    var pinNum = state.pins.length + 1;
    var pin = document.createElement('div');
    pin.className = 'fw-pin';
    pin.style.left = pageX + 'px';
    pin.style.top = pageY + 'px';
    pin.innerText = pinNum;
    document.body.appendChild(pin);

    var popover = document.createElement('div');
    popover.className = 'fw-popover';
    popover.style.left = Math.min(pageX + 10, document.body.clientWidth - 280) + 'px';
    popover.style.top = (pageY + 10) + 'px';

    var sel = state.hoveredElement ? state.hoveredElement.selector : 'Coordenadas (' + Math.round(pageX) + ', ' + Math.round(pageY) + ')';
    popover.innerHTML = `
      <div style="font-size:11px;color:#3ECF8E;margin-bottom:6px;font-family:monospace;">Pin #${pinNum} · ${sel}</div>
      <textarea placeholder="Digite a instrução para o agente (Claude Code / Antigravity / Gemini)..."></textarea>
      <div class="fw-popover-actions">
        <button class="fw-btn" style="background:#3ECF8E;color:#000;" id="fw-save-pin">Salvar Pin</button>
      </div>
    `;
    document.body.appendChild(popover);

    popover.querySelector('#fw-save-pin').addEventListener('click', function () {
      var text = popover.querySelector('textarea').value;
      state.pins.push({ num: pinNum, pageX: pageX, pageY: pageY, selector: sel, text: text });
      popover.remove();
    });
  }

  function clearCanvas() {
    state.strokes = [];
    state.currentStroke = null;
    document.querySelectorAll('.fw-pin, .fw-popover').forEach(e => e.remove());
    state.pins = [];
  }

  function exportReport() {
    var now = new Date();
    var dateStr = now.toISOString().slice(0, 10);
    var timeStr = now.toTimeString().slice(0, 8).replace(/:/g, '-');
    var filename = `feedback-${dateStr}-${timeStr}.md`;

    var reportContent = `# Feedback Visual para Agente de IA (Claude Code / Antigravity / Gemini)\n\n`;
    reportContent += `**Data/Hora:** ${now.toLocaleString()}\n`;
    reportContent += `**URL:** ${window.location.href}\n\n`;
    reportContent += `> [!IMPORTANT]\n`;
    reportContent += `> **Contrato de Limpeza:** Após ler este feedback e implementar todas as alterações solicitadas no código, o Agente de IA DEVE apagar os arquivos da pasta \`docs/feedback/\` para manter o repositório 100% limpo.\n\n`;
    reportContent += `## 📋 Lista de Anotações & Comentários:\n\n`;

    if (state.pins.length === 0) {
      reportContent += `*Nenhum pin de texto adicionado. Foram feitas anotações visuais no canvas com ${state.strokes.length} traços de desenho.*\n`;
    } else {
      state.pins.forEach(function (p) {
        reportContent += `### Pin #${p.num}\n`;
        reportContent += `- **Seletor HTML/CSS:** \`${p.selector}\`\n`;
        reportContent += `- **Posição do Documento:** Y: ${Math.round(p.pageY)}px, X: ${Math.round(p.pageX)}px\n`;
        reportContent += `- **Instrução:** ${p.text || 'Sem descrição'}\n\n`;
      });
    }

    var blob = new Blob([reportContent], { type: 'text/markdown' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();

    alert(`✅ Feedback gerado com sucesso!\n\nPor favor, mova o arquivo '${filename}' baixado para a pasta 'docs/feedback/' do projeto para que o agente (Claude Code / Antigravity / Gemini) processe e limpe.`);
    toggleWidget();
  }

  document.addEventListener('DOMContentLoaded', init);
  if (document.readyState === 'interactive' || document.readyState === 'complete') {
    init();
  }

})();
