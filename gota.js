(function(){
  if (!('onpagereveal' in window)) return;
  var reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var h = document.documentElement;
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (a.origin !== location.origin || a.hasAttribute('download')) return;
    if (a.pathname === location.pathname && a.hash) return;
    var x = e.clientX, y = e.clientY;
    if (!x && !y) { x = innerWidth / 2; y = innerHeight / 2; }
    try { sessionStorage.setItem('gota', JSON.stringify({ x: x, y: y, t: Date.now() })); } catch (err) {}
  }, true);
  addEventListener('pageswap', function(e){
    if (!e.viewTransition) return;
    h.classList.add('navegando');
    document.querySelectorAll('.menu-grupo.abierto').forEach(function(g){ g.classList.remove('abierto'); });
    document.activeElement && document.activeElement.blur && document.activeElement.blur();
  });
  addEventListener('pageshow', function(){ h.classList.remove('navegando'); });
  addEventListener('pagereveal', function(e){
    if (!e.viewTransition || reducir) return;
    var d = null;
    try { d = JSON.parse(sessionStorage.getItem('gota')); sessionStorage.removeItem('gota'); } catch (err) {}
    if (!d || Date.now() - d.t > 8000) d = { x: innerWidth / 2, y: innerHeight / 2 };
    var r = Math.hypot(Math.max(d.x, innerWidth - d.x), Math.max(d.y, innerHeight - d.y));
    h.style.setProperty('--gx', d.x + 'px');
    h.style.setProperty('--gy', d.y + 'px');
    h.style.setProperty('--gr', Math.ceil(r + 20) + 'px');
    var capa = document.createElement('div');
    capa.className = 'gota-capa';
    capa.setAttribute('aria-hidden', 'true');
    capa.style.setProperty('--gx', d.x + 'px');
    capa.style.setProperty('--gy', d.y + 'px');
    capa.innerHTML = '<i class="gota-punto"></i><i class="gota-anillo"></i><i class="gota-anillo"></i><i class="gota-anillo"></i>';
    h.appendChild(capa);
    e.viewTransition.finished.finally(function(){ setTimeout(function(){ capa.remove(); }, 400); });
  });
})();
