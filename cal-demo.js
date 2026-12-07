(function(){
  var raiz = document.getElementById('calDemo');
  if (!raiz) return;
  var MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  var DIAS = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
  var TIPOS = {
    curso: { c: '#1F4FE0', n: 'Curso bíblico' },
    revisita: { c: '#E67E22', n: 'Revisita' },
    predica: { c: '#16A34A', n: 'Predicación' },
    estudio: { c: '#8E44AD', n: 'Estudio' },
    asig: { c: '#E5484D', n: 'Asignación' },
    otro: { c: '#0EA5A4', n: 'Otros' }
  };
  var ICONO = { predica: 'P', estudio: 'E', asig: 'A', otro: 'O' };
  var hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  var vista = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
  var sel = new Date(hoy);
  function minutos(h) {
    var m = h.match(/(\d+):(\d+) (a|p)/);
    var x = (+m[1] % 12) * 60 + (+m[2]);
    return m[3] === 'p' ? x + 720 : x;
  }
  function eventos(f) {
    var d = f.getDate(), w = f.getDay(), sem = Math.ceil(d / 7), l = [];
    if (w === 6) l.push({ t: 'predica', h: '9:00 a. m.', x: 'Salida a predicar', s: 'Grupo de la plaza · 2 h' });
    if (w === 3) l.push({ t: 'predica', h: '4:00 p. m.', x: 'Predicación en la tarde', s: 'Mi Horario · 1 h 30 min' });
    if (w === 1) l.push({ t: 'estudio', h: '8:00 p. m.', x: 'Estudio personal', s: 'Preparar la reunión' });
    if (w === 4) l.push({ t: 'curso', h: '5:30 p. m.', x: 'Ana Lucía Vargas', s: 'Lección 27 · Jr. Bolívar 812', i: 'AL' });
    if (w === 2) l.push({ t: 'curso', h: '6:00 p. m.', x: 'Mario Castillo', s: 'Lección 9 · Av. Balta 230', i: 'MC' });
    if (w === 5 && sem < 5) l.push({ t: 'revisita', h: '3:30 p. m.', x: 'Rosa Huamán', s: 'Quedó pendiente: ¿qué pasa cuando morimos?', i: 'RH' });
    if (d === 8 || d === 22) l.push({ t: 'revisita', h: '11:00 a. m.', x: 'Pedro Rojas', s: 'Llevarle el folleto que pidió', i: 'PR' });
    if (w === 4 && sem === 3) l.push({ t: 'revisita', h: '5:30 p. m.', x: 'Carlos Mendoza', s: 'Segunda visita', i: 'CM' });
    if (d === 11) l.push({ t: 'asig', h: '7:00 p. m.', x: 'Lectura de la Biblia', s: 'Reunión de entre semana' });
    if (d === 23) l.push({ t: 'asig', h: '7:00 p. m.', x: 'Empiece conversaciones', s: 'Ayudante: Pedro' });
    if (d === 14) l.push({ t: 'otro', h: '8:00 a. m.', x: 'Limpieza del Salón', s: 'Grupo 3' });
    l.sort(function (a, b) { return minutos(a.h) - minutos(b.h); });
    l.forEach(function (e) { e.conf = l.some(function (o) { return o !== e && o.h === e.h; }); });
    return l;
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  var flecha = function (d) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (d < 0 ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6') + '"/></svg>'; };
  raiz.innerHTML =
    '<div class="cd-cab"><button type="button" class="cd-nav" data-m="-1" aria-label="Mes anterior">' + flecha(-1) + '</button><b class="cd-mes"></b><button type="button" class="cd-nav" data-m="1" aria-label="Mes siguiente">' + flecha(1) + '</button></div>' +
    '<div class="cd-barra"><span class="cd-chip"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>Mes</span><button type="button" class="cd-hoy">Hoy</button></div>' +
    '<div class="cd-sem" aria-hidden="true"><span>L</span><span>M</span><span>X</span><span>J</span><span>V</span><span>S</span><span>D</span></div>' +
    '<div class="cd-grid"></div>' +
    '<div class="cd-ley">' + Object.keys(TIPOS).map(function (k) { return '<span><i style="background:' + TIPOS[k].c + '"></i>' + TIPOS[k].n + '</span>'; }).join('') + '</div>' +
    '<div class="cd-dia"><b class="cd-tit"></b><span class="cd-cuenta"></span></div>' +
    '<div class="cd-lista" aria-live="polite"></div>' +
    '<span class="cd-fab" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></span>';
  var grid = raiz.querySelector('.cd-grid'), lista = raiz.querySelector('.cd-lista');
  function pintarMes() {
    raiz.querySelector('.cd-mes').textContent = cap(MESES[vista.getMonth()]) + ' ' + vista.getFullYear();
    var y = vista.getFullYear(), m = vista.getMonth();
    var vacios = (new Date(y, m, 1).getDay() + 6) % 7, total = new Date(y, m + 1, 0).getDate(), h = '';
    for (var k = 0; k < vacios; k++) h += '<span class="cd-vacio-d"></span>';
    for (var d = 1; d <= total; d++) {
      var f = new Date(y, m, d), ev = eventos(f);
      var cls = 'cd-d' + (f.getTime() === hoy.getTime() ? ' hoy' : '') + (f.getTime() === sel.getTime() ? ' sel' : '');
      var barras = ev.slice(0, 3).map(function (e) { return '<i style="background:' + TIPOS[e.t].c + '"></i>'; }).join('');
      h += '<button type="button" class="' + cls + '" data-d="' + d + '" aria-label="' + d + ' de ' + MESES[m] + ', ' + ev.length + ' actividades"><span class="cd-n">' + d + '</span><span class="cd-bars">' + barras + '</span></button>';
    }
    grid.innerHTML = h;
  }
  function pintarDia() {
    var ev = eventos(sel);
    raiz.querySelector('.cd-tit').textContent = cap(DIAS[sel.getDay()]) + ' ' + sel.getDate() + ' de ' + MESES[sel.getMonth()];
    raiz.querySelector('.cd-cuenta').textContent = ev.length ? ev.length + (ev.length === 1 ? ' actividad' : ' actividades') : '';
    if (!ev.length) { lista.innerHTML = '<p class="cd-libre">Día libre. Toca otro día para ver tus actividades.</p>'; return; }
    lista.innerHTML = ev.map(function (e, n) {
      var t = TIPOS[e.t];
      return '<div class="cd-it" style="--c:' + t.c + ';animation-delay:' + (n * 60) + 'ms"><span class="cd-av">' + (e.i || ICONO[e.t]) + '</span><div class="cd-tx"><b>' + e.x + '</b><small>' + t.n + ' · ' + e.h + '</small><small class="cd-s">' + e.s + '</small></div>' + (e.conf ? '<span class="cd-conf">Conflicto</span>' : '') + '</div>';
    }).join('');
  }
  raiz.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.classList.contains('cd-nav')) {
      vista = new Date(vista.getFullYear(), vista.getMonth() + (+b.dataset.m), 1);
      sel = new Date(vista.getFullYear(), vista.getMonth(), vista.getMonth() === hoy.getMonth() && vista.getFullYear() === hoy.getFullYear() ? hoy.getDate() : 1);
    } else if (b.classList.contains('cd-hoy')) {
      vista = new Date(hoy.getFullYear(), hoy.getMonth(), 1); sel = new Date(hoy);
    } else if (b.dataset.d) {
      sel = new Date(vista.getFullYear(), vista.getMonth(), +b.dataset.d);
    } else return;
    pintarMes(); pintarDia();
  });
  pintarMes(); pintarDia();
})();
