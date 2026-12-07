(function(){
  var raiz = document.querySelector('main.ac');
  if (!raiz) return;
  var input = document.getElementById('acBuscar'), limpiar = document.getElementById('acLimpiar'), res = document.getElementById('acResultado'), vacio = document.getElementById('acVacio');
  var preguntas = Array.prototype.slice.call(raiz.querySelectorAll('.ac-q')), secciones = Array.prototype.slice.call(raiz.querySelectorAll('.ac-sec'));
  var enlaces = Array.prototype.slice.call(raiz.querySelectorAll('.ac-indice a'));
  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  preguntas.forEach(function (q) {
    var t = q.querySelector('.ac-q-t');
    q._titulo = t.textContent;
    q._texto = norm(q.textContent);
    q._abierta = q.open;
  });
  function marcar(t, consulta) {
    var nt = norm(t), i = nt.indexOf(consulta);
    if (!consulta || i < 0) return t.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; });
    var e = function (s) { return s.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); };
    return e(t.slice(0, i)) + '<mark>' + e(t.slice(i, i + consulta.length)) + '</mark>' + e(t.slice(i + consulta.length));
  }
  function filtrar() {
    var q = norm(input.value.trim()), n = 0;
    limpiar.hidden = !q;
    preguntas.forEach(function (p) {
      var ok = !q || q.split(/\s+/).every(function (w) { return p._texto.indexOf(w) >= 0; });
      p.classList.toggle('oculta', !ok);
      p.querySelector('.ac-q-t').innerHTML = marcar(p._titulo, q);
      if (ok) n++;
    });
    secciones.forEach(function (s) { s.classList.toggle('oculta', !s.querySelector('.ac-q:not(.oculta)')); });
    vacio.hidden = !q || n > 0;
    res.textContent = q ? (n ? n + (n === 1 ? ' resultado' : ' resultados') : '') : '';
  }
  input.addEventListener('input', filtrar);
  input.addEventListener('keydown', function (e) { if (e.key === 'Escape') { input.value = ''; filtrar(); } });
  limpiar.addEventListener('click', function () { input.value = ''; filtrar(); input.focus(); });
  var objetivos = enlaces.map(function (a) { return document.getElementById(a.dataset.sec); });
  function activa() {
    var y = window.scrollY + 140, actual = 0;
    objetivos.forEach(function (o, i) { if (o && o.offsetTop <= y) actual = i; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) actual = objetivos.length - 1;
    enlaces.forEach(function (a, i) {
      var on = i === actual;
      if (on !== a.classList.contains('on')) {
        a.classList.toggle('on', on);
        if (on) { a.setAttribute('aria-current', 'true'); var nav = a.parentNode; if (nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: a.offsetLeft - 16, behavior: 'smooth' }); }
        else a.removeAttribute('aria-current');
      }
    });
  }
  var pend = false;
  window.addEventListener('scroll', function () { if (!pend) { pend = true; requestAnimationFrame(function () { pend = false; activa(); }); } }, { passive: true });
  activa();
})();
