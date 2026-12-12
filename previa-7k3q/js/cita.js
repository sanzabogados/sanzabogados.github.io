// En móvil, el código del editor recoloca la página dentro de .extraContainer y oculta lo demás:
// los botones de cita hay que llevarlos también, justo encima del pie.
(function () {
  var botones = document.querySelector('.cita-bloque');
  if (!botones) return;
  var origen = document.createComment('cita');
  botones.parentNode.insertBefore(origen, botones);
  function colocar() {
    var movil = document.querySelector('.template.mobileV .extraContainer');
    var pie = movil && Array.prototype.filter.call(movil.children, function (e) {
      return e.textContent.indexOf('Copyright') > -1;
    })[0];
    if (pie) {
      if (botones.nextElementSibling !== pie) movil.insertBefore(botones, pie);
    } else if (origen.nextSibling !== botones) {
      origen.parentNode.insertBefore(botones, origen.nextSibling);
    }
  }
  new MutationObserver(colocar).observe(origen.parentNode, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
  window.addEventListener('load', colocar);
  colocar();
})();
