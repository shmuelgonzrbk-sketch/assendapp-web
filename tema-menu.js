(function(){
  var h = document.documentElement;
  var reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function sync(){
    var t = h.dataset.tema;
    document.querySelectorAll('[data-tema-set]').forEach(function(b){ b.setAttribute('aria-checked', b.dataset.temaSet === t ? 'true' : 'false'); });
    document.querySelectorAll('.tema-switch').forEach(function(s){ s.dataset.activo = t; });
  }
  function poner(t, b){
    if (h.dataset.tema === t) return;
    var aplicar = function(){ h.dataset.tema = t; try { localStorage.setItem('orby-tema', t); } catch (e) {} sync(); };
    if (document.startViewTransition && !reducir && b){
      var r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      h.style.setProperty('--gx', x + 'px');
      h.style.setProperty('--gy', y + 'px');
      h.style.setProperty('--gr', Math.ceil(Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 20) + 'px');
      h.classList.add('vt-tema');
      document.startViewTransition(aplicar).finished.finally(function(){ h.classList.remove('vt-tema'); });
    } else aplicar();
  }
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-tema-set]');
    if (b) poner(b.dataset.temaSet, b);
  });
  new MutationObserver(sync).observe(h, { attributes: true, attributeFilter: ['data-tema'] });
  sync();
  var nav = document.getElementById('menu');
  if (!nav) return;
  var x0 = null, y0 = 0, dx = 0, modo = '';
  nav.addEventListener('touchstart', function(e){
    if (!nav.classList.contains('abierto')) return;
    x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; dx = 0; modo = '';
  }, { passive: true });
  nav.addEventListener('touchmove', function(e){
    if (x0 === null) return;
    var mx = e.touches[0].clientX - x0, my = e.touches[0].clientY - y0;
    if (!modo) { if (Math.abs(mx) < 8 && Math.abs(my) < 8) return; modo = Math.abs(mx) > Math.abs(my) ? 'h' : 'v'; if (modo === 'h') nav.style.setProperty('transition', 'none', 'important'); }
    if (modo !== 'h') return;
    dx = Math.min(0, mx);
    nav.style.setProperty('transform', 'translateX(' + dx + 'px)', 'important');
  }, { passive: true });
  function fin(){
    if (x0 === null) return;
    nav.style.removeProperty('transition');
    nav.style.removeProperty('transform');
    if (modo === 'h' && dx < -70) { var c = nav.querySelector('.menu-cerrar') || document.querySelector('.abrir-menu'); if (c) c.click(); }
    x0 = null; modo = '';
  }
  nav.addEventListener('touchend', fin);
  nav.addEventListener('touchcancel', fin);
})();
(function(){
  var mq = matchMedia('(max-width: 1080px)');
  var nav = document.getElementById('menu');
  var boton = document.querySelector('.abrir-menu');
  if (!nav || !boton) return;
  var x0 = null, y0 = 0, t0 = 0, dx = 0, modo = '', ancho = 0, velo = null;
  function limpiar(){
    ['transition', 'transform', 'visibility'].forEach(function(p){ nav.style.removeProperty(p); });
    if (velo) ['transition', 'opacity', 'visibility'].forEach(function(p){ velo.style.removeProperty(p); });
  }
  document.addEventListener('touchstart', function(e){
    if (!mq.matches || nav.classList.contains('abierto')) return;
    var t = e.touches[0];
    if (t.clientX > 28) return;
    x0 = t.clientX; y0 = t.clientY; t0 = Date.now(); dx = 0; modo = '';
    ancho = nav.getBoundingClientRect().width || Math.min(innerWidth * .86, 360);
    velo = document.querySelector('.menu-velo');
  }, { passive: true });
  document.addEventListener('touchmove', function(e){
    if (x0 === null) return;
    var t = e.touches[0], mx = t.clientX - x0, my = t.clientY - y0;
    if (!modo) {
      if (Math.abs(mx) < 6 && Math.abs(my) < 6) return;
      modo = mx > Math.abs(my) ? 'h' : 'v';
      if (modo !== 'h') { x0 = null; return; }
      nav.style.setProperty('transition', 'none', 'important');
      nav.style.setProperty('visibility', 'visible', 'important');
      if (velo) { velo.style.setProperty('transition', 'none', 'important'); velo.style.setProperty('visibility', 'visible', 'important'); }
    }
    dx = Math.max(0, Math.min(ancho, mx));
    nav.style.setProperty('transform', 'translateX(' + (dx - ancho) + 'px)', 'important');
    if (velo) velo.style.setProperty('opacity', String(dx / ancho), 'important');
  }, { passive: true });
  function fin(){
    if (x0 === null || modo !== 'h') { x0 = null; return; }
    var rapido = dx > 40 && (dx / Math.max(1, Date.now() - t0)) > .5;
    x0 = null;
    if (dx > ancho * .45 || rapido) {
      boton.click();
      requestAnimationFrame(function(){ requestAnimationFrame(limpiar); });
    } else {
      nav.style.removeProperty('transition');
      if (velo) velo.style.removeProperty('transition');
      requestAnimationFrame(limpiar);
    }
  }
  document.addEventListener('touchend', fin);
  document.addEventListener('touchcancel', fin);
})();
(function(){
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('.menu-nav .menu-desp');
    if (!b) return;
    var g = b.closest('.menu-grupo');
    setTimeout(function(){
      if (!g || !g.classList.contains('abierto')) return;
      document.querySelectorAll('.menu-nav .menu-grupo.abierto').forEach(function(o){
        if (o !== g) { var d = o.querySelector('.menu-desp'); if (d) d.click(); }
      });
    }, 0);
  });
})();
