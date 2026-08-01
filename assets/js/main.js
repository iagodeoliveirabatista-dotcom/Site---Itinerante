/* Itinerante — sessão inicial
   Movimento: tudo desliza, nada quica. Deslocamento horizontal quando a ideia é itinerar. */

(function () {
  "use strict";

  var EASE_GLIDE = "power2.out";
  var SHIFT = 16; // deslocamento curto do sistema (8–16px)

  var preload = document.getElementById("preload");
  var counterEl = document.getElementById("preload-counter");
  var header = document.getElementById("header");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function reveal() {
    document.body.dataset.loading = "false";
    if (preload) preload.remove();
    if (header) header.classList.remove("is-hidden-hero");
  }

  /* ----------------------------------------------------------
     Menu Mobile / Drawer
     ---------------------------------------------------------- */
  function setupMobileMenu() {
    var menuBtn = document.querySelector(".header__menu-btn");
    var drawer = document.getElementById("mobile-menu");
    if (!menuBtn || !drawer) return;

    function openDrawer() {
      drawer.setAttribute("aria-hidden", "false");
      menuBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    }

    function closeDrawer() {
      drawer.setAttribute("aria-hidden", "true");
      menuBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }

    menuBtn.addEventListener("click", function () {
      var isOpen = drawer.getAttribute("aria-hidden") === "false";
      if (isOpen) closeDrawer();
      else openDrawer();
    });

    document.querySelectorAll("[data-drawer-close]").forEach(function (el) {
      el.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.getAttribute("aria-hidden") === "false") {
        closeDrawer();
      }
    });
  }

  setupMobileMenu();

  // Sem GSAP (CDN bloqueado) a página continua utilizável.
  if (!window.gsap) {
    reveal();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ----------------------------------------------------------
     Estados iniciais — o preloader cobre a tela enquanto isso
     ---------------------------------------------------------- */
  if (!reduced) {
    gsap.set(".opening__word", { opacity: 0, x: -120 });
    gsap.set("[data-open-meta]", { opacity: 0, y: SHIFT });

    var tracoDraw = document.querySelector(".opening__traco-draw");
    if (tracoDraw) {
      var tracoLen = tracoDraw.getTotalLength();
      gsap.set(tracoDraw, { strokeDasharray: tracoLen, strokeDashoffset: tracoLen });
    }
  }

  /* ----------------------------------------------------------
     Entrada da Abertura ("Deslize Lateral")
     ---------------------------------------------------------- */
  function heroIn() {
    var tl = gsap.timeline({ defaults: { ease: EASE_GLIDE } });
    tl.to(header, { opacity: 1, duration: 0.4 }, 0);

    if (reduced) return tl;

    var tracoDraw = document.querySelector(".opening__traco-draw");

    // O deslize lateral longo da palavra "Itinerante" com desaceleração suave
    tl.to(".opening__word", { opacity: 1, x: 0, duration: 1.25, ease: "power3.out" }, 0.05);

    // O traço gráfico sendo percorrido junto com a palavra
    if (tracoDraw) {
      tl.to(tracoDraw, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" }, 0.2);
      tl.to(".opening__traco-dot", { fill: "#111111", duration: 0.2 }, 1.1);
    }

    // Metadados e textos da abertura
    tl.to("[data-open-meta]", { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 }, 0.3);

    return tl;
  }

  /* ----------------------------------------------------------
     Preloader — o trajeto tracejado sendo percorrido
     ---------------------------------------------------------- */
  function runPreloader() {
    if (reduced || !preload) {
      reveal();
      if (!reduced) heroIn();
      return;
    }

    var draw = preload.querySelector(".preload__draw");
    var len = draw.getTotalLength();
    gsap.set(draw, { strokeDasharray: len, strokeDashoffset: len });

    var counter = { val: 0 };

    var intro = gsap.timeline({ defaults: { ease: "power2.inOut" } });
    intro
      .to(draw, { strokeDashoffset: 0, duration: 0.9 }, 0)
      .to(counter, {
        val: 100,
        duration: 1.05,
        ease: "power1.inOut",
        onUpdate: function () { counterEl.textContent = Math.floor(counter.val) + "%"; }
      }, 0)
      .to(".preload__word", { opacity: 1, duration: 0.4 }, 0.7)
      // destino alcançado: contorno vira preenchido
      .to(".preload__dot-end", { fill: "#111111", duration: 0.24 }, 0.84);

    var introDone = new Promise(function (resolve) { intro.eventCallback("onComplete", resolve); });
    var pageReady = new Promise(function (resolve) {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", resolve, { once: true });
    });

    Promise.all([introDone, pageReady]).then(function () {
      gsap.timeline()
        .to(preload, { opacity: 0, y: -SHIFT, duration: 0.48, ease: "power2.inOut" })
        .add(function () {
          reveal();
          ScrollTrigger.refresh();
          setupSpine();
        })
        .add(heroIn(), "-=0.2");
    });
  }

  runPreloader();

  /* ----------------------------------------------------------
     Selo circular — o trajeto da marca fechado em ciclo
     ---------------------------------------------------------- */
  if (!reduced) {
    gsap.to("[data-badge] .badge__ring", {
      rotation: 360,
      duration: 24,
      ease: "none",
      repeat: -1,
      transformOrigin: "50% 50%"
    });
  }

  /* ----------------------------------------------------------
     Trajeto Decorativo — Linha Tracejada Estática
     Descida suave → curva sob "Itinerante" → nozinho elíptico → descida centralizada
     ---------------------------------------------------------- */
  function setupSpine() {
    if (reduced) return;

    var globalSvg = document.getElementById("global-spine");
    if (!globalSvg) return;

    var docH = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
    var docW = window.innerWidth;
    globalSvg.setAttribute("viewBox", "0 0 " + docW + " " + docH);
    globalSvg.style.height = docH + "px";

    var wordEl = document.querySelector(".opening__word");
    var scrollY = window.scrollY || window.pageYOffset || 0;

    // Âncoras calculadas do DOM real
    var leftMargin = Math.max(28, docW * 0.04);
    var underlineY = 420;

    if (wordEl) {
      var wordRect = wordEl.getBoundingClientRect();
      // Subtrai 64px para garantir que a linha passe bem à esquerda e não encoste na perna da letra I
      leftMargin = Math.max(16, wordRect.left - 64);
      underlineY = wordRect.bottom + scrollY + 22;
    }

    // Eixo de descida centralizado no "gutter" (espaço vazio entre o texto e a imagem)
    var descentX = docW * 0.48; // fallback
    var manifestoCol = document.querySelector(".manifesto__col");
    var manifestoMedia = document.querySelector(".manifesto__media");

    if (manifestoCol && manifestoMedia) {
      var colRect = manifestoCol.getBoundingClientRect();
      var mediaRect = manifestoMedia.getBoundingClientRect();
      // O meio exato do espaço vazio garante que a linha nunca passe sobre as palavras
      descentX = colRect.right + (mediaRect.left - colRect.right) / 2;
    }

    // Nó suave e uniforme (loop perfeito) alinhado ao eixo de descida
    var knotX = descentX; 
    var knotY = underlineY;

    // Fim da linha (onde ela para de descer, seguindo a foto 3)
    var stopY = docH;
    var manifestoSection = document.querySelector(".manifesto");
    if (manifestoSection) {
      var sectionRect = manifestoSection.getBoundingClientRect();
      stopY = sectionRect.bottom + scrollY - 50;
    }

    var f = function (n) { return n.toFixed(1); };

    // Pontos intermediários para organicidade
    var midDescentY = underlineY * 0.4;

    var dPath =
      // 1. Origem: topo esquerdo, desce com leve ondulação pela margem
      "M " + f(leftMargin) + " 0" +
      " C " + f(leftMargin + 8) + " " + f(midDescentY * 0.35) + ", " +
              f(leftMargin - 6) + " " + f(midDescentY) + ", " +
              f(leftMargin + 4) + " " + f(underlineY - 50) +

      // 2. Curva suave para horizontal, passando sob "Itinerante"
      " C " + f(leftMargin + 4) + " " + f(underlineY - 15) + ", " +
              f(leftMargin + 40) + " " + f(underlineY + 2) + ", " +
              f(leftMargin + 100) + " " + f(underlineY) +

      // 3. Corrida horizontal sob o título chegando no nó
      " C " + f(leftMargin + 250) + " " + f(underlineY) + ", " +
              f(knotX - 80) + " " + f(underlineY) + ", " +
              f(knotX) + " " + f(underlineY) +

      // 4. Nó suave e uniforme, ampliado em ~20% mantendo a mesma direção e eixo
      // 4a. Sobe para a direita esticando a "barriga"
      " C " + f(knotX + 85) + " " + f(underlineY) + ", " +
              f(knotX + 110) + " " + f(underlineY - 75) + ", " +
              f(knotX + 55) + " " + f(underlineY - 90) +

      // 4b. Volta para a esquerda e desce cruzando o próprio eixo (descentX)
      " C " + f(knotX) + " " + f(underlineY - 105) + ", " +
              f(descentX) + " " + f(underlineY + 15) + ", " +
              f(descentX) + " " + f(underlineY + 75) +

      // 5. Descida perfeitamente reta e vertical pelo espaço vazio, parando onde foi pedido
      " L " + f(descentX) + " " + f(stopY);

    // Linha tracejada decorativa (estática, sempre visível)
    var spinePath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    spinePath.setAttribute("class", "spine__draw");
    spinePath.setAttribute("d", dPath);
    spinePath.setAttribute("stroke", "currentColor");
    spinePath.setAttribute("stroke-width", "1.8");
    spinePath.setAttribute("stroke-dasharray", "4 7");
    spinePath.setAttribute("stroke-linecap", "round");
    spinePath.setAttribute("fill", "none");
    spinePath.setAttribute("opacity", "0.75"); // Aumentado de 0.28 para ficar bem mais marcante
    spinePath.setAttribute("mask", "url(#spine-mask)"); // Aplica máscara para animação

    // Máscara sólida para animar a linha tracejada (revelando-a aos poucos)
    var defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
    var mask = document.createElementNS("http://www.w3.org/2000/svg", "mask");
    mask.setAttribute("id", "spine-mask");
    
    var maskPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    maskPath.setAttribute("d", dPath);
    maskPath.setAttribute("stroke", "white"); // Branco = visível na máscara
    maskPath.setAttribute("stroke-width", "8"); // Mais largo p/ cobrir a linha tracejada
    maskPath.setAttribute("fill", "none");
    maskPath.setAttribute("stroke-linecap", "round");
    
    mask.appendChild(maskPath);
    defs.appendChild(mask);

    // Ponto de origem cheio
    var originDot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    originDot.setAttribute("cx", f(leftMargin));
    originDot.setAttribute("cy", "0");
    originDot.setAttribute("r", "3");
    originDot.setAttribute("fill", "currentColor");
    originDot.setAttribute("opacity", "0.5");
    // Configura transformOrigin no próprio atributo (melhor compatibilidade com GSAP no SVG)
    originDot.style.transformOrigin = f(leftMargin) + "px 0px"; 

    globalSvg.innerHTML = "";
    globalSvg.appendChild(defs);
    globalSvg.appendChild(spinePath);
    globalSvg.appendChild(originDot);

    // --- Animação de Entrada (DrawSVG) ---
    if (typeof DrawSVGPlugin !== "undefined") {
      gsap.registerPlugin(DrawSVGPlugin);

      // Anima a bolinha de origem surgindo (scale in)
      gsap.fromTo(originDot,
        { scale: 0 },
        { scale: 1, duration: 0.6, ease: "back.out(1.7)", delay: 0.1 }
      );

      // Anima a máscara desenhando a linha principal progressivamente
      gsap.fromTo(maskPath,
        { drawSVG: "0%" },
        { drawSVG: "100%", duration: 2.5, ease: "power2.inOut", delay: 0.4 }
      );
    }

    // Linha vertical de segmento no canto direito (substituindo o scrollbar nativo)
    var rightScrollProgress = document.getElementById("right-scroll-progress");
    if (rightScrollProgress) {
      gsap.to(rightScrollProgress, {
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: function (self) {
            rightScrollProgress.style.height = (self.progress * 100) + "%";
          }
        }
      });
    }
  }

  /* ----------------------------------------------------------
     Trilho horizontal — a peça itinera no eixo x
     Abaixo de 901px ou com movimento reduzido: scroll nativo com snap.
     ---------------------------------------------------------- */
  var mm = gsap.matchMedia();

  if (!reduced) mm.add("(min-width: 901px)", function () {
    var stage = document.querySelector("[data-rail-stage]");
    var track = document.querySelector("[data-rail-track]");
    var fill = document.querySelector("[data-rail-progress]");
    if (!stage || !track) return;

    var distance = function () { return Math.max(0, track.scrollWidth - window.innerWidth); };

    var tween = gsap.to(track, {
      x: function () { return -distance(); },
      ease: "none",
      scrollTrigger: {
        trigger: stage,
        start: "top top",
        end: function () { return "+=" + distance(); },
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: function (self) { gsap.set(fill, { scaleX: self.progress }); }
      }
    });

    return function () {
      tween.scrollTrigger.kill();
      tween.kill();
      gsap.set(track, { clearProps: "transform" });
      gsap.set(fill, { clearProps: "transform" });
    };
  });

  /* ----------------------------------------------------------
     Salvar peça
     ---------------------------------------------------------- */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest(".piece__save");
    if (!btn) return;
    // Impede que o clique no coração acione o link do card (peca.html)
    e.preventDefault();
    btn.setAttribute("aria-pressed", btn.getAttribute("aria-pressed") === "true" ? "false" : "true");
  });
})();

