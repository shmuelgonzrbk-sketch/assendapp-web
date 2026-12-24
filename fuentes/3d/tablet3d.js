import * as THREE from '/vendor/three.module.min.js';
import { RoomEnvironment } from '/vendor/RoomEnvironment.js';

const raiz = document.querySelector('.t3');
if (raiz) iniciar(raiz);

function iniciar(raiz) {
  const lienzo = raiz.querySelector('.t3-lienzo');
  const respaldo = raiz.querySelector('.t3-respaldo');
  const videos = {
    claro: raiz.querySelector('video[data-tema-video="claro"]'),
    oscuro: raiz.querySelector('video[data-tema-video="oscuro"]')
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tema = () => document.documentElement.dataset.tema === 'oscuro' ? 'oscuro' : 'claro';

  let activo = tema();
  let visible = false;
  let listo = false;
  let fallo = false;
  let renderer, scene, camera, pantallaMat, grupo, sombraMesh, texturas = {};
  const BASE_YAW = -0.42, BASE_PITCH = 0.1, PITCH_MIN = -0.55, PITCH_MAX = 0.6;
  let yaw = BASE_YAW, pitch = BASE_PITCH, vYaw = 0, vPitch = 0;
  let arrastrando = false, entrada = null, ultimo = null, moviendo = false, cuadroNuevo = true;

  function aplicarPose(extra) {
    if (!grupo) return;
    const e = extra || { yaw: 0, pitch: 0, escala: 1, y: 0 };
    grupo.rotation.set(pitch + e.pitch, yaw + e.yaw, 0.02);
    grupo.scale.setScalar(e.escala);
    grupo.position.y = e.y;
    if (sombraMesh) {
      const giro = Math.abs(Math.cos(yaw + e.yaw));
      sombraMesh.scale.set(0.55 + 0.45 * giro, 1, 1);
      sombraMesh.material.opacity = (0.75 + 0.25 * giro) * e.escala;
    }
  }

  function cargarVideo(v) {
    if (!v.src && v.dataset.src) { v.src = v.dataset.src; v.load(); }
  }

  function reproducir() {
    const v = videos[activo];
    Object.entries(videos).forEach(([k, o]) => { if (k !== activo) o.pause(); });
    cargarVideo(v);
    if (visible && !reduce) v.play().catch(() => {});
    else v.pause();
  }

  function cambiarTema() {
    const nuevo = tema();
    if (nuevo === activo) return;
    const antes = videos[activo];
    const t = antes.currentTime || 0;
    antes.pause();
    activo = nuevo;
    const v = videos[activo];
    cargarVideo(v);
    const sincronizar = () => {
      try { if (v.duration) v.currentTime = Math.min(t, v.duration - 0.05); } catch (e) {}
    };
    if (v.readyState >= 1) sincronizar(); else v.addEventListener('loadedmetadata', sincronizar, { once: true });
    if (pantallaMat) { pantallaMat.map = texturas[activo]; pantallaMat.needsUpdate = true; }
    if (fallo) mostrarRespaldo();
    reproducir();
    pintar();
  }

  function mostrarRespaldo() {
    fallo = true;
    raiz.classList.add('t3-sin-3d');
    Object.values(videos).forEach(v => v.classList.toggle('t3-activo', v === videos[activo]));
    if (lienzo) lienzo.remove();
  }

  function rectRedondeado(w, h, r) {
    const s = new THREE.Shape();
    const x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y);
    s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r);
    s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h);
    s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r);
    s.quadraticCurveTo(x, y, x + r, y);
    return s;
  }

  function uvPlanas(geo, w, h) {
    const p = geo.attributes.position, uv = new Float32Array(p.count * 2);
    for (let i = 0; i < p.count; i++) {
      uv[i * 2] = p.getX(i) / w + 0.5;
      uv[i * 2 + 1] = p.getY(i) / h + 0.5;
    }
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    return geo;
  }

  function texturaSombra() {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d');
    const r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    r.addColorStop(0, 'rgba(10,20,50,0.55)');
    r.addColorStop(0.45, 'rgba(10,20,50,0.22)');
    r.addColorStop(1, 'rgba(10,20,50,0)');
    g.fillStyle = r;
    g.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c);
    return t;
  }

  function texturaVideo(v) {
    const t = new THREE.VideoTexture(v);
    if ('colorSpace' in t) t.colorSpace = THREE.SRGBColorSpace; else t.encoding = THREE.sRGBEncoding;
    const mip = renderer.capabilities.isWebGL2;
    t.minFilter = mip ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter;
    t.magFilter = THREE.LinearFilter;
    t.generateMipmaps = mip;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return t;
  }

  function construir() {
    try {
      renderer = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (e) { mostrarRespaldo(); return; }
    renderer.setPixelRatio(Math.min(Math.max(devicePixelRatio || 1, 1.5), 2.5));
    if ('outputColorSpace' in renderer) renderer.outputColorSpace = THREE.SRGBColorSpace; else renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    camera = new THREE.PerspectiveCamera(24, 1, 0.1, 50);

    const luz = new THREE.DirectionalLight(0xffffff, 1.1);
    luz.position.set(-3, 4, 5);
    scene.add(luz);
    scene.add(new THREE.AmbientLight(0xffffff, 0.25));

    const anchoP = 2.56, altoP = 1.6, marco = 0.075;
    const W = anchoP + marco * 2, H = altoP + marco * 2, R = 0.16, prof = 0.048, bisel = 0.014;

    grupo = new THREE.Group();

    const cuerpoGeo = new THREE.ExtrudeGeometry(rectRedondeado(W - bisel * 2, H - bisel * 2, R - bisel), {
      depth: prof, bevelEnabled: true, bevelThickness: bisel, bevelSize: bisel, bevelSegments: 6, curveSegments: 40
    });
    cuerpoGeo.translate(0, 0, -prof - bisel);
    const atras = -(prof + bisel * 2);
    const metal = new THREE.MeshPhysicalMaterial({
      color: 0x8d939e, metalness: 1, roughness: 0.3, clearcoat: 0.4, clearcoatRoughness: 0.25, envMapIntensity: 1.15
    });
    grupo.add(new THREE.Mesh(cuerpoGeo, metal));

    const vidrioGeo = new THREE.ShapeGeometry(rectRedondeado(W - 0.012, H - 0.012, R - 0.006), 40);
    const vidrio = new THREE.Mesh(vidrioGeo, new THREE.MeshPhysicalMaterial({
      color: 0x07080b, metalness: 0, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 0.9
    }));
    vidrio.position.z = 0.0006;
    grupo.add(vidrio);

    texturas.claro = texturaVideo(videos.claro);
    texturas.oscuro = texturaVideo(videos.oscuro);
    const pantallaGeo = uvPlanas(new THREE.ShapeGeometry(rectRedondeado(anchoP, altoP, 0.05), 24), anchoP, altoP);
    pantallaMat = new THREE.MeshBasicMaterial({ map: texturas[activo], toneMapped: false });
    const pantalla = new THREE.Mesh(pantallaGeo, pantallaMat);
    pantalla.position.z = 0.0013;
    grupo.add(pantalla);

    const reflejo = new THREE.Mesh(
      new THREE.ShapeGeometry(rectRedondeado(anchoP, altoP, 0.05), 24),
      new THREE.MeshPhysicalMaterial({ color: 0x000000, metalness: 1, roughness: 0.06, transparent: true, opacity: 0.1, envMapIntensity: 1.4, depthWrite: false })
    );
    reflejo.position.z = 0.002;
    grupo.add(reflejo);

    const camara = new THREE.Group();
    const lente = new THREE.Mesh(new THREE.CircleGeometry(0.014, 32), new THREE.MeshPhysicalMaterial({ color: 0x0d1320, roughness: 0.1, clearcoat: 1 }));
    const aro = new THREE.Mesh(new THREE.RingGeometry(0.014, 0.019, 32), new THREE.MeshStandardMaterial({ color: 0x1a1d24, roughness: 0.5 }));
    const brillo = new THREE.Mesh(new THREE.CircleGeometry(0.004, 16), new THREE.MeshBasicMaterial({ color: 0x3a5bb0, transparent: true, opacity: 0.8 }));
    brillo.position.set(0.004, 0.004, 0.0003);
    camara.add(aro, lente, brillo);
    camara.position.set(0, H / 2 - marco / 2, 0.0017);
    grupo.add(camara);

    const botonMat = new THREE.MeshPhysicalMaterial({ color: 0x80868f, metalness: 1, roughness: 0.35 });
    [[W / 2 - 0.42, 0.13], [W / 2 - 0.62, 0.13], [-W / 2 + 0.34, 0.18]].forEach(([x, largo]) => {
      const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.009, largo, 6, 12), botonMat);
      b.rotation.z = Math.PI / 2;
      b.position.set(x, H / 2 + 0.002, atras / 2);
      grupo.add(b);
    });

    const modulo = new THREE.Group();
    const moduloGeo = new THREE.ExtrudeGeometry(rectRedondeado(0.34, 0.34, 0.09), { depth: 0.006, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.003, bevelSegments: 3, curveSegments: 24 });
    modulo.add(new THREE.Mesh(moduloGeo, new THREE.MeshPhysicalMaterial({ color: 0x5d636d, metalness: 1, roughness: 0.22, clearcoat: 0.6 })));
    const lenteMat = new THREE.MeshPhysicalMaterial({ color: 0x05070c, roughness: 0.05, clearcoat: 1, metalness: 0.2 });
    const aroMat = new THREE.MeshPhysicalMaterial({ color: 0x2b2f36, metalness: 1, roughness: 0.3 });
    [[-0.075, 0.075], [0.075, -0.075]].forEach(([lx, ly]) => {
      const a = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.008, 40), aroMat);
      a.rotation.x = Math.PI / 2;
      a.position.set(lx, ly, 0.012);
      const l = new THREE.Mesh(new THREE.CircleGeometry(0.044, 40), lenteMat);
      l.position.set(lx, ly, 0.0165);
      modulo.add(a, l);
    });
    const flash = new THREE.Mesh(new THREE.CircleGeometry(0.018, 24), new THREE.MeshPhysicalMaterial({ color: 0xf2efe6, roughness: 0.4 }));
    flash.position.set(0.085, 0.085, 0.0105);
    modulo.add(flash);
    modulo.rotation.y = Math.PI;
    modulo.position.set(W / 2 - 0.3, H / 2 - 0.3, atras);
    grupo.add(modulo);

    const logoCanvas = document.createElement('canvas');
    logoCanvas.width = 512; logoCanvas.height = 160;
    const lg = logoCanvas.getContext('2d');
    lg.fillStyle = 'rgba(235,238,245,0.55)';
    lg.font = '600 96px "Space Grotesk", "Manrope", system-ui, sans-serif';
    lg.textAlign = 'center'; lg.textBaseline = 'middle';
    lg.fillText('Orby', 256, 84);
    const logoTex = new THREE.CanvasTexture(logoCanvas);
    if ('colorSpace' in logoTex) logoTex.colorSpace = THREE.SRGBColorSpace;
    const logo = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.194), new THREE.MeshBasicMaterial({ map: logoTex, transparent: true, depthWrite: false }));
    logo.rotation.y = Math.PI;
    logo.position.set(0, 0, atras - 0.0008);
    grupo.add(logo);

    grupo.rotation.order = 'YXZ';
    aplicarPose();
    scene.add(grupo);

    const sombra = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.8), new THREE.MeshBasicMaterial({ map: texturaSombra(), transparent: true, depthWrite: false, toneMapped: false }));
    sombra.rotation.x = -Math.PI / 2;
    sombra.position.set(0.12, -1.0, -0.1);
    scene.add(sombra);
    sombraMesh = sombra;

    listo = true;
    ajustar();
    new ResizeObserver(ajustar).observe(raiz);
    lienzo.addEventListener('webglcontextlost', e => { e.preventDefault(); mostrarRespaldo(); });
    raiz.classList.add('t3-listo');
    activarArrastre();
    if (!reduce) entrada = performance.now();
  }

  function ajustar() {
    if (!listo) return;
    const w = lienzo.clientWidth, h = lienzo.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const ancho = 3.1, alto = 2.4;
    const distV = (alto / 2) / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const distH = (ancho / 2) / (Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect);
    const d = Math.max(distV, distH);
    camera.position.set(0, 0.35, d);
    camera.lookAt(0, -0.14, 0);
    camera.updateProjectionMatrix();
    pintar();
  }

  let pendiente = false;
  function pintar() {
    if (!listo || fallo) return;
    cuadroNuevo = true;
    if (!pendiente) { pendiente = true; requestAnimationFrame(cuadro); }
  }

  function pedirFrameVideo() {
    const v = videos[activo];
    if (v.requestVideoFrameCallback && !v._t3Pedido) {
      v._t3Pedido = true;
      v.requestVideoFrameCallback(() => { v._t3Pedido = false; if (v === videos[activo] && visible) { cuadroNuevo = true; pintar(); pedirFrameVideo(); } });
    }
  }

  function cuadro(ahora) {
    pendiente = false;
    if (!listo || fallo) return;
    let sigue = false;
    let extra = null;
    if (entrada) {
      const t = Math.min(1, (ahora - entrada) / 1300);
      const k = 1 - Math.pow(1 - t, 3);
      extra = { yaw: -1.1 * (1 - k), pitch: 0.28 * (1 - k), escala: 0.9 + 0.1 * k, y: -0.18 * (1 - k) };
      if (t < 1) sigue = true; else entrada = null;
    }
    if (!arrastrando && (Math.abs(vYaw) > 0.0002 || Math.abs(vPitch) > 0.0002)) {
      yaw += vYaw; pitch += vPitch;
      vYaw *= 0.94; vPitch *= 0.9;
      sigue = true;
    }
    if (!arrastrando) {
      if (pitch > PITCH_MAX) { pitch += (PITCH_MAX - pitch) * 0.18; vPitch *= 0.5; sigue = true; }
      if (pitch < PITCH_MIN) { pitch += (PITCH_MIN - pitch) * 0.18; vPitch *= 0.5; sigue = true; }
    }
    aplicarPose(extra);
    renderer.render(scene, camera);
    cuadroNuevo = false;
    const v = videos[activo];
    if (sigue || arrastrando) { pendiente = true; requestAnimationFrame(cuadro); }
    else if (visible && !v.paused && !v.requestVideoFrameCallback) { pendiente = true; requestAnimationFrame(cuadro); }
  }

  function bucle() { pedirFrameVideo(); pintar(); }

  function suavizarLimite(p) {
    if (p > PITCH_MAX) return PITCH_MAX + (p - PITCH_MAX) * 0.35;
    if (p < PITCH_MIN) return PITCH_MIN + (p - PITCH_MIN) * 0.35;
    return p;
  }

  function activarArrastre() {
    if (!lienzo) return;
    lienzo.addEventListener('pointerdown', e => {
      if (!listo || fallo || (e.pointerType === 'mouse' && e.button !== 0)) return;
      arrastrando = true; entrada = null; vYaw = 0; vPitch = 0;
      ultimo = { x: e.clientX, y: e.clientY, t: performance.now() };
      lienzo.setPointerCapture(e.pointerId);
      raiz.classList.add('t3-agarrando');
      pintar();
    });
    lienzo.addEventListener('pointermove', e => {
      if (!arrastrando) return;
      const ancho = lienzo.clientWidth || 800;
      const dx = e.clientX - ultimo.x, dy = e.clientY - ultimo.y;
      const ahora = performance.now(), dt = Math.max(8, ahora - ultimo.t);
      const dYaw = dx / ancho * Math.PI * 1.6;
      const dPitch = dy / ancho * Math.PI * 1.1;
      yaw += dYaw;
      const crudo = pitch + dPitch;
      pitch = suavizarLimite(crudo);
      vYaw = vYaw * 0.4 + (dYaw / dt) * 16.7 * 0.6;
      vPitch = vPitch * 0.4 + (dPitch / dt) * 16.7 * 0.6;
      ultimo = { x: e.clientX, y: e.clientY, t: ahora };
      pintar();
    });
    const soltar = e => {
      if (!arrastrando) return;
      arrastrando = false;
      raiz.classList.remove('t3-agarrando');
      if (performance.now() - ultimo.t > 90) { vYaw = 0; vPitch = 0; }
      vYaw = Math.max(-0.12, Math.min(0.12, vYaw));
      vPitch = Math.max(-0.06, Math.min(0.06, vPitch));
      try { lienzo.releasePointerCapture(e.pointerId); } catch (x) {}
      pintar();
    };
    lienzo.addEventListener('pointerup', soltar);
    lienzo.addEventListener('pointercancel', soltar);
    lienzo.addEventListener('lostpointercapture', soltar);
    lienzo.addEventListener('dblclick', () => {
      const desde = { yaw, pitch }, inicio = performance.now();
      const destinoYaw = BASE_YAW + Math.round((yaw - BASE_YAW) / (Math.PI * 2)) * Math.PI * 2;
      vYaw = 0; vPitch = 0;
      const paso = ahora => {
        const t = Math.min(1, (ahora - inicio) / 700), k = 1 - Math.pow(1 - t, 3);
        yaw = desde.yaw + (destinoYaw - desde.yaw) * k;
        pitch = desde.pitch + (BASE_PITCH - desde.pitch) * k;
        pintar();
        if (t < 1) requestAnimationFrame(paso);
      };
      requestAnimationFrame(paso);
    });
    raiz.addEventListener('keydown', e => {
      const m = { ArrowLeft: [-0.05, 0], ArrowRight: [0.05, 0], ArrowUp: [0, -0.03], ArrowDown: [0, 0.03] }[e.key];
      if (!m) return;
      e.preventDefault();
      vYaw = m[0]; vPitch = m[1];
      pintar();
    });
  }

  Object.values(videos).forEach(v => {
    v.addEventListener('playing', () => { if (v === videos[activo]) bucle(); });
    v.addEventListener('loadeddata', () => { if (v === videos[activo]) pintar(); });
  });

  new MutationObserver(cambiarTema).observe(document.documentElement, { attributes: true, attributeFilter: ['data-tema'] });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) Object.values(videos).forEach(v => v.pause());
    else reproducir();
  });

  const conWebGL = (() => {
    try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; }
  })();
  if (!conWebGL || !lienzo) mostrarRespaldo();

  const observar = new IntersectionObserver(es => es.forEach(e => {
    visible = e.isIntersecting;
    if (visible && !listo && !fallo) construir();
    reproducir();
    if (visible) bucle();
  }), { rootMargin: '200px 0px', threshold: 0.01 });
  observar.observe(raiz);
  if (respaldo) respaldo.setAttribute('aria-hidden', 'true');
}
