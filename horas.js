(function(){
  var r = document.getElementById('demoHoras');
  if (!r) return;
  var $ = function (s) { return r.querySelector(s); };
  var MESES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
  var MC = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  var DC = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
  var DL = ['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
  var LET = ['S','O','N','D','E','F','M','A','M','J','J','A'];
  var MODOS = [['Regular', 50], ['Auxiliar', 30], ['Auxiliar 15 h', 15]];
  var TIPOS = { revisita: ['Revisita', '#10B981'], estudio: ['Curso bíblico', '#8E24AA'] };
  var PERSONAS = [{ id: 1, n: 'Ana Lucía Vargas', t: 'estudio' }, { id: 2, n: 'Jorge Ramírez', t: 'revisita' }, { id: 3, n: 'Marta Quispe', t: 'revisita' }, { id: 4, n: 'Luis Paredes', t: 'estudio' }, { id: 5, n: 'Rosa Huamán', t: 'revisita' }];
  var IC = {
    MAS: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    MENOS: '<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>',
    X: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    OK: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
  };
  var hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  var sy = hoy.getMonth() >= 8 ? hoy.getFullYear() : hoy.getFullYear() - 1;
  var ANIO = [];
  for (var i = 0; i < 12; i++) ANIO.push({ y: sy + (8 + i > 11 ? 1 : 0), m: (8 + i) % 12 });
  var st = { modo: 0, y: hoy.getFullYear(), m: hoy.getMonth(), sel: new Date(hoy), horas: {}, vis: {}, extra: {}, plan: [0, 0, 0, 0, 0, 0, 0], cal: false, anual: true, act: false };
  var SEM = [52, 47, 55, 51, 49, 53, 50, 48, 54, 46, 52, 50];
  function antes(y1, m1, y2, m2) { return y1 < y2 || (y1 === y2 && m1 < m2); }
  ANIO.forEach(function (a, i) { if (antes(a.y, a.m, hoy.getFullYear(), hoy.getMonth())) st.extra[a.y + '-' + a.m] = SEM[i] * 60; });
  function clave(d) { return d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate(); }
  function per(id) { for (var i = 0; i < PERSONAS.length; i++) if (PERSONAS[i].id === id) return PERSONAS[i]; }
  function totalMes(y, m) { var t = st.extra[y + '-' + m] || 0; Object.keys(st.horas).forEach(function (k) { var p = k.split('-'); if (+p[0] === y && +p[1] === m) t += st.horas[k]; }); return t; }
  function meta() { return MODOS[st.modo][1] * 60; }
  function metaAnual() { return (st.modo === 0 ? 600 : MODOS[st.modo][1] * 12) * 60; }
  function fmtH(min) { min = Math.round(min); if (!min) return '0 h'; var h = Math.floor(min / 60), x = min % 60; return h ? h + ' h' + (x ? ' ' + x + ' min' : '') : x + ' min'; }
  function fmtAn(min) { return Math.round(min) ? fmtH(min) : '0 min'; }
  function mismo(a, b) { return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }
  function esActual() { return st.y === hoy.getFullYear() && st.m === hoy.getMonth(); }
  function toast(t) { var e = $('.tf-toast'); e.textContent = t; e.classList.add('ver'); clearTimeout(toast.t); toast.t = setTimeout(function () { e.classList.remove('ver'); }, 2600); }
  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function proyeccion() {
    var sem = st.plan.reduce(function (a, b) { return a + b; }, 0), ult = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0).getDate(), ex = 0;
    for (var d = hoy.getDate() + 1; d <= ult; d++) ex += st.plan[(new Date(hoy.getFullYear(), hoy.getMonth(), d).getDay() + 6) % 7];
    return { sem: sem, total: totalMes(hoy.getFullYear(), hoy.getMonth()) + ex * 60 };
  }
  function pintarMes() {
    var t = totalMes(st.y, st.m), mt = meta(), act = esActual();
    $('#hMes').textContent = MESES[st.m] + ' ' + st.y;
    $('#hCalMes').textContent = MESES[st.m] + ' ' + st.y;
    $('#hNext').style.visibility = act ? 'hidden' : 'visible';
    $('#hCalNext').style.visibility = act ? 'hidden' : 'visible';
    $('#hModo').textContent = MODOS[st.modo][0];
    $('#hNum').textContent = Math.floor(t / 60);
    $('#hRest').textContent = t % 60 ? (t % 60) + ' min' : '';
    $('#hMeta').textContent = 'de ' + (mt / 60) + ' h';
    var b = $('#hBarra'); b.style.width = Math.min(100, t / mt * 100) + '%'; b.classList.toggle('ok', t >= mt);
    var p = proyeccion();
    $('#hPlanSub').textContent = p.sem ? 'Plan: ' + p.sem + ' h por semana · ' + (p.total >= mt ? 'vas bien' : 'te faltarían ' + Math.ceil((mt - p.total) / 60) + ' h') : 'Arma tu horario y te digo si vas bien cada día';
  }
  function pintarDia() {
    var k = clave(st.sel), v = st.horas[k] || 0, d = st.sel, l = st.vis[k] || [];
    $('#hFecha').textContent = DC[d.getDay()] + ' ' + d.getDate() + ' ' + MC[d.getMonth()];
    $('#hHoyEt').textContent = mismo(d, hoy) ? 'Hoy llevas' : 'Ese día llevas';
    $('#hHoy').textContent = fmtH(v);
    $('#hMenos').disabled = !v;
    $('#hVis').innerHTML = l.length ? l.map(function (id) {
      var p = per(id), t = TIPOS[p.t];
      return '<div class="hz-vrow"><span class="hz-av" style="--c:' + t[1] + '">' + p.n.charAt(0) + '</span><span class="hz-per-tx" style="--c:' + t[1] + '"><b>' + p.n + '</b><small>' + t[0] + '</small></span><button type="button" class="hz-x" data-quitar="' + id + '" aria-label="Quitar">' + IC.X + '</button></div>';
    }).join('') : '<p class="hz-vacio">Ninguna persona registrada aún</p>';
  }
  function pintarCal() {
    $('#hCal').hidden = !st.cal;
    $('#hCalBtn').classList.toggle('abierto', st.cal);
    if (!st.cal) return;
    var off = (new Date(st.y, st.m, 1).getDay() + 6) % 7, ult = new Date(st.y, st.m + 1, 0).getDate(), h = '';
    for (var i = 0; i < off; i++) h += '<span></span>';
    for (var d = 1; d <= ult; d++) {
      var f = new Date(st.y, st.m, d), k = clave(f), c = [];
      if (mismo(f, st.sel)) c.push('sel');
      if (mismo(f, hoy)) c.push('hoy');
      if (st.horas[k] || (st.vis[k] || []).length) c.push('con');
      h += '<button type="button" data-d="' + d + '" class="' + c.join(' ') + '">' + d + '</button>';
    }
    $('#hDias').innerHTML = h;
  }
  function pintarAnual() {
    var tot = 0, idx = 0;
    var vals = ANIO.map(function (a, i) { var v = totalMes(a.y, a.m); tot += v; if (a.y === hoy.getFullYear() && a.m === hoy.getMonth()) idx = i; return v; });
    var g = metaAnual(), pct = Math.min(100, tot / g * 100);
    $('#hPct').textContent = Math.round(pct) + '%';
    $('#hAnBtn').classList.toggle('abierto', st.anual);
    $('#hAnual').hidden = !st.anual;
    $('#hAnNum').textContent = fmtAn(tot);
    $('#hAnDe').textContent = 'De ' + (g / 60) + ' h de objetivo anual';
    $('#hAnillo').style.strokeDashoffset = 169.65 * (1 - pct / 100);
    $('#hAnPct').textContent = pct.toFixed(1) + '%';
    $('#hAnBarra').style.width = pct + '%';
    $('#hProm').textContent = 'Promedio: ' + fmtAn(tot / (idx + 1)) + ' por mes';
    $('#hRestan').textContent = Math.max(0, Math.ceil((g - tot) / 60)) + ' h restantes';
    $('#hActBtn').classList.toggle('abierto', st.act);
    $('#hGraf').hidden = !st.act;
    if (!st.act) return;
    var mt = meta(), mx = Math.max(mt, Math.max.apply(null, vals));
    $('#hGraf').innerHTML = '<span class="hz-meta-l" style="bottom:' + (20 + mt / mx * 96) + 'px"></span>' + vals.map(function (v, i) {
      var c = i === idx ? 'act' : (v >= mt ? 'ok' : '');
      return '<div class="hz-col ' + c + '"><em>' + (i <= idx ? Math.floor(v / 60) : '') + '</em><i style="height:' + (i <= idx ? Math.max(3, v / mx * 96) : 0) + 'px"></i><span>' + LET[i] + '</span></div>';
    }).join('');
  }
  function pintarPlan() {
    $('#hPlanDias').innerHTML = DL.map(function (n, i) {
      return '<div class="hz-pd"><span>' + n + '</span><button type="button" data-pd="' + i + '" data-pv="-1" aria-label="Menos">' + IC.MENOS + '</button><b>' + st.plan[i] + ' h</b><button type="button" data-pd="' + i + '" data-pv="1" aria-label="Más">' + IC.MAS + '</button></div>';
    }).join('');
    var p = proyeccion(), mt = meta(), e = $('#hPlanMsg');
    e.className = 'hz-plan-msg' + (p.sem ? (p.total >= mt ? ' bien' : ' falta') : '');
    e.textContent = !p.sem ? 'Marca las horas que piensas salir cada día y te digo si llegas a tu meta.'
      : p.total >= mt ? 'Vas bien: con ' + p.sem + ' h por semana llegas a unas ' + Math.floor(p.total / 60) + ' h este mes.'
      : 'Con este plan llegarías a ' + Math.floor(p.total / 60) + ' h. Te faltarían ' + Math.ceil((mt - p.total) / 60) + ' h para tu meta.';
  }
  function pintarInforme() {
    var t = totalMes(st.y, st.m), est = {};
    Object.keys(st.vis).forEach(function (k) { var p = k.split('-'); if (+p[0] === st.y && +p[1] === st.m) st.vis[k].forEach(function (id) { if (per(id).t === 'estudio') est[id] = 1; }); });
    $('#hInfTit').textContent = 'Informe de ' + MESES[st.m].toLowerCase() + ' ' + st.y;
    var f = [['Participé en el ministerio', t ? 'Sí' : 'Aún no'], ['Modalidad', MODOS[st.modo][0]], ['Horas', Math.floor(t / 60) + ' h'], ['Cursos bíblicos', Object.keys(est).length]];
    $('#hInfFilas').innerHTML = f.map(function (x) { return '<div class="hz-if"><span>' + x[0] + '</span><b>' + x[1] + '</b></div>'; }).join('');
  }
  function lista() {
    var q = norm($('#hBuscar').value.trim()), ya = st.vis[clave(st.sel)] || [];
    var l = PERSONAS.filter(function (p) { return !q || norm(p.n).indexOf(q) >= 0; });
    $('#hLista').innerHTML = l.length ? l.map(function (p) {
      var t = TIPOS[p.t], h = ya.indexOf(p.id) >= 0;
      return '<button type="button" class="hz-per" data-add="' + p.id + '"' + (h ? ' disabled' : '') + '><span class="hz-av" style="--c:' + t[1] + '">' + p.n.charAt(0) + '</span><span class="hz-per-tx" style="--c:' + t[1] + '"><b>' + p.n + '</b><small>' + t[0] + '</small></span>' + (h ? IC.OK : IC.MAS) + '</button>';
    }).join('') : '<p class="hz-vacio" style="margin:8px 0">No hay coincidencias</p>';
  }
  function pintar() { pintarMes(); pintarDia(); pintarCal(); pintarAnual(); }
  function abrir(s) { $(s).classList.add('ver'); }
  function cerrarCapas() { Array.prototype.forEach.call(r.querySelectorAll('.hz-capa.ver'), function (c) { c.classList.remove('ver'); }); }
  function mover(d) {
    var m = st.m + d, y = st.y;
    if (m < 0) { m = 11; y--; }
    if (m > 11) { m = 0; y++; }
    if (antes(hoy.getFullYear(), hoy.getMonth(), y, m)) return;
    st.y = y; st.m = m;
    st.sel = (y === hoy.getFullYear() && m === hoy.getMonth()) ? new Date(hoy) : new Date(y, m, 1);
    pintar();
  }
  function sumar(n) {
    var k = clave(st.sel), mt = meta(), a = totalMes(st.y, st.m), v = Math.max(0, Math.min(1440, (st.horas[k] || 0) + n));
    if (v) st.horas[k] = v; else delete st.horas[k];
    pintar();
    if (a < mt && totalMes(st.y, st.m) >= mt) toast('¡Llegaste a tu meta de ' + (mt / 60) + ' h este mes!');
  }
  $('#hBuscar').addEventListener('input', lista);
  r.addEventListener('click', function (e) {
    if (e.target.classList && e.target.classList.contains('hz-capa')) { cerrarCapas(); return; }
    var b = e.target.closest('button'); if (!b) return;
    var a = b.dataset.acc;
    if (a === 'prev') mover(-1);
    else if (a === 'next') mover(1);
    else if (a === 'modo') { st.modo = (st.modo + 1) % MODOS.length; pintar(); toast('Modalidad: ' + MODOS[st.modo][0] + ' · meta de ' + MODOS[st.modo][1] + ' h al mes'); }
    else if (a === 'plan') toast('En la app planeas tu semana desde Mi Horario');
    else if (a === 'menos') sumar(-30);
    else if (a === 'mas') sumar(30);
    else if (b.dataset.sum) sumar(+b.dataset.sum);
    else if (a === 'anadir') { $('#hBuscar').value = ''; lista(); abrir('#hDlg'); }
    else if (b.dataset.add) { var k = clave(st.sel); st.vis[k] = st.vis[k] || []; if (st.vis[k].indexOf(+b.dataset.add) < 0) st.vis[k].push(+b.dataset.add); cerrarCapas(); pintar(); toast('Visita registrada'); }
    else if (b.dataset.quitar) { var k2 = clave(st.sel); st.vis[k2] = (st.vis[k2] || []).filter(function (x) { return x !== +b.dataset.quitar; }); pintar(); }
    else if (a === 'cal') { st.cal = !st.cal; pintar(); }
    else if (b.dataset.d) { st.sel = new Date(st.y, st.m, +b.dataset.d); pintar(); }
    else if (a === 'anual') { st.anual = !st.anual; pintar(); }
    else if (a === 'act') { st.act = !st.act; pintar(); }
    else if (a === 'informe') { pintarInforme(); abrir('#hInf'); }
    else if (a === 'compartir') { cerrarCapas(); toast('En la app lo envías por WhatsApp a tu grupo'); }
    else if (a === 'cerrar') cerrarCapas();
    else if (b.dataset.pd) { var i = +b.dataset.pd; st.plan[i] = Math.max(0, Math.min(10, st.plan[i] + (+b.dataset.pv))); pintarPlan(); pintarMes(); }
    else if (b.dataset.nav && b.dataset.nav !== 'horas') toast('En esta demo solo está la pantalla de horas');
  });
  pintar();
})();
