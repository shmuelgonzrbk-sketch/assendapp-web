(function(){
  var li = document.querySelector('.peg-tema');
  if (!li) return;
  var raiz = document.documentElement;
  function boton() {
    var bs = document.querySelectorAll('header button, header [role="button"]');
    for (var i = 0; i < bs.length; i++) {
      var b = bs[i];
      var t = [b.id, typeof b.className === 'string' ? b.className : '', b.getAttribute('aria-label'), b.getAttribute('title'), Object.keys(b.dataset || {}).join(' ')].join(' ').toLowerCase();
      if (/tema|modo|oscuro|claro|theme|dark/.test(t)) return b;
    }
    return null;
  }
  function pintar() { li.setAttribute('aria-pressed', raiz.dataset.tema === 'oscuro' ? 'true' : 'false'); }
  function cambiar() {
    var b = boton();
    if (b) b.click();
    else {
      var n = raiz.dataset.tema === 'oscuro' ? 'claro' : 'oscuro';
      raiz.dataset.tema = n;
      try { localStorage.setItem('tema', n); } catch (e) {}
    }
    li.classList.remove('peg-pulso'); void li.offsetWidth; li.classList.add('peg-pulso');
  }
  li.addEventListener('click', cambiar);
  li.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cambiar(); } });
  new MutationObserver(pintar).observe(raiz, { attributes: true, attributeFilter: ['data-tema'] });
  pintar();
})();
