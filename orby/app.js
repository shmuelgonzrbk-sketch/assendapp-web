(function(){
  var raiz = document.getElementById('ob');
  if (!raiz) return;
  var pantalla = raiz.closest('.tel3d-pantalla') || raiz.parentNode;

  var P = {
    home: 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z',
    people: 'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z',
    cal: 'M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM9 14H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2zm-8 4H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2z',
    timer: 'M15 1H9v2h6V1zm-4 13h2V8h-2v6zm8.03-6.61l1.42-1.42c-.43-.51-.9-.99-1.41-1.41l-1.42 1.42C16.07 4.74 14.12 4 12 4c-4.97 0-9 4.03-9 9s4.02 9 9 9 9-4.03 9-9c0-2.12-.74-4.07-1.97-5.61zM12 20c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z',
    more: 'M6 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z',
    person: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z',
    bell: 'M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z',
    bellOn: 'M7.58 4.08L6.15 2.65C3.75 4.48 2.17 7.3 2.03 10.5h2c.15-2.65 1.51-4.97 3.55-6.42zm12.39 6.42h2c-.15-3.2-1.73-6.02-4.12-7.85l-1.42 1.43c2.02 1.45 3.39 3.77 3.54 6.42zM18 11c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2v-5zm-6 11c.14 0 .27-.01.4-.04.65-.14 1.18-.58 1.44-1.18.1-.24.15-.5.15-.78h-4c.01 1.1.9 2 2.01 2z',
    bellOff: 'M20 18.69L7.84 6.14 5.27 3.49 4 4.76l2.8 2.8v.01c-.52.99-.8 2.16-.8 3.42v5l-2 2v1h13.73l2 2L21 19.72l-1-1.03zM12 22c1.11 0 2-.89 2-2h-4c0 1.11.89 2 2 2zm6-7.32V11c0-3.08-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68c-.15.03-.29.08-.42.12-.1.03-.2.07-.3.11h-.01c-.01 0-.01 0-.02.01-.23.09-.46.2-.68.31 0 0-.01 0-.01.01L18 14.68z',
    flag: 'M14.4 6L14 4H5v17h2v-7h5.6l.4 2h7V6z',
    groups: 'M12 12.75c1.63 0 3.07.39 4.24.9 1.08.48 1.76 1.56 1.76 2.73V18H6v-1.61c0-1.18.68-2.26 1.76-2.73 1.17-.52 2.61-.91 4.24-.91zM4 13c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm1.13 1.1c-.37-.06-.74-.1-1.13-.1-.99 0-1.93.21-2.78.58A2.01 2.01 0 000 16.43V18h4.5v-1.61c0-.83.23-1.61.63-2.29zM20 13c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm4 3.43c0-.81-.48-1.53-1.22-1.85A6.95 6.95 0 0020 14c-.39 0-.76.04-1.13.1.4.68.63 1.46.63 2.29V18H24v-1.57zM12 6c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3z',
    assign: 'M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z',
    der: 'M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z',
    izq: 'M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z',
    abajo: 'M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z',
    mas: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
    personAdd: 'M15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm-9-2V7H4v3H1v2h3v3h2v-3h3v-2H6zm9 4c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z',
    schedule: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z',
    history: 'M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z',
    settings: 'M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 00.12-.61l-1.92-3.32a.488.488 0 00-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 00-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 00-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z',
    call: 'M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z',
    dir: 'M21.71 11.29l-9-9a.996.996 0 00-1.41 0l-9 9a.996.996 0 000 1.41l9 9c.39.39 1.02.39 1.41 0l9-9a.996.996 0 000-1.41zM14 14.5V12h-4v3H8v-4c0-.55.45-1 1-1h5V7.5l3.5 3.5-3.5 3.5z',
    preg: 'M21 6h-2v9H6v2c0 .55.45 1 1 1h11l4 4V7c0-.55-.45-1-1-1zm-4 6V3c0-.55-.45-1-1-1H3c-.55 0-1 .45-1 1v14l4-4h10c.55 0 1-.45 1-1z',
    luz: 'M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z',
    libros: 'M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9H9V9h10v2zm-4 4H9v-2h6v2zm4-8H9V5h10v2z',
    marca: 'M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z',
    casa: 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z',
    nota: 'M3 10h11v2H3zm0-2h11V6H3zm0 8h7v-2H3zm15.01-3.13l.71-.71a.996.996 0 011.41 0l.71.71c.39.39.39 1.02 0 1.41l-.71.71-2.12-2.12zm-.71.71l-5.3 5.3V21h2.12l5.3-5.3-2.12-2.12z',
    event: 'M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z',
    diamante: 'M19 3H5L2 9l10 12L22 9l-3-6zM9.62 8l1.5-3h1.76l1.5 3H9.62zM11 10v6.68L5.44 10H11zm2 0h5.56L13 16.68V10zm6.26-2h-2.65l-1.5-3h2.65l1.5 3zM6.24 5h2.65l-1.5 3H4.74l1.5-3z',
    escuela: 'M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z',
    libro: 'M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z',
    persona: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z',
    estrellas: 'M19 9l1.25-2.75L23 5l-2.75-1.25L19 1l-1.25 2.75L15 5l2.75 1.25L19 9zm-7.5.5L9 4 6.5 9.5 1 12l5.5 2.5L9 20l2.5-5.5L17 12l-5.5-2.5zM19 15l-1.25 2.75L15 19l2.75 1.25L19 23l1.25-2.75L23 19l-2.75-1.25L19 15z',
    cerrar: 'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
    check: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
    informe: 'M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z'
  };
  function ic(n, c) { return '<svg class="mi' + (c ? ' ' + c : '') + '" viewBox="0 0 24 24" aria-hidden="true"><path d="' + P[n] + '"/></svg>'; }

  var COLORES = { tomate: '#E53935', flamenco: '#E67C73', mandarina: '#F4511E', platano: '#F6BF26', salvia: '#33B679', albahaca: '#0B8043', pavo_real: '#039BE5', arandano: '#3F51B5', lavanda: '#7986CB', uva: '#8E24AA' };
  var LISTA_COL = Object.keys(COLORES);
  var PARTES = { discurso10: 'Discurso de 10 min', perlas: 'Busquemos perlas escondidas', lectura: 'Lectura de la Biblia', conversacion: 'Empiece conversaciones', revisitas: 'Haga revisitas', discipulos: 'Haga discípulos', discurso: 'Explique sus creencias', que_diria: '¿Qué diría?', estudio_congregacion: 'Estudio bíblico de la congregación', presidente_fs: 'Presidente', discurso_publico: 'Discurso público', lector_atalaya: 'Lector de La Atalaya', oracion: 'Oración', evento: 'Evento', recordatorio: 'Recordatorio' };
  var SECCION = { discurso10: 'tesoros', perlas: 'tesoros', lectura: 'tesoros', conversacion: 'maestros', revisitas: 'maestros', discipulos: 'maestros', discurso: 'maestros', que_diria: 'maestros', estudio_congregacion: 'cristiana', presidente_fs: 'finsemana', discurso_publico: 'finsemana', lector_atalaya: 'finsemana', oracion: 'finsemana', evento: 'personal', recordatorio: 'personal' };
  var COLOR_SEC = { tesoros: '#0F766E', maestros: '#A0660A', cristiana: '#9B2335', finsemana: '#1D4ED8', personal: '#6366F1' };
  var ICONO_SEC = { tesoros: 'diamante', maestros: 'escuela', cristiana: 'groups', finsemana: 'libro', personal: 'event' };
  var DC = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
  var DL = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  var MC = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  var ML = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

  var hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  function dia(n) { var d = new Date(hoy); d.setDate(d.getDate() + n); return d; }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function deIso(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function mismo(a, b) { return a.getTime() === b.getTime(); }
  function may(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function inicioSemana(d) { var x = new Date(d); x.setDate(x.getDate() - (x.getDay() + 6) % 7); return x; }
  function hm(h) { var t = Math.round(h * 60), hh = Math.floor(t / 60), mm = t % 60; return t === 0 ? '0 h' : hh === 0 ? mm + ' min' : mm === 0 ? hh + ' h' : hh + ' h ' + mm; }
  function iniciales(n) { var p = n.trim().split(/\s+/).filter(Boolean); return !p.length ? '?' : p.length === 1 ? p[0][0].toUpperCase() : (p[0][0] + p[p.length - 1][0]).toUpperCase(); }
  function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
  function colorPersona(p) { return COLORES[p.color] || COLORES[LISTA_COL[hash(p.nombre.trim().toLowerCase()) % LISTA_COL.length]]; }
  function colorTipo(p) { return COLORES[p.color] || (p.tipo === 'estudio' ? COLORES.uva : COLORES.mandarina); }
  function avatar(p, tam) { return '<span class="ob-av" style="--c:' + colorPersona(p) + ';width:' + tam + 'px;height:' + tam + 'px;font-size:' + Math.round(tam * (iniciales(p.nombre).length > 1 ? .36 : .42)) + 'px">' + iniciales(p.nombre) + '</span>'; }
  function saludo() { var h = new Date().getHours(); return h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches'; }
  function ahoraMin() { var a = new Date(); return a.getHours() * 60 + a.getMinutes(); }
  function minDe(h) { var p = h.split(':'); return +p[0] * 60 + +p[1]; }

  var st = {
    nombre: '',
    meta: 50,
    personas: [
      { id: 1, nombre: 'Ana Lucía Vargas', tipo: 'estudio', estado: 'regular', color: 'uva', fecha: iso(dia(0)), hora: '19:30', tel: '987 654 321', dir: 'Jr. Bolívar 245, casa de rejas verdes', territorio: '12', tema: '¿Quién es Dios?', pub: '¡Disfrute de la vida para siempre!', preg: '¿Por qué Dios permite el sufrimiento?', prog: 'Lección 08, párr. 3', gps: true, avisos: [1440, 60], rep: 'semanal', nota: 'Le gustó mucho la lección sobre la creación. Su hija también quiere escuchar.' },
      { id: 2, nombre: 'Jorge Ramírez', tipo: 'revisita', estado: 'interesado', color: 'mandarina', fecha: iso(dia(0)), hora: '10:00', tel: '912 345 678', dir: 'Av. Sánchez Carrión 410', territorio: '7', tema: 'El Reino de Dios', pub: '¿Qué es el Reino de Dios?', preg: '', prog: '', gps: true, avisos: [60], rep: 'una_vez', nota: '' },
      { id: 3, nombre: 'Marta Quispe', tipo: 'revisita', estado: 'pendiente', color: 'salvia', fecha: iso(dia(1)), hora: '16:00', tel: '', dir: 'Psje. Los Olivos 18', territorio: '12', tema: 'La familia', pub: '6 lecciones imprescindibles para sus hijos', preg: '¿Cómo enseñar valores a los hijos?', prog: '', gps: false, avisos: [1440], rep: 'una_vez', nota: '' },
      { id: 4, nombre: 'Luis Paredes', tipo: 'estudio', estado: 'regular', color: 'arandano', fecha: iso(dia(2)), hora: '17:00', tel: '956 112 233', dir: 'Jr. Leoncio Prado 77', territorio: '3', tema: 'La resurrección', pub: '¡Disfrute de la vida para siempre!', preg: '', prog: 'Lección 15', gps: true, avisos: [60], rep: 'semanal', nota: '' },
      { id: 5, nombre: 'Rosa Huamán', tipo: 'revisita', estado: 'interesado', color: 'flamenco', fecha: iso(dia(4)), hora: '11:00', tel: '944 555 120', dir: 'Calle San Martín 302', territorio: '5', tema: 'Cómo calmar el estrés', pub: 'Cómo calmar el estrés', preg: '', prog: '', gps: false, avisos: [1440, 60], rep: 'una_vez', nota: '' },
      { id: 6, nombre: 'Pedro Castillo', tipo: 'revisita', estado: 'pendiente', color: null, fecha: iso(dia(-2)), hora: '15:00', tel: '', dir: 'Jr. Grau 560', territorio: '7', tema: '', pub: '', preg: '', prog: '', gps: false, avisos: [], rep: 'una_vez', nota: '' }
    ],
    asignaciones: [
      { id: 1, seccion: 'lectura', titulo: '', fecha: iso(dia(3)), hora: '19:00', notas: 'Sala principal' },
      { id: 2, seccion: 'oracion', titulo: '', fecha: iso(dia(6)), hora: '10:00', notas: '' },
      { id: 3, seccion: 'revisitas', titulo: '', fecha: iso(dia(10)), hora: '19:00', notas: 'Ayudante: Pedro' }
    ],
    hechas: {},
    horasMes: 18.5,
    semana: inicioSemana(hoy),
    sel: new Date(hoy),
    expandida: null,
    verMas: false,
    seccion: 'inicio',
    avisosVistos: false,
    pagina: 0
  };
  st.hechas['2|' + iso(dia(0))] = true;

  function eventosSemana(ini) {
    var fin = new Date(ini); fin.setDate(fin.getDate() + 7);
    var lista = [];
    st.personas.forEach(function (p) {
      if (!p.fecha) return;
      var f = deIso(p.fecha), proyectado = false;
      for (var k = 0; k < 60; k++) {
        if (f >= ini && f < fin) lista.push({ id: 'p' + p.id + '-' + iso(f), tipo: p.tipo === 'estudio' ? 'curso' : 'revisita', fecha: new Date(f), hora: p.hora, titulo: p.nombre, sub: p.tipo === 'estudio' ? 'Curso bíblico' : 'Revisita', persona: p, color: colorTipo(p), proyectado: proyectado });
        if (p.rep !== 'semanal' || f >= fin) break;
        f.setDate(f.getDate() + 7); proyectado = true;
      }
    });
    st.asignaciones.forEach(function (a) {
      var f = deIso(a.fecha);
      if (f >= ini && f < fin) lista.push({ id: 'a' + a.id, tipo: 'asig', fecha: f, hora: a.hora, titulo: a.titulo || PARTES[a.seccion], sub: a.notas || 'Asignación', asig: a, color: COLORES.platano, proyectado: false });
    });
    lista.forEach(function (e) {
      e.hecho = !!(e.persona && st.hechas[e.persona.id + '|' + iso(e.fecha)]);
      e.vencido = !e.hecho && e.fecha < hoy;
    });
    return lista.sort(function (a, b) { return a.fecha - b.fecha || (a.hora || '99').localeCompare(b.hora || '99'); });
  }

  function chipEstado(e) {
    var t, c;
    if (e.persona) { t = e.hecho ? 'Completado' : e.vencido ? 'Vencida' : 'Pendiente'; c = e.hecho ? '#16A34A' : e.vencido ? '#E11D48' : '#F59E0B'; }
    else { t = e.vencido ? 'Vencida' : 'Pendiente'; c = e.vencido ? '#E11D48' : '#F59E0B'; }
    return '<span class="ob-chip" style="--c:' + c + '">' + t + '</span>';
  }

  function textoAvisos(p) {
    if (!p.avisos.length) return 'Sin aviso';
    var t = p.avisos.slice().sort(function (a, b) { return b - a; }).map(function (m) { return m === 1440 ? '1 día' : m >= 60 ? (m / 60) + ' h' : m + ' min'; }).join(', ');
    return 'Avisos: ' + t + ' antes' + (p.rep === 'semanal' ? ' · cada semana' : '');
  }

  function svgMapaBoton() {
    var curva = 'M-2 24C16 18 30 36 54 28', recta = 'M26 -2C25 18 28 34 24 54';
    return '<svg class="mapa-b" viewBox="0 0 52 52"><defs><linearGradient id="obPin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--o-r1)"/><stop offset="1" stop-color="var(--o-r2)"/></linearGradient></defs>'
      + '<rect width="52" height="52" fill="var(--mb-suelo)"/><rect x="-4" y="30" width="22" height="26" rx="8" fill="var(--mb-parque)"/><rect x="34" y="4" width="15" height="12" rx="3" fill="var(--mb-manz)"/><rect x="4" y="4" width="13" height="14" rx="3" fill="var(--mb-manz)"/>'
      + '<path d="' + curva + '" stroke="var(--mb-borde)" stroke-width="9.5" fill="none" stroke-linecap="round"/><path d="' + recta + '" stroke="var(--mb-borde)" stroke-width="7.5" fill="none" stroke-linecap="round"/>'
      + '<path d="' + curva + '" stroke="var(--mb-calle)" stroke-width="7.5" fill="none" stroke-linecap="round"/><path d="' + recta + '" stroke="var(--mb-calle)" stroke-width="5.5" fill="none" stroke-linecap="round"/>'
      + '<path d="' + curva + '" stroke="var(--o-r1)" stroke-opacity=".55" stroke-width="1.4" stroke-dasharray="2.5 2.5" fill="none"/>'
      + '<ellipse class="onda" cx="27" cy="31" rx="3" ry="1.2" fill="var(--o-r1)" fill-opacity=".35"/><ellipse cx="27" cy="31" rx="3.5" ry="1.2" fill="#000" fill-opacity=".18"/>'
      + '<g class="pin"><path d="M27 31C24.03 27.93 18.5 23.68 18.5 19C18.5 14.24 22.24 10.5 27 10.5C31.76 10.5 35.5 14.24 35.5 19C35.5 23.68 29.98 27.93 27 31Z" fill="url(#obPin)" stroke="#fff" stroke-width="1.6"/><circle cx="27" cy="19" r="3.57" fill="#fff"/></g></svg>';
  }


  function svgMontana(pct, oscuro) {
    var acento = oscuro ? '#6EE7B7' : '#059669', texto = oscuro ? '#FFFFFF' : '#064E3B';
    var m1 = oscuro ? 'rgba(20,83,45,.85)' : 'rgba(167,243,208,.75)', m2 = oscuro ? 'rgba(27,107,71,.6)' : 'rgba(110,231,183,.45)';
    var W = 360, H = 165, oy = 240 - H;
    var pts = [[.04, .94], [.19, .85], [.33, .86], [.46, .66], [.56, .48], [.66, .24]].map(function (q) { return [q[0] * W, oy + q[1] * H]; });
    var d = 'M' + pts.map(function (q) { return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join(' L');
    var cima = pts[pts.length - 1];
    return '<svg class="fondo" viewBox="0 0 ' + W + ' 240" preserveAspectRatio="none">'
      + '<path d="M0 240 L' + (W * .23) + ' ' + (oy + H * .72) + ' L' + (W * .42) + ' ' + (oy + H * .8) + ' L' + (W * .66) + ' ' + (oy + H * .22) + ' L' + (W * .84) + ' ' + (oy + H * .56) + ' L' + W + ' ' + (oy + H * .44) + ' L' + W + ' 240Z" fill="' + m1 + '"/>'
      + '<path d="M' + (W * .5) + ' 240 L' + (W * .66) + ' ' + (oy + H * .22) + ' L' + (W * .84) + ' ' + (oy + H * .56) + ' L' + W + ' ' + (oy + H * .48) + ' L' + W + ' 240Z" fill="' + m2 + '"/>'
      + '<path d="' + d + '" fill="none" stroke="' + texto + '" stroke-opacity="' + (oscuro ? .3 : .25) + '" stroke-width="2" stroke-dasharray="5 5" stroke-linecap="round"/>'
      + '<path class="ob-sube" d="' + d + '" fill="none" stroke="' + acento + '" stroke-width="3" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" data-pct="' + pct + '"/>'
      + '<circle class="ob-yo-punto" r="8" fill="' + acento + '" fill-opacity=".3"/><circle class="ob-yo-punto" r="4.5" fill="' + acento + '"/>'
      + '<line x1="' + cima[0] + '" y1="' + cima[1] + '" x2="' + cima[0] + '" y2="' + (cima[1] - H * .2) + '" stroke="' + texto + '" stroke-opacity=".85" stroke-width="1.8"/>'
      + '<path d="M' + cima[0] + ' ' + (cima[1] - H * .2) + ' L' + (cima[0] + W * .055) + ' ' + (cima[1] - H * .16) + ' L' + cima[0] + ' ' + (cima[1] - H * .12) + 'Z" fill="' + (pct >= 1 ? acento : texto) + '" fill-opacity="' + (pct >= 1 ? 1 : .45) + '"/>'
      + '</svg>';
  }

  function svgMapaFondo(acento, oscuro, pines) {
    var calle = 'color-mix(in srgb,' + acento + ' ' + (oscuro ? 10 : 12) + '%,transparent)', av = 'color-mix(in srgb,' + acento + ' ' + (oscuro ? 20 : 17) + '%,transparent)';
    var s = '<svg class="fondo" viewBox="0 0 360 240" preserveAspectRatio="xMaxYMax slice"><defs><linearGradient id="obFade" x1="0" x2="1"><stop offset=".32" stop-color="#fff" stop-opacity="0"/><stop offset=".68" stop-color="#fff"/></linearGradient><mask id="obMask"><rect width="360" height="240" fill="url(#obFade)"/></mask></defs><g mask="url(#obMask)">';
    s += '<rect x="263" y="72" width="54" height="41" rx="12" fill="#34D399" fill-opacity="' + (oscuro ? .13 : .18) + '"/>';
    s += '<path d="M144 252C209 178 288 235 378 144" stroke="#38BDF8" stroke-opacity="' + (oscuro ? .15 : .2) + '" stroke-width="14" fill="none" stroke-linecap="round"/>';
    s += '<g transform="rotate(-16 270 132)">';
    for (var x = 72; x < 470; x += 34) s += '<line x1="' + x + '" y1="-96" x2="' + x + '" y2="336" stroke="' + calle + '" stroke-width="2"/>';
    for (var y = -96; y < 336; y += 30) s += '<line x1="72" y1="' + y + '" x2="470" y2="' + y + '" stroke="' + calle + '" stroke-width="2"/>';
    s += '<line x1="230" y1="-96" x2="230" y2="336" stroke="' + av + '" stroke-width="9"/><line x1="72" y1="144" x2="470" y2="144" stroke="' + av + '" stroke-width="9"/></g>';
    var lug = [[288, 106], [223, 173], [331, 192], [252, 58], [180, 211], [342, 72]], tu = [202, 233];
    var dest = -1; pines.forEach(function (p, i) { if (dest < 0 && p[1]) dest = i; });
    if (dest >= 0) { var q = lug[dest], codo = q[1] + (tu[1] - q[1]) * .45; s += '<path d="M' + tu[0] + ' ' + tu[1] + ' V' + codo + ' H' + q[0] + ' V' + q[1] + '" fill="none" stroke="' + acento + '" stroke-opacity=".9" stroke-width="3.5" stroke-dasharray="9 7" stroke-linecap="round" stroke-linejoin="round"/>'; }
    function pin(q, c, f) {
      var r = f ? 9 : 6.5, a = f ? 1 : .5, cy = q[1] - r * 1.6, o = '';
      if (f) o += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + (r * 2.6) + '" fill="' + c + '" fill-opacity=".22"/>';
      return o + '<path d="M' + q[0] + ' ' + q[1] + ' L' + (q[0] - r * .85) + ' ' + (cy + r * .5) + ' L' + (q[0] + r * .85) + ' ' + (cy + r * .5) + 'Z" fill="' + c + '" fill-opacity="' + a + '"/><circle cx="' + q[0] + '" cy="' + cy + '" r="' + r + '" fill="' + c + '" fill-opacity="' + a + '"/><circle cx="' + q[0] + '" cy="' + cy + '" r="' + (r * .38) + '" fill="#fff" fill-opacity="' + (a * .9) + '"/>';
    }
    pines.slice(0, lug.length).forEach(function (p, i) { if (i !== dest) s += pin(lug[i], p[0], p[1]); });
    if (dest >= 0) s += pin(lug[dest], pines[dest][0], true);
    s += '<circle cx="' + tu[0] + '" cy="' + tu[1] + '" r="18" fill="#3B82F6" fill-opacity=".2"/><circle cx="' + tu[0] + '" cy="' + tu[1] + '" r="7" fill="#fff"/><circle cx="' + tu[0] + '" cy="' + tu[1] + '" r="5" fill="#3B82F6"/>';
    return s + '</g></svg>';
  }

  function svgCorcho(oscuro, notas) {
    var W = 310, x0 = W * .55, y0 = 62, an = W * .43, al = 204, corcho = oscuro ? '#6B4A2B' : '#E9C79B', marco = oscuro ? '#9A6B3C' : '#C98F4E';
    var s = '<svg class="fondo" viewBox="0 0 310 240" preserveAspectRatio="xMaxYMax slice"><defs><linearGradient id="obFade2" x1="0" x2="1"><stop offset=".47" stop-color="#fff" stop-opacity="0"/><stop offset=".6" stop-color="#fff"/></linearGradient><mask id="obMask2"><rect width="310" height="240" fill="url(#obFade2)"/></mask><clipPath id="obClip"><rect x="' + x0 + '" y="' + y0 + '" width="' + an + '" height="' + al + '" rx="16"/></clipPath></defs><g mask="url(#obMask2)">';
    s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + an + '" height="' + al + '" rx="16" fill="' + corcho + '" fill-opacity="' + (oscuro ? .55 : .5) + '"/><g clip-path="url(#obClip)">';
    var sem = 11; function rnd() { sem = (sem * 9301 + 49297) % 233280; return sem / 233280; }
    for (var i = 0; i < 90; i++) s += '<circle cx="' + (x0 + 8 + rnd() * (an - 16)).toFixed(1) + '" cy="' + (y0 + 8 + rnd() * (al - 16)).toFixed(1) + '" r="' + (1 + rnd() * 1.8).toFixed(1) + '" fill="#7C4A1E" fill-opacity="' + (.1 + rnd() * .12).toFixed(2) + '"/>';
    s += '</g><rect x="' + x0 + '" y="' + y0 + '" width="' + an + '" height="' + al + '" rx="16" fill="none" stroke="' + marco + '" stroke-opacity=".75" stroke-width="5"/>';
    var lado = an * .44, sitios = [[x0 + an * .07, y0 + al * .1], [x0 + an * .5, y0 + al * .2], [x0 + an * .2, y0 + al * .48]], giros = [-7, 6, -3];
    var colN = ['#FDE68A', '#FED7AA', '#FBCFE8'], colC = ['#E11D48', '#2563EB', '#16A34A'];
    var n = notas.length ? Math.min(3, notas.length) : 1;
    for (var k = 0; k < n; k++) {
      var o = sitios[k], cx = o[0] + lado / 2, cy = o[1] + lado / 2, dob = lado * .18, c = notas.length ? colN[k] : '#BBF7D0';
      s += '<g transform="rotate(' + giros[k] + ' ' + cx + ' ' + cy + ')"><rect x="' + (o[0] + 2.5) + '" y="' + (o[1] + 3) + '" width="' + lado + '" height="' + lado + '" rx="3" fill="#000" fill-opacity="' + (oscuro ? .28 : .14) + '"/>';
      s += '<path d="M' + o[0] + ' ' + o[1] + 'h' + lado + 'v' + (lado - dob) + 'l-' + dob + ' ' + dob + 'h-' + (lado - dob) + 'z" fill="' + c + '"/><path d="M' + (o[0] + lado) + ' ' + (o[1] + lado - dob) + 'h-' + dob + 'v' + dob + 'z" fill="#000" fill-opacity=".1"/>';
      if (notas.length) s += '<text x="' + cx + '" y="' + (o[1] + lado * .56) + '" text-anchor="middle" font-size="' + (lado * .4) + '" font-weight="700" fill="#7C2D12" fill-opacity=".86">' + notas[k][0] + '</text><text x="' + cx + '" y="' + (o[1] + lado * .8) + '" text-anchor="middle" font-size="' + (lado * .17) + '" fill="#7C2D12" fill-opacity=".86">' + notas[k][1] + '</text>';
      else s += '<path d="M' + (o[0] + lado * .28) + ' ' + (o[1] + lado * .52) + ' L' + (o[0] + lado * .44) + ' ' + (o[1] + lado * .68) + ' L' + (o[0] + lado * .74) + ' ' + (o[1] + lado * .36) + '" fill="none" stroke="#15803D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
      s += '<circle cx="' + (cx + 1) + '" cy="' + (o[1] + 5.5) + '" r="4" fill="#000" fill-opacity=".18"/><circle cx="' + cx + '" cy="' + (o[1] + 4) + '" r="3.6" fill="' + colC[k] + '"/><circle cx="' + (cx - 1.1) + '" cy="' + (o[1] + 2.9) + '" r="1.1" fill="#fff" fill-opacity=".6"/></g>';
    }
    var hx = x0 + an * .8, hy = y0 + al * .66, hs = 5;
    s += '<path d="M' + hx + ' ' + (hy + hs * .9) + 'C' + (hx - hs * 1.4) + ' ' + hy + ' ' + (hx - hs * .7) + ' ' + (hy - hs * 1.1) + ' ' + hx + ' ' + (hy - hs * .35) + 'C' + (hx + hs * .7) + ' ' + (hy - hs * 1.1) + ' ' + (hx + hs * 1.4) + ' ' + hy + ' ' + hx + ' ' + (hy + hs * .9) + '" fill="none" stroke="#E11D48" stroke-opacity="' + (oscuro ? .55 : .45) + '" stroke-width="1.4" stroke-linecap="round"/>';
    return s + '</g></svg>';
  }

  function svgAgenda() {
    return '<svg class="ilu" viewBox="0 0 88 88"><circle cx="44" cy="44" r="44" fill="var(--o-lav)"/><rect x="20.2" y="24.6" width="47.5" height="40.5" rx="8" fill="var(--o-tarjeta)"/><path d="M28.2 24.6h31.5a8 8 0 018 8v4.6H20.2v-4.6a8 8 0 018-8z" fill="var(--o-acento)"/><rect x="20.2" y="24.6" width="47.5" height="40.5" rx="8" fill="none" stroke="var(--o-lavF)" stroke-width="1.5"/>'
      + '<rect x="31.3" y="19.6" width="4" height="10" rx="2" fill="var(--o-acento)"/><rect x="52.2" y="19.6" width="4" height="10" rx="2" fill="var(--o-acento)"/>'
      + '<rect x="26.9" y="41.6" width="9" height="7.3" rx="2" fill="var(--o-lavF)"/><rect x="40" y="41.6" width="9" height="7.3" rx="2" fill="var(--o-acento)" fill-opacity=".55"/><rect x="53.1" y="41.6" width="9" height="7.3" rx="2" fill="var(--o-lavF)"/><rect x="26.9" y="52.9" width="9" height="7.3" rx="2" fill="var(--o-lavF)"/><rect x="40" y="52.9" width="9" height="7.3" rx="2" fill="var(--o-lavF)"/>'
      + '<circle cx="65.7" cy="63.1" r="12" fill="var(--o-acento)" stroke="var(--o-fondo)" stroke-width="2.5"/><path d="M60.7 63.1h10M65.7 58.1v10" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>';
  }

  function tarjetaMeta() {
    var oscuro = document.documentElement.dataset.tema === 'oscuro', h = st.horasMes, m = st.meta, pct = m > 0 ? Math.min(1, h / m) : 0, falta = Math.max(0, m - h);
    var acento = oscuro ? '#6EE7B7' : '#059669', bandera = oscuro ? '#34D399' : '#059669', t = oscuro ? '#FFFFFF' : '#064E3B', s = oscuro ? 'rgba(255,255,255,.6)' : 'rgba(4,120,87,.7)';
    var est = m <= 0 ? 'Horas de este mes' : pct >= 1 ? 'Llegaste a la cima' : pct >= .75 ? 'Ya casi llegas · faltan ' + hm(falta) : pct >= .4 ? 'Vas a medio camino · faltan ' + hm(falta) : 'Empezando la subida · faltan ' + hm(falta);
    var fondo = oscuro ? '--a:#0D3F31;--b:#052019' : '--a:#DDF7EA;--b:#F6FFFA';
    return '<button type="button" class="ob-tj" data-ir="horas" style="' + fondo + ';--c:' + bandera + ';--t:' + t + ';--s:' + s + '">' + svgMontana(pct, oscuro)
      + '<div class="ob-tj-in" style="padding:20px"><div class="ob-tj-cab"><span class="ob-tj-ic">' + ic('flag') + '</span><b style="color:' + acento + ';font-size:14px">META DE ' + ML[hoy.getMonth()].toUpperCase() + '</b><span class="ob-tj-ir" style="color:' + acento + '">' + ic('der') + '</span></div>'
      + '<div class="ob-meta-n"><b>' + hm(h) + '</b>' + (m > 0 ? '<span>/ ' + m + ' h</span>' : '') + '</div><div class="ob-meta-e" style="color:' + acento + '">' + est + '</div></div></button>';
  }

  function tarjetaPersonas(evs) {
    var oscuro = document.documentElement.dataset.tema === 'oscuro', a = oscuro ? '#14233F' : '#EAF2FF', c = oscuro ? '#7FB2FF' : '#2563EB';
    var lista = st.personas.slice().sort(function (x, y) { return x.nombre.localeCompare(y.nombre); });
    var cursos = st.personas.filter(function (p) { return p.tipo === 'estudio'; }).length, rev = st.personas.length - cursos;
    var ev = evs.filter(function (e) { return e.persona; }), hechas = ev.filter(function (e) { return e.hecho; }).length, pend = ev.filter(function (e) { return !e.hecho && !e.vencido; }).length;
    var vencidas = eventosSemana(inicioSemana(hoy)).concat(eventosSemana(dia(-7))).filter(function (e) { return e.persona && e.vencido; }).length;
    var pendIds = ev.filter(function (e) { return !e.hecho && !e.vencido; }).map(function (e) { return e.persona.id; });
    var pines = lista.slice().sort(function (x, y) { var i = pendIds.indexOf(x.id), j = pendIds.indexOf(y.id); return (i < 0 ? 999 : i) - (j < 0 ? 999 : j); }).map(function (p) { return [colorTipo(p), pendIds.indexOf(p.id) >= 0]; });
    var avs = lista.slice(0, 5).map(function (p) { return '<span style="--c2:' + colorPersona(p) + '">' + iniciales(p.nombre) + '</span>'; }).join('') + (lista.length > 5 ? '<span class="mas">+' + (lista.length - 5) + '</span>' : '');
    var fondoB = oscuro ? 'color-mix(in srgb,#14233F 45%,#070B1A)' : '#FFFFFF';
    return '<button type="button" class="ob-tj" data-ir="personas" style="--a:' + a + ';--b:' + fondoB + ';--c:' + c + '">' + svgMapaFondo(c, oscuro, pines)
      + '<div class="ob-tj-in"><div class="ob-tj-cab"><span class="ob-tj-ic">' + ic('groups') + '</span><b>PERSONAS</b><span class="ob-tj-ir">' + ic('der') + '</span></div>'
      + '<div class="ob-avs">' + avs + '</div><div class="ob-per-t">' + cursos + (cursos === 1 ? ' curso bíblico' : ' cursos bíblicos') + ' · ' + rev + (rev === 1 ? ' revisita' : ' revisitas') + '</div>'
      + '<div class="ob-per-s' + (vencidas ? ' rojo' : '') + '">' + (vencidas ? vencidas + (vencidas === 1 ? ' visita vencida' : ' visitas vencidas') : 'Todas al día esta semana') + '</div>'
      + '<div class="ob-pills"><span>' + hechas + (hechas === 1 ? ' visita hecha' : ' visitas hechas') + '</span><span>' + pend + (pend === 1 ? ' pendiente' : ' pendientes') + '</span></div></div></button>';
  }

  function tarjetaAsig() {
    var oscuro = document.documentElement.dataset.tema === 'oscuro', a = oscuro ? '#2E2108' : '#FFF7ED', c = oscuro ? '#FBBF24' : '#D97706';
    var prox = st.asignaciones.filter(function (x) { return x.fecha >= iso(hoy); }).sort(function (x, y) { return (x.fecha + x.hora).localeCompare(y.fecha + y.hora); });
    var notas = prox.slice(0, 3).map(function (x) { var f = deIso(x.fecha); return [f.getDate(), MC[f.getMonth()]]; });
    var filas = '';
    if (!prox.length) filas = '<b style="display:block;font-size:15px">Sin asignaciones próximas</b><small style="color:var(--o-sec);font-size:12px">Cuando te asignen una parte, aparecerá aquí</small>';
    else {
      prox.forEach(function (x, i) {
        var f = deIso(x.fecha), dd = Math.round((f - hoy) / 864e5), cuando = dd === 0 ? 'hoy' : dd === 1 ? 'mañana' : 'en ' + dd + ' días';
        filas += '<div class="ob-lf' + (i === 0 ? ' p' : '') + '"><div class="ob-lf-eje"><i></i><u></u></div><div class="ob-lf-tx"><b>' + esc(x.titulo || PARTES[x.seccion]) + '</b><small>' + may(DC[f.getDay()]) + ' ' + f.getDate() + ' ' + MC[f.getMonth()] + ' · ' + cuando + (x.hora ? ' · ' + x.hora : '') + '</small></div></div>';
      });
      filas += '<div class="ob-lf fin"><div class="ob-lf-eje"><i></i></div><div class="ob-lf-tx"><b>Sin más asignaciones</b></div></div>';
    }
    var fondoB = oscuro ? 'color-mix(in srgb,#2E2108 45%,#070B1A)' : '#FFFFFF';
    return '<button type="button" class="ob-tj" data-ir="asignaciones" style="--a:' + a + ';--b:' + fondoB + ';--c:' + c + '">' + svgCorcho(oscuro, notas)
      + '<div class="ob-tj-in"><div class="ob-tj-cab"><span class="ob-tj-ic">' + ic('assign') + '</span><b>ASIGNACIONES</b><span class="ob-tj-ir">' + ic('der') + '</span></div><div class="ob-linea">' + filas + '</div></div></button>';
  }

  function filaActividad(e) {
    var ab = st.expandida === e.id, p = e.persona, ico;
    if (e.asig) { var sec = SECCION[e.asig.seccion] || 'cristiana'; ico = '<span class="ob-sic" style="--c:' + COLOR_SEC[sec] + '">' + ic(ICONO_SEC[sec]) + '</span>'; }
    else ico = avatar(p, 48);
    var sub = [e.sub, e.hora, e.proyectado ? 'se repite' : ''].filter(Boolean).join(' · ');
    var h = '<div class="ob-fila' + (ab ? ' ab' : '') + (e.vencido ? ' vencida' : '') + '" style="' + (e.proyectado ? 'opacity:.7' : '') + '"><button type="button" class="ob-fila-c" data-fila="' + e.id + '">' + ico
      + '<span class="ob-fila-tx"><b>' + esc(e.titulo) + '</b><small>' + esc(sub) + '</small></span>' + chipEstado(e) + ic(p ? 'abajo' : 'der') + '</button>';
    if (p) {
      var d = '';
      if (p.preg) d += '<div class="ob-preg">' + ic('preg') + '<div><b>Pregunta pendiente</b><span>' + esc(p.preg) + '</span></div></div>';
      [['luz', 'Tema', p.tema], ['libros', 'Publicación', p.pub], ['marca', 'Progreso', p.tipo === 'estudio' ? p.prog : ''], ['casa', 'Dirección', p.dir], ['nota', 'Última nota', p.nota]].forEach(function (x) {
        if (x[2]) d += '<div class="ob-dato">' + ic(x[0]) + '<div><small>' + x[1] + '</small><span>' + esc(x[2]) + '</span></div></div>';
      });
      d += '<div class="ob-aviso">' + ic(p.avisos.length ? 'bellOn' : 'bellOff') + textoAvisos(p) + '</div>';
      d += '<div class="ob-bvs"><button type="button" class="ob-bv" style="--c:#16A34A" data-acc="llamar" data-p="' + p.id + '"' + (p.tel ? '' : ' disabled') + '>' + ic('call') + 'Llamar</button>'
        + '<button type="button" class="ob-bv" style="--c:#3B82F6" data-acc="llegar" data-p="' + p.id + '"' + (p.gps ? '' : ' disabled') + '>' + ic('dir') + 'Cómo llegar</button>'
        + '<button type="button" class="ob-bv" style="--c:var(--o-acento)" data-acc="ficha" data-p="' + p.id + '">' + ic('persona') + 'Ver ficha</button></div>';
      h += '<div class="ob-det"><div><div class="ob-det-in">' + d + '</div></div></div>';
    }
    return h + '</div>';
  }

  function vistaInicio() {
    var evs = eventosSemana(st.semana), esActual = mismo(st.semana, inicioSemana(hoy));
    var fin = new Date(st.semana); fin.setDate(fin.getDate() + 6);
    var cab = '<div class="ob-cab"><button type="button" class="ob-yo" data-acc="nombre" aria-label="Mi perfil">' + ic('person') + '</button>'
      + '<div class="ob-hola" data-acc="nombre">' + (st.nombre ? '<span>' + saludo() + ',</span><b>' + esc(st.nombre) + '</b>' : '<span>Hola,</span><b>' + saludo() + '</b>')
      + '<small>' + may(DL[hoy.getDay()]) + ' ' + hoy.getDate() + ' de ' + ML[hoy.getMonth()] + '</small></div>'
      + '<button type="button" class="ob-campana" data-acc="avisosAb" aria-label="Avisos">' + ic('bell') + '</button>'
      + '<button type="button" class="ob-mapa" data-acc="mapa" aria-label="Mapa de personas">' + svgMapaBoton() + '<b>' + st.personas.filter(function (p) { return p.gps; }).length + '</b></button></div>';
    var oscuro = document.documentElement.dataset.tema === 'oscuro';
    var colsP = [oscuro ? '#34D399' : '#059669', oscuro ? '#7FB2FF' : '#2563EB', oscuro ? '#FBBF24' : '#D97706'];
    var carr = '<div><div class="ob-carr" id="obCarr">' + tarjetaMeta() + tarjetaPersonas(evs) + tarjetaAsig() + '</div><div class="ob-puntos" style="margin-top:10px">'
      + colsP.map(function (c, i) { return '<i style="--c:' + c + '"' + (i === st.pagina ? ' class="on"' : '') + '></i>'; }).join('') + '</div></div>';
    var tira = '';
    for (var i = 0; i < 7; i++) {
      var d = new Date(st.semana); d.setDate(d.getDate() + i);
      var cols = [], dots = '';
      evs.forEach(function (e) { if (mismo(e.fecha, d) && cols.indexOf(e.color) < 0) cols.push(e.color); });
      cols.slice(0, 3).forEach(function (c) { dots += '<i style="background:' + c + '"></i>'; });
      tira += '<button type="button" class="ob-dia' + (mismo(d, st.sel) ? ' sel' : '') + (mismo(d, hoy) ? ' hoy' : '') + '" data-dia="' + iso(d) + '"><small>' + may(DC[d.getDay()]) + '</small><b>' + d.getDate() + '</b><span>' + dots + '</span></button>';
    }
    var semana = '<div><div class="ob-sec-cab"><div><h2 class="ob-h2">' + (esActual ? 'Esta semana' : 'Semana') + '</h2><div class="ob-rango"><button type="button" data-acc="semAnt" aria-label="Semana anterior">' + ic('izq') + '</button>'
      + st.semana.getDate() + ' ' + MC[st.semana.getMonth()] + ' — ' + fin.getDate() + ' ' + MC[fin.getMonth()] + '<button type="button" data-acc="semSig" aria-label="Semana siguiente">' + ic('der') + '</button>'
      + (esActual ? '' : '<button type="button" class="hoy" data-acc="semHoy">Hoy</button>') + '</div></div><button type="button" class="ob-vertodo" data-ir="calendario-semana">Ver todo' + ic('der') + '</button></div><div class="ob-tira">' + tira + '</div></div>';
    var prox = '';
    if (mismo(st.sel, hoy)) {
      var am = ahoraMin(), px = evs.filter(function (e) { return mismo(e.fecha, hoy) && !e.hecho && e.hora && minDe(e.hora) >= am; })[0];
      if (px) {
        var icp = px.asig ? '<span class="ob-sic" style="--c:' + COLOR_SEC[SECCION[px.asig.seccion]] + ';width:46px;height:46px">' + ic(ICONO_SEC[SECCION[px.asig.seccion]]) + '</span>' : '<span class="ob-av" style="--c:' + px.color + ';width:46px;height:46px;font-size:20px">' + px.titulo.trim()[0].toUpperCase() + '</span>';
        prox = '<div><h2 class="ob-h2">Próxima actividad</h2><button type="button" class="ob-prox" ' + (px.persona ? 'data-acc="ficha" data-p="' + px.persona.id + '"' : 'data-ir="asignaciones"') + '>' + icp
          + '<span class="ob-prox-tx"><b>' + esc(px.titulo) + '</b><small>' + esc(px.sub) + '</small></span><span class="ob-prox-h"><b>' + px.hora + '</b><small style="color:' + px.color + '">Hoy</small></span>' + ic('der') + '</button></div>';
      }
    }
    var delDia = evs.filter(function (e) { return mismo(e.fecha, st.sel); });
    var tit = mismo(st.sel, hoy) ? 'Actividades de hoy' : 'Actividades del ' + DL[st.sel.getDay()] + ' ' + st.sel.getDate();
    var lista;
    if (!delDia.length) lista = '<div class="ob-vacio">' + svgAgenda() + '<b>Nada programado</b><small>' + (mismo(st.sel, hoy) ? 'No tienes actividades hoy' : 'No hay actividades el ' + DL[st.sel.getDay()] + ' ' + st.sel.getDate()) + '</small><button type="button" class="ob-tbtn" data-acc="programar">' + ic('mas') + 'Programar visita</button></div>';
    else {
      var vis = st.verMas ? delDia : delDia.slice(0, 2);
      lista = vis.map(filaActividad).join('');
      if (delDia.length > 2) lista += '<button type="button" class="ob-vermas' + (st.verMas ? ' ab' : '') + '" data-acc="vermas">' + (st.verMas ? 'Ver menos' : 'Ver más (+' + (delDia.length - 2) + ')') + ic('abajo') + '</button>';
    }
    var act = '<div class="ob-sec-cab"><div><h2 class="ob-h2">' + tit + '</h2></div>' + (delDia.length ? '<span class="ob-cnt">' + delDia.length + '</span>' : '') + '</div><div class="ob-card">' + lista + '</div>';
    return '<div class="ob-scroll tf-scroll" id="obScroll"><div class="ob-in ob-pantalla">' + cab + carr + semana + prox + act + '</div></div>'
      + '<button type="button" class="ob-fab" data-acc="fab" aria-label="Agregar">' + ic('mas') + '</button>';
  }

  var Q = {
    gruposO: 'M4 13c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm1.13 1.1c-.37-.06-.74-.1-1.13-.1-.99 0-1.93.21-2.78.58A2.01 2.01 0 000 16.43V18h4.5v-1.61c0-.83.23-1.61.63-2.29zM20 13c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm4 3.43c0-.81-.48-1.53-1.22-1.85A6.95 6.95 0 0020 14c-.39 0-.76.04-1.13.1.4.68.63 1.46.63 2.29V18H24v-1.57zm-7.76-2.78c-1.17-.52-2.61-.9-4.24-.9-1.63 0-3.07.39-4.24.9A2.988 2.988 0 006 16.39V18h12v-1.61c0-1.18-.68-2.26-1.76-2.74zM8.07 16c.09-.23.13-.39.91-.69.97-.38 1.99-.56 3.02-.56s2.05.18 3.02.56c.77.3.81.46.91.69H8.07zM12 8c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1m0-2c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z',
    lupa: 'M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
    qr: 'M9.5 6.5v3h-3v-3h3M11 5H5v6h6V5zm-1.5 9.5v3h-3v-3h3M11 13H5v6h6v-6zm6.5-6.5v3h-3v-3h3M19 5h-6v6h6V5zm-6 8h1.5v1.5H13V13zm1.5 1.5H16V16h-1.5v-1.5zM16 13h1.5v1.5H16V13zm-3 3h1.5v1.5H13V16zm1.5 1.5H16V19h-1.5v-1.5zM16 16h1.5v1.5H16V16zm1.5-1.5H19V16h-1.5v-1.5zm0 3H19V19h-1.5v-1.5zM22 7h-2V4h-3V2h5v5zm0 15v-5h-2v3h-3v2h5zM2 22h5v-2H4v-3H2v5zM2 2v5h2V4h3V2H2z',
    personaO: 'M12 6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2m0 10c2.7 0 5.8 1.29 6 2H6c.23-.72 3.31-2 6-2m0-12C9.79 4 8 5.79 8 8s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 10c-2.67 0-8 1.34-8 4v3h16v-3c0-2.66-5.33-4-8-4z',
    casaO: 'M12 5.69l5 4.5V18h-2v-6H9v6H7v-7.81l5-4.5M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3z',
    libroO: 'M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z',
    hoyO: 'M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-2 .9-2 2v14a2 2 0 002 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V9h14v10zM5 7V5h14v2H5zm2 4h5v5H7z',
    errorO: 'M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z',
    reloj: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z',
    pinO: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zM7 9c0-2.76 2.24-5 5-5s5 2.24 5 5c0 2.88-2.88 7.19-5 9.88C9.92 16.21 7 11.85 7 9zm5 2.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
    registro: 'M9 17l3-2.94c-.39-.04-.68-.06-1-.06-2.67 0-8 1.34-8 4v2h9l-3-3zm2-5c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4m4.47 8.5L12 17l1.4-1.41 2.07 2.08 5.13-5.17 1.4 1.41-6.53 6.59z',
    escuelaO: 'M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z',
    docO: 'M8 16h8v2H8zm0-4h8v2H8zm6-10H6c-1.1 0-2 .9-2 2v16c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm4 18H6V4h7v5h5v11z',
    calO: 'M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 002 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2zM9 14H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2zm-8 4H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2z',
    ayudaO: 'M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z',
    marcas: 'M19 18l2 1V3c0-1.1-.9-2-2-2H8.99C7.89 1 7 1.9 7 3h10c1.1 0 2 .9 2 2v13zM15 5H5c-1.1 0-2 .9-2 2v16l7-3 7 3V7c0-1.1-.9-2-2-2z',
    sinBusq: 'M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14zM8.5 7.5h2v2h-2zm-1 3h4v1h-4z',
    atras: 'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z',
    editar: 'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 000-1.41l-2.34-2.34a.996.996 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z',
    borrar: 'M15 4V3H9v1H4v2h1v13c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V6h1V4h-5zm2 15H7V6h10v13zM9 8h2v9H9zm4 0h2v9h-2z',
    chat: 'M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z',
    share: 'M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z',
    tel: 'M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z',
    ubic: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z',
    quitarP: 'M14 8c0-2.21-1.79-4-4-4S6 5.79 6 8s1.79 4 4 4 4-1.79 4-4zm3 2v2h6v-2h-6zM2 18v2h16v-2c0-2.66-5.33-4-8-4s-8 1.34-8 4z',
    repetir: 'M21 10.12h-6.78l2.74-2.82c-2.73-2.7-7.15-2.8-9.88-.1a6.875 6.875 0 000 9.79 7.02 7.02 0 009.88 0C18.32 15.65 19 14.08 19 12.1h2c0 1.98-.88 4.55-2.64 6.29-3.51 3.48-9.21 3.48-12.72 0-3.5-3.47-3.53-9.11-.02-12.58a8.987 8.987 0 0112.65 0L21 3v7.12zM12.5 8v4.25l3.5 2.08-.72 1.21L11 13V8h1.5z'
  };
  Object.keys(Q).forEach(function (k) { P[k] = Q[k]; });

  var VACIA = { id: 0, nombre: '', tipo: 'revisita', estado: 'pendiente', color: null, fecha: null, hora: null, tel: '', dir: '', territorio: '', tema: '', pub: '', preg: '', prog: '', gps: false, lat: null, lng: null, notificar: true, avisos: [1440], rep: 'una_vez', nota: '' };
  var CENTRO_MAPA = [-7.8126, -78.0486];
  st.personas.forEach(function (p, i) {
    if (p.gps) { p.lat = CENTRO_MAPA[0] + ((i * 37) % 9 - 4) * .0009; p.lng = CENTRO_MAPA[1] + ((i * 53) % 9 - 4) * .0011; } else { p.lat = null; p.lng = null; }
    p.notificar = p.avisos.length > 0;
  });
  st.visitas = {};
  function agregarVisita(id, f, h, pub) { (st.visitas[id] = st.visitas[id] || []).push({ fecha: f, hora: h || null, pub: pub || '' }); st.hechas[id + '|' + f] = true; }
  agregarVisita(1, iso(dia(-21)), '19:30', '¡Disfrute de la vida para siempre!');
  agregarVisita(1, iso(dia(-14)), '19:30', '¡Disfrute de la vida para siempre!');
  agregarVisita(1, iso(dia(-7)), '19:30', '¡Disfrute de la vida para siempre!');
  agregarVisita(2, iso(dia(0)), '10:00', '¿Qué es el Reino de Dios?');
  agregarVisita(4, iso(dia(-12)), '17:00', '¡Disfrute de la vida para siempre!');
  agregarVisita(4, iso(dia(-5)), '17:00', '¡Disfrute de la vida para siempre!');
  agregarVisita(5, iso(dia(-10)), '11:00', 'Cómo calmar el estrés');
  st.filtro = 'todos'; st.busq = ''; st.buscando = false; st.expP = null; st.sobre = null; st.siguienteId = 7;

  function persona(id) { return st.personas.filter(function (x) { return x.id === id; })[0]; }
  function fechaP(p) { return p.fecha ? deIso(p.fecha) : null; }
  function diasA(d) { return Math.round((d - hoy) / 864e5); }
  function pasaFiltro(p, f) { var d = fechaP(p); return f === 'todos' || (f === 'revisitas' && p.tipo !== 'estudio') || (f === 'cursos' && p.tipo === 'estudio') || (f === 'hoy' && d && mismo(d, hoy)) || (f === 'vencidas' && d && d < hoy); }
  function cuandoLinea(p) {
    var d = fechaP(p); if (!d) return null;
    var n = diasA(d), h = p.hora;
    if (n < 0) return ['Venció hace ' + (-n) + ' día' + (n === -1 ? '' : 's'), true];
    if (n === 0) return ['Hoy' + (h ? ', ' + h : ''), false];
    if (n === 1) return ['Mañana' + (h ? ', ' + h : ''), false];
    return [('0' + d.getDate()).slice(-2) + ' ' + MC[d.getMonth()] + ' ' + d.getFullYear() + (h ? ' · ' + h : ''), false];
  }
  function proximaCorta(p) {
    var d = fechaP(p); if (!d) return 'Sin programar';
    var n = diasA(d); if (n < 0) return 'Vencida';
    return (n === 0 ? 'Hoy' : n === 1 ? 'Mañana' : ('0' + d.getDate()).slice(-2) + ' ' + MC[d.getMonth()]) + (p.hora ? ' · ' + p.hora : '');
  }
  function fechaLarga(s) { var d = deIso(s); return may(DL[d.getDay()]) + ' ' + d.getDate() + ' de ' + ML[d.getMonth()]; }
  function progresoNum(t) { var m = /(\d+)\s*(?:\/|de)\s*(\d+)/.exec(t || ''); if (!m) return null; var a = +m[1], b = +m[2]; return b > 0 && a <= b ? [a, b] : null; }

  var FILTROS = [['todos', 'Todos', 'personaO'], ['revisitas', 'Revisitas', 'casaO'], ['cursos', 'Cursos', 'libroO'], ['hoy', 'Hoy', 'hoyO'], ['vencidas', 'Vencidas', 'errorO']];

  function vistaPersonas() {
    var q = st.busq.trim().toLowerCase();
    var vis = st.personas.filter(function (p) { return pasaFiltro(p, st.filtro); }).filter(function (p) {
      return !q || [p.nombre, p.dir, p.territorio, p.tema, p.pub].some(function (x) { return x && x.toLowerCase().indexOf(q) >= 0; });
    }).sort(function (a, b) {
      var x = a.fecha ? a.fecha + (a.hora || '99') : 'z', y = b.fecha ? b.fecha + (b.hora || '99') : 'z';
      return x.localeCompare(y);
    });
    var h = '<div class="ob-pl-cab"><span class="ob-pl-ic">' + ic('gruposO') + '</span><div><b>Cursos y Revisitas</b><small>Gestiona tus estudios y revisitas</small></div>'
      + '<button type="button" class="ob-redondo' + (st.buscando ? ' on' : '') + '" data-acc="lupa" aria-label="Buscar">' + ic(st.buscando ? 'cerrar' : 'lupa') + '</button>'
      + '<button type="button" class="ob-redondo ob-escaner" data-acc="escanear" aria-label="Escanear QR">' + ic('qr') + '<i></i></button></div>';
    h += '<div class="ob-busca' + (st.buscando ? ' ver' : '') + '"><div>' + ic('lupa') + '<input id="obBusq" placeholder="Buscar personas, cursos o revisitas..." value="' + esc(st.busq) + '" autocomplete="off">'
      + (st.busq ? '<button type="button" data-acc="limpiarBusq" aria-label="Borrar">' + ic('cerrar') + '</button>' : '') + '</div></div>';
    h += '<div class="ob-filtros">' + FILTROS.map(function (f) {
      var n = st.personas.filter(function (p) { return pasaFiltro(p, f[0]); }).length, pel = f[0] === 'vencidas' && n > 0;
      return '<button type="button" class="ob-fil' + (st.filtro === f[0] ? ' on' : '') + (pel ? ' pel' : '') + '" data-filtro="' + f[0] + '">' + ic(f[2]) + f[1] + '<i>' + n + '</i></button>';
    }).join('') + '</div><div class="ob-cuenta">' + vis.length + ' persona' + (vis.length === 1 ? '' : 's') + '</div>';
    if (!vis.length) h += '<div class="ob-pl-vacio"><span>' + ic(st.personas.length ? 'sinBusq' : 'personAdd') + '</span><b>' + (st.personas.length ? 'Sin resultados' : 'Agrega tu primera persona') + '</b><small>' + (st.personas.length ? 'Prueba con otro filtro o búsqueda' : 'Tus revisitas y cursos aparecerán aquí') + '</small></div>';
    vis.forEach(function (p) { h += tarjetaPersona(p); });
    return '<div class="ob-scroll tf-scroll" id="obScroll"><div class="ob-pl ob-pantalla">' + h + '</div></div><button type="button" class="ob-agregar" data-ir="nueva">' + ic('mas') + 'Agregar persona</button>';
  }

  function tarjetaPersona(p) {
    var curso = p.tipo === 'estudio', col = colorPersona(p), c = cuandoLinea(p), punto = !c ? '#B8B6C8' : c[1] ? '#E11D48' : '#16A34A', ab = st.expP === p.id;
    var est = { interesado: ['Interesado', '#16A34A', 'registro'], regular: ['Regular', 'var(--o-acento)', 'escuelaO'] }[p.estado] || ['Pendiente', '#F59E0B', 'reloj'];
    var vs = (st.visitas[p.id] || []).slice().sort(function (a, b) { return b.fecha.localeCompare(a.fecha); });
    var h = '<div class="ob-pc' + (ab ? ' ab' : '') + '" style="--cp:' + col + '"><div class="ob-pc-top" data-ficha="' + p.id + '"><span class="ob-pc-av">' + avatar(p, 46) + '<i style="background:' + punto + '"></i></span>'
      + '<div class="ob-pc-tx"><b>' + esc(p.nombre) + '</b><span>' + ic(curso ? 'libroO' : 'personaO') + (curso ? 'Curso bíblico' : 'Revisita') + '</span>'
      + '<span' + (c && c[1] ? ' class="rojo"' : '') + '>' + ic('reloj') + (c ? c[0] : 'Sin visita programada') + '</span><span>' + ic('pinO') + (p.dir ? 'Dirección: ' + esc(p.dir) : 'Sin dirección') + '</span></div>'
      + '<span class="ob-pc-est" style="--c:' + est[1] + '">' + ic(est[2]) + est[0] + '</span>' + ic('der') + '</div>'
      + '<button type="button" class="ob-pc-mas" data-pmas="' + p.id + '">' + (ab ? 'Ver menos' : 'Ver más') + ic('abajo') + '</button><div class="ob-det"><div><div class="ob-pc-det">';
    var panel;
    if (curso) {
      var pr = progresoNum(p.prog);
      panel = '<div class="ob-pc-c">' + '<span class="ob-pc-ci">' + ic('libroO') + '</span><div><small>Tema actual</small><b>' + esc(p.tema || p.pub || 'Sin tema') + '</b></div></div><i class="ob-pc-div"></i><div class="ob-pc-c2">'
        + (pr ? '<div class="ob-pc-bar"><u style="width:' + (pr[0] / pr[1] * 100) + '%"></u></div><small>' + pr[0] + '/' + pr[1] + ' lecciones</small>' : '<small>Progreso</small><b>' + esc(p.prog || 'Sin registrar') + '</b>') + '</div>';
    } else {
      var u = vs[0];
      panel = '<div class="ob-pc-c"><span class="ob-pc-ci">' + ic('docO') + '</span><div><span class="ob-pc-u">' + (u ? 'Última visita: ' + ('0' + deIso(u.fecha).getDate()).slice(-2) + ' ' + MC[deIso(u.fecha).getMonth()] + ' ' + deIso(u.fecha).getFullYear() : 'Aún sin visitas') + '</span>'
        + (p.nota ? '<small><em>“' + esc(p.nota) + '”</em></small>' : vs.length ? '<small>' + vs.length + ' visita' + (vs.length === 1 ? '' : 's') + '</small>' : '') + '</div></div><i class="ob-pc-div"></i>'
        + '<div class="ob-pc-c2 fila">' + ic('calO') + '<div><small>Próxima</small><b' + (c && c[1] ? ' class="rojo"' : '') + '>' + proximaCorta(p) + '</b></div></div>';
    }
    h += '<div class="ob-pc-panel">' + panel + '</div>';
    if (p.tema) h += '<div class="ob-dato">' + ic('luz') + '<div><small>Tema</small><span>' + esc(p.tema) + '</span></div></div>';
    if (p.preg) h += '<div class="ob-preg">' + ic('ayudaO') + '<div><b>Pregunta pendiente</b><span>' + esc(p.preg) + '</span></div></div>';
    if (p.nota) h += '<div class="ob-dato">' + ic('nota') + '<div><small>Notas</small><span>' + esc(p.nota.split('\n')[0]) + '</span></div></div>';
    if (curso && p.prog) h += '<div class="ob-dato">' + ic('marcas') + '<div><small>Se quedaron en</small><span>' + esc(p.prog) + '</span></div></div>';
    if (!p.tema && !p.preg && !p.nota && !(curso && p.prog)) h += '<small class="ob-pc-nada">Aún no hay tema, pregunta ni notas. Agrégalos desde la ficha.</small>';
    return h + '</div></div></div></div>';
  }

  function chipDet(t, c, punto) { return '<span class="ob-chd' + (punto ? ' punto' : '') + '" style="--c:' + c + '">' + t + '</span>'; }

  function vistaFicha(p) {
    var col = colorPersona(p), tel = !!p.tel, gps = p.lat != null;
    var est = { interesado: ['Interesado', '#16A34A'], pendiente: ['Pendiente', '#D97706'], regular: ['Regular', '#64748B'] }[p.estado];
    var h = '<div class="ob-fi-tb"><button type="button" class="ob-ib" data-acc="cerrarSobre" aria-label="Volver">' + ic('atras') + '</button><span></span>'
      + '<button type="button" class="ob-ib" data-acc="editar" data-p="' + p.id + '" aria-label="Editar">' + ic('editar') + '</button><button type="button" class="ob-ib rojo" data-acc="borrar" aria-label="Eliminar">' + ic('borrar') + '</button></div>';
    var c = '<div class="ob-fi-cab"><i style="background:' + col + '"></i><div><span class="ob-fi-av" style="background:' + col + '">' + iniciales(p.nombre) + '</span><div><b>' + esc(p.nombre) + '</b><div class="ob-fi-chips">'
      + chipDet(p.tipo === 'estudio' ? 'Curso bíblico' : 'Revisita', col, false) + (est ? chipDet(est[0], est[1], true) : '') + '</div></div></div></div>';
    c += '<div class="ob-fi-acc">' + [['llamarConf', 'call', 'Llamar', '#10B981', tel], ['whatsapp', 'chat', 'WhatsApp', '#25D366', tel], ['llegar', 'dir', 'Cómo llegar', '#3B82F6', gps], ['compartir', 'share', 'Compartir', 'var(--o-r2)', true]].map(function (a) {
      return '<button type="button" data-acc="' + a[0] + '" data-p="' + p.id + '" style="--c:' + a[3] + '"' + (a[4] ? '' : ' disabled') + '><span>' + ic(a[1]) + '</span>' + a[2] + '</button>';
    }).join('') + '</div>';
    var pv;
    if (!p.fecha) pv = '<p class="ob-fi-vac">Sin visita programada</p><button type="button" class="ob-fi-link" data-acc="editar" data-p="' + p.id + '">Programar visita</button>';
    else {
      var venc = p.fecha < iso(hoy), d = -diasA(deIso(p.fecha));
      pv = '<b class="ob-fi-fecha' + (venc ? ' rojo' : '') + '">' + fechaLarga(p.fecha) + (p.hora ? ' · ' + p.hora : '') + '</b>' + (venc ? '<small class="ob-fi-venc">Venció hace ' + d + ' día' + (d === 1 ? '' : 's') + '</small>' : '')
        + '<div class="ob-fi-av2' + (p.notificar ? ' on' : '') + '">' + ic(p.notificar ? 'bellOn' : 'bellOff') + (p.notificar ? textoAvisos(p) : 'Sin aviso') + '</div>';
    }
    c += tarjetaInfo('Próxima visita', 'event', '#EC4899', pv);
    var es = '';
    if (!p.tema && !p.pub && !p.prog && !p.preg) es = '<p class="ob-fi-vac">Sin datos de estudio todavía</p>';
    else {
      if (p.preg) es += '<div class="ob-fi-preg"><small>PREGUNTA PENDIENTE</small><span>' + esc(p.preg) + '</span></div>';
      es += filaInfo('luz', 'Tema', p.tema) + filaInfo('libros', 'Publicación', p.pub) + filaInfo('marca', 'Progreso', p.prog);
    }
    c += tarjetaInfo('Estudio', 'libro', '#F59E0B', es);
    c += tarjetaInfo('Contacto', 'tel', '#10B981', filaInfo('casa', 'Dirección', p.dir, 'Sin dirección') + filaInfo('tel', 'Teléfono', p.tel, 'Sin teléfono') + filaInfo('ubic', 'Ubicación', gps ? 'Registrada · toca "Cómo llegar"' : '', 'Sin ubicación'));
    c += '<div class="ob-fi-lt"><b>Libreta de notas</b><button type="button" class="ob-mlib' + (p.nota ? '' : ' vacia') + '" data-acc="libreta" data-p="' + p.id + '"><span>' + esc(p.nota || 'Toca para escribir la primera página') + '</span><em>' + ic('editar') + (p.nota ? 'Abrir' : 'Escribir') + '</em></button></div>';
    var vs = (st.visitas[p.id] || []).slice().sort(function (a, b) { return b.fecha.localeCompare(a.fecha); }), uv;
    if (!vs.length) uv = '<p class="ob-fi-vac">Todavía no hay visitas registradas</p>';
    else uv = vs.slice(0, 3).map(function (v) { return '<div class="ob-fi-vis"><i></i><div><b>' + fechaLarga(v.fecha) + (v.hora ? ' · ' + v.hora : '') + '</b>' + (v.pub ? '<small>' + esc(v.pub) + '</small>' : '') + '</div></div>'; }).join('') + (vs.length > 3 ? '<small class="ob-fi-mas">y ' + (vs.length - 3) + ' más en el Historial</small>' : '');
    c += tarjetaInfo('Últimas visitas', 'history', 'var(--o-acento)', uv);
    var hoyS = iso(hoy);
    var dlg = '<div class="ob-capa" id="obLlamar"><div class="ob-dlg ob-dlg-c"><span class="ob-dlg-ic" style="color:#10B981">' + ic('call') + '</span><h3>¿Llamar a ' + esc(p.nombre) + '?</h3><b class="ob-dlg-num">' + esc(p.tel) + '</b><div class="ob-dlg-bt"><button type="button" data-acc="cerrarCapa">Cancelar</button><button type="button" class="lleno" style="--c:#10B981" data-acc="llamar" data-p="' + p.id + '">Llamar</button></div></div></div>'
      + '<div class="ob-capa" id="obMarcar"><div class="ob-dlg"><h3>¿Qué día fue la visita?</h3><input type="date" id="obMarcarF" value="' + hoyS + '" max="' + hoyS + '"><div class="ob-dlg-bt"><button type="button" data-acc="cerrarCapa">Cancelar</button><button type="button" data-acc="marcarOk" data-p="' + p.id + '"><b>Marcar visita</b></button></div></div></div>';
    var pn = esc(p.nombre.trim().split(' ')[0]);
    dlg += '<div class="ob-capa" id="obBorrar"><div class="ob-dlg ob-borrar"><span class="ob-borrar-ic">' + ic('quitarP') + '</span><h3>¿Quieres eliminar a ' + pn + '?</h3><div class="ob-borrar-caja"><b>¿Intentaste visitar a ' + pn + ' una vez más?</b><small>A veces la persona no estaba o no tenía tiempo ese día. En lugar de borrarla, puedes reprogramar su visita.</small></div>'
      + '<p>Si la eliminas, también se borrarán su historial de visitas y su libreta. Esto no se puede deshacer.</p><button type="button" class="ob-b1" data-acc="editar" data-p="' + p.id + '">' + ic('repetir') + 'Reprogramar su visita</button><button type="button" class="ob-b2" data-acc="borrarOk" data-p="' + p.id + '">Sí, eliminar a ' + pn + '</button><button type="button" class="ob-b3" data-acc="cerrarCapa">Cancelar</button></div></div>';
    return '<div class="ob-fi ob-pantalla">' + h + '<div class="ob-scroll tf-scroll" id="obScroll"><div class="ob-fi-in">' + c + '</div></div><div class="ob-fi-pie"><button type="button" data-acc="marcar">' + ic('check') + 'Marcar visita completada</button></div>' + dlg + '</div>';
  }
  function tarjetaInfo(t, i, c, cont) { return '<div class="ob-ti"><div class="ob-ti-cab"><span style="--c:' + c + '">' + ic(i) + '</span><b>' + t + '</b></div>' + cont + '</div>'; }
  function filaInfo(i, et, v, vacio) { var t = v || vacio; if (!t) return ''; return '<div class="ob-fi-fila">' + ic(i) + '<div><small>' + et + '</small><span' + (v ? '' : ' class="vac"') + '>' + esc(t) + '</span></div></div>'; }

  function vistaLibreta(p) {
    return '<div class="ob-lib ob-pantalla"><div class="ob-fi-tb"><button type="button" class="ob-ib" data-acc="libretaVolver" aria-label="Volver">' + ic('atras') + '</button><b>Libreta</b><button type="button" class="ob-lib-ok" data-acc="libretaOk" data-p="' + p.id + '">Listo</button></div>'
      + '<p class="ob-lib-sub">' + may(DL[hoy.getDay()]) + ' ' + hoy.getDate() + ' de ' + ML[hoy.getMonth()] + ' · ' + esc(p.nombre) + '</p><div class="l-hoja"><textarea id="obLibTx" placeholder="Escribe aquí lo que conversaron…" maxlength="800">' + esc(p.nota) + '</textarea></div></div>';
  }

  var FI = {
    X: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>', PER: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg>',
    MAP: '<svg viewBox="0 0 24 24"><path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/></svg>', HOME: '<svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
    PINF: '<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" style="fill:currentColor;stroke:none"/></svg>',
    MYLOC: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>', TEL: '<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    BOOK: '<svg viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/></svg>', LUZ: '<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/></svg>',
    LIBS: '<svg viewBox="0 0 24 24"><rect x="7" y="3" width="13" height="15" rx="2"/><path d="M4 7v12a2 2 0 0 0 2 2h11M11 7h5M11 11h5"/></svg>', PREG: '<svg viewBox="0 0 24 24"><path d="M4 5h11v8H8l-4 3z"/><path d="M15 9h5v8l-3-2h-6v-2"/></svg>',
    MARC: '<svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4z"/></svg>', RELOJ: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    CORA: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>', EVENT: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    CAMP: '<svg viewBox="0 0 24 24"><path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4M3 6l2 2M21 6l-2 2"/></svg>', REP: '<svg viewBox="0 0 24 24"><path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/></svg>',
    LIBRETA: '<svg viewBox="0 0 24 24"><path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z"/></svg>', CHECK: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    CHECKC: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="currentColor" stroke="none"/><path d="M8 12.5l2.7 2.7L16 9.8" stroke="#fff"/></svg>', ATRAS: '<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',
    PEN: '<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/></svg>'
  };
  var PUBS = ['¿Quién es Dios?', '¿Vale la pena vivir?', '¿Qué sentido tiene la vida?', '¿Nos sentiremos seguros algún día?', '6 lecciones imprescindibles para sus hijos', 'La Biblia puede mejorar su vida', 'En busca de la verdad', '¿Qué es el Reino de Dios?', 'Bendiciones eternas de un Dios de amor', 'Cómo calmar el estrés', 'Respuestas a 5 preguntas sobre el sufrimiento', '¿Tiene cura el prejuicio?', '¿Le gustaría disfrutar de la vida para siempre?', '¿Viviremos algún día sin tristeza ni dolor?', '¿Podrán volver a vivir sus seres queridos que han muerto?', '¿Quién es el Dios verdadero?', '¿Qué hará el Reino de Dios para resolver nuestros problemas?', '¿Escucha Dios nuestras oraciones?', '¿Está Dios contento con todas las religiones?', '¿Será posible que los muertos vuelvan a vivir?', '¿Dejaremos de sufrir algún día?', '¿Quién controla realmente el mundo?', '¿Qué hace falta para ser una familia feliz?', '¿Qué es para usted la Biblia?', '¡Disfrute de la vida para siempre!', 'Qué hacer cuando la soledad duele', 'Qué hacer cuando suben los precios', '¿Qué está pasando con el respeto?', '¿Qué será de nuestro planeta?', '¿Es posible alcanzar la paz mundial?', 'Un mundo sin guerras es posible', 'Una guía confiable para hacer lo correcto', 'La salud mental: La ayuda que da la Biblia'];
  var AVISOS = [[15, '15 min antes'], [30, '30 min antes'], [60, '1 hora antes'], [120, '2 horas antes'], [1440, '1 día antes']];
  var NOMBRES_COL = { tomate: 'Tomate', flamenco: 'Flamenco', mandarina: 'Mandarina', platano: 'Plátano', salvia: 'Salvia', albahaca: 'Albahaca', pavo_real: 'Pavo real', arandano: 'Arándano', lavanda: 'Lavanda', uva: 'Uva' };

  function campo(id, et, i, opt) {
    opt = opt || {};
    var c = opt.area ? '<textarea id="' + id + '" rows="2" placeholder="' + (opt.ej || '') + '" maxlength="200"></textarea>' : '<input id="' + id + '" type="' + (opt.tipo || 'text') + '" placeholder="' + (opt.ej || '') + '" autocomplete="off" maxlength="80">';
    return '<div class="of ' + (opt.clase || '') + '"><label class="of-caja"><span class="of-ic">' + FI[i] + '</span>' + c + '</label><label for="' + id + '">' + et + '</label>' + (opt.ayuda ? '<small class="of-ayuda"' + (opt.ayudaId ? ' id="' + opt.ayudaId + '" hidden' : '') + '>' + opt.ayuda + '</small>' : '') + '</div>';
  }
  function opF(attr, i, t, ay, c, id) { return '<button type="button" class="op" ' + attr + ' style="--c:' + c + '"><span class="op-ico">' + FI[i] + '</span><span class="op-tx"><b>' + t + '</b><small' + (id ? ' id="' + id + '"' : '') + '>' + ay + '</small></span><span class="op-ok">' + FI.CHECKC + '</span></button>'; }
  function secF(t, i, c, cont) { return '<div class="sec"><div class="sec-cab"><span class="sec-ico" style="--c:' + c + '">' + FI[i] + '</span>' + t + '</div>' + cont + '</div>'; }

  function vistaForm(p) {
    var nombreErr = campo('fNombre', 'Nombre completo *', 'PER', { ayuda: 'El nombre es obligatorio', ayudaId: 'fNombreAyuda' });
    var persona_ = nombreErr + campo('fTerr', 'Territorio', 'MAP', { ej: 'Ej: Territorio 12' }) + campo('fDir', 'Dirección', 'HOME', { ayuda: 'Calle, número y detalles de la fachada', area: true })
      + '<div class="ubic" id="fUbic"><span class="ubic-ico">' + FI.PINF + '</span><span class="ubic-tx"><b id="fUbicTit"></b><small id="fUbicSub"></small></span><button type="button" class="btn-r" id="fReg">' + FI.MYLOC + '<span id="fRegTxt">Registrar</span></button></div>'
      + '<button type="button" class="btn-ol" id="fElegir">' + FI.MAP + 'Elegir en el mapa</button>'
      + '<div class="mini" id="fMiniCaja" hidden><div class="mini-mapa" id="fMini"></div><span class="mini-onda"></span><span class="mini-pin">' + FI.PINF + '</span><button type="button" class="mini-aj" id="fAjustar">' + FI.MAP + 'Ajustar en el mapa</button></div>'
      + '<span class="et">Color en el calendario</span><div class="colores" id="fColores">' + LISTA_COL.map(function (k) { return '<button type="button" class="col" data-c="' + k + '" style="--c:' + COLORES[k] + '" aria-label="' + NOMBRES_COL[k] + '"><span></span></button>'; }).join('') + '</div>';
    var contacto = campo('fTel', 'Teléfono', 'TEL', { ayuda: 'Para llamar o escribir por WhatsApp', tipo: 'tel' });
    var estudio = '<span class="et">Tipo</span><div class="seg"><button type="button" data-tipo="revisita">Revisita</button><button type="button" data-tipo="estudio">Curso bíblico</button></div>'
      + campo('fTema', 'Tema', 'LUZ', { ej: 'Ej: El Reino de Dios' }) + campo('fPub', 'Publicación', 'LIBS', { ej: 'Empieza a escribir…' }) + '<div class="sugs" id="fSug" hidden></div>'
      + campo('fPreg', 'Pregunta pendiente', 'PREG', { ej: '¿Qué quedó por responder?', area: true }) + campo('fProg', 'Progreso de estudio', 'MARC', { ej: 'Ej: Lección 05, párr. 3', clase: 'solo-estudio' })
      + '<span class="et">Estado</span><div>' + opF('data-estado="pendiente"', 'RELOJ', 'Pendiente', 'Aún sin interés claro', '#64748B') + opF('data-estado="interesado"', 'CORA', 'Interesado/a', 'Quiere saber más', '#E11D48') + opF('data-estado="regular"', 'BOOK', 'Estudio regular', 'Estudia cada semana', '#10B981') + '</div>';
    var visita = '<div class="fila-2"><div class="of of-toque"><button type="button" class="of-caja" id="fFechaBtn" style="width:100%;font:inherit;color:inherit;text-align:left"><span class="of-ic">' + FI.EVENT + '</span><span class="of-val" id="fFechaTxt"></span></button><label>Fecha</label><input type="date" class="of-nat" id="fFechaIn" tabindex="-1" aria-hidden="true"></div>'
      + '<div class="of of-toque"><button type="button" class="of-caja" id="fHoraBtn" style="width:100%;font:inherit;color:inherit;text-align:left"><span class="of-ic">' + FI.RELOJ + '</span><span class="of-val" id="fHoraTxt"></span></button><label>Hora</label><input type="time" class="of-nat" id="fHoraIn" tabindex="-1" aria-hidden="true"></div></div>'
      + '<button type="button" class="quitar" id="fQuitar" hidden>Quitar fecha</button><div class="div"></div>'
      + '<div class="noti" id="fNotiCaja"><span class="noti-ico">' + FI.CAMP + '</span><span class="noti-tx"><b>Notificarme</b><small id="fNotiSub"></small></span><button type="button" class="sw" id="fNoti" role="switch" aria-label="Notificarme"></button></div>'
      + '<div class="noti-mas" id="fNotiMas"><span class="et">Avisarme (puedes elegir varios)</span><div class="lista" id="fAvisos"></div>'
      + '<div class="ruedas" id="fRuedas" hidden><div class="ruedas-fila"><div class="rueda" id="fRH"></div><span class="ruedas-dos">:</span><div class="rueda" id="fRM"></div></div><div class="ruedas-et"><span>horas</span><span>minutos</span></div><p id="fRuedaTxt">Desliza para elegir cuánto antes</p><button type="button" class="btn-ag" id="fAgregar" disabled>Agregar</button></div>'
      + '<small class="sin" id="fSinAvisos" hidden>Sin avisos marcados: se usará el de Ajustes</small><span class="et">Repetir</span><div>' + opF('data-rep="una_vez"', 'EVENT', 'Una vez', 'Solo ese día', '#1E3A8A', 'fRep1') + opF('data-rep="semanal"', 'REP', 'Cada semana', 'Mismo día cada semana', '#10B981', 'fRep2') + '</div></div>';
    var notas = '<button type="button" class="lib vacia" id="fLib"><span id="fLibTxt">Toca para escribir la primera página</span><span class="lib-esc">' + FI.PEN + 'Escribir</span></button><small class="lib-res" id="fLibRes"></small>';
    var form = '<div class="tf-pant tf-form activa" data-p="form"><div class="tb"><button type="button" class="ib" data-acc="cerrarSobre" aria-label="Cerrar">' + FI.X + '</button><b>' + (p.id ? 'Editar persona' : 'Nueva persona') + '</b></div><div class="tf-scroll">'
      + secF('Persona', 'PER', 'var(--acento)', persona_) + secF('Contacto', 'TEL', '#10B981', contacto) + secF('Estudio', 'BOOK', '#F59E0B', estudio) + secF('Próxima visita', 'EVENT', '#EC4899', visita) + secF('Notas', 'LIBRETA', '#F97316', notas)
      + '</div><div class="pie"><button type="button" class="cancelar" data-acc="cerrarSobre">Cancelar</button><button type="button" class="guardar" id="fGuardar">' + FI.CHECK + 'Guardar</button></div></div>';
    var picker = '<div class="tf-pant" data-p="picker"><div class="p-mapa" id="pMapa"></div><span class="p-sombra"></span><span class="p-pin">' + FI.PINF + '</span><div class="p-top"><button type="button" class="p-circ volver" aria-label="Cancelar">' + FI.X + '</button><span>Mueve el mapa hasta su casa</span></div>'
      + '<div class="p-pie"><button type="button" class="p-circ" id="pMiUbic" aria-label="Mi ubicación">' + FI.MYLOC + '</button><div class="p-card"><small>Dirección aproximada</small><b id="pCalle">Buscando…</b><button type="button" class="prim" id="pUsar">Usar esta ubicación</button></div></div></div>';
    var libreta = '<div class="tf-pant" data-p="libreta"><div class="tb"><button type="button" class="ib volver" aria-label="Volver">' + FI.ATRAS + '</button><b>Notas</b><button type="button" class="l-listo" id="lListo">Listo</button></div><p class="l-sub">Página de hoy · <span id="lNombre"></span></p><div class="l-hoja"><textarea id="fLibArea" placeholder="Escribe aquí lo que conversaron…" maxlength="600"></textarea></div></div>';
    return '<div class="ob-form" id="obForm">' + form + picker + libreta + '</div>';
  }

  var mapaF = null, miniF = null, cargaMapa = null;
  function libMapa() {
    if (window.maplibregl) return Promise.resolve();
    if (cargaMapa) return cargaMapa;
    cargaMapa = new Promise(function (ok, mal) {
      var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = '/vendor/maplibre-gl.css'; document.head.appendChild(l);
      var s = document.createElement('script'); s.src = '/vendor/maplibre-gl.js'; s.onload = ok; s.onerror = mal; document.head.appendChild(s);
    });
    return cargaMapa;
  }
  function estiloMapa() { return document.documentElement.dataset.tema === 'oscuro' ? 'https://tiles.openfreemap.org/styles/dark' : 'https://tiles.openfreemap.org/styles/liberty'; }

  function montarForm(p) {
    var r = raiz.querySelector('#obForm'); if (!r) return;
    mapaF = null; miniF = null;
    var $ = function (s) { return r.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(r.querySelectorAll(s)); };
    var f = { tipo: p.tipo, color: p.color, lat: p.lat, lng: p.lng, estado: p.estado, fecha: p.fecha, hora: p.hora, notificar: p.notificar, avisos: p.avisos.slice(), personalizar: false, repetir: p.rep, nota: p.nota, rh: 0, rm: 0, intento: false, calle: null };
    $('#fNombre').value = p.nombre; $('#fTerr').value = p.territorio || ''; $('#fDir').value = p.dir || ''; $('#fTel').value = p.tel || '';
    $('#fTema').value = p.tema || ''; $('#fPub').value = p.pub || ''; $('#fPreg').value = p.preg || ''; $('#fProg').value = p.prog || '';
    if (p.fecha) $('#fFechaIn').value = p.fecha; if (p.hora) $('#fHoraIn').value = p.hora;
    function pant(n) { $$('.tf-pant').forEach(function (x) { x.classList.toggle('activa', x.dataset.p === n); }); }
    function flotar(i) { var c = i.closest('.of'); if (c) c.classList.toggle('flot', document.activeElement === i || i.value !== ''); }
    $$('.of input, .of textarea').forEach(function (i) { ['focus', 'blur', 'input'].forEach(function (ev) { i.addEventListener(ev, function () { flotar(i); }); }); flotar(i); });
    function colorClave() { return f.color || (f.tipo === 'estudio' ? 'uva' : 'mandarina'); }
    function pintarColor() { var k = colorClave(); $$('.col').forEach(function (b) { b.classList.toggle('sel', b.dataset.c === k); }); }
    function pintarTipo() { $$('[data-tipo]').forEach(function (b) { b.classList.toggle('sel', b.dataset.tipo === f.tipo); }); $$('.solo-estudio').forEach(function (e) { e.hidden = f.tipo !== 'estudio'; }); pintarColor(); }
    function pintarEstado() { $$('[data-estado]').forEach(function (b) { b.classList.toggle('sel', b.dataset.estado === f.estado); }); }
    function sugerir() {
      var v = $('#fPub').value.trim().toLowerCase(), box = $('#fSug');
      var l = v ? PUBS.filter(function (s) { var t = s.toLowerCase(); return t.indexOf(v) >= 0 && t !== v; }).slice(0, 4) : [];
      box.innerHTML = ''; l.forEach(function (s) { var b = document.createElement('button'); b.type = 'button'; b.className = 'sug'; b.textContent = s; box.appendChild(b); });
      box.hidden = !l.length;
    }
    $('#fPub').addEventListener('input', sugerir);
    function pintarUbic() {
      var t = f.lat != null;
      $('#fUbic').classList.toggle('ok', t);
      $('#fUbicTit').textContent = t ? 'Ubicación registrada' : 'Registrar automáticamente';
      $('#fUbicSub').textContent = t ? f.lat.toFixed(5) + ', ' + f.lng.toFixed(5) : 'Toca estando en su casa y tu GPS la guarda sola';
      $('#fRegTxt').textContent = t ? 'Actualizar' : 'Registrar';
      $('#fElegir').hidden = t; $('#fMiniCaja').hidden = !t;
      if (t) libMapa().then(function () {
        var c = [f.lng, f.lat];
        if (!miniF) miniF = new maplibregl.Map({ container: $('#fMini'), style: estiloMapa(), center: c, zoom: 16.8, interactive: false, attributionControl: false });
        else { miniF.resize(); miniF.jumpTo({ center: c }); }
      }).catch(function () {});
    }
    function calle() {
      if (!mapaF) return null;
      var c = mapaF.project(mapaF.getCenter()), mejor = null, md = 1e9;
      mapaF.queryRenderedFeatures([[c.x - 60, c.y - 60], [c.x + 60, c.y + 60]]).forEach(function (ft) {
        if (ft.sourceLayer !== 'transportation_name' || !ft.properties || !ft.properties.name) return;
        var g = ft.geometry, pts = g.type === 'LineString' ? g.coordinates : g.type === 'MultiLineString' ? [].concat.apply([], g.coordinates) : [];
        pts.forEach(function (q) { var s = mapaF.project(q), d = Math.hypot(s.x - c.x, s.y - c.y); if (d < md) { md = d; mejor = ft.properties.name; } });
      });
      return mejor;
    }
    function abrirMapa() {
      pant('picker');
      libMapa().then(function () {
        var c = f.lat != null ? [f.lng, f.lat] : [CENTRO_MAPA[1], CENTRO_MAPA[0]];
        var leer = function () { f.calle = calle(); $('#pCalle').textContent = f.calle || 'Sin nombre de calle'; };
        if (!mapaF) {
          mapaF = new maplibregl.Map({ container: $('#pMapa'), style: estiloMapa(), center: c, zoom: 17.5, attributionControl: { compact: true } });
          mapaF.on('movestart', function () { $('.p-pin').classList.add('arriba'); $('#pCalle').textContent = 'Buscando…'; });
          mapaF.on('move', function () { var n = calle(); if (n) $('#pCalle').textContent = n; });
          mapaF.on('moveend', function () { $('.p-pin').classList.remove('arriba'); leer(); });
          mapaF.on('idle', leer);
        } else mapaF.jumpTo({ center: c });
        setTimeout(function () { mapaF.resize(); leer(); }, 480);
      }).catch(function () { toast('No se pudo cargar el mapa. Revisa tu conexión.'); pant('form'); });
    }
    function minTxt(m) { if (m % 1440 === 0) return (m / 1440) + (m === 1440 ? ' día' : ' días'); var h = Math.floor(m / 60), x = m % 60, o = []; if (h) o.push(h + (h === 1 ? ' hora' : ' horas')); if (x) o.push(x + ' min'); return o.join(' '); }
    function pintarFecha() {
      var d = f.fecha ? deIso(f.fecha) : null;
      $('#fFechaTxt').textContent = d ? may(DC[d.getDay()]) + ' ' + d.getDate() + ' ' + MC[d.getMonth()] + ' ' + d.getFullYear() : '';
      $('#fHoraTxt').textContent = f.hora || '';
      $('#fFechaTxt').closest('.of').classList.toggle('flot', !!f.fecha);
      $('#fHoraTxt').closest('.of').classList.toggle('flot', !!f.hora);
      $('#fQuitar').hidden = !f.fecha;
      $('#fNotiSub').textContent = f.fecha ? 'Aviso en el teléfono antes de la visita' : 'Elige una fecha para activar el aviso';
      $('#fRep1').textContent = d ? 'Solo el ' + DC[d.getDay()] + ' ' + d.getDate() + ' ' + MC[d.getMonth()] : 'Solo ese día';
      var dl = d ? DL[d.getDay()] : null; if (dl && dl.slice(-1) !== 's') dl += 's';
      $('#fRep2').textContent = d ? 'Todos los ' + dl + (f.hora ? ', ' + f.hora : '') : 'Mismo día cada semana';
    }
    function fila(t, on, attr) { return '<button type="button" class="fila' + (on ? ' on' : '') + '" ' + attr + '><span class="chk"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>' + t + '</button>'; }
    function pintarNoti() {
      $('#fNoti').setAttribute('aria-checked', f.notificar ? 'true' : 'false');
      $('#fNotiCaja').classList.toggle('on', f.notificar);
      $('#fNotiMas').hidden = !f.notificar;
      var h = '';
      AVISOS.forEach(function (a) { h += fila(a[1], f.avisos.indexOf(a[0]) >= 0, 'data-av="' + a[0] + '"'); });
      f.avisos.filter(function (m) { return !AVISOS.some(function (a) { return a[0] === m; }); }).sort(function (a, b) { return b - a; }).forEach(function (m) { h += fila(minTxt(m) + ' antes', true, 'data-av="' + m + '"'); });
      h += fila('Personalizar', f.personalizar, 'data-pers="1"');
      $('#fAvisos').innerHTML = h;
      $('#fRuedas').hidden = !f.personalizar;
      $('#fSinAvisos').hidden = f.avisos.length > 0;
      $$('[data-rep]').forEach(function (b) { b.classList.toggle('sel', b.dataset.rep === f.repetir); });
    }
    function rueda(id, max) {
      var el = $(id), h = '';
      for (var i = 0; i <= max; i++) h += '<span>' + (i < 10 ? '0' : '') + i + '</span>';
      el.innerHTML = h;
      var t;
      el.addEventListener('scroll', function () {
        clearTimeout(t);
        t = setTimeout(function () {
          var n = Math.round(el.scrollTop / 44);
          Array.prototype.forEach.call(el.children, function (s, i) { s.classList.toggle('sel', i === n); });
          if (id === '#fRH') f.rh = n; else f.rm = n;
          var tot = f.rh * 60 + f.rm;
          $('#fRuedaTxt').textContent = tot ? 'Avisar ' + minTxt(tot) + ' antes' : 'Desliza para elegir cuánto antes';
          $('#fRuedaTxt').classList.toggle('on', !!tot);
          $('#fAgregar').disabled = !tot;
        }, 60);
      });
    }
    rueda('#fRH', 48); rueda('#fRM', 59);
    function pintarNota() { var t = f.nota.trim(); $('#fLibTxt').textContent = t || 'Toca para escribir la primera página'; $('#fLib').classList.toggle('vacia', !t); $('#fLibRes').textContent = t ? 'Página de hoy lista · se guarda con la persona' : ''; }
    function abrirSelector(id) { var i = $(id); try { i.showPicker(); } catch (e) { i.focus(); i.click(); } }
    $('#fFechaIn').addEventListener('change', function () { f.fecha = this.value || null; pintarFecha(); });
    $('#fHoraIn').addEventListener('change', function () { f.hora = this.value || null; pintarFecha(); });
    $('#fNombre').addEventListener('input', function () { if (f.intento && this.value.trim()) { this.closest('.of').classList.remove('error'); $('#fNombreAyuda').hidden = true; } });
    function guardar() {
      f.intento = true;
      var nom = $('#fNombre').value.trim();
      $('#fNombre').closest('.of').classList.toggle('error', !nom);
      $('#fNombreAyuda').hidden = !!nom;
      if (!nom) { r.querySelector('.tf-form .tf-scroll').scrollTo({ top: 0, behavior: 'smooth' }); toast('El nombre es obligatorio'); return; }
      var v = function (id) { return $(id).value.trim(); };
      var nuevo = { nombre: nom, territorio: v('#fTerr'), dir: v('#fDir'), tel: v('#fTel'), tema: v('#fTema'), pub: v('#fPub'), preg: v('#fPreg'), prog: f.tipo === 'estudio' ? v('#fProg') : '', tipo: f.tipo, estado: f.estado, color: f.color, lat: f.lat, lng: f.lng, gps: f.lat != null, fecha: f.fecha, hora: f.hora, notificar: f.notificar && f.avisos.length > 0, avisos: f.notificar ? f.avisos.slice() : [], rep: f.repetir, nota: f.nota };
      if (p.id) { var ex = persona(p.id); Object.keys(nuevo).forEach(function (k) { ex[k] = nuevo[k]; }); }
      else { nuevo.id = st.siguienteId++; st.personas.push(nuevo); }
      st.sobre = null; st.filtro = 'todos'; st.busq = '';
      if (st.seccion !== 'inicio') st.seccion = 'personas';
      pintar(false);
      toast(p.id ? 'Cambios guardados' : nom.split(' ')[0] + ' se agregó a tus personas');
    }
    r.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.tipo) { f.tipo = b.dataset.tipo; pintarTipo(); }
      else if (b.dataset.c) { f.color = b.dataset.c; pintarColor(); }
      else if (b.dataset.estado) { f.estado = b.dataset.estado; pintarEstado(); }
      else if (b.classList.contains('sug')) { $('#fPub').value = b.textContent; flotar($('#fPub')); sugerir(); }
      else if (b.id === 'fReg') { b.disabled = true; $('#fRegTxt').textContent = 'Buscando…'; setTimeout(function () { f.lat = CENTRO_MAPA[0] + (Math.random() - .5) * .004; f.lng = CENTRO_MAPA[1] + (Math.random() - .5) * .004; b.disabled = false; pintarUbic(); toast('Ubicación registrada (simulada en esta demo)'); }, 1100); }
      else if (b.id === 'fElegir' || b.id === 'fAjustar') abrirMapa();
      else if (b.id === 'pUsar') { if (mapaF) { var m = mapaF.getCenter(); f.lat = m.lat; f.lng = m.lng; } if (!$('#fDir').value.trim() && f.calle) { $('#fDir').value = f.calle; flotar($('#fDir')); } pant('form'); pintarUbic(); }
      else if (b.id === 'pMiUbic') { if (mapaF) mapaF.flyTo({ center: [CENTRO_MAPA[1], CENTRO_MAPA[0]], zoom: 17 }); }
      else if (b.classList.contains('volver')) pant('form');
      else if (b.id === 'fFechaBtn') abrirSelector('#fFechaIn');
      else if (b.id === 'fHoraBtn') abrirSelector('#fHoraIn');
      else if (b.id === 'fQuitar') { f.fecha = null; f.hora = null; $('#fFechaIn').value = ''; $('#fHoraIn').value = ''; pintarFecha(); }
      else if (b.id === 'fNoti') { f.notificar = !f.notificar; pintarNoti(); }
      else if (b.dataset.av) { var m2 = +b.dataset.av, i = f.avisos.indexOf(m2); if (i >= 0) f.avisos.splice(i, 1); else f.avisos.push(m2); pintarNoti(); }
      else if (b.dataset.pers) { f.personalizar = !f.personalizar; pintarNoti(); }
      else if (b.id === 'fAgregar') { var t2 = f.rh * 60 + f.rm; if (t2 && f.avisos.indexOf(t2) < 0) f.avisos.push(t2); f.personalizar = false; $('#fRH').scrollTop = 0; $('#fRM').scrollTop = 0; pintarNoti(); }
      else if (b.dataset.rep) { f.repetir = b.dataset.rep; pintarNoti(); }
      else if (b.id === 'fLib') { $('#lNombre').textContent = $('#fNombre').value.trim() || 'esta persona'; $('#fLibArea').value = f.nota; pant('libreta'); setTimeout(function () { $('#fLibArea').focus(); }, 450); }
      else if (b.id === 'lListo') { f.nota = $('#fLibArea').value; pintarNota(); pant('form'); }
      else if (b.id === 'fGuardar') guardar();
    });
    pintarTipo(); pintarEstado(); pintarUbic(); pintarFecha(); pintarNoti(); pintarNota();
  }

  var IS = {
    anio: '<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/>',
    base: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    planif: '<circle cx="4.5" cy="6.5" r=".9" fill="currentColor"/><path d="M9 6.5h11"/><circle cx="4.5" cy="12" r=".9" fill="currentColor"/><path d="M9 12h11"/><circle cx="4.5" cy="17.5" r=".9" fill="currentColor"/><path d="M9 17.5h11"/>',
    ant: '<path d="M15 5l-7 7 7 7"/>', sig: '<path d="M9 5l7 7-7 7"/>', mas: '<path d="M12 5v14M5 12h14"/>',
    filtro: '<path d="M4 7h16M7 12h10M10 17h4"/>', check: '<path d="M5 12.5l5 4.5 9-10"/>', abajo: '<path d="M7 10l5 5 5-5"/>', cerrar: '<path d="M6 6l12 12M18 6L6 18"/>',
    persona: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>', tarea: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>'
  };
  IS.mes = IS.base + '<circle cx="8" cy="14" r=".9" fill="currentColor"/><circle cx="12" cy="14" r=".9" fill="currentColor"/><circle cx="16" cy="14" r=".9" fill="currentColor"/><circle cx="8" cy="17.5" r=".9" fill="currentColor"/><circle cx="12" cy="17.5" r=".9" fill="currentColor"/>';
  IS.semana = IS.base + '<path d="M9 10v11M15 10v11"/>';
  IS.dia = IS.base + '<rect x="9" y="13" width="6" height="5" rx="1.5"/>';
  function is(n) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + IS[n] + '</svg>'; }

  var VISTAS = [['anio', 'Año'], ['mes', 'Mes'], ['semana', 'Semana'], ['dia', 'Día'], ['planif', 'Planificación']];
  var FILTROS_CAL = [['todo', 'Todo', 'var(--o-sec)'], ['revisitas', 'Revisitas', COLORES.mandarina], ['cursos', 'Cursos', COLORES.uva], ['asignaciones', 'Asignaciones', COLORES.platano]];
  var DURACION = { discurso10: 10, perlas: 10, lectura: 5, conversacion: 5, revisitas: 5, discipulos: 5, discurso: 5, que_diria: 5, estudio_congregacion: 30, lector_atalaya: 60, discurso_publico: 30, presidente_fs: 105, oracion: 5, evento: 60 };
  var DOMINGO = '#E53935', AHORA = '#F97316';
  st.cal = { vista: 'mes', fecha: new Date(hoy), filtro: 'todo', pleno: false, celda: null, menu: null, planVisible: null };

  function sumarDias(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function sumarMeses(d, n) { var x = new Date(d.getFullYear(), d.getMonth() + n, 1), ult = new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate(); x.setDate(Math.min(d.getDate(), ult)); return x; }
  function eventosEntre(ini, fin) {
    var lista = [];
    st.personas.forEach(function (p) {
      if (!p.fecha) return;
      var f = deIso(p.fecha), proy = false;
      for (var k = 0; k < 400 && f < fin; k++) {
        if (f >= ini) lista.push({ id: 'p' + p.id + '-' + iso(f), tipo: p.tipo === 'estudio' ? 'curso' : 'revisita', fecha: new Date(f), hora: p.hora, titulo: p.nombre, sub: p.tipo === 'estudio' ? 'Curso bíblico' : 'Revisita', estado: p.estado, persona: p, color: colorTipo(p), proyectado: proy, dur: 60 });
        if (p.rep !== 'semanal') break;
        f.setDate(f.getDate() + 7); proy = true;
      }
    });
    st.asignaciones.forEach(function (a) {
      var f = deIso(a.fecha);
      if (f >= ini && f < fin) lista.push({ id: 'a' + a.id, tipo: 'asig', fecha: f, hora: a.hora, titulo: a.titulo || PARTES[a.seccion], sub: 'Asignación', estado: '', asig: a, color: COLORES[a.color] || COLORES.platano, proyectado: false, dur: DURACION[a.seccion] || 15 });
    });
    var fl = st.cal.filtro;
    lista = lista.filter(function (e) { return fl === 'todo' || (fl === 'revisitas' && e.tipo === 'revisita') || (fl === 'cursos' && e.tipo === 'curso') || (fl === 'asignaciones' && e.tipo === 'asig'); });
    lista.forEach(function (e) { e.hecho = !!(e.persona && st.hechas[e.persona.id + '|' + iso(e.fecha)]); e.vencido = !!e.persona && !e.hecho && !e.proyectado && e.fecha < hoy; });
    return lista.sort(function (a, b) { return a.fecha - b.fecha || (a.hora ? 1 : 0) - (b.hora ? 1 : 0) || (a.hora || '').localeCompare(b.hora || '') || a.titulo.localeCompare(b.titulo); });
  }
  function porDia(lista) { var m = {}; lista.forEach(function (e) { (m[iso(e.fecha)] = m[iso(e.fecha)] || []).push(e); }); return m; }
  function fmtLargo(d) { return may(DL[d.getDay()]) + ' ' + d.getDate() + ' de ' + ML[d.getMonth()]; }
  function etiquetaDiaCal(d) { var n = diasA(d); return (n === 0 ? 'Hoy · ' : n === 1 ? 'Mañana · ' : n === -1 ? 'Ayer · ' : '') + fmtLargo(d); }
  function estadoTxt(e) { return { pendiente: 'Pendiente', interesado: 'Interesado/a', regular: 'Estudio regular' }[e] || ''; }

  function tituloCal() {
    var d = st.cal.vista === 'planif' && st.cal.planVisible ? st.cal.planVisible : st.cal.fecha, v = st.cal.vista;
    if (v === 'anio') return '' + d.getFullYear();
    if (v === 'mes' || v === 'planif') return may(ML[d.getMonth()]) + ' ' + d.getFullYear();
    if (v === 'dia') return may(DL[d.getDay()]) + ', ' + d.getDate() + ' de ' + ML[d.getMonth()];
    var i = inicioSemana(d), f = sumarDias(i, 6);
    return i.getMonth() === f.getMonth() ? i.getDate() + ' – ' + f.getDate() + ' ' + may(ML[f.getMonth()]) + ' ' + f.getFullYear() : i.getDate() + ' ' + MC[i.getMonth()] + ' – ' + f.getDate() + ' ' + MC[f.getMonth()] + ' ' + f.getFullYear();
  }
  function moverCal(n) {
    var c = st.cal, v = c.vista;
    c.fecha = v === 'anio' ? sumarMeses(c.fecha, 12 * n) : v === 'mes' || v === 'planif' ? sumarMeses(c.fecha, n) : sumarDias(c.fecha, v === 'semana' ? 7 * n : n);
    if (v === 'planif') c.planVisible = null;
    c.celda = null;
  }

  function tarjetaEvento(e) {
    var ico;
    if (e.asig) { var sec = SECCION[e.asig.seccion] || 'cristiana'; ico = '<span class="ob-sic" style="--c:' + COLOR_SEC[sec] + ';width:44px;height:44px;border-radius:13px">' + ic(ICONO_SEC[sec]) + '</span>'; }
    else ico = avatar(e.persona, 44);
    var extra = [e.sub, estadoTxt(e.estado), e.proyectado ? 'se repite' : '', e.hora].filter(Boolean).join(' · ');
    return '<button type="button" class="ob-c-ev' + (e.proyectado ? ' proy' : '') + '" data-ev="' + e.id + '">' + ico + '<i style="background:' + e.color + '"></i><span class="tx"><b>' + esc(e.titulo) + '</b><small>' + esc(extra) + '</small></span>' + (e.vencido ? '<em>Vencida</em>' : '') + '</button>';
  }
  function listaEventos(evs, vacio) { return evs.length ? '<div class="ob-c-lista">' + evs.map(tarjetaEvento).join('') + '</div>' : '<p class="ob-c-nada">' + vacio + '</p>'; }

  function vistaMes() {
    var c = st.cal, m0 = new Date(c.fecha.getFullYear(), c.fecha.getMonth(), 1), off = m0.getDay(), ini = sumarDias(m0, -off);
    var ult = new Date(m0.getFullYear(), m0.getMonth() + 1, 0).getDate(), total = Math.ceil((off + ult) / 7) * 7, fin = sumarDias(ini, total);
    var ev = porDia(eventosEntre(ini, fin)), filas = '';
    for (var i = 0; i < total; i += 7) {
      filas += '<div class="ob-c-fila">';
      for (var j = 0; j < 7; j++) {
        var d = sumarDias(ini, i + j), k = iso(d), del = d.getMonth() === m0.getMonth(), es = ev[k] || [], cl = 'ob-c-celda' + (del ? '' : ' fuera') + (mismo(d, c.fecha) && del ? ' sel' : '') + (mismo(d, hoy) && del ? ' hoy' : '') + (j === 0 ? ' dom' : '');
        var marcas = c.pleno ? es.slice(0, 3).map(function (e) { return '<u style="--c:' + (e.vencido ? '#E11D48' : e.color) + '">' + esc(e.titulo) + '</u>'; }).join('') : es.slice(0, 2).map(function (e) { return '<i style="background:' + (e.vencido ? '#E11D48' : e.color) + (e.proyectado ? ';opacity:.45' : '') + '"></i>'; }).join('');
        filas += '<button type="button" class="' + cl + '"' + (del ? ' data-cdia="' + k + '"' : ' tabindex="-1"') + '><b>' + d.getDate() + '</b>' + marcas + '</button>';
      }
      filas += '</div>';
    }
    var sem = ['D', 'L', 'M', 'M', 'J', 'V', 'S'].map(function (x, i) { return '<span' + (i === 0 ? ' class="dom"' : '') + '>' + x + '</span>'; }).join('');
    var h = '<div class="ob-c-mes' + (c.pleno ? ' pleno' : '') + '"><div class="ob-c-sem">' + sem + '</div><div class="ob-c-grid" data-desliza="1">' + filas + '</div><button type="button" class="ob-c-asa" data-acc="calPleno" aria-label="' + (c.pleno ? 'Achicar calendario' : 'Agrandar calendario') + '"><i></i></button>';
    if (!c.pleno) h += '<div class="ob-c-dia"><b>' + etiquetaDiaCal(c.fecha) + '</b>' + listaEventos(eventosEntre(c.fecha, sumarDias(c.fecha, 1)), 'Nada programado este dia') + '</div>';
    return '<div class="ob-scroll tf-scroll" id="obScroll">' + h + '</div></div>';
  }

  function minutos(h) { var p = h.split(':'); return +p[0] * 60 + +p[1]; }
  function distribuir(evs) {
    var res = [], grupo = [], fines = [], finG = -1;
    function cerrar() { var cols = grupo.reduce(function (a, g) { return Math.max(a, g[1]); }, -1) + 1; grupo.forEach(function (g) { res.push({ e: g[0], col: g[1], cols: cols }); }); grupo = []; fines = []; finG = -1; }
    evs.slice().sort(function (a, b) { return a.hora.localeCompare(b.hora); }).forEach(function (e) {
      var i = minutos(e.hora), f = i + e.dur;
      if (grupo.length && i >= finG) cerrar();
      var col = -1; for (var k = 0; k < fines.length; k++) if (fines[k] <= i) { col = k; break; }
      if (col < 0) { fines.push(f); col = fines.length - 1; } else fines[col] = f;
      grupo.push([e, col]); finG = Math.max(finG, f);
    });
    if (grupo.length) cerrar();
    return res;
  }
  function ahoraMinCal() { var a = new Date(); return a.getHours() * 60 + a.getMinutes(); }
  function hh(n) { return ('0' + n).slice(-2); }

  function vistaSemana() {
    var c = st.cal, ini = inicioSemana(c.fecha), ev = porDia(eventosEntre(ini, sumarDias(ini, 7))), H = 50, idxHoy = -1;
    var cab = '', cuerpo = '', am = ahoraMinCal();
    for (var i = 0; i < 7; i++) {
      var d = sumarDias(ini, i), es = ev[iso(d)] || [], td = es.filter(function (e) { return !e.hora; });
      if (mismo(d, hoy)) idxHoy = i;
      cab += '<button type="button" class="ob-cs-dia' + (mismo(d, hoy) ? ' hoy' : '') + (mismo(d, c.fecha) ? ' sel' : '') + (d.getDay() === 0 ? ' dom' : '') + '" data-csem="' + iso(d) + '"><small>' + DC[d.getDay()].toUpperCase() + '</small><b>' + d.getDate() + '</b>'
        + td.slice(0, 2).map(function (e) { return '<u style="--c:' + e.color + '">' + esc(e.titulo) + '</u>'; }).join('') + (td.length > 2 ? '<small>+' + (td.length - 2) + '</small>' : '') + '</button>';
      distribuir(es.filter(function (e) { return e.hora; })).forEach(function (b) {
        var top = minutos(b.e.hora) / 60 * H, alto = Math.max(b.e.dur / 60 * H, 20), w = 100 / 7 / b.cols, left = i * 100 / 7 + b.col * w;
        cuerpo += '<button type="button" class="ob-cs-ev' + (b.e.proyectado ? ' proy' : '') + '" data-ev="' + b.e.id + '" style="--c:' + b.e.color + ';top:' + top + 'px;height:' + alto + 'px;left:' + left + '%;width:' + w + '%"><b>' + esc(b.e.titulo) + '</b>' + (alto > 34 ? '<small>' + b.e.hora + '</small>' : '') + '</button>';
      });
    }
    var horas = '';
    for (var hh_ = 1; hh_ < 24; hh_++) if (!(idxHoy >= 0 && Math.abs(hh_ * 60 - am) < 20)) horas += '<span style="top:' + (hh_ * H - 7) + 'px">' + hh(hh_) + '</span>';
    if (idxHoy >= 0) horas += '<span class="ahora" style="top:' + (am / 60 * H - 7) + 'px">' + hh(Math.floor(am / 60)) + ':' + hh(am % 60) + '</span>';
    var lineas = '';
    for (var k = 0; k <= 24; k++) lineas += '<i class="hl" style="top:' + k * H + 'px"></i>';
    for (var k2 = 1; k2 < 7; k2++) lineas += '<i class="vl" style="left:' + k2 * 100 / 7 + '%"></i>';
    if (idxHoy >= 0) lineas += '<i class="hoycol" style="left:' + idxHoy * 100 / 7 + '%"></i>';
    var celda = c.celda && c.celda.v === 'semana' ? '<span class="ob-cs-celda" style="left:' + c.celda.d * 100 / 7 + '%;top:' + c.celda.h * H + 'px;height:' + H + 'px">' + is('mas') + '</span>' : '';
    var ahoraL = idxHoy >= 0 ? '<i class="ob-c-ahora" style="top:' + (am / 60 * H) + 'px"></i>' : '';
    return '<div class="ob-cs"><div class="ob-cs-cab">' + cab + '</div><div class="ob-scroll tf-scroll ob-cs-scroll" id="obScroll" data-alinicio="' + Math.max(0, (idxHoy >= 0 ? Math.floor(am / 60) - 2 : 6)) * H + '"><div class="ob-cs-cuerpo" style="height:' + 24 * H + 'px"><div class="ob-cs-horas">' + horas + '</div><div class="ob-cs-grid" data-cgrid="semana" data-h="' + H + '">' + lineas + celda + cuerpo + ahoraL + '</div></div></div></div>';
  }

  function vistaDia() {
    var c = st.cal, d = c.fecha, esHoy = mismo(d, hoy), evs = eventosEntre(d, sumarDias(d, 1)), td = evs.filter(function (e) { return !e.hora; }), H = 64, am = ahoraMinCal();
    var h = '<div class="ob-cd-ins"><span class="' + (esHoy ? 'hoy' : '') + '">' + d.getDate() + '</span><div><b>' + DL[d.getDay()] + '</b><small>' + (evs.length ? evs.length + ' evento' + (evs.length === 1 ? '' : 's') : 'Día libre') + '</small></div></div>';
    if (td.length) h += '<div class="ob-cd-td"><small>TODO EL DÍA</small>' + td.map(tarjetaEvento).join('') + '</div>';
    var horas = '', lineas = '', cuerpo = '';
    for (var x = 1; x < 24; x++) if (!(esHoy && Math.abs(x * 60 - am) < 20)) horas += '<span style="top:' + (x * H - 7) + 'px">' + hh(x) + ':00</span>';
    if (esHoy) horas += '<span class="ahora" style="top:' + (am / 60 * H - 7) + 'px">' + hh(Math.floor(am / 60)) + ':' + hh(am % 60) + '</span>';
    for (var k = 0; k <= 24; k++) lineas += '<i class="hl" style="top:' + k * H + 'px"></i>' + (k < 24 ? '<i class="hl media" style="top:' + (k * H + H / 2) + 'px"></i>' : '');
    distribuir(evs.filter(function (e) { return e.hora; })).forEach(function (b) {
      var top = minutos(b.e.hora) / 60 * H, alto = Math.max(b.e.dur / 60 * H, 28), w = 100 / b.cols, fm = minutos(b.e.hora) + b.e.dur;
      var est = estadoTxt(b.e.estado);
      cuerpo += '<button type="button" class="ob-cd-ev' + (b.e.proyectado ? ' proy' : '') + '" data-ev="' + b.e.id + '" style="--c:' + b.e.color + ';top:' + top + 'px;height:' + alto + 'px;left:' + b.col * w + '%;width:' + w + '%"><b>' + esc(b.e.titulo) + '</b>'
        + (alto > 40 ? '<small>' + b.e.hora + ' – ' + hh(Math.floor(fm / 60) % 24) + ':' + hh(fm % 60) + ' · ' + b.e.sub + '</small>' : '') + (alto > 60 && est ? '<small' + (b.e.vencido ? ' class="rojo"' : '') + '>' + est + (b.e.proyectado ? ' · se repite' : '') + '</small>' : '') + '</button>';
    });
    var celda = c.celda && c.celda.v === 'dia' ? '<span class="ob-cd-celda" style="top:' + c.celda.h * H + 'px;height:' + H + 'px">' + is('mas') + 'Evento nuevo<em>' + hh(c.celda.h) + ':00</em></span>' : '';
    var ahoraL = '<i class="ob-c-ahora' + (esHoy ? '' : ' tenue') + '" style="top:' + (am / 60 * H) + 'px"></i>';
    var ini = (esHoy ? Math.floor(am / 60) : (evs.filter(function (e) { return e.hora; }).map(function (e) { return +e.hora.split(':')[0]; }).sort(function (a, b) { return a - b; })[0] || 7)) - 1;
    return '<div class="ob-cd">' + h + '<div class="ob-scroll tf-scroll ob-cs-scroll" id="obScroll" data-alinicio="' + Math.max(0, ini) * H + '"><div class="ob-cs-cuerpo" style="height:' + 24 * H + 'px"><div class="ob-cs-horas ancha">' + horas + '</div><div class="ob-cs-grid" data-cgrid="dia" data-h="' + H + '">' + lineas + celda + cuerpo + ahoraL + '</div></div></div></div>';
  }

  function vistaAnio() {
    var y = st.cal.fecha.getFullYear(), evs = eventosEntre(new Date(y, 0, 1), new Date(y + 1, 0, 1)), cols = {};
    evs.forEach(function (e) { var k = iso(e.fecha); cols[k] = cols[k] || []; if (cols[k].indexOf(e.color) < 0 && cols[k].length < 2) cols[k].push(e.color); });
    var h = '';
    for (var m = 0; m < 12; m++) {
      var p0 = new Date(y, m, 1), off = (p0.getDay() + 6) % 7, ult = new Date(y, m + 1, 0).getDate(), actual = y === hoy.getFullYear() && m === hoy.getMonth(), celdas = '';
      for (var i = 0; i < off; i++) celdas += '<span></span>';
      for (var d = 1; d <= ult; d++) {
        var f = new Date(y, m, d), k = iso(f), c = cols[k] || [], dom = f.getDay() === 0, es = mismo(f, hoy), bg = '';
        if (!es && c.length === 1) bg = 'background:color-mix(in srgb,' + c[0] + ' var(--a),transparent)';
        else if (!es && c.length > 1) bg = 'background:linear-gradient(135deg,color-mix(in srgb,' + c[0] + ' var(--a),transparent) 50%,color-mix(in srgb,' + c[1] + ' var(--a),transparent) 50%)';
        celdas += '<button type="button" class="' + (es ? 'hoy' : dom ? 'dom' : '') + '" data-cmini="' + k + '" style="' + bg + '">' + d + '</button>';
      }
      h += '<div class="ob-ca-mes"><button type="button" class="ob-ca-tit' + (actual ? ' act' : '') + '" data-cmini="' + iso(new Date(y, m, 1)) + '">' + may(MC[m]) + '</button><div class="ob-ca-sem">' + ['L', 'M', 'X', 'J', 'V', 'S', 'D'].map(function (x, i) { return '<span' + (i === 6 ? ' class="dom"' : '') + '>' + x + '</span>'; }).join('') + '</div><div class="ob-ca-dias">' + celdas + '</div></div>';
    }
    return '<div class="ob-scroll tf-scroll" id="obScroll"><div class="ob-ca" data-desliza="1">' + h + '</div></div>';
  }

  function vistaPlanif() {
    var f = st.cal.fecha, ini = new Date(f.getFullYear(), f.getMonth(), 1), fin = new Date(f.getFullYear(), f.getMonth() + 4, 1), ev = porDia(eventosEntre(ini, fin)), h = '';
    for (var d = new Date(ini); d < fin; d.setDate(d.getDate() + 1)) {
      var k = iso(d), es = ev[k] || [], esHoy = mismo(d, hoy), et = DC[d.getDay()] + ', ' + d.getDate() + ' ' + MC[d.getMonth()];
      if (d.getDate() === 1) h += '<h3 class="ob-cp-mes" data-cpmes="' + k + '">' + may(ML[d.getMonth()]) + ' ' + d.getFullYear() + '</h3>';
      if (!es.length) h += '<button type="button" class="ob-cp-libre' + (esHoy ? ' hoy' : '') + '" data-cagregar="' + k + '" data-cpdia="' + k + '"><span>' + et + '</span>' + (esHoy ? '<em>Hoy</em>' : '') + '<i>Libre</i></button>';
      else h += '<div class="ob-cp-dia" data-cpdia="' + k + '"><b' + (esHoy ? ' class="hoy"' : '') + '>' + et + (esHoy ? '<em>Hoy</em>' : '') + '</b><div class="ob-c-lista">' + es.map(tarjetaEvento).join('') + '</div></div>';
    }
    var pv = st.cal.planVisible || (f.getMonth() === hoy.getMonth() && f.getFullYear() === hoy.getFullYear() ? hoy : ini);
    return '<div class="ob-scroll tf-scroll" id="obScroll" data-plan="1"><div class="ob-cp">' + h + '</div></div><button type="button" class="ob-cp-pildora" data-cagregar="' + iso(pv) + '"><span>Añadir el ' + pv.getDate() + ' ' + MC[pv.getMonth()] + '</span>' + is('mas') + '</button>';
  }

  function vistaCalendario() {
    var c = st.cal, enHoy = mismo(c.fecha, hoy), v = VISTAS.filter(function (x) { return x[0] === c.vista; })[0];
    var h = '<div class="ob-c-cab"><div class="ob-c-tit"><button type="button" class="ob-c-bi" data-acc="calAnt" aria-label="Anterior">' + is('ant') + '</button><b id="obCalTit">' + tituloCal() + '</b><button type="button" class="ob-c-bi" data-acc="calSig" aria-label="Siguiente">' + is('sig') + '</button></div>'
      + '<div class="ob-c-bar"><button type="button" class="ob-c-vista" data-acc="calMenuVistas">' + is(c.vista) + v[1] + is('abajo') + '</button><span></span><button type="button" class="ob-c-hoy' + (enHoy ? '' : ' on') + '" data-acc="calHoy">Hoy</button>'
      + '<button type="button" class="ob-c-bi' + (c.filtro !== 'todo' ? ' marcado' : '') + '" data-acc="calMenuFiltros" aria-label="Filtros">' + is('filtro') + '</button></div>';
    if (c.filtro !== 'todo') { var fl = FILTROS_CAL.filter(function (x) { return x[0] === c.filtro; })[0]; h += '<button type="button" class="ob-c-mostrando" data-acc="calSinFiltro" style="--c:' + fl[2] + '"><i></i>Mostrando: ' + fl[1] + is('cerrar') + '</button>'; }
    h += '</div>';
    var menuV = '<div class="ob-pop ob-c-menu" id="obMenuVistas" style="left:16px;top:142px;--org:top left">' + VISTAS.map(function (x) { return (x[0] === 'planif' ? '<hr>' : '') + '<button type="button" class="ob-c-it' + (x[0] === c.vista ? ' on' : '') + '" data-cvista="' + x[0] + '">' + is(x[0]) + '<span>' + x[1] + '</span>' + (x[0] === c.vista ? is('check') : '') + '</button>'; }).join('') + '</div>';
    var menuF = '<div class="ob-pop ob-c-menu" id="obMenuFiltros" style="right:16px;top:142px;--org:top right">' + FILTROS_CAL.map(function (x) { return '<button type="button" class="ob-c-it' + (x[0] === c.filtro ? ' on' : '') + '" data-cfiltro="' + x[0] + '"><i style="background:' + x[2] + '"></i><span>' + x[1] + '</span>' + (x[0] === c.filtro ? is('check') : '') + '</button>'; }).join('') + '</div>';
    var cuerpo = c.vista === 'mes' ? vistaMes() : c.vista === 'semana' ? vistaSemana() : c.vista === 'dia' ? vistaDia() : c.vista === 'anio' ? vistaAnio() : vistaPlanif();
    var fab = c.vista === 'planif' ? '' : '<button type="button" class="ob-c-fab" data-acc="calFab" aria-label="Agregar">' + is('mas') + '</button><div class="ob-pop ob-c-menu" id="obMenuAgregar" style="right:20px;bottom:90px"><small>Para el ' + c.fecha.getDate() + ' de ' + ML[c.fecha.getMonth()] + '</small>'
      + '<button type="button" class="ob-c-it" data-cnueva="' + iso(c.fecha) + '" style="--c:' + COLORES.mandarina + '">' + is('persona') + '<span>Nueva visita / persona</span></button><button type="button" class="ob-c-it" data-ir="asignaciones" style="--c:' + COLORES.platano + '">' + is('tarea') + '<span>Asignación</span></button></div>';
    return '<div class="ob-c ob-pantalla">' + h + '<div class="ob-c-cuerpo">' + cuerpo + '</div>' + fab + menuV + menuF + '<div class="ob-capa" id="obCalDlg"></div></div>';
  }

  function dlgAgregar(d, hora) {
    var t = fmtLargo(d) + (hora != null ? ' · ' + hh(hora) + ':00' : '');
    var cont = '<div class="ob-dlg"><h3 class="ob-c-dlgt">' + t + '</h3><button type="button" class="ob-c-it" data-cnueva="' + iso(d) + '"' + (hora != null ? ' data-chora="' + hh(hora) + ':00"' : '') + ' style="--c:' + COLORES.mandarina + '">' + is('persona') + '<span>Nueva visita / persona</span></button><button type="button" class="ob-c-it" data-ir="asignaciones" style="--c:' + COLORES.platano + '">' + is('tarea') + '<span>Asignación</span></button><div class="ob-dlg-bt"><button type="button" data-acc="cerrarCapa">Cancelar</button></div></div>';
    var c = raiz.querySelector('#obCalDlg'); c.innerHTML = cont; c.classList.add('ver');
  }

  function dlgAsignacion(a) {
    var f = deIso(a.fecha), clave = a.color || 'platano';
    var cont = '<div class="ob-dlg ob-c-asig"><span class="ob-dlg-ic" style="color:' + COLORES.platano + '">' + is('tarea') + '</span><h3>' + esc(a.titulo || PARTES[a.seccion]) + '</h3>'
      + '<p>Sección: ' + (SECCION[a.seccion] ? { tesoros: 'Tesoros de la Biblia', maestros: 'Seamos Mejores Maestros', cristiana: 'Nuestra Vida Cristiana', finsemana: 'Reunión del fin de semana', personal: 'Personal' }[SECCION[a.seccion]] : a.seccion) + '</p><p>Fecha: ' + fmtLargo(f) + (a.hora ? ' · ' + a.hora : '') + '</p><p>Estado: Pendiente</p>' + (a.notas ? '<p>Notas: ' + esc(a.notas) + '</p>' : '')
      + '<small>Color en el calendario</small><div class="ob-c-cols">' + LISTA_COL.map(function (k) { return '<button type="button" class="' + (k === clave ? 'on' : '') + '" data-casigcol="' + k + '" data-a="' + a.id + '" style="--c:' + COLORES[k] + '" aria-label="' + NOMBRES_COL[k] + '"><span>' + (k === clave ? is('check') : '') + '</span></button>'; }).join('') + '</div>'
      + '<p class="ob-c-seguro" hidden>¿Seguro? Esta acción no se puede deshacer.</p><div class="ob-dlg-bt"><button type="button" class="rojo" data-casigborrar="' + a.id + '">Eliminar</button><button type="button" data-acc="cerrarCapa">Cerrar</button></div></div>';
    var c = raiz.querySelector('#obCalDlg'); c.innerHTML = cont; c.classList.add('ver');
  }

  function eventoPorId(id) {
    var c = st.cal, ini, fin;
    if (c.vista === 'anio') { ini = new Date(c.fecha.getFullYear(), 0, 1); fin = new Date(c.fecha.getFullYear() + 1, 0, 1); }
    else { ini = sumarDias(new Date(c.fecha.getFullYear(), c.fecha.getMonth(), 1), -14); fin = new Date(c.fecha.getFullYear(), c.fecha.getMonth() + 5, 1); }
    return eventosEntre(ini, fin).filter(function (e) { return e.id === id; })[0];
  }

  function montarCal() {
    var sc = raiz.querySelector('#obScroll');
    if (sc && sc.dataset.alinicio && !st.cal.mantenerScroll) sc.scrollTop = +sc.dataset.alinicio;
    st.cal.mantenerScroll = false;
    if (sc && sc.dataset.plan) {
      var hoyEl = raiz.querySelector('[data-cpdia="' + iso(st.cal.planVisible || (mismo(new Date(st.cal.fecha.getFullYear(), st.cal.fecha.getMonth(), 1), new Date(hoy.getFullYear(), hoy.getMonth(), 1)) ? hoy : new Date(st.cal.fecha.getFullYear(), st.cal.fecha.getMonth(), 1))) + '"]');
      if (hoyEl) sc.scrollTop = hoyEl.offsetTop;
      var t;
      sc.addEventListener('scroll', function () {
        var pil = raiz.querySelector('.ob-cp-pildora'); if (pil) pil.classList.add('rapido');
        clearTimeout(t);
        t = setTimeout(function () {
          var dias = sc.querySelectorAll('[data-cpdia]'), y = sc.scrollTop + 10, vis = null;
          for (var i = 0; i < dias.length; i++) { if (dias[i].offsetTop + dias[i].offsetHeight > y) { vis = dias[i].dataset.cpdia; break; } }
          if (!vis) return;
          var d = deIso(vis); st.cal.planVisible = d;
          raiz.querySelector('#obCalTit').textContent = tituloCal();
          if (pil) { pil.dataset.cagregar = vis; pil.querySelector('span').textContent = 'Añadir el ' + d.getDate() + ' ' + MC[d.getMonth()]; pil.classList.remove('rapido'); }
        }, 140);
      }, { passive: true });
    }
    var zona = raiz.querySelector('[data-desliza]');
    if (zona) {
      var x0 = null, y0 = 0, movio = false;
      zona.addEventListener('pointerdown', function (e) { x0 = e.clientX; y0 = e.clientY; movio = false; });
      zona.addEventListener('pointerup', function (e) {
        if (x0 === null) return;
        var dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) { movio = true; moverCal(dx < 0 ? 1 : -1); pintar(false); }
      });
      zona.addEventListener('click', function (e) { if (movio) { e.stopPropagation(); e.preventDefault(); movio = false; } }, true);
    }
    var nav = raiz.querySelector('.ob-nav'); if (nav) nav.classList.toggle('oculta', st.cal.vista === 'mes' && st.cal.pleno);
  }

  function clicCal(e, b) {
    var c = st.cal, d = b.dataset;
    if (d.cdia) { var f = deIso(d.cdia); if (b.dataset.ultimo && Date.now() - +b.dataset.ultimo < 350) { dlgAgregar(f); return true; } c.fecha = f; pintar(true); var nb = raiz.querySelector('[data-cdia="' + d.cdia + '"]'); if (nb) nb.dataset.ultimo = Date.now(); return true; }
    if (d.csem) { c.fecha = deIso(d.csem); c.vista = 'dia'; c.celda = null; pintar(false); return true; }
    if (d.cmini) { c.fecha = deIso(d.cmini); c.vista = 'mes'; pintar(false); return true; }
    if (d.cvista) { c.vista = d.cvista; c.celda = null; c.planVisible = null; c.pleno = false; pintar(false); return true; }
    if (d.cfiltro) { c.filtro = d.cfiltro; pintar(false); return true; }
    if (d.cagregar) { dlgAgregar(deIso(d.cagregar)); return true; }
    if (d.cnueva) { var p = JSON.parse(JSON.stringify(VACIA)); p.fecha = d.cnueva; if (d.chora) p.hora = d.chora; abrirSobre({ t: 'form', p: p, volver: null }); return true; }
    if (d.ev) {
      var ev = eventoPorId(d.ev); if (!ev) return true;
      if (ev.persona) abrirSobre({ t: 'ficha', id: ev.persona.id }); else if (ev.asig) dlgAsignacion(ev.asig);
      return true;
    }
    if (d.casigcol) { var a = st.asignaciones.filter(function (x) { return x.id === +d.a; })[0]; a.color = d.casigcol; st.cal.mantenerScroll = true; pintar(true); dlgAsignacion(a); return true; }
    if (d.casigborrar) {
      var seg = raiz.querySelector('.ob-c-seguro');
      if (seg.hidden) { seg.hidden = false; b.textContent = 'Sí, eliminar'; }
      else { st.asignaciones = st.asignaciones.filter(function (x) { return x.id !== +d.casigborrar; }); cerrarCapas(); st.cal.mantenerScroll = true; pintar(true); toast('Asignación eliminada'); }
      return true;
    }
    var a2 = d.acc;
    if (a2 === 'calAnt' || a2 === 'calSig') { moverCal(a2 === 'calAnt' ? -1 : 1); pintar(false); return true; }
    if (a2 === 'calHoy') { c.fecha = new Date(hoy); c.planVisible = null; c.celda = null; pintar(false); return true; }
    if (a2 === 'calMenuVistas') { abrirPop('#obMenuVistas'); return true; }
    if (a2 === 'calMenuFiltros') { abrirPop('#obMenuFiltros'); return true; }
    if (a2 === 'calSinFiltro') { c.filtro = 'todo'; pintar(false); return true; }
    if (a2 === 'calPleno') { c.pleno = !c.pleno; pintar(false); return true; }
    if (a2 === 'calFab') { abrirPop('#obMenuAgregar'); return true; }
    return false;
  }

  function clicGrid(e) {
    var g = e.target.closest('[data-cgrid]'); if (!g || e.target.closest('[data-ev]')) return false;
    var r = g.getBoundingClientRect(), H = +g.dataset.h, h = Math.max(0, Math.min(23, Math.floor((e.clientY - r.top) / H))), c = st.cal;
    if (g.dataset.cgrid === 'semana') {
      var dd = Math.max(0, Math.min(6, Math.floor((e.clientX - r.left) / (r.width / 7))));
      if (c.celda && c.celda.v === 'semana' && c.celda.d === dd && c.celda.h === h) { c.celda = null; c.mantenerScroll = true; pintar(true); dlgAgregar(sumarDias(inicioSemana(c.fecha), dd), h); }
      else { c.celda = { v: 'semana', d: dd, h: h }; c.mantenerScroll = true; pintar(true); }
    } else {
      if (c.celda && c.celda.v === 'dia' && c.celda.h === h) { c.celda = null; c.mantenerScroll = true; pintar(true); dlgAgregar(c.fecha, h); }
      else { c.celda = { v: 'dia', h: h }; c.mantenerScroll = true; pintar(true); }
    }
    return true;
  }

  var H4 = {
    doc: '<path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    tune: '<path d="M4 7h9M18 7h2M4 17h3M12 17h8"/><circle cx="15.5" cy="7" r="2.3"/><circle cx="9.5" cy="17" r="2.3"/>',
    izq: '<path d="M15 5l-7 7 7 7"/>', der: '<path d="M9 5l7 7-7 7"/>', abajo: '<path d="M6 9l6 6 6-6"/>',
    check: '<path d="M5 12.5l5 4.5 9-10"/>',
    timer: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 10v3.8l2.4 1.6M9.5 2.5h5M19 6l1.2-1.2"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    reloj: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    menos: '<path d="M6 12h12"/>', mas: '<path d="M12 6v12M6 12h12"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.8v.4"/>',
    libro: '<path d="M5 4.5h10.5a3 3 0 013 3V20H8a3 3 0 01-3-3z"/><path d="M5 17a3 3 0 013-3h10.5"/>',
    cerrar: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    sube: '<path d="M3.5 16.5l6-6 4 4 7-7"/><path d="M15 7.5h5.5V13"/>',
    arena: '<path d="M6.5 3.5h11M6.5 20.5h11M8 3.5v2.8c0 2 4 3.7 4 5.7s-4 3.7-4 5.7v2.8M16 3.5v2.8c0 2-4 3.7-4 5.7s4 3.7 4 5.7v2.8"/>',
    basura: '<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l.9 12.5h9.2L17.5 7"/>',
    lupa: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
    ampliar: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    reducir: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',
    atras: '<path d="M20 12H5M11 5l-7 7 7 7"/>',
    campana: '<path d="M6.5 16v-5a5.5 5.5 0 0111 0v5l1.8 2H4.7z"/><path d="M10 20.5a2 2 0 004 0"/>',
    chat: '<path d="M4.5 20l1.3-3.8A7.8 7.8 0 1112 19.8a7.7 7.7 0 01-3.8-1z"/>',
    copiar: '<rect x="8.5" y="8.5" width="11" height="11" rx="2.2"/><path d="M15.5 8.5V6a1.5 1.5 0 00-1.5-1.5H6A1.5 1.5 0 004.5 6v8A1.5 1.5 0 006 15.5h2.5"/>',
    compartir: '<circle cx="17.5" cy="5.5" r="2.4"/><circle cx="6.5" cy="12" r="2.4"/><circle cx="17.5" cy="18.5" r="2.4"/><path d="M8.6 10.8l6.8-4M8.6 13.2l6.8 4"/>',
    persona: '<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20.5c0-3.9 3.4-6.8 7.5-6.8s7.5 2.9 7.5 6.8"/>'
  };
  function ih(n) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + H4[n] + '</svg>'; }
  function dos(n) { return ('0' + n).slice(-2); }
  function hmin(h) { var t = Math.round(Math.abs(h) * 60), hh = Math.floor(t / 60), mm = t % 60; return hh === 0 ? mm + ' min' : mm === 0 ? hh + ' h' : hh + ' h ' + mm + ' min'; }
  function hTexto(h) { var t = Math.round(h * 60), hh = Math.floor(t / 60), mm = t % 60; return t <= 0 ? '0 h' : mm === 0 ? hh + ' h' : hh === 0 ? mm + ' min' : hh + ' h ' + mm + ' min'; }
  function hCorto(h) { var t = Math.round(h * 60), hh = Math.floor(t / 60), mm = t % 60; return t <= 0 ? '0h' : mm === 0 ? hh + 'h' : hh === 0 ? mm + 'm' : hh + 'h ' + mm + 'm'; }
  function ymk(d) { return d.getFullYear() + '-' + dos(d.getMonth() + 1); }
  function primerDia(d) { return new Date(d.getFullYear(), d.getMonth(), 1); }
  function mesMas(d, n) { return new Date(d.getFullYear(), d.getMonth() + n, 1); }
  function oscuroH() { return document.documentElement.dataset.tema === 'oscuro'; }
  function mezcla(a, b, t) {
    var x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16);
    var r = Math.round((x >> 16) + ((y >> 16) - (x >> 16)) * t), g = Math.round((x >> 8 & 255) + ((y >> 8 & 255) - (x >> 8 & 255)) * t), bl = Math.round((x & 255) + ((y & 255) - (x & 255)) * t);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + bl).toString(16).slice(1);
  }
  function alfa(c, a) { return 'color-mix(in srgb,' + c + ' ' + Math.round(a * 100) + '%,transparent)'; }

  st.horasDia = {};
  (function () {
    var plan = { 1: 2.5, 3: 3, 6: 3, 0: 2 };
    for (var atr = 4; atr >= 0; atr--) {
      var ini = new Date(hoy.getFullYear(), hoy.getMonth() - atr, 1), fin = atr ? new Date(hoy.getFullYear(), hoy.getMonth() - atr + 1, 0) : dia(-1);
      for (var d = new Date(ini); d <= fin; d.setDate(d.getDate() + 1)) {
        var h = plan[d.getDay()]; if (!h) continue;
        var k = (d.getDate() * 7 + atr * 3) % 11;
        if (k === 0) continue;
        if (k === 5 || k === 2) h += 1;
        if (k === 8) h -= .5;
        st.horasDia[iso(d)] = h;
      }
    }
  })();
  function totalMes(d) { var k = ymk(d), t = 0; for (var f in st.horasDia) if (f.indexOf(k) === 0) t += st.horasDia[f]; return Math.max(0, t); }
  delete st.horasMes;
  Object.defineProperty(st, 'horasMes', { get: function () { return totalMes(hoy); }, configurable: true });

  st.prec = { tipo: 'Regular', ym: primerDia(hoy), dlg: null, selAb: false, verAnt: false, calAb: false, anualAb: false, mesesAb: false, atras: 0, semOculta: '', ritmoOculto: '', anim: null, msj: null };
  st.bloques = [
    { id: 1, dia: 0, ini: 540, dur: 150, tipo: 'predi', titulo: '', color: null, avisos: [15], repetir: true, notas: '' },
    { id: 2, dia: 2, ini: 540, dur: 180, tipo: 'predi', titulo: '', color: null, avisos: [15], repetir: true, notas: '' },
    { id: 3, dia: 5, ini: 540, dur: 180, tipo: 'predi', titulo: '', color: null, avisos: [60], repetir: true, notas: 'Salida en el Salón del Reino' },
    { id: 4, dia: 6, ini: 960, dur: 120, tipo: 'predi', titulo: '', color: null, avisos: [], repetir: true, notas: '' },
    { id: 5, dia: 3, ini: 1140, dur: 60, tipo: 'estudio', titulo: 'Estudio personal', color: null, avisos: [], repetir: true, notas: '' },
    { id: 6, dia: 1, ini: 480, dur: 300, tipo: 'otro', titulo: 'Trabajo', color: '#64748B', avisos: [], repetir: true, notas: '' },
    { id: 7, dia: 4, ini: 480, dur: 300, tipo: 'otro', titulo: 'Trabajo', color: '#64748B', avisos: [], repetir: true, notas: '' }
  ];
  st.hor = { pleno: false, ed: null, scrollIni: false };

  var TIPOS_P = [['Publicador', 0, '#9C9A92', '#F1F2F4'], ['Auxiliar', 30, '#2E6BE6', '#EEF3FA'], ['Regular', 50, '#1E7E34', '#EDF7EF'], ['Especial', 100, '#7B1FA2', '#F3E5F5']];
  function tipoLabel(t) { t = t.toLowerCase(); return t === 'auxiliar' ? 'Precursor Auxiliar' : t === 'regular' ? 'Precursor Regular' : t === 'especial' ? 'Precursor Especial' : 'Publicador'; }
  function visitasDe(f) { var r = []; st.personas.forEach(function (p) { if ((st.visitas[p.id] || []).some(function (v) { return v.fecha === f; })) r.push(p); }); return r; }
  function quitarVisita(pid, f) { st.visitas[pid] = (st.visitas[pid] || []).filter(function (v) { return v.fecha !== f; }); delete st.hechas[pid + '|' + f]; }
  function semanaHechas() { var l = inicioSemana(hoy), r = []; for (var i = 0; i < 7; i++) r.push(st.horasDia[iso(sumarDias(l, i))] || 0); return r; }
  function prediB() { return st.bloques.filter(function (b) { return b.tipo === 'predi'; }); }
  function suma(l) { return l.reduce(function (a, b) { return a + b; }, 0); }
  function esMesHoy(d) { return d.getFullYear() === hoy.getFullYear() && d.getMonth() === hoy.getMonth(); }
  function fijarHoras(f, h) {
    var v = Math.max(0, Math.min(24, Math.round(h * 60) / 60)), antes = st.horasDia[f] || 0;
    if (v > 0.0001) st.horasDia[f] = v; else delete st.horasDia[f];
    st.prec.anim = { f: f, d: v >= antes ? 'sube' : 'baja' };
  }

  function anillo(t, pct, c, grosor, txt) {
    var r = (t - grosor) / 2, l = 2 * Math.PI * r;
    return '<span class="oh-anillo" style="width:' + t + 'px;height:' + t + 'px"><svg viewBox="0 0 ' + t + ' ' + t + '"><circle cx="' + t / 2 + '" cy="' + t / 2 + '" r="' + r + '" style="stroke:' + alfa(c, .16) + ';stroke-width:' + grosor + '"/><circle class="v" cx="' + t / 2 + '" cy="' + t / 2 + '" r="' + r + '" style="stroke:' + c + ';stroke-width:' + grosor + ';stroke-dasharray:' + l + ';--l:' + l + ';stroke-dashoffset:' + l * (1 - pct) + '"/></svg>' + (txt || '') + '</span>';
  }
  function numAnim(f, html) { var a = st.prec.anim; return '<span class="oh-n' + (a && a.f === f ? ' ' + a.d : '') + '">' + html + '</span>'; }

  function vistaHoras() {
    var P = st.prec, esPub = P.tipo === 'Publicador';
    var cab = '<div class="oh-cab"><b>Precursorado</b><button type="button" class="oh-inf" data-h="informe">' + ih('doc') + 'Informe</button></div>';
    var c = esPub && !st.meta ? horasPub() : horasNormal();
    return '<div class="oh ob-pantalla">' + cab + '<div class="oh-sc"><div class="ob-scroll tf-scroll" id="obScroll"><div class="oh-in">' + c + '</div></div></div>' + dialogoH() + '</div>';
  }

  function horasPub() {
    return '<p class="oh-mestx">' + may(ML[hoy.getMonth()]) + ' ' + hoy.getFullYear() + '</p>' + selectorTipo()
      + '<button type="button" class="oh-txtbtn" data-h="metaElegir">Ponerme una meta de horas</button>';
  }

  function horasNormal() {
    var P = st.prec, ym = P.ym, esAct = esMesHoy(ym), corto = may(ML[ym.getMonth()]), meta = st.meta;
    var horas = totalMes(ym), falta = Math.max(0, meta - horas), prog = meta > 0 ? Math.min(1, horas / meta) : 0;
    var diasMes = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0).getDate(), quedan = diasMes - hoy.getDate() + 1, tm = Math.round(horas * 60);
    var h = '<div class="oh-card oh-como">';
    h += '<div class="oh-mes"><button type="button" class="oh-fl" data-h="mesAnt" aria-label="Mes anterior">' + ih('izq') + '</button><button type="button" class="oh-mesb" data-h="mesHoy">' + corto + ' ' + ym.getFullYear() + '</button>'
      + (esAct ? '' : '<button type="button" class="oh-fl" data-h="mesSig" aria-label="Mes siguiente">' + ih('der') + '</button>')
      + '<span></span><button type="button" class="oh-tipo" data-h="tipo">' + ih('tune') + tipoLabel(P.tipo).replace('Precursor ', '') + '</button></div>';
    h += '<div class="oh-num">' + numAnim('mes', '<b>' + Math.floor(tm / 60) + '</b><span> h</span>' + (tm % 60 ? '<b class="m"> ' + tm % 60 + '</b><span class="m"> min</span>' : '')) + (meta > 0 ? '<em>de ' + meta + ' h</em>' : '') + '</div>';
    if (meta > 0) {
      h += '<div class="oh-barra"><i style="width:' + prog * 100 + '%"></i></div>';
      var linea = '', cl = 'sec';
      if (!esAct) { if (falta <= 0) { linea = 'Cumpliste la meta de ' + corto; cl = 'ok'; } else linea = 'Te faltaron ' + hmin(falta) + ' en ' + corto; }
      else if (prog >= 1) { linea = '¡Meta cumplida! Lo que sumes es extra'; cl = 'ok'; }
      else if (quedan <= 1) { linea = 'Hoy es el último día · te faltan ' + hmin(falta); cl = 'mal'; }
      if (linea) h += '<p class="oh-linea ' + cl + '">' + linea + '</p>';
    } else h += '<p class="oh-linea sec">Sin meta mensual</p>';
    h += semanaH(esAct) + '</div>';
    h += registroH(esAct, ym);
    h += anualH();
    if (P.tipo === 'Publicador') h += '<button type="button" class="oh-card oh-metap" data-h="metaElegir"><span>' + ih('persona') + '</span><div><b>Mi meta personal</b><small>Horas que quieres alcanzar al mes</small></div><em>' + meta + '</em></button>'
      + '<button type="button" class="oh-quitar" data-h="metaQuitar">' + ih('basura') + 'Quitar mi meta personal</button>';
    return h;
  }

  function semanaH(esAct) {
    var P = st.prec, pred = prediB(), hoyIdx = (hoy.getDay() + 6) % 7, am = ahoraMin();
    var metaS = suma(pred.map(function (b) { return b.dur; })) / 60;
    var plan = suma(pred.map(function (b) { return b.dia < hoyIdx ? b.dur : b.dia === hoyIdx ? Math.max(0, Math.min(b.dur, am - b.ini)) : 0; })) / 60;
    var hs = suma(semanaHechas()), dif = hs - plan, atrasado = metaS > 0 && hs < metaS && dif <= -0.5;
    if (!esAct || (atrasado && P.semOculta === iso(hoy))) return '';
    var t, d, c, icono;
    if (metaS <= 0) { t = 'Planea tu semana'; d = 'Arma tu horario y te digo si vas bien cada día'; c = 'var(--h-az)'; }
    else if (hs >= metaS) { t = '¡Semana cumplida!'; d = 'Hiciste ' + hmin(hs) + ' de ' + hmin(metaS) + ' planeadas'; c = 'var(--h-ok)'; }
    else if (dif >= 0.5) { t = 'Vas bien con tu semana'; d = 'Llevas ' + hmin(hs) + ' · ' + hmin(dif) + ' más de lo planeado hasta hoy'; c = 'var(--h-ok)'; }
    else if (dif <= -0.5) { t = 'Vas atrasado esta semana'; d = 'Te faltan ' + hmin(-dif) + ' para ir al día con tu horario'; c = 'var(--h-ambar)'; }
    else { t = 'Vas al día con tu semana'; d = 'Llevas ' + hmin(hs) + ' de ' + hmin(metaS) + ' esta semana'; c = 'var(--h-az)'; }
    icono = metaS <= 0 ? 'cal' : hs >= metaS ? 'check' : 'timer';
    var pct = metaS > 0 ? Math.min(1, hs / metaS) : 0;
    return '<button type="button" class="oh-sem" data-h="aHorario"' + (atrasado ? ' data-hdesl="sem"' : '') + ' style="--c:' + c + '">' + anillo(40, pct, c, 4, ih(icono))
      + '<div><b>' + t + '</b><small>' + d + '</small></div>' + ih('der') + '</button>';
  }

  function tarjetaVisitas(f) {
    var vs = visitasDe(f), n = vs.length;
    var h = '<div class="oh-vis"><div class="oh-vis-t">' + ih('libro') + '<b>Cursos bíblicos y revisitas</b></div><small>' + (n ? n + ' persona' + (n === 1 ? '' : 's') + ' registrada' + (n === 1 ? '' : 's') : 'Ninguna persona registrada aún') + '</small>';
    if (n) h += '<div class="oh-vis-l">' + vs.map(function (p) {
      var es = p.tipo === 'estudio', c = es ? '#2F43C9' : '#0E9488';
      return '<div class="oh-vis-it"><span style="--c:' + c + '">' + esc(p.nombre.trim().charAt(0).toUpperCase()) + '</span><div><b>' + esc(p.nombre) + '</b><small style="color:' + c + '">' + (es ? 'Curso bíblico' : 'Revisita') + '</small></div><button type="button" data-h="visQuitar" data-p="' + p.id + '" data-f="' + f + '" aria-label="Quitar">' + ih('cerrar') + '</button></div>';
    }).join('') + '</div>';
    return h + '<hr><button type="button" class="oh-vis-add" data-h="visAgregar" data-f="' + f + '">' + ih('mas') + 'Añadir visita</button></div>';
  }

  function registroH(esAct, ym) {
    var P = st.prec, fh = iso(hoy), k = ymk(ym), hh = st.horasDia[fh] || 0;
    var otros = Object.keys(st.horasDia).filter(function (f) { return f.indexOf(k) === 0 && st.horasDia[f] > 0.0001 && !(esAct && f === fh); }).sort().reverse();
    var h = '<div class="oh-card oh-reg"><div class="oh-reg-cab"><span>' + ih('check') + '</span><b>Registro diario</b>'
      + (esAct ? '<em>' + may(DC[hoy.getDay()]) + ' ' + hoy.getDate() + ' ' + MC[hoy.getMonth()] + '</em>' : '') + '</div>';
    if (esAct) {
      h += '<div class="oh-hoy">' + ih('reloj') + '<div><small>Hoy llevas</small>' + numAnim(fh, '<b>' + hTexto(hh) + '</b>') + '</div>'
        + '<button type="button" class="oh-paso g" data-h="sumar" data-f="' + fh + '" data-v="-0.5"' + (hh > 0.0001 ? '' : ' disabled') + ' aria-label="Quitar 30 minutos">' + ih('menos') + '</button>'
        + '<button type="button" class="oh-paso g s" data-h="sumar" data-f="' + fh + '" data-v="0.5" aria-label="Sumar 30 minutos">' + ih('mas') + '</button></div>';
      h += '<div class="oh-atajos">' + [1, 2, 3].map(function (x) { return '<button type="button" data-h="sumar" data-f="' + fh + '" data-v="' + x + '">+' + x + ' h</button>'; }).join('') + '</div>';
      h += tarjetaVisitas(fh);
      if (otros.length) h += '<button type="button" class="oh-ant' + (P.verAnt ? ' ab' : '') + '" data-h="verAnt">' + ih('info') + '<span>' + (P.verAnt ? 'Días anteriores (' + otros.length + ')' : 'También puedes corregir un día anterior') + '</span>' + ih('abajo') + '</button>';
    } else if (!otros.length) h += '<p class="oh-vacio">No registraste horas en este mes. Puedes agregarlas con el calendario.</p>';
    else h += '<button type="button" class="oh-vermes' + (P.verAnt ? ' ab' : '') + '" data-h="verAnt">' + ih('cal') + '<span>Ver los días de ' + ML[ym.getMonth()] + ' (' + otros.length + ')</span>' + ih('abajo') + '</button>';
    if (P.verAnt && otros.length) h += '<div class="oh-dias">' + otros.map(function (f) {
      var d = deIso(f), v = st.horasDia[f];
      return '<div class="oh-dia" data-h="editarDia" data-f="' + f + '"><i></i><b>' + may(DL[d.getDay()]) + ' ' + d.getDate() + '</b>' + numAnim(f, '<em>' + hCorto(v) + '</em>')
        + '<button type="button" class="oh-paso" data-h="sumar" data-f="' + f + '" data-v="-0.5" aria-label="Quitar 30 minutos">' + ih('menos') + '</button><button type="button" class="oh-paso" data-h="sumar" data-f="' + f + '" data-v="0.5" aria-label="Sumar 30 minutos">' + ih('mas') + '</button></div>';
    }).join('') + '</div>';
    h += calendarioH();
    return h + '</div>';
  }

  function calendarioH() {
    var P = st.prec, ym = P.ym;
    var h = '<button type="button" class="oh-calbtn" data-h="calAb">' + ih('cal') + 'Registrar en el calendario' + ih('abajo') + '</button>';
    if (!P.calAb) return h;
    var pd = (ym.getDay() + 6) % 7, n = new Date(ym.getFullYear(), ym.getMonth() + 1, 0).getDate(), celdas = '';
    for (var i = 0; i < pd; i++) celdas += '<i></i>';
    for (var d = 1; d <= n; d++) {
      var f = ymk(ym) + '-' + dos(d), tiene = (st.horasDia[f] || 0) > 0;
      celdas += '<button type="button" class="' + (tiene ? 'con' : '') + (f === iso(hoy) ? ' hoy' : '') + '" data-h="calDia" data-f="' + f + '">' + d + '</button>';
    }
    return h + '<div class="oh-cal"><div class="oh-cal-cab"><button type="button" data-h="mesAnt" aria-label="Mes anterior">' + ih('izq') + '</button><b>' + may(ML[ym.getMonth()]) + ' ' + ym.getFullYear() + '</b><button type="button" data-h="mesSig" aria-label="Mes siguiente">' + ih('der') + '</button></div>'
      + '<div class="oh-cal-sem">' + ['L', 'M', 'X', 'J', 'V', 'S', 'D'].map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div><div class="oh-cal-g">' + celdas + '</div></div>';
  }

  function datosAnual() {
    var P = st.prec, ver = P.ym, clase = P.tipo.toLowerCase();
    var base = ver.getMonth() >= 8 ? new Date(ver.getFullYear(), 8, 1) : new Date(ver.getFullYear() - 1, 8, 1);
    var inicio = mesMas(base, -12 * P.atras), meses = [], tot = {};
    for (var i = 0; i < 12; i++) { meses.push(mesMas(inicio, i)); tot[ymk(meses[i])] = totalMes(meses[i]); }
    var mm = st.meta, metaMes = clase === 'regular' ? 50 : clase === 'especial' ? 100 : clase === 'auxiliar' ? (mm > 0 ? mm : 30) : mm;
    var metaAnual = clase === 'regular' ? 600 : metaMes * 12, hm0 = primerDia(hoy);
    var total = suma(meses.map(function (m) { return tot[ymk(m)]; }));
    var trans = Math.max(1, Math.min(12, meses.filter(function (m) { return m <= hm0; }).length));
    var restantes = meses.filter(function (m) { return m >= hm0; }).length;
    var falta = Math.max(0, metaAnual - total);
    return { inicio: inicio, meses: meses, tot: tot, metaMes: metaMes, metaAnual: metaAnual, total: total, pct: metaAnual > 0 ? Math.min(1, total / metaAnual) : 0, falta: falta, porMes: restantes > 0 ? falta / restantes : 0, promedio: total / trans };
  }

  function anualH() {
    var P = st.prec, d = datosAnual(), hm0 = primerDia(hoy), lleno = d.pct >= 1, c = lleno ? 'var(--h-ok)' : 'var(--h-az)';
    var h = '<div class="oh-card oh-anual' + (P.anualAb ? ' ab' : '') + '"><button type="button" class="oh-an-cab" data-h="anualAb"><span>' + ih('sube') + '</span><b>Objetivo anual</b>'
      + (d.metaAnual > 0 ? '<em style="color:' + c + '">' + Math.round(d.pct * 100) + '%</em>' : '') + ih('abajo') + '</button>';
    if (!P.anualAb) return h + '</div>';
    h += '<div class="oh-an-tot"><div><b>' + hmin(d.total) + '</b>' + (d.metaAnual > 0 ? '<small>De ' + d.metaAnual + ' h de objetivo anual</small>' : '') + '</div>'
      + (d.metaAnual > 0 ? anillo(64, d.pct, c, 6, '<em>' + (d.pct * 100).toFixed(1) + '%</em>') : '') + '</div>';
    if (d.metaAnual > 0) {
      h += '<div class="oh-barra fina"><i style="width:' + d.pct * 100 + '%;background:' + c + '"></i></div><div class="oh-an-prom"><span>Promedio: ' + hmin(d.promedio) + ' por mes</span>' + (d.falta > 0 ? ih('arena') + '<span>' + hmin(d.falta) + ' restantes</span>' : '') + '</div>';
      var primero = d.meses.filter(function (m) { return d.tot[ymk(m)] > 0; })[0];
      var enAnio = d.meses.some(function (m) { return mismo(m, hm0); });
      if (P.ritmoOculto !== iso(hoy) && primero && enAnio) {
        var dm = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0).getDate();
        var esp = d.metaMes <= 0 ? 0 : d.metaMes * (d.meses.filter(function (m) { return m >= primero && m < hm0; }).length + hoy.getDate() / dm);
        var dif = d.total - esp, bien = dif >= -0.5, cr = bien ? 'var(--h-ok)' : 'var(--h-ambar)';
        var t1 = d.falta <= 0 ? '¡Llegaste a las ' + d.metaAnual + ' h!' : dif >= 0.5 ? 'Vas por encima del ritmo necesario' : dif <= -0.5 ? 'Vas por debajo del ritmo necesario' : 'Vas justo al día';
        var t2 = d.falta <= 0 ? 'Todo lo que sumes es extra.' : dif >= 0.5 ? 'Llevas ' + hmin(dif) + ' más de lo esperado.' : dif <= -0.5 ? 'Te faltan ' + hmin(-dif) + ' para ir al día. Necesitas unas ' + hmin(d.porMes) + ' por mes.' : 'Sigue así.';
        h += '<div class="oh-ritmo" data-hdesl="ritmo" style="--c:' + cr + '"><span>' + ih(bien ? 'check' : 'sube') + '</span><div><b>' + t1 + '</b><small>' + t2 + '</small></div></div>';
      }
    }
    var a = d.inicio.getFullYear();
    h += '<div class="oh-meses' + (P.mesesAb ? ' ab' : '') + '"><button type="button" class="oh-meses-cab" data-h="mesesAb">' + ih('cal') + '<b>Ver actividad por mes</b>' + ih('abajo') + '</button>';
    if (P.mesesAb) {
      h += '<div class="oh-anio"><button type="button" data-h="anioAnt" aria-label="Año anterior">' + ih('izq') + '</button><b>Sep ' + a + ' – Ago ' + (a + 1) + '</b><button type="button" data-h="anioSig"' + (P.atras > 0 ? '' : ' disabled') + ' aria-label="Año siguiente">' + ih('der') + '</button></div>';
      var pas = d.meses.filter(function (m) { return m <= hm0; }).reverse();
      var max = Math.max(Math.max.apply(null, pas.map(function (m) { return d.tot[ymk(m)]; }).concat([0])), d.metaMes > 0 ? d.metaMes : 1);
      if (!pas.length) h += '<p class="oh-vacio">Este año de servicio todavía no empieza.</p>';
      h += pas.map(function (m) {
        var v = d.tot[ymk(m)], ok = d.metaMes > 0 && v >= d.metaMes, este = mismo(m, hm0);
        return '<button type="button" class="oh-mfila" data-h="irMes" data-m="' + ymk(m) + '"><div><b>' + may(ML[m.getMonth()]) + (m.getFullYear() !== hoy.getFullYear() ? ' ' + m.getFullYear() : '') + (este ? '<em>Este mes</em>' : '') + '</b><i><u style="width:' + (v > 0 ? Math.max(4, Math.min(100, v / max * 100)) : 0) + '%' + (ok ? ';background:var(--h-ok)' : '') + '"></u></i></div>'
          + '<strong' + (v > 0 ? '' : ' class="sin"') + '>' + (v > 0 ? hmin(v) : '—') + '</strong>' + (ok ? '<span class="okc">' + ih('check') + '</span>' : '') + ih('der') + '</button>';
      }).join('');
    }
    return h + '</div></div>';
  }

  function selectorTipo() {
    var P = st.prec, ab = P.selAb;
    var h = '<div class="oh-sel' + (ab ? ' ab' : '') + '"><button type="button" class="oh-sel-cab" data-h="selAb"><span>' + ih('persona') + '</span><div><b>' + tipoLabel(P.tipo) + '</b><small>' + (st.meta > 0 ? 'Meta: ' + st.meta + ' h / mes' : 'Sin meta mensual') + '</small></div>' + ih(ab ? 'abajo' : 'der') + '</button>';
    if (ab) h += TIPOS_P.map(function (t) {
      return '<button type="button" class="oh-sel-op" data-h="elegirTipo" data-t="' + t[0] + '"><span style="color:' + t[2] + ';background:' + t[3] + '">' + ih('reloj') + '</span><div><b>' + t[0] + '</b><small>' + (t[1] > 0 ? 'Meta: ' + t[1] + ' h / mes' : 'Sin meta mensual') + '</small></div><i class="' + (t[0] === P.tipo ? 'on' : '') + '"></i></button>';
    }).join('');
    return h + '</div>';
  }

  function ruedaH(clave, vals, sel) {
    var i = Math.max(0, vals.indexOf(sel));
    return '<div class="oh-rd rueda" data-rd="' + clave + '" data-sel="' + i + '"><i></i>' + vals.map(function (v, k) { return '<span class="' + (k === i ? 'sel' : '') + '" data-v="' + v + '">' + dos(v) + '</span>'; }).join('') + '<i></i></div>';
  }
  var MIN5 = []; for (var i5 = 0; i5 < 60; i5 += 5) MIN5.push(i5);
  var H012 = []; for (var i12 = 0; i12 <= 12; i12++) H012.push(i12);

  function personasParaVisita(f) { var ya = visitasDe(f).map(function (p) { return p.id; }); return st.personas.filter(function (p) { return ya.indexOf(p.id) < 0; }); }

  function dialogoH() {
    var P = st.prec, g = P.dlg; if (!g) return '';
    var inner = '', clase = 'ob-capa ver oh-capa';
    if (g.t === 'tipo') inner = '<div class="ob-dlg oh-dlg"><div class="oh-dlg-tit"><b>Tipo y meta</b><button type="button" data-h="cerrar">Listo</button></div>' + selectorTipo() + '</div>';
    else if (g.t === 'dia') {
      var dd = deIso(g.f);
      inner = '<div class="ob-dlg oh-dlg oh-hd"><b class="t">' + may(DL[dd.getDay()]) + ' ' + dd.getDate() + ' de ' + ML[dd.getMonth()] + '</b><small>¿Cuántas horas fueron este día?</small><p>Horas del día</p>'
        + '<div class="oh-hd-sel"><div><small>Horas</small><div><button type="button" class="oh-paso" data-h="hd" data-k="h" data-v="-1">' + ih('menos') + '</button><b>' + g.h + '</b><button type="button" class="oh-paso" data-h="hd" data-k="h" data-v="1">' + ih('mas') + '</button></div></div>'
        + '<div><small>Minutos</small><div><button type="button" class="oh-paso" data-h="hd" data-k="m" data-v="-15">' + ih('menos') + '</button><b>' + dos(g.m) + '</b><button type="button" class="oh-paso" data-h="hd" data-k="m" data-v="15">' + ih('mas') + '</button></div></div></div><hr>'
        + tarjetaVisitas(g.f) + '<button type="button" class="oh-guardar" data-h="hdGuardar">Guardar</button><div class="oh-hd-pie"><button type="button" class="borrar" data-h="hdBorrar">' + ih('basura') + 'Borrar este día</button><button type="button" data-h="cerrar">Cancelar</button></div></div>';
    } else if (g.t === 'cal') {
      var dc = deIso(g.f), ya = st.horasDia[g.f] || 0;
      inner = '<div class="ob-dlg oh-dlg oh-cd"><div class="oh-cd-tit"><span>' + ih('cal') + '</span><div><b>Registrar horas</b><small>' + dos(dc.getDate()) + '/' + dos(dc.getMonth() + 1) + '/' + dc.getFullYear() + '</small></div></div>'
        + '<div class="oh-cd-box"><b>Horas de este día</b>' + (ya > 0 ? '<div class="oh-cd-ya">' + ih('check') + 'Ya registraste ' + ya.toFixed(1) + 'h este día</div><p>Agregar más horas</p>' : '')
        + '<div class="oh-rds">' + ruedaH('calH', H012, g.h) + '<span>:</span>' + ruedaH('calM', MIN5, g.m) + '</div></div>'
        + '<div class="oh-cd-box"><b class="vi">' + ih('check') + 'Cursos bíblicos y revisitas</b><small>¿Visitaste a alguien este día? Márcalo y queda en su historial.</small>'
        + (visitasDe(g.f).length ? '<div class="oh-cd-vis">' + visitasDe(g.f).map(function (p) { return '<span>' + esc(p.nombre.split(' ')[0]) + '</span>'; }).join('') + '</div>' : '')
        + '<button type="button" class="oh-cd-add" data-h="visAgregar" data-f="' + g.f + '">+  Añadir visita</button></div>'
        + '<div class="ob-dlg-bt"><button type="button" data-h="cerrar">Cancelar</button><button type="button" class="oh-agregar" data-h="cdAgregar">Agregar</button></div></div>';
    } else if (g.t === 'visita') {
      var lista = personasParaVisita(g.f);
      inner = '<div class="ob-dlg oh-dlg oh-pk"><b class="t">¿A quién visitaste?</b><small>Toca una persona para registrarla en este día</small>'
        + '<label class="oh-busca">' + ih('lupa') + '<input id="ohBusca" placeholder="Buscar por nombre" autocomplete="off"></label><div class="oh-pk-l">'
        + (!st.personas.length ? '<p class="oh-vacio">Aún no tienes personas en tu lista.</p>' : lista.map(function (p) {
          var es = p.tipo === 'estudio', c = es ? '#2F43C9' : '#0E9488';
          return '<button type="button" class="oh-pk-it" data-h="visElegir" data-p="' + p.id + '" data-nom="' + esc(p.nombre.toLowerCase()) + '"><span style="--c:' + c + '">' + esc(p.nombre.charAt(0).toUpperCase()) + '</span><div><b>' + esc(p.nombre) + '</b><small style="color:' + c + '">' + (es ? 'Curso bíblico' : 'Revisita') + '</small></div></button>';
        }).join('') + '<p class="oh-vacio" id="ohNadie" hidden></p>') + '</div><div class="ob-dlg-bt"><button type="button" data-h="visVolver">Cerrar</button></div></div>';
    } else if (g.t === 'preg') {
      inner = '<div class="ob-dlg oh-dlg"><h3>¿Quieres ponerte una meta mensual?</h3><p class="oh-dlg-tx">Podrás registrar tus horas y ver tu avance, como un precursor. Es personal: solo tú la ves.</p><div class="ob-dlg-bt"><button type="button" data-h="cerrar">No</button><button type="button" data-h="metaElegir"><b>Sí</b></button></div></div>';
    } else if (g.t === 'meta') {
      var hs = g.otra ? +g.otra : g.sel;
      inner = '<div class="ob-dlg oh-dlg"><h3>Tu meta mensual</h3><p class="oh-dlg-tx">¿Cuántas horas quieres dedicar al mes?</p><div class="oh-chips">' + [5, 10, 15, 20].map(function (x) { return '<button type="button" class="' + (!g.otra && g.sel === x ? 'on' : '') + '" data-h="metaChip" data-v="' + x + '">' + x + ' h</button>'; }).join('') + '</div>'
        + '<label class="oh-otra"><span>Otra cantidad (horas)</span><input id="ohOtra" inputmode="numeric" maxlength="3" value="' + esc(g.otra) + '"></label>'
        + '<div class="ob-dlg-bt"><button type="button" data-h="cerrar">Cancelar</button><button type="button" id="ohMetaOk" data-h="metaOk"><b>Empezar con ' + hs + ' h</b></button></div></div>';
    } else if (g.t === 'informe') {
      clase = 'ob-capa abajo ver oh-capa';
      var ym = P.ym, esA = esMesHoy(ym), horas = totalMes(ym), cursos = st.personas.filter(function (p) { return p.tipo === 'estudio'; }).length;
      var tt = P.tipo === 'Publicador' ? null : tipoLabel(P.tipo);
      var t = Math.round(horas * 60), ht = t % 60 === 0 ? Math.floor(t / 60) + ' h' : t < 60 ? t + ' min' : Math.floor(t / 60) + ' h ' + t % 60 + ' min';
      if (P.msj === null) P.msj = 'Informe de ' + ML[ym.getMonth()] + ' ' + ym.getFullYear() + '\n' + (tt ? tt + '\n' : '') + 'Horas: ' + ht + '\nCursos bíblicos: ' + cursos;
      inner = '<div class="ob-sheet oh-infs"><span class="ob-asa"></span><div class="oh-inf-cab"><span>' + ih('doc') + '</span><div><b>Informe de ' + ML[ym.getMonth()] + '</b><small>' + (esA ? 'Revísalo y envíalo antes de que acabe el mes' : 'Informe de ' + ym.getFullYear() + ' · mes pasado') + '</small></div></div>'
        + '<div class="oh-inf-datos">' + (tt ? '<div><small>Precursor</small><b>' + tt.replace('Precursor ', '') + '</b></div>' : '') + '<div><small>Horas</small><b>' + ht.replace(' min', '') + '</b></div><div><small>Cursos</small><b>' + cursos + '</b></div></div>'
        + '<p class="oh-inf-et"><b>MENSAJE</b> · puedes editarlo antes de enviar</p><textarea id="ohMsj" rows="4">' + esc(P.msj) + '</textarea>'
        + '<button type="button" class="oh-wa" data-h="infWa">' + ih('chat') + 'Enviar por WhatsApp</button><div class="oh-inf-bt"><button type="button" data-h="infOtra">' + ih('compartir') + 'Otra app</button><button type="button" data-h="infCopiar">' + ih('copiar') + 'Copiar</button></div></div>';
    }
    return '<div class="' + clase + '" data-hcapa="1">' + inner + '</div>';
  }

  var COL_BLOQUE = ['#1E3A8A', '#6366F1', '#8B5CF6', '#0EA5E9', '#10B981', '#F59E0B', '#F97316', '#EC4899'];
  var DIAS_C = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'], DIAS_L = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  var TIPOS_B = [['predi', 'Predicación'], ['estudio', 'Estudio'], ['otro', 'Otros']];
  var AVISOS_B = [[15, '15 min antes'], [30, '30 min antes'], [60, '1 hora antes'], [120, '2 horas antes'], [1440, '1 día antes']];
  var ALTO_H = 58;
  function colorDef(t) { return t === 'estudio' ? '#8B5CF6' : t === 'otro' ? '#F59E0B' : '#1E3A8A'; }
  function colorB(b) { return b.color || colorDef(b.tipo); }
  function nombreB(b) { return b.titulo || (b.tipo === 'predi' ? 'Predicación' : b.tipo === 'estudio' ? 'Estudio' : 'Otros'); }
  function minTx(m) { var h = Math.floor(m / 60), r = m % 60; return m === 0 ? '0 h' : h === 0 ? r + ' min' : r === 0 ? h + ' h' : h + ' h ' + r + ' min'; }
  function relojL(m) { return dos(Math.floor(m / 60)) + ':' + dos(m % 60); }
  function relojC(m) { return (Math.floor(m / 60) % 24) + ':' + dos(m % 60); }
  function hmCortoB(m) { return m % 60 === 0 ? m / 60 + ' h' : Math.floor(m / 60) + ' h ' + dos(m % 60); }

  function vistaHorario() {
    var H = st.hor, pred = prediB(), hech = semanaHechas(), hoyIdx = (hoy.getDay() + 6) % 7, am = ahoraMin();
    var metaMin = suma(pred.map(function (b) { return b.dur; })), hechasMin = Math.round(suma(hech) * 60), ox = oscuroH();
    var h = '<div class="or ob-pantalla' + (H.pleno ? ' pleno' : '') + '">';
    if (!H.pleno) {
      h += '<div class="or-cab"><button type="button" class="or-volver" data-h="aHoras" aria-label="Volver">' + ih('atras') + '</button><b>Mi Horario</b><a class="or-ej" href="https://www.jw.org/es/biblioteca/guia-actividades-reunion-testigos-jehova/julio-2016-mwb/programa-reunion-11-17julio/horario-precursor-regular/" target="_blank" rel="noopener">' + ih('doc') + 'Ver ejemplos</a></div>';
      h += '<div class="or-meta"><small>Predicación esta semana</small>';
      if (!metaMin) h += '<b class="vacio">Aún no planeas tu predicación</b><p>Toca un espacio del calendario y elige Predicación. Aquí verás tu meta de la semana.</p>';
      else {
        var falta = Math.max(0, metaMin - hechasMin), ph = pred.filter(function (b) { return b.dia === hoyIdx; });
        h += '<div class="or-meta-n"><b>' + minTx(hechasMin) + '</b><span>de ' + minTx(metaMin) + ' planeadas</span></div><div class="or-meta-b"><i style="width:' + Math.min(100, hechasMin / metaMin * 100) + '%"></i></div>'
          + '<strong class="' + (falta ? '' : 'ok') + '">' + (falta ? 'Te faltan ' + minTx(falta) : 'Cumpliste todo lo que planeaste') + '</strong>'
          + '<p>' + (ph.length ? 'Hoy: ' + ph.map(function (b) { return relojC(b.ini) + ' a ' + relojC(b.ini + b.dur); }).join(' y ') + ' (' + minTx(suma(ph.map(function (b) { return b.dur; }))) + ')' : 'Hoy no tienes predicación planeada') + '</p>';
      }
      h += '</div>';
      if (!st.bloques.length) h += '<p class="or-tip">' + ih('info') + '<span><b>Toca</b> un espacio para agregar, o <b>mantén presionado y desliza</b> para marcar varias horas.</span></p>';
    }
    h += '<div class="or-bar"><b>' + (H.pleno ? 'Mi Horario' : 'Tu semana') + '</b>' + (pred.length ? '<i class="pl"></i><span>Planeado</span><i class="he"></i><span>Hecho</span>' : '')
      + '<button type="button" class="or-exp" data-h="horPleno" aria-label="' + (H.pleno ? 'Volver al tamaño normal' : 'Pantalla completa') + '">' + ih(H.pleno ? 'reducir' : 'ampliar') + '</button></div>';
    h += '<div class="or-dias"><i></i>' + DIAS_C.map(function (n, d) {
      var pm = suma(pred.filter(function (b) { return b.dia === d; }).map(function (b) { return b.dur; })), hm1 = Math.round(hech[d] * 60);
      return '<div class="' + (d === hoyIdx ? 'hoy' : '') + '"><b>' + (d === hoyIdx ? 'Hoy' : n) + '</b><em class="' + (pm ? '' : 'sin') + '">' + (pm ? hmCortoB(pm) : '—') + '</em><u><s style="width:' + (pm ? Math.min(100, hm1 / pm * 100) : 0) + '%"></s></u></div>';
    }).join('') + '</div>';
    var horas = '';
    for (var k = 1; k <= 23; k++) if (Math.abs(k * 60 - am) >= 20) horas += '<span style="top:' + (k * ALTO_H - 7) + 'px">' + dos(k) + ':00</span>';
    horas += '<span class="ya" style="top:' + (am / 60 * ALTO_H - 7) + 'px">' + relojL(am) + '</span>';
    var lineas = '';
    for (var hh = 0; hh < 24; hh++) lineas += '<i style="top:' + hh * ALTO_H + 'px"></i>';
    for (var dd = 1; dd < 7; dd++) lineas += '<b style="left:calc(' + dd + ' * 100% / 7)"></b>';
    var bl = st.bloques.map(function (b) {
      var c = colorB(b), alto = b.dur / 60 * ALTO_H, pd = suma(pred.filter(function (x) { return x.dia === b.dia; }).map(function (x) { return x.dur; }));
      var ok = b.tipo === 'predi' && pd > 0 && Math.round(hech[b.dia] * 60) >= pd;
      var tinta = ok ? '#FFFFFF' : ox ? mezcla(c, '#FFFFFF', .45) : mezcla(c, '#000000', .38);
      var fondo = ok ? c : alfa(c, b.tipo === 'predi' ? (ox ? .22 : .10) : (ox ? .30 : .16));
      var tit = b.tipo === 'predi' && !b.titulo ? 'Predi' : nombreB(b);
      return '<div class="or-b' + (b.tipo === 'predi' ? ' pr' : '') + (ok ? ' ok' : '') + '" data-bloque="' + b.id + '" style="top:' + b.ini / 60 * ALTO_H + 'px;height:' + alto + 'px;left:calc(' + b.dia + ' * 100% / 7);--c:' + c + ';--t:' + tinta + ';--f:' + fondo + '"><div>'
        + '<b' + (alto > 70 ? ' class="d2"' : '') + '>' + esc(tit) + '</b>' + (alto > 34 ? '<small>' + relojC(b.ini) + '</small>' : '') + '</div>'
        + (ok ? ih('check') : b.avisos.length && alto > 40 ? ih('campana') : '') + '</div>';
    }).join('');
    h += '<div class="or-cuerpo"><div class="ob-scroll tf-scroll" id="obScroll"><div class="or-lienzo" style="height:' + 24 * ALTO_H + 'px"><div class="or-horas">' + horas + '</div>'
      + '<div class="or-grid" id="orGrid"><div class="or-hoycol" style="left:calc(' + hoyIdx + ' * 100% / 7)"></div>' + lineas + bl + '<div class="or-ahora" style="top:' + am / 60 * ALTO_H + 'px"></div><div class="or-crea" id="orCrea" hidden><span></span></div></div></div></div></div>';
    if (H.ed) h += editorB();
    return h + '</div>';
  }

  function durEd(e) { return Math.min(e.hDur * 60 + e.mDur, 1440 - e.b.ini); }
  function choqueEd(e) { var d = durEd(e); return st.bloques.filter(function (x) { return x.id !== e.b.id && x.dia === e.b.dia && x.ini < e.b.ini + d && x.ini + x.dur > e.b.ini; })[0]; }
  function listoEd(e) { return durEd(e) > 0 && !choqueEd(e) && !(e.tipo === 'otro' && !e.titulo.trim()); }

  function editorB() {
    var e = st.hor.ed, d = durEd(e), ch = choqueEd(e), ac = '#1E3A8A';
    var h = '<div class="or-ed"><div class="or-ed-cab"><button type="button" data-h="edCerrar" aria-label="Cerrar">' + ih('cerrar') + '</button><b>' + (e.nuevo ? 'Nuevo bloque' : 'Editar bloque') + '</b><button type="button" class="or-ed-ok" id="orGuardar" data-h="edGuardar"' + (listoEd(e) ? '' : ' disabled') + '>Guardar</button></div>'
      + '<div class="ob-scroll tf-scroll or-ed-sc" id="orEdSc"><div class="or-ed-in">';
    h += '<div class="or-ed-res"><p><i style="background:' + e.color + '"></i>' + DIAS_L[e.b.dia] + '</p><b id="orRango">' + (d > 0 ? relojL(e.b.ini) + ' – ' + relojL(e.b.ini + d) : relojL(e.b.ini)) + '</b><small id="orPlan">' + (d > 0 ? 'Planeas ' + minTx(d) : 'Elige cuánto dura') + '</small>'
      + '<em id="orChoque"' + (ch ? '' : ' hidden') + '>' + (ch ? 'Se cruza con ' + esc(nombreB(ch)) + ' (' + relojC(ch.ini) + '–' + relojC(ch.ini + ch.dur) + ')' : '') + '</em></div>';
    h += '<p class="or-et">Tipo</p><div class="or-tipos">' + TIPOS_B.map(function (t) { return '<button type="button" class="' + (e.tipo === t[0] ? 'on' : '') + '" data-h="edTipo" data-t="' + t[0] + '" style="--c:' + e.color + '">' + t[1] + '</button>'; }).join('') + '</div>';
    if (e.tipo !== 'predi') h += '<p class="or-et">' + (e.tipo === 'otro' ? '¿Qué es?' : 'Título') + '</p><input class="or-in" id="orTit" maxlength="40" value="' + esc(e.titulo) + '" placeholder="' + (e.tipo === 'otro' ? 'Ej. Escuela, trabajo, gimnasio' : 'Ej. Estudio personal, preparar reunión') + '">';
    h += '<p class="or-et">Duración</p><div class="or-dur"><small>horas : min</small><div class="oh-rds">' + ruedaH('edH', H012, e.hDur) + '<span>:</span>' + ruedaH('edM', [0, 15, 30, 45], e.mDur) + '</div></div>';
    h += '<p class="or-et">Color</p><div class="or-cols">' + COL_BLOQUE.map(function (c) { return '<button type="button" style="background:' + c + '" data-h="edColor" data-c="' + c + '" aria-label="Color">' + (c === e.color ? ih('check') : '') + '</button>'; }).join('') + '</div>';
    var fin = e.notificar ? e.avisos.slice().sort(function (a, b) { return a - b; }) : [];
    h += '<div class="or-noti"><button type="button" class="or-noti-cab' + (e.notificar ? ' on' : '') + '" data-h="edNoti"><span>' + ih('campana') + '</span><div><b>Notificarme</b><small>' + (!e.notificar ? 'Actívalo para elegir cuándo avisarte' : !fin.length ? 'Elige al menos un aviso' : fin.map(function (m) { return m === 1440 ? '1 día' : minTx(m); }).join(', ') + ' antes') + '</small></div><i class="or-sw"></i></button>';
    if (e.notificar) h += '<div class="or-noti-l"><small>Avisarme (puedes elegir varios)</small>' + AVISOS_B.map(function (a) { return '<button type="button" data-h="edAviso" data-v="' + a[0] + '"><i class="' + (e.avisos.indexOf(a[0]) >= 0 ? 'on' : '') + '">' + ih('check') + '</i>' + a[1] + '</button>'; }).join('') + '</div>';
    h += '</div><p class="or-et">Repetir</p><div class="or-rep">' + [[true, 'Siempre'], [false, 'Solo esta vez']].map(function (r) { return '<button type="button" class="' + (e.repetir === r[0] ? 'on' : '') + '" data-h="edRep" data-v="' + r[0] + '" style="--c:' + ac + '">' + r[1] + '</button>'; }).join('') + '</div>';
    h += '<p class="or-et">Notas</p><textarea class="or-in" id="orNotas" maxlength="120" rows="3" placeholder="Agrega otras cosas…">' + esc(e.notas) + '</textarea>';
    if (!e.nuevo) h += '<button type="button" class="or-elim" data-h="edEliminar">Eliminar bloque</button>';
    return h + '</div></div></div>';
  }

  function abrirEditor(b, nuevo) {
    st.hor.ed = { b: b, nuevo: nuevo, tipo: b.tipo, titulo: b.titulo, color: colorB(b), colorElegido: !!b.color, hDur: Math.min(12, Math.floor(b.dur / 60)), mDur: b.dur % 60, notificar: b.avisos.length > 0, avisos: b.avisos.slice(), repetir: b.repetir, notas: b.notas };
    pintar(true);
  }
  function actualizarEd() {
    var e = st.hor.ed; if (!e) return;
    var d = durEd(e), ch = choqueEd(e), q = function (s) { return raiz.querySelector(s); };
    if (q('#orRango')) q('#orRango').textContent = d > 0 ? relojL(e.b.ini) + ' – ' + relojL(e.b.ini + d) : relojL(e.b.ini);
    if (q('#orPlan')) q('#orPlan').textContent = d > 0 ? 'Planeas ' + minTx(d) : 'Elige cuánto dura';
    var c = q('#orChoque'); if (c) { c.hidden = !ch; c.textContent = ch ? 'Se cruza con ' + nombreB(ch) + ' (' + relojC(ch.ini) + '–' + relojC(ch.ini + ch.dur) + ')' : ''; }
    if (q('#orGuardar')) q('#orGuardar').disabled = !listoEd(e);
  }
  function repintarEd() { var s = raiz.querySelector('#orEdSc'), y = s ? s.scrollTop : 0; pintar(true); var n = raiz.querySelector('#orEdSc'); if (n) n.scrollTop = y; }

  var movioDesl = false, creaH = null, finCrea = false;
  function montarH() {
    var nav = raiz.querySelector('.ob-nav'); if (nav) nav.classList.toggle('oculta', st.seccion === 'horario' && st.hor.pleno);
    st.prec.anim = null;
    raiz.querySelectorAll('.oh-rd').forEach(function (el) {
      el.style.scrollBehavior = 'auto'; el.scrollTop = +el.dataset.sel * 44;
      var t;
      el.addEventListener('scroll', function () {
        clearTimeout(t);
        t = setTimeout(function () {
          var n = Math.max(0, Math.min(el.querySelectorAll('span').length - 1, Math.round(el.scrollTop / 44))), sp = el.querySelectorAll('span');
          sp.forEach(function (s, i) { s.classList.toggle('sel', i === n); });
          var v = +sp[n].dataset.v, k = el.dataset.rd, g = st.prec.dlg, e = st.hor.ed;
          if (k === 'calH' && g) g.h = v; else if (k === 'calM' && g) g.m = v;
          else if (k === 'edH' && e) { e.hDur = v; actualizarEd(); } else if (k === 'edM' && e) { e.mDur = v; actualizarEd(); }
        }, 90);
      }, { passive: true });
    });
    var bs = raiz.querySelector('#ohBusca');
    if (bs) bs.addEventListener('input', function () {
      var q = bs.value.trim().toLowerCase(), vis = 0;
      raiz.querySelectorAll('.oh-pk-it').forEach(function (x) { var ok = !q || x.dataset.nom.indexOf(q) >= 0; x.hidden = !ok; if (ok) vis++; });
      var nd = raiz.querySelector('#ohNadie'); if (nd) { nd.hidden = vis > 0; nd.textContent = 'Nadie coincide con "' + bs.value + '".'; }
    });
    var ot = raiz.querySelector('#ohOtra');
    if (ot) ot.addEventListener('input', function () {
      ot.value = ot.value.replace(/\D/g, '').slice(0, 3); var g = st.prec.dlg; g.otra = +ot.value > 0 ? ot.value : '';
      raiz.querySelectorAll('.oh-chips button').forEach(function (b) { b.classList.toggle('on', !g.otra && +b.dataset.v === g.sel); });
      raiz.querySelector('#ohMetaOk b').textContent = 'Empezar con ' + (g.otra ? +g.otra : g.sel) + ' h';
    });
    var ms = raiz.querySelector('#ohMsj'); if (ms) ms.addEventListener('input', function () { st.prec.msj = ms.value; });
    var ti = raiz.querySelector('#orTit'); if (ti) ti.addEventListener('input', function () { st.hor.ed.titulo = ti.value; actualizarEd(); });
    var no = raiz.querySelector('#orNotas'); if (no) no.addEventListener('input', function () { st.hor.ed.notas = no.value; });
    raiz.querySelectorAll('[data-hdesl]').forEach(deslizable);
    var g = raiz.querySelector('#orGrid');
    if (g) {
      var sc = raiz.querySelector('.or-cuerpo #obScroll');
      if (!st.hor.scrollIni) {
        st.hor.scrollIni = true;
        var pr = st.bloques.length ? Math.min.apply(null, st.bloques.map(function (b) { return Math.floor(b.ini / 60); })) : 7;
        sc.scrollTop = Math.max(0, pr - 1) * ALTO_H;
      }
      montarCrear(g);
    }
  }

  function deslizable(el) {
    var a = null;
    el.addEventListener('pointerdown', function (e) { a = { x: e.clientX, y: e.clientY, id: e.pointerId, on: false }; movioDesl = false; });
    el.addEventListener('pointermove', function (e) {
      if (!a || e.pointerId !== a.id) return;
      var dx = e.clientX - a.x;
      if (!a.on) { if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - a.y)) return; a.on = true; movioDesl = true; try { el.setPointerCapture(e.pointerId); } catch (x) {} el.style.transition = 'none'; }
      el.style.transform = 'translateX(' + dx + 'px)'; el.style.opacity = Math.max(.2, 1 - Math.abs(dx) / 260);
    });
    function soltar(e) {
      if (!a || e.pointerId !== a.id) return;
      var dx = e.clientX - a.x, on = a.on; a = null; if (!on) return;
      el.style.transition = 'transform .25s, opacity .25s';
      if (Math.abs(dx) > 90) {
        el.style.transform = 'translateX(' + (dx > 0 ? 420 : -420) + 'px)'; el.style.opacity = 0;
        setTimeout(function () { if (el.dataset.hdesl === 'sem') st.prec.semOculta = iso(hoy); else st.prec.ritmoOculto = iso(hoy); pintar(true); }, 230);
      } else { el.style.transform = ''; el.style.opacity = ''; }
    }
    el.addEventListener('pointerup', soltar); el.addEventListener('pointercancel', soltar);
  }

  function montarCrear(g) {
    var crea = raiz.querySelector('#orCrea'), espera = null, ini = null;
    function slot(y) { return Math.max(0, Math.min(1410, Math.floor(y / (ALTO_H / 2)) * 30)); }
    function pos(e) { var r = g.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width }; }
    function pinta() {
      var c = creaH; crea.hidden = false;
      crea.style.top = c.i / 60 * ALTO_H + 'px'; crea.style.height = (c.f - c.i) / 60 * ALTO_H + 'px'; crea.style.left = 'calc(' + c.d + ' * 100% / 7)';
      crea.firstChild.textContent = minTx(c.f - c.i) + ' · ' + relojL(c.i) + ' – ' + relojL(c.f);
      crea.classList.toggle('der', c.d > 3);
    }
    g.addEventListener('pointerdown', function (e) {
      if (e.button || e.target.closest('[data-bloque]')) return;
      var p = pos(e); ini = { x: e.clientX, y: e.clientY, p: p, id: e.pointerId };
      clearTimeout(espera);
      espera = setTimeout(function () {
        if (!ini) return;
        var d = Math.max(0, Math.min(6, Math.floor(ini.p.x / (ini.p.w / 7)))), i = slot(ini.p.y);
        creaH = { d: d, i: i, f: i + 30, y0: ini.y, id: ini.id }; pinta();
        if (navigator.vibrate) try { navigator.vibrate(12); } catch (x) {}
      }, 380);
    });
    g.addEventListener('pointermove', function (e) { if (ini && !creaH && Math.hypot(e.clientX - ini.x, e.clientY - ini.y) > 7) { clearTimeout(espera); ini = null; } });
    g.addEventListener('touchmove', function (e) { if (creaH) e.preventDefault(); }, { passive: false });
    g.addEventListener('pointerup', function () { clearTimeout(espera); ini = null; });
  }
  window.addEventListener('pointermove', function (e) {
    if (!creaH || e.pointerId !== creaH.id) return;
    e.stopPropagation();
    var g = raiz.querySelector('#orGrid'), crea = raiz.querySelector('#orCrea'); if (!g) return;
    var y = e.clientY - g.getBoundingClientRect().top, f = Math.max(creaH.i + 30, Math.min(1440, Math.ceil(y / (ALTO_H / 2)) * 30));
    if (f !== creaH.f) {
      creaH.f = f; crea.style.height = (f - creaH.i) / 60 * ALTO_H + 'px';
      crea.firstChild.textContent = minTx(f - creaH.i) + ' · ' + relojL(creaH.i) + ' – ' + relojL(f);
      if (navigator.vibrate) try { navigator.vibrate(4); } catch (x) {}
    }
  }, true);
  function soltarCrea(e) {
    if (!creaH || e.pointerId !== creaH.id) return;
    e.stopPropagation();
    var c = creaH; creaH = null; finCrea = true; setTimeout(function () { finCrea = false; }, 350);
    if (e.type === 'pointercancel') { var cr = raiz.querySelector('#orCrea'); if (cr) cr.hidden = true; return; }
    abrirEditor({ id: 0, dia: c.d, ini: c.i, dur: c.f - c.i, tipo: 'predi', titulo: '', color: null, avisos: [], repetir: true, notas: '' }, true);
  }
  window.addEventListener('pointerup', soltarCrea, true);
  window.addEventListener('pointercancel', soltarCrea, true);

  function clicH(e) {
    var P = st.prec, g = P.dlg;
    if (finCrea) { e.stopPropagation(); e.preventDefault(); return true; }
    if (movioDesl) { movioDesl = false; e.stopPropagation(); e.preventDefault(); return true; }
    if (e.target.dataset && e.target.dataset.hcapa) { P.dlg = g && g.t === 'visita' && g.volver ? g.volver : null; pintar(true); return true; }
    var b = e.target.closest('[data-h],[data-bloque]');
    if (!b) {
      var gr = e.target.closest('#orGrid');
      if (gr && !st.hor.ed) {
        var r = gr.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
        var d = Math.max(0, Math.min(6, Math.floor(x / (r.width / 7))));
        abrirEditor({ id: 0, dia: d, ini: Math.max(0, Math.min(1410, Math.floor(y / (ALTO_H / 2)) * 30)), dur: 60, tipo: 'predi', titulo: '', color: null, avisos: [], repetir: true, notas: '' }, true);
        return true;
      }
      return false;
    }
    if (b.dataset.bloque) { var bq = st.bloques.filter(function (x) { return x.id === +b.dataset.bloque; })[0]; if (bq) abrirEditor(JSON.parse(JSON.stringify(bq)), false); return true; }
    var a = b.dataset.h, f = b.dataset.f, e2 = st.hor.ed;
    if (a === 'informe') { P.msj = null; P.dlg = { t: 'informe' }; }
    else if (a === 'cerrar') P.dlg = null;
    else if (a === 'mesAnt') { P.ym = mesMas(P.ym, -1); P.verAnt = false; }
    else if (a === 'mesSig') { var sg = mesMas(P.ym, 1); if (sg <= primerDia(hoy)) P.ym = sg; P.verAnt = false; }
    else if (a === 'mesHoy') { P.ym = primerDia(hoy); P.verAnt = false; }
    else if (a === 'irMes') { var pm = b.dataset.m.split('-'); P.ym = new Date(+pm[0], +pm[1] - 1, 1); P.verAnt = false; var s0 = raiz.querySelector('#obScroll'); if (s0) s0.scrollTop = 0; pintar(false); return true; }
    else if (a === 'tipo') { P.selAb = false; P.dlg = { t: 'tipo' }; }
    else if (a === 'selAb') P.selAb = !P.selAb;
    else if (a === 'elegirTipo') {
      var tp = TIPOS_P.filter(function (x) { return x[0] === b.dataset.t; })[0];
      P.tipo = tp[0]; st.meta = tp[1]; P.selAb = false;
      P.dlg = tp[0] === 'Publicador' ? { t: 'preg' } : null;
      toast(tipoLabel(tp[0]) + (tp[1] ? ' · meta de ' + tp[1] + ' h' : ''));
    }
    else if (a === 'metaElegir') P.dlg = { t: 'meta', sel: 10, otra: '' };
    else if (a === 'metaChip') { g.sel = +b.dataset.v; g.otra = ''; }
    else if (a === 'metaOk') { st.meta = g.otra ? +g.otra : g.sel; P.tipo = 'Publicador'; P.dlg = null; toast('Tu meta: ' + st.meta + ' h al mes'); }
    else if (a === 'metaQuitar') { st.meta = 0; toast('Quitaste tu meta personal'); }
    else if (a === 'aHorario') { ir('horario'); return true; }
    else if (a === 'aHoras') { ir('horas'); return true; }
    else if (a === 'sumar') { e.stopPropagation(); fijarHoras(f, (st.horasDia[f] || 0) + +b.dataset.v); }
    else if (a === 'verAnt') P.verAnt = !P.verAnt;
    else if (a === 'editarDia') { var tot = Math.round((st.horasDia[f] || 0) * 60); P.dlg = { t: 'dia', f: f, h: Math.floor(tot / 60), m: Math.floor(tot % 60 / 15) * 15 }; }
    else if (a === 'hd') { if (b.dataset.k === 'h') g.h = Math.max(0, Math.min(24, g.h + +b.dataset.v)); else g.m = (g.m + +b.dataset.v + 60) % 60; }
    else if (a === 'hdGuardar') { fijarHoras(g.f, g.h + g.m / 60); P.dlg = null; }
    else if (a === 'hdBorrar') { fijarHoras(g.f, 0); P.dlg = null; }
    else if (a === 'calAb') P.calAb = !P.calAb;
    else if (a === 'calDia') P.dlg = { t: 'cal', f: f, h: 0, m: 0 };
    else if (a === 'cdAgregar') {
      if (g.h > 0 || g.m > 0) { fijarHoras(g.f, (st.horasDia[g.f] || 0) + g.h + g.m / 60); toast(hmin(g.h + g.m / 60) + ' agregadas al ' + deIso(g.f).getDate() + ' de ' + ML[deIso(g.f).getMonth()]); P.dlg = null; }
      else { toast('Elige cuántas horas fueron'); return true; }
    }
    else if (a === 'visAgregar') P.dlg = { t: 'visita', f: f, volver: g || null };
    else if (a === 'visVolver') P.dlg = g.volver || null;
    else if (a === 'visElegir') { var pe = persona(+b.dataset.p); agregarVisita(pe.id, g.f, pe.hora, pe.pub); P.dlg = g.volver || null; toast('Visita a ' + pe.nombre.split(' ')[0] + ' registrada'); }
    else if (a === 'visQuitar') { e.stopPropagation(); quitarVisita(+b.dataset.p, f); }
    else if (a === 'anualAb') P.anualAb = !P.anualAb;
    else if (a === 'mesesAb') P.mesesAb = !P.mesesAb;
    else if (a === 'anioAnt') P.atras++;
    else if (a === 'anioSig') { if (P.atras > 0) P.atras--; }
    else if (a === 'infWa') { toast('En la app se abre WhatsApp con tu informe listo'); return true; }
    else if (a === 'infOtra') { toast('En la app eliges con qué app enviarlo'); return true; }
    else if (a === 'infCopiar') { try { navigator.clipboard.writeText(P.msj); } catch (x) {} toast('Informe copiado'); return true; }
    else if (a === 'horPleno') { st.hor.pleno = !st.hor.pleno; st.hor.scrollIni = true; }
    else if (a === 'edCerrar') st.hor.ed = null;
    else if (a === 'edTipo') { e2.tipo = b.dataset.t; if (!e2.colorElegido) e2.color = colorDef(e2.tipo); repintarEd(); return true; }
    else if (a === 'edColor') { e2.color = b.dataset.c; e2.colorElegido = true; repintarEd(); return true; }
    else if (a === 'edNoti') { e2.notificar = !e2.notificar; if (e2.notificar && !e2.avisos.length) e2.avisos = [15]; repintarEd(); return true; }
    else if (a === 'edAviso') { var v = +b.dataset.v, ix = e2.avisos.indexOf(v); if (ix >= 0) e2.avisos.splice(ix, 1); else e2.avisos.push(v); repintarEd(); return true; }
    else if (a === 'edRep') { e2.repetir = b.dataset.v === 'true'; repintarEd(); return true; }
    else if (a === 'edEliminar') { st.bloques = st.bloques.filter(function (x) { return x.id !== e2.b.id; }); st.hor.ed = null; toast('Bloque eliminado'); }
    else if (a === 'edGuardar') {
      if (!listoEd(e2)) return true;
      var nb = { id: e2.b.id || Date.now(), dia: e2.b.dia, ini: e2.b.ini, dur: durEd(e2), tipo: e2.tipo, titulo: e2.tipo === 'predi' ? '' : e2.titulo.trim(), color: e2.colorElegido ? e2.color : null, avisos: e2.notificar ? e2.avisos.slice().sort(function (x, y) { return x - y; }) : [], repetir: e2.repetir, notas: e2.notas.trim() };
      if (e2.nuevo) st.bloques.push(nb); else st.bloques = st.bloques.map(function (x) { return x.id === nb.id ? nb : x; });
      st.hor.ed = null; toast(e2.nuevo ? 'Bloque agregado a tu horario' : 'Bloque actualizado');
    }
    else return false;
    pintar(true);
    return true;
  }

  var SECS_A = [['tesoros', 'Tesoros de la Biblia', '#0F766E'], ['maestros', 'Seamos Mejores Maestros', '#A0660A'], ['cristiana', 'Nuestra Vida Cristiana', '#9B2335'], ['finsemana', 'Reunión del fin de semana', '#1D4ED8'], ['personal', 'Personal', '#6366F1']];
  var PARTES_SEC = { tesoros: ['discurso10', 'perlas', 'lectura'], maestros: ['conversacion', 'revisitas', 'discipulos', 'discurso', 'que_diria'], cristiana: ['estudio_congregacion'], finsemana: ['lector_atalaya', 'discurso_publico', 'presidente_fs', 'oracion'] };
  var NOMBRE_P = { discurso10: 'Discurso de 10 min', perlas: 'Busquemos perlas escondidas', lectura: 'Lectura de la Biblia', conversacion: 'Empiece conversaciones', revisitas: 'Haga revisitas', discipulos: 'Haga discípulos', discurso: 'Explique sus creencias', que_diria: '¿Qué diría?', estudio_congregacion: 'Estudio bíblico de la congregación', presidente_fs: 'Presidente', discurso_publico: 'Discurso público', lector_atalaya: 'Lector de La Atalaya', oracion: 'Oración', evento: 'Evento', recordatorio: 'Recordatorio' };
  var SEC_P = { discurso10: 'tesoros', perlas: 'tesoros', lectura: 'tesoros', conversacion: 'maestros', revisitas: 'maestros', discipulos: 'maestros', discurso: 'maestros', que_diria: 'maestros', estudio_congregacion: 'cristiana', presidente_fs: 'finsemana', discurso_publico: 'finsemana', lector_atalaya: 'finsemana', oracion: 'finsemana', evento: 'personal', recordatorio: 'personal' };
  var SALA = ['s', 'Sala', 'Sala', ['Principal', 'Auxiliar']];
  var CAMPOS_P = {
    discurso10: [['t', 'Tema', 'Título o tema del discurso'], ['t3', 'Puntos', 'Puntos principales (opcional)']],
    perlas: [['t', 'Lectura de la semana', 'Lectura de la semana', 'Ej: Isaías 1-2']],
    lectura: [['t', 'Pasaje', 'Pasaje', 'Ej: Isaías 1:1-17'], ['t', 'Punto a trabajar', 'Punto o lección a trabajar'], SALA],
    conversacion: [['t', 'Ayudante', 'Ayudante'], ['s', 'Escenario', 'Escenario', ['De casa en casa', 'Informal', 'Pública']], ['t', 'Punto o lección', 'Punto o lección'], SALA],
    discipulos: [['t', 'Ayudante', 'Ayudante'], ['t', 'Publicación', 'Publicación y lección', 'Ej: Disfrute de la vida, lección 12'], SALA],
    discurso: [['t', 'Tema', 'Tema'], SALA],
    que_diria: [['t', 'Tema o situación', 'Tema o situación']],
    estudio_congregacion: [['s', 'Mi papel', 'Tu papel', ['Conductor', 'Lector']], ['t', 'Publicación', 'Publicación y capítulo']],
    evento: [['t', 'Lugar', 'Lugar', 'Ej: Salón del Reino']],
    discurso_publico: [['t', 'Tema', 'Tema del discurso'], ['t', 'Lugar', 'Congregación', 'Ej: Huamachuco Centro']],
    lector_atalaya: [['t', 'Publicación', 'Artículo de estudio', 'Ej: título del artículo de la semana']]
  };
  CAMPOS_P.revisitas = CAMPOS_P.conversacion;
  var DUR_P = { discurso10: 10, perlas: 10, lectura: 5, conversacion: 5, revisitas: 5, discipulos: 5, discurso: 5, que_diria: 5, estudio_congregacion: 30, lector_atalaya: 60, discurso_publico: 30, presidente_fs: 105, oracion: 5, evento: 60 };
  var ICO_SEC_A = { tesoros: 'diamante', maestros: 'escuela', cristiana: 'groups', finsemana: 'libro', personal: 'event' };
  var MODOS_N = [['una_vez', 'Una sola vez'], ['diario', 'Cada día'], ['semanal', 'Cada semana'], ['personalizado', 'Personalizado']];
  var AZ_A = '#1E3A8A';
  function secA(id) { return SECS_A.filter(function (s) { return s[0] === id; })[0] || SECS_A[2]; }
  function secDeA(a) { return SEC_P[a.seccion] || 'cristiana'; }
  function tituloA(a) { return a.titulo || NOMBRE_P[a.seccion] || a.seccion; }
  function difDias(f) { return Math.round((deIso(f) - hoy) / 86400000); }
  function diasTx(f) { if (!f) return ''; var d = difDias(f); return d === 0 ? '¡Hoy!' : d === 1 ? 'Mañana' : d >= 2 && d <= 30 ? 'En ' + d + ' días' : d < 0 ? 'Venció' : dos(deIso(f).getDate()) + ' ' + MC[deIso(f).getMonth()]; }
  function diasColor(f) { var t = diasTx(f); return t === '¡Hoy!' || t === 'Venció' ? '#9B2335' : t === 'Mañana' ? '#A0660A' : '#2E6BE6'; }
  function fechaBonitaA(f) { var d = deIso(f); return may(DL[d.getDay()]) + ' ' + d.getDate() + ' de ' + ML[d.getMonth()]; }
  function lineasA(a) {
    var l = (a.det || []).filter(function (x) { return x[1]; }).map(function (x) { return x[0] + ': ' + x[1]; });
    if (a.libres) l = l.concat(a.libres.split('\n').filter(Boolean));
    return l;
  }
  function resumenA(a) { a.notas = lineasA(a)[0] || ''; return a; }
  function notifTx(n) {
    if (!n || n.modo === 'una_vez') return 'Una sola vez';
    var dias = (n.dias || []).map(function (d) { return ['', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'][d]; }).join(', ');
    return n.modo === 'diario' ? 'Cada día a las ' + n.hora : n.modo === 'semanal' ? 'Cada semana (' + dias + ') a las ' + n.hora : 'Los ' + dias + ' a las ' + n.hora;
  }

  st.asignaciones = [
    { id: 1, seccion: 'lectura', titulo: '', fecha: iso(dia(3)), hora: '19:00', estado: 'Pendiente', color: 'platano', dur: 5, det: [['Pasaje', 'Isaías 40:1-11'], ['Punto a trabajar', 'Lectura con exactitud'], ['Sala', 'Principal']], libres: '', notif: { modo: 'una_vez', dias: [], hora: '19:00' } },
    { id: 2, seccion: 'oracion', titulo: '', fecha: iso(dia(6)), hora: '10:00', estado: 'Pendiente', color: 'platano', dur: 5, det: [], libres: '', notif: { modo: 'una_vez', dias: [], hora: '19:00' } },
    { id: 3, seccion: 'revisitas', titulo: '', fecha: iso(dia(10)), hora: '19:00', estado: 'Pendiente', color: 'platano', dur: 5, det: [['Ayudante', 'Pedro'], ['Escenario', 'De casa en casa'], ['Punto o lección', 'Lección 7, punto 4'], ['Sala', 'Principal']], libres: 'Llevar el folleto que usamos en la demostración', notif: { modo: 'semanal', dias: [1], hora: '19:00' } },
    { id: 4, seccion: 'evento', titulo: 'Limpieza del Salón', fecha: iso(dia(5)), hora: '08:00', estado: 'Pendiente', color: 'salvia', dur: 60, det: [['Lugar', 'Salón del Reino']], libres: '', notif: { modo: 'una_vez', dias: [], hora: '19:00' } },
    { id: 5, seccion: 'recordatorio', titulo: 'Devolver el libro a Juan', fecha: iso(dia(1)), hora: null, estado: 'Pendiente', color: 'lavanda', dur: 15, det: [], libres: '', notif: { modo: 'una_vez', dias: [], hora: '19:00' } }
  ];
  st.asignaciones.forEach(resumenA);
  st.asg = { v: 'lista', pest: 'congregacion', f: null, id: null, dlg: null, volver: 'lista' };

  function asigPorId(id) { return st.asignaciones.filter(function (a) { return a.id === id; })[0]; }
  function cabA(titulo, ico, color, acc) {
    return '<div class="oa-cabf"><button type="button" class="oa-ib" data-a="' + acc + '" aria-label="Volver">' + ic('atras') + '</button><span class="oa-cic" style="--c:' + color + '">' + ic(ico) + '</span><b>' + esc(titulo) + '</b></div>';
  }

  function vistaAsig() {
    var A = st.asg, h;
    if (A.v === 'nueva') h = vistaNuevaA();
    else if (A.v === 'form') h = vistaFormA();
    else if (A.v === 'detalle' && asigPorId(A.id)) h = vistaDetalleA(asigPorId(A.id));
    else { A.v = 'lista'; h = vistaListaA(); }
    return '<div class="oa ob-pantalla">' + h + dialogoA() + '</div>';
  }

  function vistaListaA() {
    var h = '<div class="oa-cab"><span class="oa-cic g" style="--c:#F59E0B">' + ic('assign') + '</span><b>Asignaciones</b><button type="button" class="oa-esc" data-a="escanear" aria-label="Escanear hoja de asignación"><svg viewBox="0 0 24 24"><path d="M4 8V6a2 2 0 012-2h2M16 4h2a2 2 0 012 2v2M20 16v2a2 2 0 01-2 2h-2M8 20H6a2 2 0 01-2-2v-2"/><path d="M8 8.5h8M8 12h8M8 15.5h5"/></svg><i></i></button></div>';
    h += '<div class="oa-sc"><div class="ob-scroll tf-scroll" id="obScroll"><div class="oa-in">';
    h += '<button type="button" class="oa-agregar" data-a="nueva"><span>' + ic('mas') + '</span><b>Agregar asignación</b><small>Reunión, evento o recordatorio</small></button>';
    SECS_A.forEach(function (s) {
      var l = st.asignaciones.filter(function (a) { return secDeA(a) === s[0]; }).sort(function (x, y) { return (x.fecha || '9999').localeCompare(y.fecha || '9999'); });
      if (!l.length) return;
      h += '<div class="oa-grupo" style="--c:' + s[2] + '"><div class="oa-gh"><span>' + ic(ICO_SEC_A[s[0]]) + '</span><b>' + s[1] + '</b><em>' + l.length + '</em></div>' + l.map(function (a) {
        var d = a.fecha ? deIso(a.fecha) : null, sub = (d ? dos(d.getDate()) + ' ' + MC[d.getMonth()] : '') + (a.notas ? ' · ' + a.notas : '');
        return '<div class="oa-fila' + (a.estado === 'Completada' ? ' hecha' : '') + '" data-a="abrir" data-id="' + a.id + '"><span class="oa-fe"><b>' + (d ? d.getDate() : '—') + '</b><small>' + (d ? MC[d.getMonth()].toUpperCase() : '') + '</small></span>'
          + '<div><b>' + esc(tituloA(a)) + '</b><small>' + esc(sub) + '</small></div><em style="color:' + diasColor(a.fecha) + '">' + diasTx(a.fecha) + '</em>'
          + '<button type="button" class="oa-ib p" data-a="borrar" data-id="' + a.id + '" aria-label="Eliminar">' + ic('borrar') + '</button></div>';
      }).join('') + '</div>';
    });
    if (!st.asignaciones.length) h += '<div class="oa-vacio"><span>' + ic('assign') + '</span><b>Sin asignaciones todavía</b><p>Aquí verás tus partes de la reunión, eventos y recordatorios</p></div>';
    return h + '</div></div></div>';
  }

  function vistaNuevaA() {
    var A = st.asg;
    var h = cabA('Nueva asignación', 'assign', '#F59E0B', 'aLista');
    h += '<div class="oa-pest">' + [['congregacion', 'Congregación'], ['personal', 'Personal']].map(function (x) { return '<button type="button" class="' + (A.pest === x[0] ? 'on' : '') + '" data-a="pest" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>';
    h += '<div class="oa-sc"><div class="ob-scroll tf-scroll" id="obScroll"><div class="oa-in">';
    if (A.pest === 'congregacion') ['tesoros', 'maestros', 'cristiana', 'finsemana'].forEach(function (s) {
      var sc = secA(s), ps = PARTES_SEC[s];
      h += '<div class="oa-grupo oa-partes" style="--c:' + sc[2] + '"><div class="oa-gh"><span>' + ic(ICO_SEC_A[s]) + '</span><b>' + sc[1] + '</b></div>'
        + ps.map(function (p, i) { return '<button type="button" class="oa-parte" data-a="parte" data-v="' + p + '"><em>' + (i + 1) + '</em><span>' + NOMBRE_P[p] + '</span>' + ic('der') + '</button>'; }).join('')
        + (s === 'cristiana' ? '<button type="button" class="oa-parte otra" data-a="parte" data-v="custom_cristiana">' + ic('mas') + '<span>Agregar otra parte</span></button>' : '') + '</div>';
    });
    else h += [['evento', 'event', 'Evento', 'Mantenimiento o limpieza del Salón, asamblea, visita…'], ['recordatorio', 'bellOn', 'Recordatorio', 'Algo simple con aviso: devolver un libro, llamar a alguien…']].map(function (o) {
      return '<button type="button" class="oa-op" data-a="parte" data-v="' + o[0] + '"><span>' + ic(o[1]) + '</span><div><b>' + o[2] + '</b><small>' + o[3] + '</small></div>' + ic('der') + '</button>';
    }).join('');
    return h + '</div></div></div>';
  }

  function formNuevo(codigo, a) {
    var det = {}; ((a && a.det) || []).forEach(function (x) { det[x[0]] = x[1]; });
    (CAMPOS_P[codigo] || []).forEach(function (c) { if (c[0] === 's' && !det[c[1]]) det[c[1]] = c[3][0]; });
    return {
      codigo: codigo, editId: a ? a.id : null, titulo: a && a.titulo && pideTit(codigo) ? a.titulo : '', fecha: a ? a.fecha : null, hora: a ? a.hora : '19:00',
      det: det, libres: a ? a.libres || '' : '', color: a ? a.color || 'platano' : 'platano', dur: a ? a.dur : DUR_P[codigo] || 15,
      modo: a ? a.notif.modo : 'una_vez', dias: a ? a.notif.dias.slice() : [], horaN: a ? a.notif.hora : '19:00', intento: false
    };
  }
  function pideTit(c) { return c === 'custom_cristiana' || c === 'evento' || c === 'recordatorio'; }
  function campoA(k, etiqueta, valor, ej, lineas, err) {
    var ctl = lineas ? '<textarea rows="3" data-af="' + k + '" placeholder="' + esc(ej || '') + '">' + esc(valor) + '</textarea>' : '<input data-af="' + k + '" value="' + esc(valor) + '" placeholder="' + esc(ej || '') + '" autocomplete="off">';
    return '<label class="oa-campo' + (err ? ' err' : '') + '"><span>' + etiqueta + '</span>' + ctl + '</label>';
  }
  function segA(k, ops, sel, c) { return '<div class="oa-seg">' + ops.map(function (o) { return '<button type="button" class="' + (o === sel ? 'on' : '') + '" data-a="seg" data-k="' + k + '" data-v="' + esc(o) + '" style="--c:' + (c || AZ_A) + '">' + o + '</button>'; }).join('') + '</div>'; }
  function bloqueA(t, c) { return '<div class="oa-bloque"><p>' + t + '</p><div>' + c + '</div></div>'; }

  function vistaFormA() {
    var f = st.asg.f, cod = f.codigo, custom = cod === 'custom_cristiana', sec = custom ? 'cristiana' : SEC_P[cod], nombre = custom ? 'Otra parte' : NOMBRE_P[cod], pide = pideTit(cod);
    var valido = f.fecha && (!pide || f.titulo.trim());
    var h = cabA(nombre, ICO_SEC_A[sec], AZ_A, 'formVolver') + '<div class="oa-sc"><div class="ob-scroll tf-scroll" id="obScroll"><div class="oa-in oa-form">';
    if (pide) h += bloqueA('Título', campoA('titulo', cod === 'recordatorio' ? '¿Qué debes recordar?' : 'Nombre', f.titulo, cod === 'evento' ? 'Ej: Limpieza del Salón' : cod === 'recordatorio' ? 'Ej: Devolver el libro a Juan' : 'Ej: Necesidades de la congregación', false, f.intento && !f.titulo.trim()));
    h += bloqueA('Fecha y hora', '<button type="button" class="oa-elegir' + (!f.fecha && f.intento ? ' err' : '') + '" data-a="fecha">' + ic('event') + '<div><small>Fecha</small><b>' + (f.fecha ? fechaBonitaA(f.fecha) : 'Elegir fecha') + '</b></div>' + ic('der') + '<input type="date" id="oaFecha" value="' + (f.fecha || '') + '" tabindex="-1"></button><hr>'
      + '<button type="button" class="oa-elegir" data-a="hora">' + ic('reloj') + '<div><small>Hora</small><b>' + (f.hora || 'Sin hora (todo el día)') + '</b></div>' + ic('der') + '</button>');
    var cs = CAMPOS_P[cod];
    if (cs) h += bloqueA('Detalles', cs.map(function (c) {
      if (c[0] === 's') return '<small class="oa-et">' + c[2] + '</small>' + segA(c[1], c[3], f.det[c[1]], AZ_A);
      return campoA('d:' + c[1], c[2], f.det[c[1]] || '', c[3], c[0] === 't3');
    }).join(''));
    var nt = '<div class="oa-modos">' + MODOS_N.map(function (m) { return '<button type="button" class="' + (f.modo === m[0] ? 'on' : '') + '" data-a="modo" data-v="' + m[0] + '">' + m[1] + '</button>'; }).join('') + '</div>';
    if (f.modo === 'semanal' || f.modo === 'personalizado') nt += '<small class="oa-et">' + (f.modo === 'semanal' ? 'Día' : 'Días') + '</small><div class="oa-dias">' + ['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(function (l, i) { return '<button type="button" class="' + (f.dias.indexOf(i + 1) >= 0 ? 'on' : '') + '" data-a="diaN" data-v="' + (i + 1) + '">' + l + '</button>'; }).join('') + '</div>';
    if (f.modo !== 'una_vez') {
      var fijas = ['08:00', '13:00', '19:00', '21:00'], pers = fijas.indexOf(f.horaN) < 0;
      nt += '<small class="oa-et">Hora</small>' + segA('horaN', fijas, f.horaN) + '<button type="button" class="oa-perso' + (pers ? ' on' : '') + '" data-a="horaN">' + ic('reloj') + (pers ? f.horaN : 'Personalizar') + '<input type="time" id="oaHoraN" value="' + f.horaN + '" tabindex="-1"></button>';
    }
    h += bloqueA('Notificarme', nt);
    h += bloqueA('Notas', '<label class="oa-libreta"><textarea data-af="libres" rows="4" placeholder="Toca para escribir tus notas…">' + esc(f.libres) + '</textarea></label>');
    h += bloqueA('Color en el calendario', '<div class="oa-colores">' + LISTA_COL.map(function (k) { return '<button type="button" class="' + (f.color === k ? 'on' : '') + '" data-a="color" data-v="' + k + '" style="--c:' + COLORES[k] + '" aria-label="' + k + '"><i>' + (f.color === k ? is('check') : '') + '</i></button>'; }).join('') + '</div>');
    if (f.intento && !valido) h += '<p class="oa-error">' + (!f.fecha ? 'Elige una fecha para guardar' : 'Escribe un título para guardar') + '</p>';
    return h + '</div></div></div><div class="oa-pie"><button type="button" data-a="guardar">' + is('check') + 'Guardar asignación</button></div>';
  }

  function vistaDetalleA(a) {
    var sec = secDeA(a), sc = secA(sec), hecha = a.estado === 'Completada';
    var h = '<div class="oa-dtb"><button type="button" class="oa-ib" data-a="aLista" aria-label="Volver">' + ic('atras') + '</button><span></span><button type="button" class="oa-ib" data-a="editar" aria-label="Editar">' + ic('editar') + '</button><button type="button" class="oa-ib rojo" data-a="borrar" data-id="' + a.id + '" aria-label="Eliminar">' + ic('borrar') + '</button></div>';
    h += '<div class="oa-sc"><div class="ob-scroll tf-scroll" id="obScroll"><div class="oa-in">';
    h += '<div class="oa-dcab" style="--c:' + sc[2] + '"><i></i><span>' + ic(a.seccion === 'recordatorio' ? 'bellOn' : ICO_SEC_A[sec]) + '</span><div><b>' + esc(tituloA(a)) + '</b><p><em>' + sc[1] + '</em><em class="' + (hecha ? 'ok' : 'pen') + '">' + (hecha ? 'Hecha' : 'Pendiente') + '</em></p></div></div>';
    var filas = [['event', 'Fecha', a.fecha ? fechaBonitaA(a.fecha) : 'Sin fecha'], ['reloj', 'Hora', a.hora || 'Sin hora']];
    (a.det || []).forEach(function (x) { if (x[1]) filas.push([null, x[0], x[1]]); });
    filas.push(['bellOn', 'Aviso', notifTx(a.notif)]);
    h += '<div class="oa-dfilas">' + filas.map(function (r) { return '<div class="' + (r[0] ? '' : 'sin') + '">' + (r[0] ? ic(r[0]) : '') + '<small>' + esc(r[1]) + '</small><b>' + esc(r[2]) + '</b></div>'; }).join('') + '</div>';
    h += '<p class="oa-notas-t">NOTAS</p><label class="oa-libreta"><textarea id="oaNotasD" rows="4" placeholder="Toca para escribir tus notas…">' + esc(a.libres) + '</textarea></label>';
    h += '</div></div></div><div class="oa-dpie">' + (hecha ? '' : '<button type="button" class="ok" data-a="hecha">' + is('check') + 'Marcar como hecha</button>') + '<button type="button" class="ed' + (hecha ? ' full' : '') + '" data-a="editar">' + ic('editar') + 'Editar</button></div>';
    return h;
  }

  function dialogoA() {
    var g = st.asg.dlg; if (!g) return '';
    var inner = '';
    if (g.t === 'borrar') { var a = asigPorId(g.id); inner = '<div class="ob-dlg oa-dlg"><h3>¿Eliminar esta asignación?</h3><p>' + esc(tituloA(a)) + '</p><div class="ob-dlg-bt"><button type="button" data-a="cerrarDlg">Cancelar</button><button type="button" class="rojo" data-a="borrarOk">Eliminar</button></div></div>'; }
    else if (g.t === 'hora') inner = '<div class="ob-dlg oa-dlg"><h3>Hora</h3><input type="time" id="oaHora" value="' + (st.asg.f.hora || '19:00') + '"><div class="ob-dlg-bt"><button type="button" data-a="sinHora">Sin hora</button><span></span><button type="button" data-a="cerrarDlg">Cancelar</button><button type="button" data-a="horaOk">Aceptar</button></div></div>';
    return '<div class="ob-capa ver oh-capa" data-acapa="1">' + inner + '</div>';
  }

  function guardarA() {
    var f = st.asg.f, cod = f.codigo, pide = pideTit(cod);
    f.intento = true;
    if (!f.fecha || (pide && !f.titulo.trim())) { pintar(true); var s = raiz.querySelector('#obScroll'); if (s) s.scrollTop = s.scrollHeight; return; }
    var det = (CAMPOS_P[cod] || []).map(function (c) { return [c[1], (f.det[c[1]] || '').trim()]; });
    var dias = f.dias.length ? f.dias.slice().sort() : [(deIso(f.fecha).getDay() + 6) % 7 + 1];
    var a = { id: f.editId || Date.now(), seccion: cod === 'custom_cristiana' ? 'estudio_congregacion' : cod, titulo: pide ? f.titulo.trim() : '', fecha: f.fecha, hora: f.hora, estado: 'Pendiente', color: f.color, dur: f.dur, det: det, libres: f.libres.trim(), notif: { modo: f.modo, dias: f.modo === 'una_vez' || f.modo === 'diario' ? [] : dias, hora: f.horaN } };
    if (cod === 'custom_cristiana') a.titulo = f.titulo.trim();
    resumenA(a);
    if (f.editId) { var v = asigPorId(f.editId); a.estado = v.estado; st.asignaciones = st.asignaciones.map(function (x) { return x.id === a.id ? a : x; }); st.asg.v = 'detalle'; st.asg.id = a.id; toast('Asignación actualizada'); }
    else { st.asignaciones.push(a); st.asg.v = 'lista'; toast('Asignación guardada'); }
    st.asg.f = null; pintar(false);
  }

  function abrirPicker(id) { var i = raiz.querySelector(id); if (!i) return; try { i.showPicker(); } catch (x) { i.focus(); i.click(); } }

  function montarA() {
    var nav = raiz.querySelector('.ob-nav'); if (nav) nav.classList.toggle('oculta', st.asg.v !== 'lista');
    var f = st.asg.f;
    raiz.querySelectorAll('[data-af]').forEach(function (el) {
      el.addEventListener('input', function () {
        var k = el.dataset.af;
        if (k === 'titulo') f.titulo = el.value; else if (k === 'libres') f.libres = el.value; else f.det[k.slice(2)] = el.value;
      });
    });
    var fe = raiz.querySelector('#oaFecha');
    if (fe) fe.addEventListener('change', function () { if (!fe.value) return; f.fecha = fe.value; pintar(true); if (!f.hora && f.codigo !== 'recordatorio') { st.asg.dlg = { t: 'hora' }; pintar(true); } });
    var hn = raiz.querySelector('#oaHoraN');
    if (hn) hn.addEventListener('change', function () { if (hn.value) { f.horaN = hn.value; pintar(true); } });
    var nd = raiz.querySelector('#oaNotasD');
    if (nd) nd.addEventListener('change', function () { var a = asigPorId(st.asg.id); a.libres = nd.value.trim(); resumenA(a); toast('Notas guardadas'); });
  }

  function clicA(e) {
    var A = st.asg;
    if (e.target.dataset && e.target.dataset.acapa) { A.dlg = null; pintar(true); return true; }
    var b = e.target.closest('[data-a]'); if (!b) return false;
    var a = b.dataset.a, f = A.f, id = +b.dataset.id;
    if (a === 'escanear') { toast('En la app escaneas la hoja de asignación y el formulario se llena solo'); return true; }
    if (a === 'nueva') { A.v = 'nueva'; A.pest = 'congregacion'; pintar(false); return true; }
    if (a === 'aLista') { A.v = 'lista'; A.f = null; pintar(false); return true; }
    if (a === 'pest') { A.pest = b.dataset.v; pintar(false); return true; }
    if (a === 'parte') { A.f = formNuevo(b.dataset.v, null); A.v = 'form'; A.volver = 'nueva'; pintar(false); return true; }
    if (a === 'formVolver') { A.v = A.volver; A.f = null; pintar(false); return true; }
    if (a === 'abrir') { A.v = 'detalle'; A.id = +b.dataset.id; pintar(false); return true; }
    if (a === 'borrar') { e.stopPropagation(); A.dlg = { t: 'borrar', id: id }; }
    else if (a === 'borrarOk') { var tb = tituloA(asigPorId(A.dlg.id)); st.asignaciones = st.asignaciones.filter(function (x) { return x.id !== A.dlg.id; }); A.dlg = null; if (A.v === 'detalle') A.v = 'lista'; toast(tb + ' eliminada'); pintar(false); return true; }
    else if (a === 'cerrarDlg') A.dlg = null;
    else if (a === 'editar') { var ae = asigPorId(A.id), cod = NOMBRE_P[ae.seccion] && !(ae.seccion === 'estudio_congregacion' && ae.titulo) ? ae.seccion : 'custom_cristiana'; A.f = formNuevo(cod, ae); if (cod === 'custom_cristiana') A.f.titulo = ae.titulo; A.v = 'form'; A.volver = 'detalle'; pintar(false); return true; }
    else if (a === 'hecha') { var ah = asigPorId(A.id); ah.estado = 'Completada'; A.v = 'lista'; toast('Marcaste ' + tituloA(ah) + ' como hecha'); pintar(false); return true; }
    else if (a === 'fecha') { abrirPicker('#oaFecha'); return true; }
    else if (a === 'hora') A.dlg = { t: 'hora' };
    else if (a === 'horaOk') { var v = raiz.querySelector('#oaHora').value; f.hora = v || f.hora; A.dlg = null; }
    else if (a === 'sinHora') { f.hora = null; A.dlg = null; }
    else if (a === 'seg') { if (b.dataset.k === 'horaN') f.horaN = b.dataset.v; else f.det[b.dataset.k] = b.dataset.v; }
    else if (a === 'modo') {
      f.modo = b.dataset.v;
      var dF = f.fecha ? (deIso(f.fecha).getDay() + 6) % 7 + 1 : (hoy.getDay() + 6) % 7 + 1;
      if (f.modo === 'semanal') f.dias = [f.dias[0] || dF];
      if (f.modo === 'personalizado' && !f.dias.length) f.dias = [dF];
    }
    else if (a === 'diaN') { var d = +b.dataset.v, ix = f.dias.indexOf(d); if (f.modo === 'semanal') f.dias = [d]; else if (ix >= 0) f.dias.splice(ix, 1); else f.dias.push(d); }
    else if (a === 'horaN') { abrirPicker('#oaHoraN'); return true; }
    else if (a === 'color') f.color = b.dataset.v;
    else if (a === 'guardar') { guardarA(); return true; }
    else return false;
    pintar(true);
    return true;
  }

  function avisosPant() {
    if (st.seccion !== 'inicio' || !st.avisosAb || st.sobre) return '';
    return '<div class="ob-avp"><div class="ob-avp-cab"><button type="button" data-acc="avisosCerrar" aria-label="Volver">' + ic('atras') + '</button><b>Avisos</b></div>'
      + '<div class="ob-avp-c"><div class="ob-avp-vacio"><span class="o"><span><svg viewBox="0 0 24 24"><path d="M2 12.5l4.5 4.5L15 8.5M9.5 16.5l.5.5L20.5 6.5"/></svg></span></span><b>Estás al día</b>'
      + '<p>Aquí se guardan los avisos que te llegan, aunque los borres de la barra de notificaciones.</p></div>'
      + '<a class="ob-avp-ayuda" href="mailto:support.sax@gmail.com"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5l8.5 6 8.5-6"/></svg><div><b>¿Necesitas ayuda?</b><small>Escríbenos por correo</small></div><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></a>'
      + '<p class="ob-avp-nota"><svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 018 0v2.5"/></svg>Se guardan en tu teléfono los últimos 30 días</p></div></div>';
  }

  var INFO = {
    personas: ['Personas', 'people', '#3B82F6', '', '', ''],
    calendario: ['Calendario', 'cal', '#EC4899', 'Tu mes completo con visitas, asignaciones y horas, en vista de mes, semana o día.', '', ''],
    horas: ['Horas', 'timer', '#10B981', 'Tu registro diario, la meta del mes y el objetivo anual.', '/horas', 'Probar las horas'],
    horario: ['Mi Horario', 'schedule', '#0EA5E9', 'Arma tu semana de predicación y mira si vas bien para tu meta.', '', ''],
    asignaciones: ['Asignaciones', 'assign', '#F59E0B', 'Tus partes de la reunión con fecha, hora, ayudante y avisos.', '', ''],
    historial: ['Historial', 'history', '#8B5CF6', 'Tus informes de cada mes y todo lo que registraste.', '', ''],
    ajustes: ['Ajustes', 'settings', '#64748B', 'Colores, modo oscuro, avisos, PIN o huella, copia de seguridad y más.', '', ''],
    nueva: ['Nueva persona', 'personAdd', '#2563EB', 'El formulario para anotar una revisita o un curso bíblico.', '/persona', 'Probar el formulario']
  };

  function vistaPronto(k) {
    var i = INFO[k];
    return '<div class="ob-pronto ob-pantalla" style="--c:' + i[2] + '"><span>' + ic(i[1]) + '</span><b>' + i[0] + '</b><p>' + i[3] + '</p><p>Esta pantalla llega pronto a la demo.</p>'
      + (i[4] ? '<a href="' + i[4] + '">' + i[5] + '</a>' : '') + '<button type="button" class="sec2" data-ir="inicio">Volver al inicio</button></div>';
  }

  var NAV = [['inicio', 'home', 'var(--o-acento)'], ['personas', 'people', '#3B82F6'], ['calendario', 'cal', '#EC4899'], ['prec', 'timer', '#10B981'], ['mas', 'more', '#64748B']];
  function navActiva() { var s = st.seccion; return s === 'inicio' ? 'inicio' : s === 'personas' || s === 'nueva' ? 'personas' : s === 'calendario' ? 'calendario' : s === 'horas' || s === 'horario' ? 'prec' : 'mas'; }

  function cuerpo() {
    var s = st.sobre;
    if (s) { var p = s.id ? persona(s.id) : null; if (s.id && !p) { st.sobre = null; return cuerpo(); } return s.t === 'ficha' ? vistaFicha(p) : s.t === 'libreta' ? vistaLibreta(p) : vistaForm(s.p); }
    return st.seccion === 'inicio' ? vistaInicio() : st.seccion === 'personas' ? vistaPersonas() : st.seccion === 'calendario' ? vistaCalendario() : st.seccion === 'horas' ? vistaHoras() : st.seccion === 'horario' ? vistaHorario() : st.seccion === 'asignaciones' ? vistaAsig() : vistaPronto(st.seccion);
  }

  function pintar(mantener) {
    var y = mantener && raiz.querySelector('#obScroll') ? raiz.querySelector('#obScroll').scrollTop : 0;
    var cx = mantener && raiz.querySelector('#obCarr') ? raiz.querySelector('#obCarr').scrollLeft : 0;
    var act = navActiva();
    raiz.innerHTML = (st.sobre ? '' : '<button type="button" class="ob-salir salir-full" aria-label="Salir">' + ic('cerrar') + '</button>') + '<div class="ob-vista">' + cuerpo() + '</div>'
      + (st.sobre ? '' : '<nav class="ob-nav">' + NAV.map(function (n) { return '<button type="button" data-nav="' + n[0] + '" class="' + (n[0] === act ? 'on' : '') + '" style="--c:' + n[2] + '" aria-label="' + n[0] + '"><span>' + ic(n[1]) + '</span></button>'; }).join('') + '</nav>')
      + '<div class="ob-velo" id="obVelo"></div>'
      + '<div class="ob-pop" id="obPopPrec" style="right:96px;bottom:84px;--org:bottom center">' + opcion('horas', 'schedule', 'Horas', '#10B981') + opcion('horario', 'cal', 'Horario', '#0EA5E9') + '</div>'
      + '<div class="ob-pop" id="obPopMas" style="right:12px;bottom:84px">' + opcion('asignaciones', 'assign', 'Asignaciones', '#F59E0B') + opcion('historial', 'history', 'Historial', '#8B5CF6') + opcion('ajustes', 'settings', 'Ajustes', '#64748B') + '</div>'
      + '<div class="ob-pop" id="obPopFab" style="right:18px;bottom:170px">' + opcion('nueva', 'personAdd', 'Revisita o curso', '#2563EB') + opcion('asignaciones-nueva', 'assign', 'Asignación', '#D97706') + opcion('horas', 'timer', 'Registrar horas', '#059669') + '</div>'
      + '<div class="ob-capa" id="obNombre"><div class="ob-dlg"><h3>¿Cómo te llamamos?</h3><input id="obNombreIn" placeholder="Tu nombre" maxlength="30" autocomplete="off"><div class="ob-dlg-bt"><button type="button" data-acc="cerrarCapa">Ahora no</button><button type="button" data-acc="guardarNombre">Guardar</button></div></div></div>'
      + avisosPant();
    if (mantener) {
      var sc = raiz.querySelector('#obScroll'); if (sc) sc.scrollTop = y;
      var cr = raiz.querySelector('#obCarr'); if (cr) cr.scrollLeft = cx;
    }
    if (st.sobre && st.sobre.t === 'form') montarForm(st.sobre.p);
    var hb = raiz.querySelector('.ob-hola b'); if (hb) { hb.style.fontSize = ''; var fs = parseFloat(getComputedStyle(hb).fontSize); while (hb.scrollWidth > hb.clientWidth + 1 && fs > 17) { fs -= 1; hb.style.fontSize = fs + 'px'; } }
    if (!st.sobre && st.seccion === 'calendario') montarCal();
    if (!st.sobre && (st.seccion === 'horas' || st.seccion === 'horario')) montarH();
    else if (!st.sobre && st.seccion === 'asignaciones') montarA();
    else { var nv = raiz.querySelector('.ob-nav'); if (nv && st.seccion !== 'calendario') nv.classList.remove('oculta'); }
    var bq = raiz.querySelector('#obBusq');
    if (bq) bq.addEventListener('input', function () { st.busq = bq.value; var pos = bq.selectionStart; pintar(true); var n = raiz.querySelector('#obBusq'); n.focus(); n.setSelectionRange(pos, pos); });
    animarMeta();
    var carr = raiz.querySelector('#obCarr');
    if (carr) arrastreCarrusel(carr);
    if (carr) carr.addEventListener('scroll', function () {
      var n = Math.round(carr.scrollLeft / (carr.firstElementChild.offsetWidth + 12));
      if (n !== st.pagina) { st.pagina = n; raiz.querySelectorAll('.ob-puntos i').forEach(function (p, i) { p.classList.toggle('on', i === n); }); }
    }, { passive: true });
  }

  var movioCarr = false;
  function arrastreCarrusel(c) {
    var a = null;
    c.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse' || e.button !== 0) return; a = { x: e.clientX, y: e.clientY, l: c.scrollLeft, on: false, id: e.pointerId }; movioCarr = false; });
    window.addEventListener('pointermove', function (e) {
      if (!a || e.pointerId !== a.id) return;
      var dx = e.clientX - a.x, dy = e.clientY - a.y;
      if (!a.on) { if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(dy)) return; a.on = true; movioCarr = true; c.style.scrollSnapType = 'none'; c.style.scrollBehavior = 'auto'; try { c.setPointerCapture(e.pointerId); } catch (x) {} }
      c.scrollLeft = a.l - dx;
    });
    function soltar(e) {
      if (!a || e.pointerId !== a.id) return;
      var on = a.on, dx = e.clientX - a.x, paso = c.firstElementChild.offsetWidth + 12; a = null;
      if (!on) return;
      var n = Math.round(c.scrollLeft / paso);
      if (Math.abs(dx) > 40 && n === st.pagina) n += dx < 0 ? 1 : -1;
      n = Math.max(0, Math.min(c.children.length - 1, n));
      c.scrollTo({ left: n * paso, behavior: 'smooth' });
      setTimeout(function () { c.style.scrollSnapType = ''; }, 450);
    }
    window.addEventListener('pointerup', soltar);
    window.addEventListener('pointercancel', soltar);
  }

  function opcion(k, i, t, c) { return '<button type="button" class="ob-op" data-ir="' + k + '" style="--c:' + c + '"><span>' + ic(i) + '</span>' + t + '</button>'; }

  function listaAvisos() {
    var m = st.personas.filter(function (p) { return p.fecha === iso(dia(1)); })[0];
    var a = st.asignaciones.filter(function (x) { return x.fecha >= iso(hoy) && x.estado !== 'Completada'; }).sort(function (x, y) { return x.fecha.localeCompare(y.fecha); })[0];
    var it = [];
    if (m) it.push(['#F4511E', 'people', 'Mañana visitas a ' + m.nombre, m.hora + ' · ' + (m.tipo === 'estudio' ? 'Curso bíblico' : 'Revisita'), 'Hace 2 h', true]);
    if (a) { var f = deIso(a.fecha); it.push(['#2563EB', 'assign', 'Tienes asignación: ' + (a.titulo || PARTES[a.seccion]), may(DC[f.getDay()]) + ' ' + f.getDate() + ' ' + MC[f.getMonth()] + (a.hora ? ' · ' + a.hora : ' · Todo el día'), 'Hoy, 8:00 a. m.', true]); }
    it.push(['#16A34A', 'informe', 'No olvides enviar tu informe de ' + ML[(hoy.getMonth() + 11) % 12], 'Ya está listo: tus horas, cursos y revisitas', 'Día 1, 9:00 a. m.', false]);
    return it.map(function (x) { return '<div class="ob-aviso-it' + (x[5] && !st.avisosVistos ? ' nuevo' : '') + '"><span style="--c:' + x[0] + '">' + ic(x[1]) + '</span><div><b>' + esc(x[2]) + '</b><small>' + esc(x[3]) + '</small><em>' + x[4] + '</em></div></div>'; }).join('');
  }

  function animarMeta() {
    var p = raiz.querySelector('.ob-sube'); if (!p) return;
    var pct = +p.dataset.pct, puntos = raiz.querySelectorAll('.ob-yo-punto'), largo = p.getTotalLength(), t0 = null;
    function paso(t) {
      if (t0 === null) t0 = t;
      var k = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - k, 3), v = pct * e;
      p.style.strokeDashoffset = 1 - v;
      var q = p.getPointAtLength(largo * v);
      puntos.forEach(function (c) { c.setAttribute('cx', q.x); c.setAttribute('cy', q.y); });
      if (k < 1) requestAnimationFrame(paso);
    }
    requestAnimationFrame(paso);
  }

  function toast(t) {
    var e = pantalla.querySelector('.tf-toast'); if (!e) return;
    e.textContent = t; e.classList.add('ver'); clearTimeout(toast.t); toast.t = setTimeout(function () { e.classList.remove('ver'); }, 2600);
  }
  function cerrarPops() { raiz.querySelectorAll('.ob-pop.ver').forEach(function (p) { p.classList.remove('ver'); }); var v = raiz.querySelector('#obVelo'); if (v) v.classList.remove('ver'); var f = raiz.querySelector('.ob-fab'); if (f) f.classList.remove('ab'); }
  function abrirPop(id) { cerrarPops(); raiz.querySelector(id).classList.add('ver'); raiz.querySelector('#obVelo').classList.add('ver'); }
  function cerrarCapas() { raiz.querySelectorAll('.ob-capa.ver').forEach(function (c) { c.classList.remove('ver'); }); }

  function abrirSobre(o) { cerrarPops(); cerrarCapas(); st.sobre = o; pintar(false); }
  function nuevaPersona(fecha) { var p = JSON.parse(JSON.stringify(VACIA)); if (fecha) p.fecha = fecha; abrirSobre({ t: 'form', p: p, volver: null }); }

  function ir(k) {
    cerrarPops(); cerrarCapas();
    if (!k) return;
    if (k === 'nueva') { nuevaPersona(null); return; }
    if (k === 'informe') { ir('horas'); st.prec.msj = null; st.prec.dlg = { t: 'informe' }; pintar(true); try { history.replaceState(history.state, '', '#informe'); } catch (e) {} return; }
    if (k === 'asignaciones-nueva') { ir('asignaciones'); st.asg.v = 'nueva'; st.asg.pest = 'congregacion'; pintar(false); return; }
    if (k === 'calendario-semana') { st.cal.vista = 'semana'; st.cal.fecha = new Date(hoy); st.cal.celda = null; k = 'calendario'; }
    if (k.indexOf('personas-') === 0) { st.filtro = k.split('-')[1] === 'cursos' ? 'cursos' : 'revisitas'; k = 'personas'; }
    else if (k === 'personas' && st.seccion !== 'personas') { st.filtro = 'todos'; st.busq = ''; st.buscando = false; }
    st.sobre = null;
    if (k !== st.seccion) { st.avisosAb = false; st.prec.dlg = null; st.hor.ed = null; st.hor.pleno = false; st.hor.scrollIni = false; if (k === 'horas') st.prec.ym = primerDia(hoy); st.asg.v = 'lista'; st.asg.f = null; st.asg.dlg = null; }
    st.seccion = k;
    if (k === 'inicio') { st.sel = new Date(hoy); st.semana = inicioSemana(hoy); st.expandida = null; st.verMas = false; }
    try { history.replaceState(history.state, '', '#' + k); } catch (e) {}
    pintar(false);
  }

  raiz.addEventListener('click', function (e) {
    if (movioCarr) { movioCarr = false; e.stopPropagation(); e.preventDefault(); return; }
    if (!st.sobre && (st.seccion === 'horas' || st.seccion === 'horario') && clicH(e)) return;
    if (!st.sobre && st.seccion === 'asignaciones' && clicA(e)) return;
    if (e.target.classList.contains('ob-capa')) { cerrarCapas(); return; }
    if (e.target.id === 'obVelo') { cerrarPops(); return; }
    if (st.seccion === 'calendario' && !st.sobre) {
      var bc = e.target.closest('[data-cdia],[data-csem],[data-cmini],[data-cvista],[data-cfiltro],[data-cagregar],[data-cnueva],[data-ev],[data-casigcol],[data-casigborrar],[data-acc^="cal"]');
      if (bc && clicCal(e, bc)) return;
      if (!bc && clicGrid(e)) return;
    }
    var b = e.target.closest('[data-ir],[data-acc],[data-nav],[data-dia],[data-fila],[data-filtro],[data-pmas],[data-ficha]'); if (!b) return;
    if (b.dataset.filtro) { st.filtro = b.dataset.filtro; pintar(true); return; }
    if (b.dataset.pmas) { var id = +b.dataset.pmas, card = b.closest('.ob-pc'); st.expP = st.expP === id ? null : id; raiz.querySelectorAll('.ob-pc.ab').forEach(function (c) { if (c !== card) { c.classList.remove('ab'); c.querySelector('.ob-pc-mas').firstChild.textContent = 'Ver más'; } }); card.classList.toggle('ab', st.expP === id); b.firstChild.textContent = st.expP === id ? 'Ver menos' : 'Ver más'; return; }
    if (b.dataset.ficha) { abrirSobre({ t: 'ficha', id: +b.dataset.ficha }); return; }
    if (b.dataset.nav) {
      var n = b.dataset.nav;
      if (n === 'prec') abrirPop('#obPopPrec');
      else if (n === 'mas') abrirPop('#obPopMas');
      else ir(n);
      return;
    }
    if (b.dataset.ir) { ir(b.dataset.ir); return; }
    if (b.dataset.dia) { st.sel = deIso(b.dataset.dia); st.expandida = null; st.verMas = false; pintar(true); return; }
    if (b.dataset.fila) {
      var ev = eventosSemana(st.semana).filter(function (x) { return x.id === b.dataset.fila; })[0];
      if (ev && ev.persona) { st.expandida = st.expandida === ev.id ? null : ev.id; var f = b.closest('.ob-fila'); raiz.querySelectorAll('.ob-fila.ab').forEach(function (x) { if (x !== f) x.classList.remove('ab'); }); f.classList.toggle('ab', st.expandida === ev.id); }
      else ir('asignaciones');
      return;
    }
    var a = b.dataset.acc, per = b.dataset.p ? st.personas.filter(function (x) { return x.id === +b.dataset.p; })[0] : null;
    if (a === 'nombre') { var i = raiz.querySelector('#obNombreIn'); i.value = st.nombre; raiz.querySelector('#obNombre').classList.add('ver'); setTimeout(function () { i.focus(); }, 250); }
    else if (a === 'guardarNombre') { st.nombre = raiz.querySelector('#obNombreIn').value.trim(); cerrarCapas(); setTimeout(function () { pintar(true); }, 200); }
    else if (a === 'cerrarCapa') { cerrarCapas(); if (raiz.querySelector('#obAvisos') && !st.avisosVistos && b.closest('#obAvisos')) { st.avisosVistos = true; setTimeout(function () { pintar(true); }, 300); } }
    else if (a === 'avisosAb') { st.avisosAb = true; pintar(true); }
    else if (a === 'avisosCerrar') { st.avisosAb = false; pintar(true); }
    else if (a === 'mapa') toast('El mapa de tus personas llega pronto a la demo');
    else if (a === 'semAnt' || a === 'semSig') { st.semana.setDate(st.semana.getDate() + (a === 'semAnt' ? -7 : 7)); st.sel = new Date(st.semana); if (mismo(st.semana, inicioSemana(hoy))) st.sel = new Date(hoy); st.expandida = null; pintar(true); }
    else if (a === 'semHoy') { st.semana = inicioSemana(hoy); st.sel = new Date(hoy); pintar(true); }
    else if (a === 'vermas') { st.verMas = !st.verMas; pintar(true); }
    else if (a === 'fab') { var abierto = raiz.querySelector('#obPopFab').classList.contains('ver'); if (abierto) cerrarPops(); else { abrirPop('#obPopFab'); b.classList.add('ab'); } }
    else if (a === 'llamar' && per) toast('En la app se abre el marcador con ' + per.tel);
    else if (a === 'llegar' && per) toast('En la app se abre la ruta hasta la casa de ' + per.nombre.split(' ')[0]);
    else if (a === 'ficha' && per) abrirSobre({ t: 'ficha', id: per.id });
    else if (a === 'programar') nuevaPersona(iso(st.sel >= hoy ? st.sel : hoy));
    else if (a === 'lupa') { st.buscando = !st.buscando; if (!st.buscando) st.busq = ''; pintar(true); if (st.buscando) setTimeout(function () { var n = raiz.querySelector('#obBusq'); if (n) n.focus(); }, 200); }
    else if (a === 'limpiarBusq') { st.busq = ''; pintar(true); raiz.querySelector('#obBusq').focus(); }
    else if (a === 'escanear') toast('En la app escaneas el QR de otra persona para importar su ficha');
    else if (a === 'cerrarSobre') { var v = st.sobre && st.sobre.volver; abrirSobre(v || null); }
    else if (a === 'editar' && per) abrirSobre({ t: 'form', p: JSON.parse(JSON.stringify(per)), volver: { t: 'ficha', id: per.id } });
    else if (a === 'borrar') raiz.querySelector('#obBorrar').classList.add('ver');
    else if (a === 'borrarOk' && per) { st.personas = st.personas.filter(function (x) { return x.id !== per.id; }); delete st.visitas[per.id]; abrirSobre(null); toast(per.nombre.split(' ')[0] + ' fue eliminada de tus personas'); }
    else if (a === 'llamarConf') raiz.querySelector('#obLlamar').classList.add('ver');
    else if (a === 'whatsapp' && per) toast('En la app se abre el chat de WhatsApp con ' + per.nombre.split(' ')[0]);
    else if (a === 'compartir' && per) toast('En la app compartes la ficha de ' + per.nombre.split(' ')[0] + ' con un QR o por WhatsApp');
    else if (a === 'marcar') raiz.querySelector('#obMarcar').classList.add('ver');
    else if (a === 'marcarOk' && per) {
      var fv = raiz.querySelector('#obMarcarF').value || iso(hoy);
      if (fv > iso(hoy)) fv = iso(hoy);
      agregarVisita(per.id, fv, per.hora, per.pub);
      if (per.rep === 'semanal' && per.fecha && per.fecha <= fv) { var nf = deIso(per.fecha); while (iso(nf) <= fv) nf.setDate(nf.getDate() + 7); per.fecha = iso(nf); }
      abrirSobre(null); toast('Visita del ' + fechaLarga(fv).toLowerCase() + ' registrada');
    }
    else if (a === 'libreta' && per) abrirSobre({ t: 'libreta', id: per.id, volver: st.sobre });
    else if (a === 'libretaOk' && per) { per.nota = raiz.querySelector('#obLibTx').value.trim(); abrirSobre(st.sobre.volver); toast('Libreta guardada'); }
    else if (a === 'libretaVolver') abrirSobre(st.sobre.volver);
  });

  raiz.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.id === 'obNombreIn') raiz.querySelector('[data-acc="guardarNombre"]').click();
  });

  new MutationObserver(function () { pintar(true); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-tema'] });

  function valida(k) { return k === 'inicio' || INFO[k] || k === 'personas-revisitas' || k === 'personas-cursos' || k === 'calendario-semana' || k === 'informe' || k === 'asignaciones-nueva'; }
  var inicial = (location.hash || '').replace('#', '');
  if (valida(inicial)) ir(inicial); else pintar(false);
  window.addEventListener('hashchange', function () { var k = location.hash.replace('#', ''); if (valida(k)) ir(k); });
})();
