(function(){
  var r = document.getElementById('demoForm');
  if (!r) return;
  var $ = function (s) { return r.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(r.querySelectorAll(s)); };
  var COLORES = [['tomate','Tomate','#E53935'],['flamenco','Flamenco','#E67C73'],['mandarina','Mandarina','#F4511E'],['platano','Plátano','#F6BF26'],['salvia','Salvia','#33B679'],['albahaca','Albahaca','#0B8043'],['pavo_real','Pavo real','#039BE5'],['arandano','Arándano','#3F51B5'],['lavanda','Lavanda','#7986CB'],['uva','Uva','#8E24AA']];
  var PUBS = ['¿Quién es Dios?','¿Vale la pena vivir?','¿Qué sentido tiene la vida?','¿Nos sentiremos seguros algún día?','6 lecciones imprescindibles para sus hijos','La Biblia puede mejorar su vida','En busca de la verdad','¿Qué es el Reino de Dios?','Bendiciones eternas de un Dios de amor','Cómo calmar el estrés','Respuestas a 5 preguntas sobre el sufrimiento','¿Tiene cura el prejuicio?','¿Le gustaría disfrutar de la vida para siempre?','¿Viviremos algún día sin tristeza ni dolor?','¿Podrán volver a vivir sus seres queridos que han muerto?','¿Quién es el Dios verdadero?','¿Qué hará el Reino de Dios para resolver nuestros problemas?','¿Escucha Dios nuestras oraciones?','¿Está Dios contento con todas las religiones?','¿Será posible que los muertos vuelvan a vivir?','¿Dejaremos de sufrir algún día?','¿Quién controla realmente el mundo?','¿Qué hace falta para ser una familia feliz?','¿Qué es para usted la Biblia?','¡Disfrute de la vida para siempre!','Qué hacer cuando la soledad duele','Qué hacer cuando suben los precios','¿Qué está pasando con el respeto?','¿Qué será de nuestro planeta?','¿Es posible alcanzar la paz mundial?','Un mundo sin guerras es posible','Una guía confiable para hacer lo correcto','La salud mental: La ayuda que da la Biblia'];
  var AVISOS = [[15,'15 min antes'],[30,'30 min antes'],[60,'1 hora antes'],[120,'2 horas antes'],[1440,'1 día antes']];
  var DC = ['dom','lun','mar','mié','jue','vie','sáb'], DL = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'], MC = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  var CENTRO = [-7.8126, -78.0486];
  var q = new URLSearchParams(location.search);
  var st;
  function base() { return { tipo: q.get('tipo') === 'curso' ? 'estudio' : 'revisita', color: null, lat: null, lng: null, estado: 'pendiente', fecha: null, hora: null, notificar: true, avisos: [1440], personalizar: false, repetir: 'una_vez', nota: '', intento: false, rh: 0, rm: 0, visitas: [] }; }
  st = base();
  var mapa = null, mini = null, cargando = null, calleActual = null;
  function pant(n) { $$('.tf-pant').forEach(function (p) { p.classList.toggle('activa', p.dataset.p === n); }); }
  function toast(t) { var e = $('.tf-toast'); e.textContent = t; e.classList.add('ver'); clearTimeout(toast.t); toast.t = setTimeout(function () { e.classList.remove('ver'); }, 2600); }
  function flotar(i) { var f = i.closest('.of'); if (f) f.classList.toggle('flot', document.activeElement === i || i.value !== ''); }
  $$('.of input, .of textarea').forEach(function (i) { ['focus', 'blur', 'input'].forEach(function (ev) { i.addEventListener(ev, function () { flotar(i); }); }); flotar(i); });
  function fecha(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function fechaBonita(s) { var d = fecha(s); var t = DC[d.getDay()] + ' ' + d.getDate() + ' ' + MC[d.getMonth()] + ' ' + d.getFullYear(); return t.charAt(0).toUpperCase() + t.slice(1); }
  function minTxt(m) { if (m % 1440 === 0) return (m / 1440) + (m === 1440 ? ' día' : ' días'); var h = Math.floor(m / 60), x = m % 60, o = []; if (h) o.push(h + (h === 1 ? ' hora' : ' horas')); if (x) o.push(x + ' min'); return o.join(' '); }
  function colorClave() { return st.color || (st.tipo === 'estudio' ? 'uva' : 'mandarina'); }
  function hex(k) { for (var i = 0; i < COLORES.length; i++) if (COLORES[i][0] === k) return COLORES[i][2]; return '#F4511E'; }
  var cc = $('#fColores');
  cc.innerHTML = COLORES.map(function (c) { return '<button type="button" class="col" data-c="' + c[0] + '" style="--c:' + c[2] + '" aria-label="' + c[1] + '"><span></span></button>'; }).join('');
  function pintarColor() { var k = colorClave(); $$('.col').forEach(function (b) { b.classList.toggle('sel', b.dataset.c === k); }); }
  function pintarTipo() {
    $$('[data-tipo]').forEach(function (b) { b.classList.toggle('sel', b.dataset.tipo === st.tipo); });
    $$('.solo-estudio').forEach(function (e) { e.hidden = st.tipo !== 'estudio'; });
    pintarColor();
  }
  function pintarEstado() { $$('[data-estado]').forEach(function (b) { b.classList.toggle('sel', b.dataset.estado === st.estado); }); }
  function sugerir() {
    var v = $('#fPub').value.trim().toLowerCase(), box = $('#fSug');
    var l = v ? PUBS.filter(function (s) { var t = s.toLowerCase(); return t.indexOf(v) >= 0 && t !== v; }).slice(0, 4) : [];
    box.innerHTML = ''; l.forEach(function (s) { var b = document.createElement('button'); b.type = 'button'; b.className = 'sug'; b.textContent = s; box.appendChild(b); });
    box.hidden = !l.length;
  }
  $('#fPub').addEventListener('input', sugerir);
  function lib() {
    if (window.maplibregl) return Promise.resolve();
    if (cargando) return cargando;
    cargando = new Promise(function (ok, mal) {
      var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = '/vendor/maplibre-gl.css'; document.head.appendChild(l);
      var s = document.createElement('script'); s.src = '/vendor/maplibre-gl.js'; s.onload = ok; s.onerror = mal; document.head.appendChild(s);
    });
    return cargando;
  }
  function estilo() { return document.documentElement.dataset.tema === 'oscuro' ? 'https://tiles.openfreemap.org/styles/dark' : 'https://tiles.openfreemap.org/styles/liberty'; }
  function pintarUbic() {
    var t = st.lat !== null;
    $('#fUbic').classList.toggle('ok', t);
    $('#fUbicTit').textContent = t ? 'Ubicación registrada' : 'Registrar automáticamente';
    $('#fUbicSub').textContent = t ? st.lat.toFixed(5) + ', ' + st.lng.toFixed(5) : 'Toca estando en su casa y tu GPS la guarda sola';
    $('#fRegTxt').textContent = t ? 'Actualizar' : 'Registrar';
    $('#fElegir').hidden = t; $('#fMiniCaja').hidden = !t;
    if (t) lib().then(function () {
      var c = [st.lng, st.lat];
      if (!mini) mini = new maplibregl.Map({ container: $('#fMini'), style: estilo(), center: c, zoom: 16.8, interactive: false, attributionControl: false });
      else { mini.resize(); mini.jumpTo({ center: c }); }
    }).catch(function () {});
  }
  function calle() {
    if (!mapa) return null;
    var c = mapa.project(mapa.getCenter()), mejor = null, md = 1e9;
    mapa.queryRenderedFeatures([[c.x - 60, c.y - 60], [c.x + 60, c.y + 60]]).forEach(function (f) {
      if (f.sourceLayer !== 'transportation_name' || !f.properties || !f.properties.name) return;
      var g = f.geometry, pts = g.type === 'LineString' ? g.coordinates : g.type === 'MultiLineString' ? [].concat.apply([], g.coordinates) : [];
      pts.forEach(function (p) { var s = mapa.project(p), d = Math.hypot(s.x - c.x, s.y - c.y); if (d < md) { md = d; mejor = f.properties.name; } });
    });
    return mejor;
  }
  function abrirMapa() {
    pant('picker');
    lib().then(function () {
      var c = st.lat !== null ? [st.lng, st.lat] : [CENTRO[1], CENTRO[0]];
      var leer = function () { calleActual = calle(); $('#pCalle').textContent = calleActual || 'Sin nombre de calle'; };
      if (!mapa) {
        mapa = new maplibregl.Map({ container: $('#pMapa'), style: estilo(), center: c, zoom: 17.5, attributionControl: { compact: true } });
        mapa.on('movestart', function () { $('.p-pin').classList.add('arriba'); $('#pCalle').textContent = 'Buscando…'; });
        mapa.on('move', function () { var n = calle(); if (n) $('#pCalle').textContent = n; });
        mapa.on('moveend', function () { $('.p-pin').classList.remove('arriba'); leer(); });
        mapa.on('idle', leer);
      } else mapa.jumpTo({ center: c });
      setTimeout(function () { mapa.resize(); leer(); }, 480);
    }).catch(function () { toast('No se pudo cargar el mapa. Revisa tu conexión.'); pant('form'); });
  }
  function pintarFecha() {
    $('#fFechaTxt').textContent = st.fecha ? fechaBonita(st.fecha) : '';
    $('#fHoraTxt').textContent = st.hora || '';
    $('#fFechaTxt').closest('.of').classList.toggle('flot', !!st.fecha);
    $('#fHoraTxt').closest('.of').classList.toggle('flot', !!st.hora);
    $('#fQuitar').hidden = !st.fecha;
    $('#fNotiSub').textContent = st.fecha ? 'Aviso en el teléfono antes de la visita' : 'Elige una fecha para activar el aviso';
    var d = st.fecha ? fecha(st.fecha) : null, h = st.hora ? ', ' + st.hora : '';
    $('#fRep1').textContent = d ? 'Solo el ' + DC[d.getDay()] + ' ' + d.getDate() + ' ' + MC[d.getMonth()] : 'Solo ese día';
    var dl = d ? DL[d.getDay()] : null; if (dl && dl.slice(-1) !== 's') dl += 's';
    $('#fRep2').textContent = d ? 'Todos los ' + dl + h : 'Mismo día cada semana';
  }
  function pintarNoti() {
    $('#fNoti').setAttribute('aria-checked', st.notificar ? 'true' : 'false');
    $('#fNotiCaja').classList.toggle('on', st.notificar);
    $('#fNotiMas').hidden = !st.notificar;
    var h = '';
    AVISOS.forEach(function (a) { h += fila(a[1], st.avisos.indexOf(a[0]) >= 0, 'data-av="' + a[0] + '"'); });
    st.avisos.filter(function (m) { return !AVISOS.some(function (a) { return a[0] === m; }); }).sort(function (a, b) { return b - a; })
      .forEach(function (m) { h += fila(minTxt(m) + ' antes', true, 'data-av="' + m + '"'); });
    h += fila('Personalizar', st.personalizar, 'data-pers="1"');
    $('#fAvisos').innerHTML = h;
    $('#fRuedas').hidden = !st.personalizar;
    $('#fSinAvisos').hidden = st.avisos.length > 0;
    $$('[data-rep]').forEach(function (b) { b.classList.toggle('sel', b.dataset.rep === st.repetir); });
  }
  function fila(t, on, attr) { return '<button type="button" class="fila' + (on ? ' on' : '') + '" ' + attr + '><span class="chk"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>' + t + '</button>'; }
  function rueda(id, max) {
    var el = $(id), h = '';
    for (var i = 0; i <= max; i++) h += '<span>' + (i < 10 ? '0' : '') + i + '</span>';
    el.innerHTML = h;
    var t;
    el.addEventListener('scroll', function () {
      clearTimeout(t);
      t = setTimeout(function () {
        var n = Math.round(el.scrollTop / 44);
        $$(id + ' span').forEach(function (s, i) { s.classList.toggle('sel', i === n); });
        if (id === '#fRH') st.rh = n; else st.rm = n;
        var tot = st.rh * 60 + st.rm;
        $('#fRuedaTxt').textContent = tot ? 'Avisar ' + minTxt(tot) + ' antes' : 'Desliza para elegir cuánto antes';
        $('#fRuedaTxt').classList.toggle('on', !!tot);
        $('#fAgregar').disabled = !tot;
      }, 60);
    });
  }
  rueda('#fRH', 48); rueda('#fRM', 59);
  function pintarNota() {
    var t = st.nota.trim();
    $('#fLibTxt').textContent = t || 'Toca para escribir la primera página';
    $('#fLib').classList.toggle('vacia', !t);
    $('#fLibRes').textContent = t ? 'Página de hoy lista · se guarda con la persona' : '';
  }
  var ML = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  var IC = {
    HOME: '<svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" fill="currentColor" stroke="none"/></svg>',
    TEL: '<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" fill="currentColor" stroke="none"/></svg>',
    LOC: '<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" fill="currentColor" stroke="none"/></svg>',
    MAP: '<svg viewBox="0 0 24 24"><path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z" fill="currentColor" stroke="none"/></svg>',
    LUZ: '<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" fill="currentColor" stroke="none"/></svg>',
    LIBS: '<svg viewBox="0 0 24 24"><rect x="7" y="3" width="13" height="15" rx="2" fill="currentColor" stroke="none"/><path d="M4 7v12a2 2 0 0 0 2 2h11"/></svg>',
    MARC: '<svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4z" fill="currentColor" stroke="none"/></svg>',
    OK: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" stroke-width="2.6"/></svg>'
  };
  var origenLib = 'form';
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fil(ic, et, v) { return '<div class="fx-fila"><span class="fx-fi">' + IC[ic] + '</span><div><small>' + et + '</small><b>' + esc(v) + '</b></div></div>'; }
  function corto(m) { if (m % 1440 === 0) { var n = m / 1440; return n + (n === 1 ? ' día' : ' días'); } var h = Math.floor(m / 60), x = m % 60; return [h ? h + ' h' : '', x ? x + ' min' : ''].filter(Boolean).join(' '); }
  function mayus(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function fechaLarga(s, h) { var d = fecha(s); return mayus(DL[d.getDay()]) + ' ' + d.getDate() + ' de ' + ML[d.getMonth()] + (h ? ' · ' + h : ''); }
  function val(id) { return $(id).value.trim(); }
  function renderFicha() {
    var nom = val('#fNombre');
    $('#kCab').style.setProperty('--c', hex(colorClave()));
    $('#kAv').textContent = nom.charAt(0).toUpperCase();
    $('#kNom').textContent = nom;
    $('#kTipo').textContent = st.tipo === 'estudio' ? 'Curso bíblico' : 'Revisita';
    var E = { pendiente: ['Pendiente', '#64748B'], interesado: ['Interesado', '#10B981'], regular: ['Estudio regular', '#3B82F6'] }[st.estado];
    $('#kEst').textContent = E[0]; $('#kEst').style.setProperty('--c', E[1]);
    $('#kFecha').textContent = st.fecha ? fechaLarga(st.fecha, st.hora) : 'Sin visita programada';
    $('#kFecha').classList.toggle('fx-nada', !st.fecha);
    var av = !!(st.fecha && st.notificar && st.avisos.length);
    $('#kAvisos').hidden = !av; $('#kAvDiv').hidden = !av;
    if (av) $('#kAvisosTx').textContent = 'Avisos: ' + st.avisos.slice().sort(function (a, b) { return b - a; }).map(corto).join(', ') + ' antes' + (st.repetir === 'semanal' ? ' · cada semana' : '');
    var h = '';
    if (val('#fPreg')) h += '<div class="fx-preg"><small>Pregunta pendiente</small><p>' + esc(val('#fPreg')) + '</p></div>';
    if (val('#fTema')) h += fil('LUZ', 'Tema', val('#fTema'));
    if (val('#fPub')) h += fil('LIBS', 'Publicación', val('#fPub'));
    if (st.tipo === 'estudio' && val('#fProg')) h += fil('MARC', 'Progreso', val('#fProg'));
    $('#kEstudio').innerHTML = h || '<p class="fx-vacio">Sin datos de estudio todavía</p>';
    h = '';
    if (val('#fDir')) h += fil('HOME', 'Dirección', val('#fDir'));
    if (val('#fTerr')) h += fil('MAP', 'Territorio', val('#fTerr'));
    if (val('#fTel')) h += fil('TEL', 'Teléfono', val('#fTel'));
    if (st.lat !== null) h += fil('LOC', 'Ubicación', 'Registrada · toca "Cómo llegar"');
    $('#kContacto').innerHTML = h || '<p class="fx-vacio">Sin datos de contacto todavía</p>';
    var n = st.nota.trim();
    $('#kLibTxt').textContent = n || 'Sin notas todavía';
    $('#kLib').classList.toggle('vacia', !n);
    $('#kVisitas').innerHTML = st.visitas.length ? st.visitas.slice().reverse().map(function (v, i) { return '<div class="fx-vis" style="animation-delay:' + (i * 40) + 'ms"><span>' + IC.OK + '</span><div><b>Visita completada</b><small>' + v + '</small></div></div>'; }).join('') : '<p class="fx-vacio">Todavía no hay visitas registradas</p>';
  }
  function guardar() {
    st.intento = true;
    var nom = val('#fNombre'), campo = $('#fNombre').closest('.of');
    campo.classList.toggle('error', !nom);
    $('#fNombreAyuda').hidden = !!nom;
    if (!nom) { $('.tf-form .tf-scroll').scrollTo({ top: 0, behavior: 'smooth' }); toast('El nombre es obligatorio'); return; }
    renderFicha();
    pant('ficha');
    $('[data-p="ficha"] .tf-scroll').scrollTop = 0;
    toast('Guardado. Es una demo: nada sale de tu navegador.');
  }
  function marcar() {
    var d = new Date(), hh = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
    st.visitas.push(mayus(DC[d.getDay()]) + ' ' + d.getDate() + ' ' + MC[d.getMonth()] + ' · ' + hh);
    var msg = 'Visita marcada como completada';
    if (st.fecha && st.repetir === 'semanal') {
      var f = fecha(st.fecha); f.setDate(f.getDate() + 7);
      st.fecha = f.getFullYear() + '-' + ('0' + (f.getMonth() + 1)).slice(-2) + '-' + ('0' + f.getDate()).slice(-2);
      $('#fFechaIn').value = st.fecha; pintarFecha();
      msg = 'Completada. Próxima: ' + fechaLarga(st.fecha, st.hora);
    }
    renderFicha(); toast(msg);
  }
  function accion(k) {
    var tel = val('#fTel');
    if (k === 'llamar') toast(tel ? 'En la app se abre la llamada a ' + tel : 'Agrega un teléfono para poder llamar');
    else if (k === 'whatsapp') toast(tel ? 'En la app se abre WhatsApp con ' + tel : 'Agrega un teléfono para escribirle');
    else if (k === 'llegar') toast(st.lat !== null ? 'En la app se abre la ruta hasta su casa' : 'Registra su ubicación para ver cómo llegar');
    else toast('En la app compartes su ficha por WhatsApp u otras apps');
  }
  function reiniciar() {
    st = base();
    $$('.of input, .of textarea').forEach(function (i) { if (i.type !== 'date' && i.type !== 'time') i.value = ''; flotar(i); });
    $('#fFechaIn').value = ''; $('#fHoraIn').value = '';
    $('#fNombre').closest('.of').classList.remove('error'); $('#fNombreAyuda').hidden = true;
    $('#fSug').hidden = true; $('#fLibArea').value = '';
    pintarTipo(); pintarEstado(); pintarUbic(); pintarFecha(); pintarNoti(); pintarNota(); pant('form');
    $('.tf-form .tf-scroll').scrollTo({ top: 0 });
  }
  function abrirSelector(id) { var i = $(id); try { i.showPicker(); } catch (e) { i.focus(); i.click(); } }
  $('#fFechaIn').addEventListener('change', function () { st.fecha = this.value || null; pintarFecha(); });
  $('#fHoraIn').addEventListener('change', function () { st.hora = this.value || null; pintarFecha(); });
  $('#fNombre').addEventListener('input', function () { if (st.intento && this.value.trim()) { this.closest('.of').classList.remove('error'); $('#fNombreAyuda').hidden = true; } });
  r.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.tipo) { st.tipo = b.dataset.tipo; pintarTipo(); }
    else if (b.dataset.c) { st.color = b.dataset.c; pintarColor(); }
    else if (b.dataset.estado) { st.estado = b.dataset.estado; pintarEstado(); }
    else if (b.classList.contains('sug')) { $('#fPub').value = b.textContent; flotar($('#fPub')); sugerir(); }
    else if (b.id === 'fReg') {
      b.disabled = true; $('#fRegTxt').textContent = 'Buscando…';
      setTimeout(function () { st.lat = CENTRO[0] + (Math.random() - 0.5) * 0.004; st.lng = CENTRO[1] + (Math.random() - 0.5) * 0.004; b.disabled = false; pintarUbic(); toast('Ubicación registrada (simulada en esta demo)'); }, 1100);
    }
    else if (b.id === 'fElegir' || b.id === 'fAjustar') abrirMapa();
    else if (b.id === 'pUsar') {
      if (mapa) { var m = mapa.getCenter(); st.lat = m.lat; st.lng = m.lng; }
      if (!$('#fDir').value.trim() && calleActual) { $('#fDir').value = calleActual; flotar($('#fDir')); }
      pant('form'); pintarUbic();
    }
    else if (b.id === 'pMiUbic') { if (mapa) mapa.flyTo({ center: [CENTRO[1], CENTRO[0]], zoom: 17 }); }
    else if (b.classList.contains('volver')) pant(b.closest('[data-p="libreta"]') && origenLib === 'ficha' ? 'ficha' : 'form');
    else if (b.id === 'fFechaBtn') abrirSelector('#fFechaIn');
    else if (b.id === 'fHoraBtn') abrirSelector('#fHoraIn');
    else if (b.id === 'fQuitar') { st.fecha = null; st.hora = null; $('#fFechaIn').value = ''; $('#fHoraIn').value = ''; pintarFecha(); }
    else if (b.id === 'fNoti') { st.notificar = !st.notificar; pintarNoti(); }
    else if (b.dataset.av) { var m2 = +b.dataset.av, i = st.avisos.indexOf(m2); if (i >= 0) st.avisos.splice(i, 1); else st.avisos.push(m2); pintarNoti(); }
    else if (b.dataset.pers) { st.personalizar = !st.personalizar; pintarNoti(); }
    else if (b.id === 'fAgregar') { var t2 = st.rh * 60 + st.rm; if (t2 && st.avisos.indexOf(t2) < 0) st.avisos.push(t2); st.personalizar = false; $('#fRH').scrollTop = 0; $('#fRM').scrollTop = 0; pintarNoti(); }
    else if (b.dataset.rep) { st.repetir = b.dataset.rep; pintarNoti(); }
    else if (b.id === 'fLib' || b.id === 'kLib') { origenLib = b.id === 'kLib' ? 'ficha' : 'form'; $('#lNombre').textContent = $('#fNombre').value.trim() || 'esta persona'; $('#fLibArea').value = st.nota; pant('libreta'); setTimeout(function () { $('#fLibArea').focus(); }, 450); }
    else if (b.id === 'lListo') { st.nota = $('#fLibArea').value; pintarNota(); if (origenLib === 'ficha') { renderFicha(); pant('ficha'); } else pant('form'); }
    else if (b.classList.contains('guardar')) guardar();
    else if (b.classList.contains('cancelar') || b.classList.contains('cerrar')) { reiniciar(); toast('Formulario limpio'); }
    else if (b.id === 'kAtras') reiniciar();
    else if (b.id === 'kEditar') pant('form');
    else if (b.id === 'kBorrar') { reiniciar(); toast('Persona eliminada'); }
    else if (b.id === 'kMarcar') marcar();
    else if (b.dataset.acc) accion(b.dataset.acc);
  });
  new MutationObserver(function () { if (mapa) mapa.setStyle(estilo()); if (mini) mini.setStyle(estilo()); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['data-tema'] });
  pintarTipo(); pintarEstado(); pintarUbic(); pintarFecha(); pintarNoti(); pintarNota();
})();
(function(){
  var raiz = document.getElementById('demoForm');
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
    var x = e.target.closest('#demoForm .cerrar');
    if (x) { e.stopImmediatePropagation(); e.preventDefault(); salir(); }
    else if (e.target.closest('#demoForm .cancelar')) setTimeout(salir, 0);
  }, true);
  window.addEventListener('popstate', cerrar);
  matchMedia('(min-width:901px)').addEventListener('change', function (e) { if (e.matches) cerrar(); });
})();
