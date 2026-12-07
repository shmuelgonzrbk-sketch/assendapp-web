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
    return '<svg viewBox="0 0 52 52"><rect width="52" height="52" fill="var(--mb-suelo)"/><rect x="-4" y="30" width="22" height="26" rx="8" fill="var(--mb-parque)"/><rect x="34" y="4" width="15" height="12" rx="3" fill="var(--mb-manz)"/><rect x="4" y="4" width="13" height="14" rx="3" fill="var(--mb-manz)"/>'
      + '<path d="M-2 24C16 18 30 36 54 28" stroke="var(--mb-borde)" stroke-width="9.5" fill="none" stroke-linecap="round"/><path d="M-2 24C16 18 30 36 54 28" stroke="var(--mb-calle)" stroke-width="7.5" fill="none" stroke-linecap="round"/>'
      + '<path d="M26 -2C25 18 28 34 24 54" stroke="var(--mb-borde)" stroke-width="7.5" fill="none" stroke-linecap="round"/><path d="M26 -2C25 18 28 34 24 54" stroke="var(--mb-calle)" stroke-width="5.5" fill="none" stroke-linecap="round"/>'
      + '<path d="M14 44C20 38 26 32 31 24" stroke="var(--o-acento)" stroke-width="1.6" stroke-dasharray="2.5 2.5" fill="none" stroke-linecap="round"/>'
      + '<circle class="onda" cx="32" cy="22" r="9" fill="var(--o-r1)"/><g class="pin"><path d="M32 23.5c-3.6-4-5.6-6.6-5.6-9.2a5.6 5.6 0 0111.2 0c0 2.6-2 5.2-5.6 9.2z" fill="url(#obPin)"/><circle cx="32" cy="14.3" r="2.1" fill="#fff"/></g>'
      + '<defs><linearGradient id="obPin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--o-r1)"/><stop offset="1" stop-color="var(--o-r2)"/></linearGradient></defs></svg>';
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
        filas += '<div class="ob-lf' + (i === 0 ? ' p' : '') + '"><div class="ob-lf-eje"><i></i><u></u></div><div class="ob-lf-tx"><b>' + esc(x.titulo || PARTES[x.seccion]) + '</b><small>' + may(DC[f.getDay()]) + ' ' + f.getDate() + ' ' + MC[f.getMonth()] + ' · ' + cuando + ' · ' + x.hora + '</small></div></div>';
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
    var cab = '<div class="ob-cab"><button type="button" class="ob-yo" data-acc="nombre" aria-label="Mi perfil">' + ic(st.nombre ? 'person' : 'estrellas') + '</button>'
      + '<div class="ob-hola" data-acc="nombre">' + (st.nombre ? '<span>' + saludo() + ',</span><b>' + esc(st.nombre) + '</b>' : '<span>Hola,</span><b>' + saludo() + '</b>')
      + '<small>' + may(DL[hoy.getDay()]) + ' ' + hoy.getDate() + ' de ' + ML[hoy.getMonth()] + '</small></div>'
      + '<button type="button" class="ob-campana" data-acc="avisos" aria-label="Avisos">' + ic(st.avisosVistos ? 'bell' : 'bellOn') + (st.avisosVistos ? '' : '<i>2</i>') + '</button>'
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
      + (esActual ? '' : '<button type="button" class="hoy" data-acc="semHoy">Hoy</button>') + '</div></div><button type="button" class="ob-vertodo" data-ir="calendario">Ver todo' + ic('der') + '</button></div><div class="ob-tira">' + tira + '</div></div>';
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
    if (!delDia.length) lista = '<div class="ob-vacio">' + svgAgenda() + '<b>Nada programado</b><small>' + (mismo(st.sel, hoy) ? 'No tienes actividades hoy' : 'No hay actividades el ' + DL[st.sel.getDay()] + ' ' + st.sel.getDate()) + '</small><button type="button" class="ob-tbtn" data-ir="nueva">' + ic('mas') + 'Programar visita</button></div>';
    else {
      var vis = st.verMas ? delDia : delDia.slice(0, 2);
      lista = vis.map(filaActividad).join('');
      if (delDia.length > 2) lista += '<button type="button" class="ob-vermas' + (st.verMas ? ' ab' : '') + '" data-acc="vermas">' + (st.verMas ? 'Ver menos' : 'Ver más (+' + (delDia.length - 2) + ')') + ic('abajo') + '</button>';
    }
    var act = '<div class="ob-sec-cab"><div><h2 class="ob-h2">' + tit + '</h2></div>' + (delDia.length ? '<span class="ob-cnt">' + delDia.length + '</span>' : '') + '</div><div class="ob-card">' + lista + '</div>';
    return '<div class="ob-scroll tf-scroll" id="obScroll"><div class="ob-in ob-pantalla">' + cab + carr + semana + prox + act + '</div></div>'
      + '<button type="button" class="ob-fab" data-acc="fab" aria-label="Agregar">' + ic('mas') + '</button>';
  }

  var INFO = {
    personas: ['Personas', 'people', '#3B82F6', 'Tu lista de revisitas y cursos bíblicos, con búsqueda, filtros y la ficha de cada persona.', '/persona', 'Probar el formulario'],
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

  function pintar(mantener) {
    var y = mantener && raiz.querySelector('#obScroll') ? raiz.querySelector('#obScroll').scrollTop : 0;
    var cx = mantener && raiz.querySelector('#obCarr') ? raiz.querySelector('#obCarr').scrollLeft : 0;
    var act = navActiva();
    raiz.innerHTML = '<button type="button" class="ob-salir salir-full" aria-label="Salir">' + ic('cerrar') + '</button><div class="ob-vista">' + (st.seccion === 'inicio' ? vistaInicio() : vistaPronto(st.seccion)) + '</div>'
      + '<nav class="ob-nav">' + NAV.map(function (n) { return '<button type="button" data-nav="' + n[0] + '" class="' + (n[0] === act ? 'on' : '') + '" style="--c:' + n[2] + '" aria-label="' + n[0] + '"><span>' + ic(n[1]) + '</span></button>'; }).join('') + '</nav>'
      + '<div class="ob-velo" id="obVelo"></div>'
      + '<div class="ob-pop" id="obPopPrec" style="right:96px;bottom:84px;--org:bottom center">' + opcion('horas', 'schedule', 'Horas', '#10B981') + opcion('horario', 'cal', 'Horario', '#0EA5E9') + '</div>'
      + '<div class="ob-pop" id="obPopMas" style="right:12px;bottom:84px">' + opcion('asignaciones', 'assign', 'Asignaciones', '#F59E0B') + opcion('historial', 'history', 'Historial', '#8B5CF6') + opcion('ajustes', 'settings', 'Ajustes', '#64748B') + '</div>'
      + '<div class="ob-pop" id="obPopFab" style="right:18px;bottom:170px">' + opcion('nueva', 'personAdd', 'Revisita o curso', '#2563EB') + opcion('asignaciones', 'assign', 'Asignación', '#D97706') + opcion('horas', 'timer', 'Registrar horas', '#059669') + '</div>'
      + '<div class="ob-capa" id="obNombre"><div class="ob-dlg"><h3>¿Cómo te llamamos?</h3><input id="obNombreIn" placeholder="Tu nombre" maxlength="30" autocomplete="off"><div class="ob-dlg-bt"><button type="button" data-acc="cerrarCapa">Ahora no</button><button type="button" data-acc="guardarNombre">Guardar</button></div></div></div>'
      + '<div class="ob-capa abajo" id="obAvisos"><div class="ob-sheet"><span class="ob-asa"></span><div class="ob-sheet-cab"><b>Avisos</b><button type="button" data-acc="cerrarCapa">Listo</button></div><div class="ob-sheet-l">' + listaAvisos() + '</div></div></div>';
    if (mantener) {
      var sc = raiz.querySelector('#obScroll'); if (sc) sc.scrollTop = y;
      var cr = raiz.querySelector('#obCarr'); if (cr) cr.scrollLeft = cx;
    }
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
    var a = st.asignaciones.slice().sort(function (x, y) { return x.fecha.localeCompare(y.fecha); })[0];
    var it = [];
    if (m) it.push(['#F4511E', 'people', 'Mañana visitas a ' + m.nombre, m.hora + ' · ' + (m.tipo === 'estudio' ? 'Curso bíblico' : 'Revisita'), 'Hace 2 h', true]);
    if (a) { var f = deIso(a.fecha); it.push(['#2563EB', 'assign', 'Tienes asignación: ' + PARTES[a.seccion], may(DC[f.getDay()]) + ' ' + f.getDate() + ' ' + MC[f.getMonth()] + ' · ' + a.hora, 'Hoy, 8:00 a. m.', true]); }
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

  function ir(k) {
    cerrarPops(); cerrarCapas();
    if (!k) return;
    st.seccion = k;
    if (k === 'inicio') { st.sel = new Date(hoy); st.semana = inicioSemana(hoy); st.expandida = null; st.verMas = false; }
    try { history.replaceState(history.state, '', '#' + k); } catch (e) {}
    pintar(false);
  }

  raiz.addEventListener('click', function (e) {
    if (movioCarr) { movioCarr = false; e.stopPropagation(); e.preventDefault(); return; }
    if (e.target.classList.contains('ob-capa')) { cerrarCapas(); return; }
    if (e.target.id === 'obVelo') { cerrarPops(); return; }
    var b = e.target.closest('[data-ir],[data-acc],[data-nav],[data-dia],[data-fila]'); if (!b) return;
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
    else if (a === 'avisos') raiz.querySelector('#obAvisos').classList.add('ver');
    else if (a === 'mapa') toast('El mapa de tus personas llega pronto a la demo');
    else if (a === 'semAnt' || a === 'semSig') { st.semana.setDate(st.semana.getDate() + (a === 'semAnt' ? -7 : 7)); st.sel = new Date(st.semana); if (mismo(st.semana, inicioSemana(hoy))) st.sel = new Date(hoy); st.expandida = null; pintar(true); }
    else if (a === 'semHoy') { st.semana = inicioSemana(hoy); st.sel = new Date(hoy); pintar(true); }
    else if (a === 'vermas') { st.verMas = !st.verMas; pintar(true); }
    else if (a === 'fab') { var abierto = raiz.querySelector('#obPopFab').classList.contains('ver'); if (abierto) cerrarPops(); else { abrirPop('#obPopFab'); b.classList.add('ab'); } }
    else if (a === 'llamar' && per) toast('En la app se abre el marcador con ' + per.tel);
    else if (a === 'llegar' && per) toast('En la app se abre la ruta hasta la casa de ' + per.nombre.split(' ')[0]);
    else if (a === 'ficha' && per) toast('La ficha de ' + per.nombre.split(' ')[0] + ' llega pronto a la demo');
  });

  raiz.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.id === 'obNombreIn') raiz.querySelector('[data-acc="guardarNombre"]').click();
  });

  new MutationObserver(function () { pintar(true); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-tema'] });

  var inicial = (location.hash || '').replace('#', '');
  if (INFO[inicial] || inicial === 'inicio') st.seccion = inicial;
  pintar(false);
  window.addEventListener('hashchange', function () { var k = location.hash.replace('#', ''); if ((INFO[k] || k === 'inicio') && k !== st.seccion) ir(k); });
})();
