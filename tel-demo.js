(function(){
  var raiz = document.querySelector('.tel3d-pantalla');
  if (!raiz) return;
  var fino = matchMedia('(hover:hover) and (pointer:fine)');
  function modo() { raiz.classList.toggle('arrastre', fino.matches); }
  modo(); fino.addEventListener('change', modo);
  raiz.addEventListener('wheel', function (e) {
    if (e.ctrlKey || document.documentElement.classList.contains('pp-abierto') || e.target.closest('.p-mapa,.mini-mapa,.l-hoja')) return;
    e.preventDefault();
    window.scrollBy(0, e.deltaY * (e.deltaMode === 1 ? 16 : 1));
  }, { passive: false });
  var act = null, movio = false, PASO = 44;
  function esRueda(el) { return el.classList.contains('rueda'); }
  function animar(el, dest, ms, fin) {
    var ini = el.scrollTop, t0 = performance.now();
    cancelAnimationFrame(el._raf);
    (function f(t) { var p = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - p, 3); el.scrollTop = ini + (dest - ini) * e; if (p < 1) el._raf = requestAnimationFrame(f); else if (fin) fin(); })(t0);
  }
  function inercia(el, v) {
    cancelAnimationFrame(el._raf);
    if (esRueda(el)) {
      var max = el.scrollHeight - el.clientHeight;
      var dest = Math.max(0, Math.min(max, Math.round((el.scrollTop + v * 140) / PASO) * PASO));
      animar(el, dest, 340, function () { el.classList.remove('libre'); });
      return;
    }
    var ult = performance.now();
    (function f(t) {
      var dt = t - ult; ult = t;
      v *= Math.pow(0.95, dt / 16);
      var antes = el.scrollTop;
      el.scrollTop += v * dt;
      if (Math.abs(v) > 0.02 && el.scrollTop !== antes) el._raf = requestAnimationFrame(f);
    })(ult);
  }
  raiz.addEventListener('pointerdown', function (e) {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    raiz.classList.add('presionando');
    movio = false;
    if (e.target.closest('.p-mapa,.mini-mapa,.l-hoja')) return;
    var el = e.target.closest('.tf-scroll,.rueda');
    if (!el) return;
    cancelAnimationFrame(el._raf);
    act = { el: el, y: e.clientY, top: el.scrollTop, ty: e.clientY, tt: e.timeStamp, v: 0, id: e.pointerId };
  });
  window.addEventListener('pointermove', function (e) {
    if (!act || e.pointerId !== act.id) return;
    var dy = e.clientY - act.y;
    if (!movio && Math.abs(dy) < 6) return;
    if (!movio) {
      movio = true;
      raiz.classList.add('arrastrando');
      if (esRueda(act.el)) act.el.classList.add('libre');
      try { act.el.setPointerCapture(e.pointerId); } catch (x) {}
      var s = getSelection(); if (s) s.removeAllRanges();
      act.y = e.clientY; act.top = act.el.scrollTop; dy = 0;
    }
    act.el.scrollTop = act.top - dy;
    var dt = e.timeStamp - act.tt;
    if (dt > 0) { act.v = 0.8 * (-(e.clientY - act.ty) / dt) + 0.2 * act.v; act.ty = e.clientY; act.tt = e.timeStamp; }
  });
  function soltar(e) {
    raiz.classList.remove('presionando');
    if (!act || e.pointerId !== act.id) return;
    var a = act; act = null;
    raiz.classList.remove('arrastrando');
    if (movio) { if (e.timeStamp - a.tt > 90) a.v = 0; inercia(a.el, a.v); }
    else if (esRueda(a.el)) {
      var sp = e.target.closest('.rueda span');
      if (sp) { a.el.classList.add('libre'); animar(a.el, Array.prototype.indexOf.call(a.el.children, sp) * PASO, 300, function () { a.el.classList.remove('libre'); }); }
    }
  }
  window.addEventListener('pointerup', soltar);
  window.addEventListener('pointercancel', soltar);
  raiz.addEventListener('click', function (e) { if (movio) { e.stopImmediatePropagation(); e.preventDefault(); movio = false; } }, true);
})();
(function(){
  var raiz = document.documentElement, abrir = document.getElementById('ppProbar'), volver = document.getElementById('ppVolver');
  if (volver) volver.addEventListener('click', function (e) {
    try { if (document.referrer && new URL(document.referrer).origin === location.origin && history.length > 1) { e.preventDefault(); history.back(); } } catch (x) {}
  });
  if (!abrir) return;
  function cerrar() { raiz.classList.remove('pp-abierto'); }
  function salir() { if (history.state && history.state.pp) history.back(); else cerrar(); }
  abrir.addEventListener('click', function () {
    raiz.classList.add('pp-abierto');
    try { history.pushState({ pp: 1 }, ''); } catch (e) {}
    setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 60);
  });
  document.addEventListener('click', function (e) {
    if (!raiz.classList.contains('pp-abierto')) return;
    var x = e.target.closest('.tel3d-pantalla .cerrar, .tel3d-pantalla .salir-full');
    if (x) { e.stopImmediatePropagation(); e.preventDefault(); salir(); }
    else if (e.target.closest('.tel3d-pantalla .cancelar')) setTimeout(salir, 0);
  }, true);
  window.addEventListener('popstate', cerrar);
  matchMedia('(min-width:901px)').addEventListener('change', function (e) { if (e.matches) cerrar(); });
})();
