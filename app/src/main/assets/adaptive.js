/* ═══ Адаптер Numbra: подгонка под любое разрешение экрана ═══ */
(function () {
  'use strict';

  // корректная высота вьюпорта (100vh на мобильных врёт из-за адресной строки/панелей)
  function setVH() {
    var h = window.innerHeight;
    document.documentElement.style.setProperty('--vh', (h * 0.01) + 'px');
    document.documentElement.style.setProperty('--app-h', h + 'px');
  }

  // доски и крупные фиксированные полотна вписываем в экран масштабом
  function fitFixed() {
    var nodes = document.querySelectorAll('.board');
    for (var i = 0; i < nodes.length; i++) {
      var b = nodes[i];
      b.style.transform = 'none';
      var wrap = b.closest('.board-wrap') || b.parentElement;
      if (!wrap) continue;
      var r = b.getBoundingClientRect();
      var aw = wrap.clientWidth - 12;
      var ah = wrap.clientHeight - 12;
      if (!r.width || !r.height || aw <= 0 || ah <= 0) continue;
      var s = Math.min(1, aw / r.width, ah / r.height);
      if (s < 0.999) {
        b.style.transformOrigin = 'center center';
        b.style.transform = 'scale(' + s + ')';
      }
    }
  }

  function apply() {
    setVH();
    fitFixed();
  }

  window.addEventListener('resize', function () { setTimeout(apply, 120); });
  window.addEventListener('orientationchange', function () { setTimeout(apply, 250); });
  document.addEventListener('DOMContentLoaded', function () { setTimeout(apply, 250); setTimeout(apply, 900); });
  setTimeout(apply, 100);
})();
