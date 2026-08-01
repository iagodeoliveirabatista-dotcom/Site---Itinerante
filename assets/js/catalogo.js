/* Itinerante — Catálogo dinâmico
   Renderiza a grade a partir de window.ItinerantePecas (assets/data/pecas.js).
   Cada card reaproveita o componente .piece e vira um link para peca.html?id=… */

(function () {
  "use strict";

  var grade = document.getElementById("grade");
  var pecas = window.ItinerantePecas || [];
  if (!grade) return;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function cardHTML(p) {
    var href = "peca.html?id=" + encodeURIComponent(p.id);
    return (
      '<a class="piece__link" href="' + href + '">' +
        '<article class="piece">' +
          '<div class="piece__media">' +
            '<div class="photo photo--3x4">' +
              '<img class="photo__img" src="' + esc(p.foto) + '" alt="' + esc(p.alt) + '" loading="lazy">' +
              '<span class="photo__veil"></span>' +
            '</div>' +
            '<button class="piece__save" type="button" aria-pressed="false" ' +
              'aria-label="Salvar ' + esc(p.nome) + '">' +
              '<i class="icon" data-icon="heart" style="--icon-size:16px" aria-hidden="true"></i>' +
            '</button>' +
          '</div>' +
          '<div class="piece__body">' +
            '<p class="eyebrow">' + esc(p.marca) + '</p>' +
            '<h2 class="display display--4">' + esc(p.nome) + '</h2>' +
            '<p class="piece__price">' +
              '<span class="display display--4">' + esc(p.preco) + '</span>' +
              '<span class="piece__retail">' + esc(p.precoVarejo) + ' retail</span>' +
            '</p>' +
            '<p class="piece__meta">' + esc(p.disponibilidade) + ' · ' + esc(p.estado) + '</p>' +
          '</div>' +
        '</article>' +
      '</a>'
    );
  }

  grade.innerHTML = pecas.map(cardHTML).join("");

  // Atualiza a contagem exibida ("X de 214 peças em vitrine")
  var countNum = document.getElementById("catalog-count-num");
  if (countNum) countNum.textContent = String(pecas.length);

  // Reaplica os ícones (Lucide via máscara CSS) nos cards recém-inseridos
  if (window.ItineranteMountIcons) window.ItineranteMountIcons(grade);
})();
