/* Itinerante — Icon
   Aplica o SVG Lucide como máscara CSS para que o ícone herde a cor do texto.
   Uso: <i class="icon" data-icon="heart" style="--icon-size:18px" aria-hidden="true"></i>
   Requer window.ItineranteIconBase apontando para a pasta de ícones. */

(function () {
  function mountIcons(root) {
    var base = window.ItineranteIconBase || "assets/icons";
    var nodes = (root || document).querySelectorAll("[data-icon]");

    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      // URL absoluta: dentro de custom property, caminho relativo resolve
      // contra o CSS que a consome, não contra o documento.
      var href = new URL(base + "/" + el.dataset.icon + ".svg", document.baseURI).href;
      el.style.setProperty("--icon-url", 'url("' + href + '")');
    }
  }

  window.ItineranteMountIcons = mountIcons;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { mountIcons(); });
  } else {
    mountIcons();
  }
})();
