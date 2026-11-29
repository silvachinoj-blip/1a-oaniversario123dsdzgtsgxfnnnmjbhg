/* =========================================================
   PERSONALIZACIÓN RÁPIDA
   Cambia aquí los textos, las fotografías y la canción.
   Todo lo demás (animaciones, moto, carta) funciona solo.
   ========================================================= */
const CONFIG = {
  // Portada
  coverTitle: "Feliz primer aniversario,\nmi amor",
  coverSubtitle: "Un año contigo, miles de recuerdos y toda una vida por delante",
  coverNote: "Desde que llegaste a mi vida, mi camino tiene un destino favorito: tú.",

  // Bienvenida: corazón que se toca varias veces → contador de 12 meses → "1 año contigo".
  // enabled: false la desactiva · heartTaps: toques para abrir el corazón
  intro: {
    enabled: true,
    heartTaps: 7,
    // FECHA ÚNICA DEL ANIVERSARIO: la usan la bienvenida, el candado de la carta final y la cuenta regresiva (regalos.js).
    anniversaryDate: "2026-12-02", // ese día, a la hora de abajo, se abre la carta final y el corazón de 7 toques vuelve a salir una vez
    anniversaryTime: "19:00",      // 24 h: 19:00 = 7:00 pm
    utcOffset: -360,               // -360 = hora de México (UTC-6) esté donde esté su celular · null = hora del celular
    skipOnReturn: true, // true: las visitas siguientes (ya pasado el aniversario) se saltan la bienvenida (usa ?intro=1 para verla otra vez)
    // true: ANTES del aniversario la página es SOLO la cuenta regresiva con los regalos de cada día (sin X, sin "Siguiente", sin saltar días).
    // El día del aniversario, a la hora indicada, se desbloquea el regalo final: al abrirlo sale el corazón de 7 toques
    // y, después, todo lo demás (12 meses, canción, fotos, rosas, moto y carta).
    lockUntilAnniversary: true,
    captions: [
      "donde todo empezó", "tu sonrisa se quedó", "cada día más cerca", "aprendimos a confiar",
      "risas que no se olvidan", "ya vamos a la mitad", "recuerdos que se acumulan", "abrazos que quiero repetir",
      "cómplices en todo", "sueños compartidos", "ya casi un año", "¡12 MESES JUNTOS!"
    ],
    yearMessage: "365 días, 12 meses y una historia que quiero seguir escribiendo contigo"
  },

  // Motocicleta: si existe este archivo (PNG con fondo transparente, moto de lado mirando a la derecha),
  // se usa en TODOS los lugares donde aparece la moto. Si no existe, se muestra la moto dibujada.
  bikeImage: "", // pon "moto.png" solo cuando el archivo exista junto a index.html (si no, se pide en vano y da error 404)

  // Sonidos de efectos (tarjetas, corazones, motor). Son opcionales: el botón de arriba a la derecha los apaga.
  sfx: true,

  // Pantalla 2 · Nuestra canción. src puede ser un MP3 o un MP4 (suena su audio).
  // cover: la foto de portada (guárdala junto a index.html). title y artist: lo que aparece en el reproductor.
  songPlayer: {
    src: "nuestra-cancion.mp3",
    cover: "portada-cancion.jpg",
    title: "Ya borracho",
    artist: "Herencia de Grandes"
  },
  songDedication: "Hay canciones que se escuchan y otras que se sienten. Esta canción siempre me recordará a nosotros, a nuestros momentos, a nuestras risas y a todo lo bonito que hemos vivido juntos.",
  songQuote: "Si pudiera ponerle sonido a nuestro amor, seguramente sería esta canción.",
  songSignature: "Con todo mi amor ♡",

  // Pantalla 3 · 12 meses, 12 razones. name: el nombre que aparece junto a "Mes N" (cámbialo si vuestro mes 1 no es enero).
  // icon: heart | rose | helmet | wheel | flag | key · anim: animación de la tarjeta · fx: hearts | petals | sparks
  months: [
    { name: "Enero",      icon: "heart",  anim: "flip",   fx: "hearts", text: "Gracias por llegar a mi vida." },
    { name: "Febrero",    icon: "rose",   anim: "zoom",   fx: "petals", text: "Gracias por cada sonrisa que me regalas." },
    { name: "Marzo",      icon: "helmet", anim: "drop",   fx: "sparks", text: "Porque contigo los días son más bonitos." },
    { name: "Abril",      icon: "key",    anim: "spin",   fx: "hearts", text: "Porque me haces sentir amada." },
    { name: "Mayo",       icon: "flag",   anim: "left",   fx: "petals", text: "Por cada abrazo que quisiera repetir." },
    { name: "Junio",      icon: "wheel",  anim: "right",  fx: "sparks", text: "Porque eres mi persona favorita." },
    { name: "Julio",      icon: "heart",  anim: "rise",   fx: "hearts", text: "Por cada momento que hemos compartido." },
    { name: "Agosto",     icon: "rose",   anim: "swing",  fx: "petals", text: "Porque contigo puedo ser yo misma." },
    { name: "Septiembre", icon: "helmet", anim: "blur",   fx: "sparks", text: "Por tu forma tan bonita de quererme." },
    { name: "Octubre",    icon: "key",    anim: "pop",    fx: "hearts", text: "Porque te elegiría una y mil veces." },
    { name: "Noviembre",  icon: "flag",   anim: "tilt",   fx: "petals", text: "Por todo lo que hemos construido." },
    { name: "Diciembre",  icon: "heart",  anim: "unfold", fx: "sparks", text: "Porque quiero seguir celebrando muchos años contigo." }
  ],
  monthsFinale: "Doce razones… y me quedan infinitas. ♥",

  // Pantalla 4 · Galería (hasta 8 fotos). src: foto grande (al ampliar) · thumb: versión pequeña (carga rápida en el celular) ·
  // caption: texto bajo la foto · dedication: lo que se lee al ampliarla. Para cambiarlas, reemplaza los archivos foto-N.jpg y mini-N.jpg.
  photos: [
    { src: "foto-1.jpg", thumb: "mini-1.jpg", alt: "Nosotros sonriendo en un jardín", caption: "Cómplices de siempre", dedication: "Contigo hasta los días más normales se vuelven mis favoritos." },
    { src: "foto-2.jpg", thumb: "mini-2.jpg", alt: "Nosotros juntos de noche", caption: "Contigo hasta de noche", dedication: "Mi lugar favorito es cualquier rincón donde estés tú." },
    { src: "foto-3.jpg", thumb: "mini-3.jpg", alt: "Un día muy especial, con flores", caption: "Mi día especial", dedication: "Estuviste a mi lado en uno de mis días más importantes, y eso lo hizo todavía más bonito." },
    { src: "foto-4.jpg", thumb: "mini-4.jpg", alt: "Nosotros arriba de un cerro", caption: "Nuestro rinconcito", dedication: "Lejos de todo y cerquita de ti. Así me gusta la vida." },
    { src: "foto-5.jpg", thumb: "mini-5.jpg", alt: "Caminando de la mano por la calle", caption: "De la mano, siempre", dedication: "Cualquier camino es mejor si lo recorro de la mano contigo." },
    { src: "foto-6.jpg", thumb: "mini-6.jpg", alt: "Un primer plano de nuestras miradas", caption: "Tu mirada", dedication: "Me pierdo en tu mirada y no tengo ganas de encontrar la salida." },
    { src: "foto-7.jpg", thumb: "mini-7.jpg", alt: "Un selfie juntos frente a un muro", caption: "Mi persona favorita", dedication: "Un año y todavía no me canso de elegirte." },
    { src: "foto-8.jpg", thumb: "mini-8.jpg", alt: "Dos niños pequeños tomados de la mano", caption: "Desde pequeñitos", dedication: "Qué bonito imaginar que nuestro cariño ya venía caminando desde entonces." }
  ],

  // Pantalla 5 · mensajes laterales (están también en el HTML; si los cambias aquí, se aplican en orden: 3 izquierda, 3 derecha)
  flowerMessages: [
    "Si volviera a recorrer el camino, volvería a elegirte.",
    "Entre millones de personas, mi corazón encontró su lugar contigo.",
    "No necesito que todos mis días sean perfectos, solamente quiero que estés en ellos.",
    "Un año contigo y todavía me pongo feliz cuando veo tu nombre aparecer en mi pantalla.",
    "Mi lugar favorito siempre será donde estés tú.",
    "Gracias por quedarte en los días fáciles y, sobre todo, en los difíciles."
  ],
  // Poema (cada elemento es una estrofa; los saltos de línea \n se respetan). Se escribe letra por letra.
  poemTitle: "Doce meses",
  poem: [
    "Doce meses y todavía me tiembla el pecho\ncomo el primer día que te vi llegar.\nNo supe en qué momento fue, pero de pronto\nmi camino entero aprendió tu nombre.",
    "Guardo tus risas como se guarda un mapa,\ntus abrazos, como se guarda el hogar;\nguardo los días que fueron pura luz\ny también los que costó atravesar.",
    "Porque no todo fue carretera recta:\nhubo curvas, lluvia y miedo a derrapar,\npero cada vez que el mundo se torcía\nelegimos quedarnos, y eso fue ganar.",
    "Aprendí contigo que la confianza\nse construye despacio, como un piso firme;\nque querer no es solo el vértigo del inicio,\nes quedarse cuando es fácil y cuando no lo es.",
    "Y todavía nos faltan tantos sueños:\nmil viajes, una casa, tus manos entre las mías,\namaneceres largos y carreteras nuevas…\nmi vida entera, si tú quieres, que sea tuya.",
    "Por eso hoy, en nuestro primer aniversario,\nno te prometo un camino sin tormentas:\nte prometo mi mano, mi risa y mi calma,\ny volver a elegirte cada día."
  ],

  // Pantalla 6 · Enciende nuestro amor
  rideQuote: "Hay motores que hacen ruido y personas que hacen latir el corazón. Tú haces ambas cosas en el mío.",
  rideFinale: "Mi destino favorito no es un lugar, eres tú. Y si pudiera elegir nuevamente el camino, volvería a recorrerlo contigo.",
  rideDays: 365, // el número que sube en el tablero mientras aceleras

  // Pantalla 7 · Carta final. Cada elemento de letterParagraphs es un párrafo que se escribe letra por letra.
  finalTitle: "Para el amor de mi vida",
  letterGreeting: "Mi amor:",
  letterParagraphs: [
    "Hoy 2 de diciembre hace un año comenzamos esta hermosa historia de amor en donde solo tú y yo hemos sido testigos del gran AMOR que nos tenemos. Te amo como no te imaginas, eres todo lo que quiero en esta vida, eres mi personita favorita y por quién me muero de amor. Quiero estar contigo toda la vida, seguir conociéndote, apoyándote, crecer a tu lado, amándote y demostrarte que no quiero a nadie más que no seas tú, mi niño hermoso.",
    "Quiero que sepas que estoy cada día más enamorada de ti: en cada día, momento, risa, beso, abrazo, o el simple hecho de saber que te tengo a mi lado me haces la mujer más feliz de este planeta. Amo todo de tiii: tus hermosos ojos cafecitos que me enamoraron tan perdidamente, tu pelo, tu sonrisa hermosa que cada vez que sonríes ilumina mi mundo, tus manos que cada que me abrazan siento paz en mi alma, tus labios que cada que me besan son lo más dulce que he probado, tu pancita hermosa, todo todo todo de ti me encanta, me encantas TÚ, chiquito hermoso. Te amo con mi alma, amo cada versión tuya, desde la feliz hasta la enojada. Te amo cuando estamos felices, te amo cuando estamos tristes, te amo cuando no nos entendemos, te amo cuando estamos enojados, te amo y siempre te voy a amar, no importa nuestra situación: eres el hombre de mi vida, con quién yo quiero estar por siempre.",
    "Este año que pasamos juntos han sido los mejores días de mi vida, todo a tu lado es hermoso, y no solo este, sino todos los que vienen, todo lo que nos falta por vivir juntos y mucho más. Le pido a Dios que siempre te cuide y te lleve con bien a todos lados. Él sabe lo mucho que yo te amoo, es por eso que en Él pongo nuestra relación, para que nos una y nos lleve por el camino indicado. Cabe decirte que siempre estaré contigo en todo momento, sea bueno o malo, nunca te dejaré solito, porque para eso me tienes a mí, para apoyarte. Estoy muy orgullosa del hombre que eres y de la gran paciencia que me tienes, mi niño. Gracias también por cada detalle, cada salida, cada antojo, cada capricho, cada regalo, lo valoro muchísimo, amor mío. Gracias por hacerme feliz, gracias por estar conmigo y gracias por quedarte a mi lado."
  ],
  letterClosing: "Es tanto lo que siento por ti que las palabras no me alcanzan, pero nunca olvides que TE AMO con toda mi alma, mi ser y corazón. Te amo, te amo, te amooo...",
  letterSignature: "Con amor, tu cachetona ❤️",
  letterFootnote: "Gracias por este primer año. Lo mejor de mí empieza donde empiezas tú. ♥"
};

/* =========================================================
   UTILIDADES
   ========================================================= */
const $ = id => document.getElementById(id);
const sleep = ms => new Promise(resolve => window.setTimeout(resolve, ms));
const REDUCE = matchMedia("(prefers-reduced-motion: reduce)").matches;
const SMALL = () => innerWidth < 680;
const LOW = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4; // celulares modestos: menos partículas
const rand = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const buzz = pattern => { try { navigator.vibrate && navigator.vibrate(pattern); } catch (_) {} };
const PREV = window.PREVIEW || { skipIntro: false, slide: 0 };
const nowMs = () => Date.now() + (PREV.offset || 0);

function setText(id, value) {
  const element = $(id);
  if (element && typeof value === "string") element.textContent = value;
}

/* =========================================================
   SONIDOS (sintetizados con Web Audio: no necesitan archivos)
   Solo suenan después de que la persona toca algo, y se pueden apagar.
   ========================================================= */
const SFX = (() => {
  let ctx = null, master = null, on = CONFIG.sfx !== false, engine = null;
  function ready() {
    if (!on) return false;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      try { ctx = new AC(); master = ctx.createGain(); master.gain.value = .55; master.connect(ctx.destination); } catch (_) { ctx = null; return false; }
    }
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    return true;
  }
  function tone(freq, dur, type, vol, at, to) {
    if (!ready()) return;
    const t = ctx.currentTime + (at || 0), o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || "sine"; o.frequency.setValueAtTime(freq, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol || .2, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + .05);
  }
  function noise(dur, vol, freq, at, kind) {
    if (!ready()) return;
    const t = ctx.currentTime + (at || 0), len = Math.max(1, Math.floor(ctx.sampleRate * dur)), buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = buf; f.type = kind || "lowpass"; f.frequency.value = freq || 1200;
    g.gain.setValueAtTime(vol || .2, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + dur + .02);
  }
  const SCALE = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.5];
  function engineOn() {
    if (!ready() || engine) return;
    const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), lfo = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(), lg = ctx.createGain();
    o1.type = "sawtooth"; o2.type = "square"; lfo.type = "square";
    o1.frequency.value = 52; o2.frequency.value = 104.8; lfo.frequency.value = 12;
    f.type = "lowpass"; f.frequency.value = 460; f.Q.value = 2;
    g.gain.value = 0; lg.gain.value = .05;
    o1.connect(f); o2.connect(f); f.connect(g); g.connect(master); lfo.connect(lg); lg.connect(g.gain);
    o1.start(); o2.start(); lfo.start();
    engine = { o1, o2, lfo, f, g, lg };
    g.gain.setTargetAtTime(.1, ctx.currentTime, .15);
  }
  return {
    get enabled() { return on; },
    set(v) { on = !!v; if (!on) this.engineOff(); },
    tap(p) { tone(300 + (p || 0) * 520, .22, "triangle", .2); tone(150 + (p || 0) * 260, .3, "sine", .18); },
    tick(i) { tone(SCALE[(i || 0) % SCALE.length], .45, "sine", .16); tone(SCALE[(i || 0) % SCALE.length] * 2, .25, "triangle", .06, .02); },
    pop() { tone(700, .12, "sine", .14, 0, 1200); },
    chime() { [880, 1108.7, 1318.5].forEach((f, i) => tone(f, .55, "sine", .13, i * .09)); },
    open() { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, .6, "triangle", .15, i * .1)); noise(.4, .06, 4000, 0, "highpass"); },
    whoosh() { noise(.7, .16, 900, 0, "bandpass"); tone(180, .7, "sawtooth", .06, 0, 900); },
    start() {
      if (!ready()) return;
      for (let i = 0; i < 4; i++) { tone(70 + i * 12, .16, "sawtooth", .13, i * .17, 95 + i * 15); noise(.12, .1, 500, i * .17, "lowpass"); }
      window.setTimeout(() => { engineOn(); this.engineRpm(.9); }, 720);
      window.setTimeout(() => this.engineRpm(.2), 1500);
    },
    engineRpm(r) {
      if (!engine || !ctx) return;
      const t = ctx.currentTime, hz = 52 + r * 210;
      engine.o1.frequency.setTargetAtTime(hz, t, .06); engine.o2.frequency.setTargetAtTime(hz * 2.015, t, .06);
      engine.lfo.frequency.setTargetAtTime(12 + r * 38, t, .08); engine.f.frequency.setTargetAtTime(460 + r * 2200, t, .08);
      engine.g.gain.setTargetAtTime(.1 + r * .07, t, .1);
    },
    engineOff() {
      if (!engine || !ctx) return;
      const e = engine; engine = null; const t = ctx.currentTime;
      e.g.gain.cancelScheduledValues(t); e.g.gain.setTargetAtTime(0, t, .12);
      window.setTimeout(() => { try { e.o1.stop(); e.o2.stop(); e.lfo.stop(); } catch (_) {} }, 700);
    },
    finish() { [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, .8, "triangle", .14, i * .12)); tone(1567.98, 1.2, "sine", .1, .6); noise(.8, .08, 5000, .4, "highpass"); }
  };
})();

/* =========================================================
   PARTÍCULAS: confeti, pétalos y corazones en un canvas;
   y corazones / destellos sueltos en el documento.
   ========================================================= */
const confetti = (() => {
  const canvas = $("confetti"), ctx = canvas.getContext("2d");
  const COLORS = ["#C1121F", "#E63946", "#F4A6AD", "#FFF8F5", "#D6AD60", "#780D19", "#ffd98a"];
  const PETALS = ["#C1121F", "#E63946", "#9b1020", "#F4A6AD"];
  let parts = [], raf = 0, w = 0, h = 0, rainTimer = 0;
  const MAX = () => (LOW ? 150 : SMALL() ? 240 : 520);
  function resize() {
    const d = Math.min(window.devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    canvas.width = w * d; canvas.height = h * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
  }
  addEventListener("resize", resize); resize();
  function add(o) {
    if (parts.length > MAX()) return;
    parts.push(Object.assign({ x: 0, y: 0, vx: 0, vy: 0, r: Math.random() * 6.28, vr: (Math.random() - .5) * .3, s: 6 + Math.random() * 7, c: pick(COLORS), k: 0, ph: Math.random() * 6.28, t: 0, max: 120 + Math.random() * 60, g: .22, drag: .985, sway: 0 }, o));
    if (!raf) raf = requestAnimationFrame(loop);
  }
  function burst(x, y, n, power, dir, spread) {
    n = Math.round((n || 120) * (SMALL() ? .6 : 1) * (REDUCE ? .25 : 1));
    for (let i = 0; i < n; i++) {
      const a = (dir == null ? Math.random() * 6.28 : dir + (Math.random() - .5) * spread), s = (power || 12) * (.4 + Math.random() * .8), k = Math.random();
      add({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, k: k < .3 ? 0 : k < .5 ? 1 : k < .68 ? 2 : k < .92 ? 3 : 4, c: pick(COLORS) });
    }
  }
  function cannons() {
    const n = Math.round(80 * (SMALL() ? .6 : 1) * (REDUCE ? .25 : 1));
    for (let side = 0; side < 2; side++) for (let i = 0; i < n; i++) {
      const a = (side ? -Math.PI + 1.15 : -1.15) + (Math.random() - .5) * .9, s = 15 + Math.random() * 10, k = Math.random();
      add({ x: side ? w : 0, y: h, vx: Math.cos(a) * s, vy: Math.sin(a) * s, k: k < .35 ? 0 : k < .55 ? 2 : k < .85 ? 3 : 4, max: 150 + Math.random() * 60 });
    }
  }
  function petals(x, y, n) { // pétalos y corazones que salen y caen
    n = Math.round((n || 40) * (SMALL() ? .6 : 1) * (REDUCE ? .25 : 1));
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = 3 + Math.random() * 7; add({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 3, k: Math.random() < .75 ? 3 : 2, c: pick(PETALS), s: 9 + Math.random() * 8, g: .12, sway: .05, max: 170 }); }
  }
  function rain(ms) { // lluvia de pétalos y rosas desde arriba
    if (REDUCE) return;
    clearInterval(rainTimer);
    const end = Date.now() + ms;
    rainTimer = setInterval(() => {
      if (Date.now() > end) { clearInterval(rainTimer); return; }
      for (let i = 0; i < (SMALL() ? 1 : 2); i++) add({ x: Math.random() * w, y: -16, vx: rand(-.6, .6), vy: rand(1, 2.6), k: Math.random() < .85 ? 3 : 2, c: pick(PETALS), s: rand(9, 17), g: .005, drag: 1, sway: .06, max: 900 });
    }, 110);
  }
  function loop() {
    ctx.clearRect(0, 0, w, h);
    parts = parts.filter(p => p.t < p.max && p.y < h + 40);
    for (const p of parts) {
      p.vy += p.g; p.vx *= p.drag; p.vy *= p.drag; p.vx += Math.sin(p.t * .07 + p.ph) * p.sway; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.t++;
      ctx.save();
      ctx.globalAlpha = Math.min(1, (p.max - p.t) / 25);
      ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
      if (p.k === 0) { ctx.scale(1, Math.cos(p.t * .2 + p.ph)); ctx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .66); }
      else if (p.k === 1) { ctx.beginPath(); ctx.arc(0, 0, p.s / 2.4, 0, 6.28); ctx.fill(); }
      else if (p.k === 2) { const s = p.s * .75; ctx.beginPath(); ctx.moveTo(0, .6 * s); ctx.bezierCurveTo(-s, -.1 * s, -.55 * s, -.9 * s, 0, -.3 * s); ctx.bezierCurveTo(.55 * s, -.9 * s, s, -.1 * s, 0, .6 * s); ctx.fill(); }
      else if (p.k === 3) { const s = p.s; ctx.scale(1, .55 + .45 * Math.cos(p.t * .11 + p.ph)); ctx.beginPath(); ctx.moveTo(0, -s * .8); ctx.quadraticCurveTo(s * .85, -s * .1, 0, s * .8); ctx.quadraticCurveTo(-s * .85, -s * .1, 0, -s * .8); ctx.fill(); }
      else { const s = p.s * .8; ctx.fillStyle = "#ffd98a"; ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(s * .22, -s * .22); ctx.lineTo(s, 0); ctx.lineTo(s * .22, s * .22); ctx.lineTo(0, s); ctx.lineTo(-s * .22, s * .22); ctx.lineTo(-s, 0); ctx.lineTo(-s * .22, -s * .22); ctx.closePath(); ctx.fill(); }
      ctx.restore();
    }
    raf = parts.length ? requestAnimationFrame(loop) : 0;
  }
  return { burst, cannons, petals, rain, clear() { parts = []; clearInterval(rainTimer); } };
})();

const HEART_COLORS = ["#ff5a66", "#E63946", "#F4A6AD", "#D6AD60", "#C1121F"];
function popHearts(x, y, n, far, glyph) {
  n = Math.round(n * (REDUCE ? .4 : 1));
  for (let i = 0; i < n; i++) {
    const s = document.createElement("span");
    s.className = "heart-pop"; s.textContent = glyph || "♥";
    s.style.cssText = `left:${x}px;top:${y}px;--dx:${(Math.random() - .5) * far * 2}px;--dy:${-30 - Math.random() * far}px;font-size:${14 + Math.random() * 16}px;color:${pick(HEART_COLORS)}`;
    document.body.appendChild(s);
    s.addEventListener("animationend", () => s.remove());
  }
}
const heartMaker = s => { s.textContent = "♥"; s.style.fontSize = 16 + Math.random() * 22 + "px"; s.style.color = pick(HEART_COLORS); };
const sparkMaker = s => { s.textContent = pick(["✦", "✧", "★", "✦"]); s.style.fontSize = 16 + Math.random() * 20 + "px"; s.style.color = pick(["#D6AD60", "#ffd98a", "#FFF8F5", "#F4A6AD"]); };
const roseMaker = s => { s.style.width = s.style.height = 34 + Math.random() * 30 + "px"; s.innerHTML = '<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#rose" width="100" height="100"/></svg>'; };
const petalMaker = s => { const z = 12 + Math.random() * 12; s.style.width = z + "px"; s.style.height = z * 1.3 + "px"; s.style.background = pick(["#E63946", "#C1121F", "#F4A6AD", "#780D19"]); s.style.borderRadius = "100% 0 100% 0"; };
function explode(x, y, n, far, make) {
  n = Math.round(n * (REDUCE ? .4 : 1));
  for (let i = 0; i < n; i++) {
    const s = document.createElement("span"), a = Math.random() * 6.2832, d = far * (.35 + Math.random() * .65);
    s.className = "burst-pop"; make(s);
    s.style.left = x + "px"; s.style.top = y + "px";
    s.style.setProperty("--dx", Math.cos(a) * d + "px"); s.style.setProperty("--dy", Math.sin(a) * d + "px");
    s.style.setProperty("--rot", (Math.random() - .5) * 540 + "deg"); s.style.animationDelay = Math.random() * .15 + "s";
    document.body.appendChild(s);
    s.addEventListener("animationend", () => s.remove());
  }
}
const center = el => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, r }; };

/* =========================================================
   NAVEGACIÓN ENTRE PANTALLAS
   ========================================================= */
const slides = Array.from(document.querySelectorAll(".slide"));
const prevBtn = $("prevBtn"), nextBtn = $("nextBtn"), stepCount = $("stepCount");
const dots = Array.from(document.querySelectorAll(".progress-dot"));
const nav = document.querySelector(".presentation-nav");
let currentSlide = 0, navigationLocked = false, typewriterRun = 0, fastForward = false, readyTimer = 0;
// La carta final (última pantalla) está bloqueada hasta la fecha y hora del aniversario.
const finalUnlocked = () => nowMs() >= ANNIV_START;
const lastSlide = () => (finalUnlocked() ? slides.length - 1 : slides.length - 2);
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
function annivLabel() {
  const [, m, d] = (CONFIG.intro.anniversaryDate || "2026-12-02").split("-").map(Number), [hh, mm] = (CONFIG.intro.anniversaryTime || "19:00").split(":").map(Number);
  return `${d} de ${MESES[m - 1]} a las ${hh % 12 || 12}:${String(mm).padStart(2, "0")} ${hh < 12 ? "am" : "pm"}`;
}
let lockToastTimer = 0;
function lockedMsg() {
  let t = $("lockToast");
  if (!t) { t = document.createElement("div"); t.id = "lockToast"; t.className = "lock-toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
  t.textContent = `La carta final se abre el ${annivLabel()} ♥`;
  t.classList.add("on"); buzz(20);
  clearTimeout(lockToastTimer); lockToastTimer = setTimeout(() => t.classList.remove("on"), 3800);
}
function speedUp() { fastForward = true; if (typeof letter !== "undefined") letter.speedUp(); }
function requestNext() {
  if (!nav.classList.contains("is-ready")) { speedUp(); return; } // primer toque: termina la animación; el segundo avanza
  if (currentSlide >= lastSlide()) goToSlide(0); else goToSlide(currentSlide + 1);
}
const ICONS = { heart: "ic-heart", rose: "rose", helmet: "ic-helmet", wheel: "ic-wheel", flag: "ic-flag", key: "ic-key" };

/* Moto: se copia la plantilla dibujada y, si existe moto.png, se cambia por esa imagen */
function hydrateBikes() {
  const tpl = $("tplBike");
  document.querySelectorAll("[data-bike]").forEach(el => { el.appendChild(tpl.content.cloneNode(true)); });
  if (!CONFIG.bikeImage) return;
  const probe = new Image();
  probe.onload = () => {
    document.body.classList.add("has-bike-img");
    document.querySelectorAll("[data-bike]").forEach(el => {
      const img = new Image();
      img.className = "bike-svg bike-img"; img.alt = ""; img.decoding = "async"; img.src = CONFIG.bikeImage;
      el.replaceChildren(img);
    });
  };
  probe.src = CONFIG.bikeImage;
}

/* Pétalos que caen suavemente por toda la página */
function buildPetals() {
  const layer = $("petalLayer"), n = LOW ? 4 : SMALL() ? 6 : 13;
  for (let i = 0; i < n; i++) {
    const p = document.createElement("i"), t = rand(12, 22);
    p.className = "petal";
    p.style.cssText = `--l:${rand(0, 100)}%;--s:${rand(9, 17)}px;--t:${t}s;--d:${-rand(0, t)}s;--x:${rand(-140, 140)}px`;
    layer.appendChild(p);
  }
}

function applyPersonalization() {
  setText("coverTitle", CONFIG.coverTitle);
  setText("coverSubtitle", CONFIG.coverSubtitle);
  setText("coverNote", CONFIG.coverNote);
  setText("songDedication", CONFIG.songDedication);
  setText("songQuote", CONFIG.songQuote);
  setText("songSignature", CONFIG.songSignature);
  setText("rideQuote", CONFIG.rideQuote);
  setText("finaleText", CONFIG.rideFinale);
  setText("finalTitle", CONFIG.finalTitle);
  setText("letterGreeting", CONFIG.letterGreeting);
  setText("letterClosing", CONFIG.letterClosing);
  setText("letterSignature", CONFIG.letterSignature);
  setText("finalFootnote", CONFIG.letterFootnote);
  setText("poemTitle", CONFIG.poemTitle);
  setText("yearMessage", CONFIG.intro.yearMessage);
  document.querySelectorAll(".love-note p").forEach((p, i) => { if (CONFIG.flowerMessages[i]) p.textContent = CONFIG.flowerMessages[i]; });
  renderMonths(); renderPhotoGallery(); renderPoem(); renderLetterBody();
}

function renderPoem() {
  const poem = $("poem");
  CONFIG.poem.forEach((text, i) => {
    const p = document.createElement("p");
    p.className = "poem-stanza reveal"; p.dataset.reveal = ""; p.dataset.revealOrder = 10 + i;
    p.setAttribute("data-typewriter", ""); p.setAttribute("data-follow", ""); p.dataset.wait = "380"; p.dataset.speed = "24";
    p.textContent = text;
    poem.appendChild(p);
  });
}

function renderLetterBody() {
  const closing = $("letterClosing");
  CONFIG.letterParagraphs.forEach(text => {
    const p = document.createElement("p");
    p.className = "letter-message"; p.textContent = text;
    closing.before(p);
  });
}

/* ---- Revelación progresiva de cada pantalla ---- */
const wait = ms => (fastForward ? sleep(1) : sleep(ms));
function followIfHidden(el) {
  const r = el.getBoundingClientRect();
  if (r.bottom > innerHeight - 130 || r.top < 60) el.scrollIntoView({ block: "center", behavior: REDUCE ? "auto" : "smooth" });
}

async function revealSlide(slide) {
  typewriterRun += 1;
  const runId = typewriterRun;
  fastForward = false;
  clearTimeout(readyTimer);
  nav.classList.remove("is-ready");
  const elements = Array.from(slide.querySelectorAll("[data-reveal]"))
    .map((element, index) => ({ element, index, order: element.hasAttribute("data-reveal-order") ? Number(element.dataset.revealOrder) : index }))
    .sort((a, b) => a.order - b.order || a.index - b.index).map(item => item.element);
  elements.forEach(element => {
    element.classList.remove("is-visible", "is-typing");
    if (element.hasAttribute("data-typewriter")) {
      const full = element.dataset.full || (element.dataset.full = element.textContent.trim());
      element.textContent = full; element.style.minHeight = "";
      element.style.minHeight = element.offsetHeight + "px"; // reserva el espacio para que nada salte al escribir
    }
  });
  readyTimer = setTimeout(() => { if (runId === typewriterRun) nav.classList.add("is-ready"); }, 17000);

  for (const element of elements) {
    if (runId !== typewriterRun) return;
    await wait(Number(element.dataset.wait || 260));
    if (runId !== typewriterRun) return;
    if (element.hasAttribute("data-typewriter")) {
      const full = element.dataset.full, speed = Number(element.dataset.speed || 14);
      element.textContent = "";
      element.classList.add("is-visible", "is-typing");
      if (element.hasAttribute("data-follow")) followIfHidden(element);
      for (let i = 0; i < full.length; i++) {
        if (runId !== typewriterRun) return;
        if (fastForward) { element.textContent = full; break; }
        element.textContent = full.slice(0, i + 1);
        await sleep(speed);
      }
      element.classList.remove("is-typing");
    } else {
      element.classList.add("is-visible");
    }
  }
  if (runId === typewriterRun) { clearTimeout(readyTimer); nav.classList.add("is-ready"); }
}
// Tocar la pantalla mientras algo se escribe lo acelera
$("presentation").addEventListener("pointerdown", e => { if (!nav.classList.contains("is-ready") && !e.target.closest("button, input, a")) fastForward = true; });

function updateNavigation() {
  prevBtn.disabled = currentSlide === 0;
  prevBtn.style.visibility = currentSlide === 0 ? "hidden" : "visible";
  nextBtn.innerHTML = currentSlide >= lastSlide() ? 'Al inicio <span aria-hidden="true">♡</span>' : 'Siguiente <span aria-hidden="true">♡</span>';
  stepCount.textContent = `${currentSlide + 1} / ${slides.length}`;
  dots.forEach((dot, index) => {
    dot.classList.toggle("is-current", index === currentSlide);
    dot.setAttribute("aria-current", index === currentSlide ? "step" : "false");
    const locked = index === slides.length - 1 && !finalUnlocked();
    dot.classList.toggle("is-locked", locked); dot.setAttribute("aria-disabled", String(locked));
    if (index === slides.length - 1) dot.setAttribute("aria-label", locked ? "Carta final (se abre el día del aniversario)" : "Carta final");
  });
}

async function goToSlide(targetIndex) {
  if (navigationLocked) return;
  if (targetIndex < 0 || targetIndex >= slides.length || targetIndex === currentSlide) return;
  if (targetIndex === slides.length - 1 && !finalUnlocked()) { lockedMsg(); return; }
  navigationLocked = true;
  $("songAudio").pause();
  if (currentSlide === 5) ride.stopSound();
  const outgoing = slides[currentSlide], incoming = slides[targetIndex];
  typewriterRun += 1;
  outgoing.classList.add("is-leaving"); outgoing.classList.remove("is-active"); outgoing.setAttribute("aria-hidden", "true");
  await sleep(430);
  outgoing.hidden = true; outgoing.classList.remove("is-leaving");
  incoming.hidden = false;
  void incoming.offsetHeight;
  incoming.classList.add("is-active"); incoming.setAttribute("aria-hidden", "false");
  currentSlide = targetIndex;
  updateNavigation();
  incoming.scrollTop = 0;
  navigationLocked = false;
  revealSlide(incoming);
}

prevBtn.addEventListener("click", () => goToSlide(currentSlide - 1));
nextBtn.addEventListener("click", requestNext);
dots.forEach(dot => dot.addEventListener("click", () => {
  const target = Number(dot.dataset.go);
  if (target > currentSlide && !nav.classList.contains("is-ready")) { speedUp(); return; }
  goToSlide(target);
}));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeCard();
  if (document.body.matches(".is-intro, .has-modal")) return;
  if (event.key === "ArrowRight" && currentSlide < lastSlide()) requestNext();
  if (event.key === "ArrowLeft" && currentSlide > 0) goToSlide(currentSlide - 1);
});

/* Móvil: deslizar a los lados cambia de pantalla */
let swipe = null;
document.addEventListener("touchstart", e => {
  swipe = e.touches.length === 1 && !document.body.matches(".is-intro, .has-modal") ? { x: e.touches[0].clientX, y: e.touches[0].clientY, t: Date.now(), el: e.target } : null;
}, { passive: true });
document.addEventListener("touchend", e => {
  if (!swipe) return;
  const s = swipe; swipe = null;
  if (s.el.closest && s.el.closest("input, video, iframe, label")) return;
  const dx = e.changedTouches[0].clientX - s.x, dy = e.changedTouches[0].clientY - s.y;
  if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 1.6 || Date.now() - s.t > 700) return;
  if (dx < 0 && currentSlide < lastSlide()) requestNext();
  else if (dx > 0 && currentSlide > 0) goToSlide(currentSlide - 1);
}, { passive: true });

/* Botón de sonido (solo efectos; la canción tiene su propio reproductor) */
$("soundBtn").classList.add("after-intro");
$("soundBtn").addEventListener("click", () => {
  const on = !SFX.enabled; SFX.set(on);
  $("soundBtn").setAttribute("aria-pressed", String(on));
  $("soundBtn").setAttribute("aria-label", `Efectos de sonido: ${on ? "activados" : "desactivados"}`);
  if (on) SFX.pop();
});

/* =========================================================
   PANTALLA 2 · REPRODUCTOR DE NUESTRA CANCIÓN
   ========================================================= */
(function setupSongPlayer() {
  const C = CONFIG.songPlayer || {}, g = $;
  const player = g("songPlayer"), a = g("songAudio"), bar = g("spBar"), time = g("spTime"), vol = g("spVol"), cover = g("spCover");
  g("spTitle").textContent = C.title || "Nuestra canción";
  g("spArtist").textContent = C.artist || "";
  if (C.cover) { cover.addEventListener("error", () => player.classList.add("no-cover")); cover.src = C.cover; } else player.classList.add("no-cover");
  a.src = C.src || "";
  const fmt = s => isFinite(s) ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : "0:00";
  let seeking = false;
  const paint = () => {
    const d = a.duration || 0;
    time.textContent = `${fmt(a.currentTime)} / ${fmt(d)}`;
    if (!seeking) bar.value = d ? a.currentTime / d * 1000 : 0;
  };
  ["timeupdate", "loadedmetadata", "durationchange"].forEach(ev => a.addEventListener(ev, paint));
  a.addEventListener("play", () => { player.classList.add("is-playing"); g("spPlay").setAttribute("aria-label", "Pausar"); });
  a.addEventListener("pause", () => { player.classList.remove("is-playing"); g("spPlay").setAttribute("aria-label", "Reproducir"); });
  a.addEventListener("error", () => { g("spMsg").textContent = `No encontré el audio. Guárdalo como ${C.src || "nuestra-cancion.mp3"}`; });
  g("spPlay").addEventListener("click", () => { if (a.paused) a.play().catch(() => {}); else a.pause(); });
  bar.addEventListener("input", () => { seeking = true; if (a.duration) a.currentTime = bar.value / 1000 * a.duration; paint(); });
  bar.addEventListener("change", () => { seeking = false; });
  a.volume = vol.value / 100;
  vol.addEventListener("input", () => { a.volume = vol.value / 100; a.muted = a.volume === 0; });
  g("spMute").addEventListener("click", () => { a.muted = !a.muted; });
  a.addEventListener("volumechange", () => player.classList.toggle("is-muted", a.muted || a.volume === 0));
})();

/* =========================================================
   VENTANA DE TARJETAS (razones y fotografías)
   ========================================================= */
let cardOpener = null;
function setPageLocked(on) {
  document.body.classList.toggle("has-modal", on);
  $("presentation").inert = on; nav.inert = on;
}
function openCard(html, opener) {
  closeCard(true);
  cardOpener = opener || null;
  $("cardBody").innerHTML = html;
  $("cardModal").hidden = false; setPageLocked(true);
  $("cardClose").focus();
}
function closeCard(silent) {
  const modal = $("cardModal");
  if (modal.hidden) return;
  modal.hidden = true; $("cardBody").innerHTML = ""; setPageLocked(false);
  if (!silent && cardOpener) cardOpener.focus();
}
$("cardClose").addEventListener("click", () => closeCard());
$("cardModal").addEventListener("click", e => { if (!e.target.closest(".month-card, .pv-frame, figcaption, .card-close")) closeCard(); });

/* =========================================================
   PANTALLA 3 · 12 MESES, 12 RAZONES
   ========================================================= */
const opened = new Set();
function renderMonths() {
  const grid = $("monthsGrid");
  CONFIG.months.forEach((m, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "month-btn reveal"; b.dataset.reveal = ""; b.dataset.wait = "110"; b.style.setProperty("--i", i);
    b.setAttribute("aria-label", `Mes ${i + 1}, ${m.name}: descubrir la razón`);
    b.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#${ICONS[m.icon] || "ic-heart"}" width="100" height="100"/></svg><span class="m-n">Mes ${i + 1}</span><span class="m-name">${esc(m.name)}</span>`;
    b.addEventListener("click", () => openMonth(i, b));
    grid.appendChild(b);
  });
}
function openMonth(i, btn) {
  const m = CONFIG.months[i];
  SFX.open(); buzz(15);
  openCard(`<article class="month-card anim-${m.anim}">
    <span class="mc-icon" aria-hidden="true"><svg viewBox="0 0 100 100"><use href="#${ICONS[m.icon] || "ic-heart"}" width="100" height="100"/></svg></span>
    <p class="mc-month">Mes ${i + 1} · ${esc(m.name)}</p>
    <p class="mc-text">${esc(m.text)}</p>
    <p class="mc-foot" aria-hidden="true">♥ ♥ ♥</p></article>`, btn);
  const card = document.querySelector(".month-card");
  setTimeout(() => {
    if (!card.isConnected) return;
    const { x, y } = center(card);
    if (m.fx === "petals") { confetti.petals(x, y, 46); explode(x, y, 10, 240, petalMaker); }
    else if (m.fx === "sparks") { explode(x, y, 22, 260, sparkMaker); confetti.burst(x, y, 30, 8); }
    else { popHearts(x, y, 18, 220); explode(x, y, 10, 220, heartMaker); }
  }, 420);
  if (!opened.has(i)) {
    opened.add(i); btn.classList.add("is-opened");
    $("monthsCount").textContent = `Has descubierto ${opened.size} de 12`;
    if (opened.size === CONFIG.months.length) {
      $("monthsFinale").textContent = CONFIG.monthsFinale; $("monthsFinale").hidden = false;
      setTimeout(() => { SFX.finish(); confetti.cannons(); confetti.rain(3500); }, 500);
    }
  }
}

/* =========================================================
   PANTALLA 4 · GALERÍA "PEDACITOS DE NUESTRA HISTORIA"
   ========================================================= */
function renderPhotoGallery() {
  const wall = $("photoWall");
  wall.innerHTML = "";
  CONFIG.photos.slice(0, 8).forEach((photo, index) => {
    const figure = document.createElement("figure");
    figure.className = "polaroid reveal";
    figure.dataset.reveal = index % 2 === 0 ? "left" : "right";
    figure.tabIndex = 0; figure.setAttribute("role", "button");
    figure.setAttribute("aria-label", `Ampliar la fotografía: ${photo.caption || "recuerdo"}`);
    const image = document.createElement("img");
    image.src = photo.thumb || photo.src; image.decoding = "async"; image.alt = photo.alt || `Fotografía de recuerdo ${index + 1}`; image.loading = "lazy"; image.referrerPolicy = "no-referrer";
    image.addEventListener("error", () => {
      // Si una fotografía no se encuentra, se muestra una tarjeta roja en su lugar.
      image.remove(); figure.classList.add("photo-fallback");
      const fb = document.createElement("div"); fb.className = "photo-fallback-art";
      fb.innerHTML = "<span>♥</span><small>Un recuerdo por guardar</small>";
      figure.insertBefore(fb, figure.querySelector("figcaption"));
    }, { once: true });
    const caption = document.createElement("figcaption");
    caption.textContent = photo.caption || "Un recuerdo bonito";
    const note = document.createElement("span"); note.className = "tap-note"; note.setAttribute("aria-hidden", "true"); note.textContent = "♥";
    figure.append(image, caption, note);
    const show = e => {
      const p = e && e.clientX ? { x: e.clientX, y: e.clientY } : center(figure);
      popHearts(p.x, p.y, 8, 90); SFX.pop(); buzz(10);
      openCard(`<figure class="photo-view"><div class="pv-frame"><span class="pv-heart" aria-hidden="true">♥</span><img src="${esc(photo.src)}" alt="${esc(photo.alt || "")}"></div>
        <figcaption><small>${esc(photo.caption || "")}</small>${esc(photo.dedication || "")}</figcaption></figure>`, figure);
      // Las fotos pequeñas no se estiran más allá de su tamaño real (así no se pixelan)
      const big = document.querySelector(".pv-frame img");
      if (big) { const cap = () => { if (big.naturalWidth) big.style.maxWidth = big.naturalWidth + "px"; }; if (big.complete) cap(); else big.addEventListener("load", cap, { once: true }); }
    };
    figure.addEventListener("click", show);
    figure.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(); } });
    wall.appendChild(figure);
  });
}

/* =========================================================
   PANTALLA 6 · ENCIENDE NUESTRO AMOR (moto)
   ========================================================= */
const ride = (() => {
  const stage = $("rideStage"), bike = $("rideBike"), gate = $("finishGate"), dash = $("dash"), needle = $("needle"), speedNum = $("speedNum");
  const startBtn = $("startEngineBtn"), accelBtn = $("accelBtn"), hint = $("rideHint"), finale = $("rideFinale"), exhaust = $("exhaust"), flashEl = $("rideFlash");
  let state = "off", rpm = 0, target = 0, raf = 0, goStart = 0, speedVal = 0, sparkTimer = 0;
  const ease = t => (t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

  // Marcas del tacómetro y líneas de velocidad
  const ticks = $("tachTicks");
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI + i / 10 * Math.PI, r1 = 66, r2 = i % 5 === 0 ? 56 : 60;
    const l = document.createElementNS("http://www.w3.org/2000/svg", "line");
    l.setAttribute("class", "tick");
    l.setAttribute("x1", 100 + Math.cos(a) * r1); l.setAttribute("y1", 112 + Math.sin(a) * r1);
    l.setAttribute("x2", 100 + Math.cos(a) * r2); l.setAttribute("y2", 112 + Math.sin(a) * r2);
    ticks.appendChild(l);
  }
  const lines = $("speedLines");
  for (let i = 0; i < 18; i++) {
    const s = document.createElement("i");
    s.className = "speed-line" + (i % 4 === 0 ? " red" : "");
    s.style.cssText = `top:${rand(6, 78)}%;width:${rand(90, 280)}px;--dur:${rand(.3, .75)}s;--del:${-rand(0, .75)}s`;
    lines.appendChild(s);
  }
  const setAng = r => needle.style.setProperty("--ang", (-90 + Math.max(0, Math.min(1, r)) * 180) + "deg");
  setAng(0);

  function loop(now) {
    if (state === "off") { raf = 0; return; }
    let jitter = 0;
    if (state === "on") { target = .17 + Math.sin(now / 90) * .015 + Math.sin(now / 37) * .008; }
    if (state === "go") {
      const t = Math.min(1, (now - goStart) / 3400);
      speedVal = CONFIG.rideDays * ease(t); target = .45 + .5 * ease(t); jitter = Math.sin(now / 30) * .012;
    }
    if (state === "done") { speedVal = CONFIG.rideDays; target = .13 + Math.sin(now / 110) * .01; }
    rpm += (target - rpm) * .1;
    setAng(rpm + jitter);
    SFX.engineRpm(Math.min(1, rpm + jitter));
    speedNum.textContent = String(Math.round(speedVal)).padStart(3, "0");
    raf = requestAnimationFrame(loop);
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };

  function sparksBurst(n) {
    for (let i = 0; i < n; i++) {
      const s = document.createElement("i");
      s.className = "spark"; s.style.setProperty("--dx", -rand(40, 150) + "px"); s.style.setProperty("--dy", rand(-50, 26) + "px");
      exhaust.appendChild(s); s.addEventListener("animationend", () => s.remove());
    }
    for (let i = 0; i < Math.ceil(n / 4); i++) {
      const p = document.createElement("i"); p.className = "puff"; p.style.animationDelay = i * .08 + "s";
      exhaust.appendChild(p); p.addEventListener("animationend", () => p.remove());
    }
  }
  const flash = () => { flashEl.classList.remove("go"); void flashEl.offsetWidth; flashEl.classList.add("go"); };

  async function start() {
    if (state !== "off") return;
    state = "on"; startBtn.disabled = true; hint.textContent = "Despertando el motor…";
    SFX.start(); buzz([50, 40, 70, 40, 120]);
    stage.dataset.state = "on"; stage.querySelector(".bike-art").setAttribute("aria-label", "Motocicleta deportiva roja, encendida");
    bike.classList.add("is-rev"); dash.classList.add("is-lit");
    flash(); sparksBurst(SMALL() ? 14 : 26);
    target = 1; kick();
    await sleep(700); target = .2; flash();
    sparkTimer = setInterval(() => sparksBurst(2), 380);
    await sleep(900);
    bike.classList.replace("is-rev", "is-idle");
    startBtn.hidden = true; accelBtn.hidden = false;
    hint.textContent = "Todo listo. Cuando quieras, acelera.";
    accelBtn.focus({ preventScroll: true });
  }

  async function accelerate() {
    if (state !== "on") return;
    state = "go"; accelBtn.hidden = true; hint.textContent = "";
    // Cuánto tiene que avanzar la moto para cruzar la meta
    const gateX = gate.offsetLeft + gate.offsetWidth * .55, bikeFront = bike.offsetLeft + bike.offsetWidth * .88;
    stage.style.setProperty("--run", Math.max(30, gateX - bikeFront) + "px");
    stage.dataset.state = "go"; bike.classList.remove("is-idle"); bike.classList.add("is-rev");
    goStart = performance.now(); kick();
    SFX.whoosh(); buzz([30, 20, 30, 20, 60]); flash();
    clearInterval(sparkTimer); sparkTimer = setInterval(() => sparksBurst(4), 160);
    await sleep(3600);
    state = "done"; stage.dataset.state = "done"; bike.classList.remove("is-rev");
    clearInterval(sparkTimer); sparksBurst(12);
    arrive();
  }

  async function arrive() {
    const { x, y } = center(gate);
    SFX.finish(); buzz([60, 40, 60, 40, 160]); flash();
    confetti.burst(x, y, 170, 14); confetti.cannons(); confetti.rain(5000);
    popHearts(x, y, 28, 260); explode(x, y, 12, 280, roseMaker); explode(x, y, 16, 300, heartMaker);
    await sleep(900);
    explode(x, y, 18, 320, sparkMaker); confetti.burst(innerWidth / 2, innerHeight * .35, 90, 12);
    finale.hidden = false; paintLastBtn();
    finale.scrollIntoView({ behavior: REDUCE ? "auto" : "smooth", block: "center" });
    nav.classList.add("is-ready");
  }

  startBtn.addEventListener("click", start);
  accelBtn.addEventListener("click", accelerate);
  const lastBtn = $("lastBtn");
  function paintLastBtn() { lastBtn.textContent = finalUnlocked() ? "ABRIR MI ÚLTIMA SORPRESA" : "VER MI CUENTA REGRESIVA ♥"; }
  lastBtn.addEventListener("click", () => { if (finalUnlocked()) goToSlide(6); else { const g = $("giftBtn"); if (g) g.click(); else lockedMsg(); } });
  return { paintLastBtn, stopSound() { SFX.engineOff(); clearInterval(sparkTimer); } };
})();

/* =========================================================
   PANTALLA 7 · LA CARTA FINAL
   ========================================================= */
const letter = (() => {
  let started = false, fast = false;
  const env = $("envelope"), sheet = $("loveLetter");
  sheet.addEventListener("pointerdown", () => { fast = true; });
  $("presentation").addEventListener("pointerdown", e => { if (started && !e.target.closest("button")) fast = true; });

  async function type(el, speed) {
    const full = el.dataset.full;
    el.classList.add("is-typing");
    followIfHidden(el);
    for (let i = 0; i < full.length; i++) {
      if (fast) { el.textContent = full; break; }
      el.textContent = full.slice(0, i + 1);
      await sleep(speed);
    }
    el.textContent = full;
    el.classList.remove("is-typing");
  }

  async function open() {
    if (started) return;
    started = true; fast = false;
    env.classList.add("is-open"); $("envHint").textContent = "";
    SFX.open(); buzz([20, 30, 40]);
    popHearts(center(env).x, center(env).y, 10, 120);
    await sleep(1400);
    $("envWrap").classList.add("is-gone");
    await sleep(520);
    $("envWrap").hidden = true;
    sheet.hidden = false;
    sheet.scrollIntoView({ behavior: REDUCE ? "auto" : "smooth", block: "start" });
    const parts = [$("letterGreeting"), ...sheet.querySelectorAll(".letter-message"), $("letterClosing"), $("letterSignature")];
    // Se reserva el alto de todo antes de escribir, para que la carta no salte
    parts.forEach(p => { p.dataset.full = p.textContent.trim(); p.style.minHeight = p.offsetHeight + "px"; p.textContent = ""; });
    await sleep(900);
    for (const p of parts) {
      await type(p, p === parts[0] ? 60 : p.id === "letterClosing" ? 26 : 15);
      if (!fast) await sleep(p.classList.contains("letter-message") ? 420 : 260);
    }
    celebrate();
  }

  function celebrate() {
    SFX.finish(); buzz([60, 40, 60, 40, 200]);
    const { x, y, r } = center(sheet), topY = Math.max(120, Math.min(y, innerHeight * .5));
    confetti.cannons(); confetti.rain(7000);
    popHearts(x, topY, 30, 300); explode(x, topY, 14, 320, roseMaker); explode(x, topY, 20, 340, heartMaker);
    setTimeout(() => { explode(r.left + 40, topY, 12, 200, sparkMaker); explode(r.right - 40, topY, 12, 200, sparkMaker); confetti.burst(x, topY, 100, 12); }, 700);
    setTimeout(() => { popHearts(x, topY, 20, 280); explode(x, topY, 10, 300, roseMaker); }, 1800);
    $("finalFootnote").hidden = false;
    nav.classList.add("is-ready");
  }

  env.addEventListener("click", open);
  return { open, speedUp() { fast = true; } };
})();

/* =========================================================
   BIENVENIDA: corazón → contador de 12 meses → 1 año contigo
   ========================================================= */
const INTRO = Object.assign({ enabled: true, heartTaps: 7, lockUntilAnniversary: true }, CONFIG.intro);
const INTRO_SEEN_KEY = "aniv-intro-vista-v1";
// El día del aniversario (2 de diciembre, 00:00) el corazón de 7 toques vuelve a salir UNA vez,
// aunque ya haya visto la bienvenida los días anteriores. Después ya no se repite.
const ANNIV_INTRO_KEY = "aniv-intro-dia2-v1";
const ANNIV_START = (() => {
  const [y, m, d] = (INTRO.anniversaryDate || "2026-12-02").split("-").map(Number), [hh, mm] = (INTRO.anniversaryTime || "19:00").split(":").map(Number);
  return INTRO.utcOffset == null ? new Date(y, m - 1, d, hh, mm, 0, 0).getTime() : Date.UTC(y, m - 1, d, hh, mm) - INTRO.utcOffset * 60000;
})();
const IS_ANNIV_DAY = nowMs() >= ANNIV_START;
const ANNIV_INTRO_PENDING = (() => { if (!IS_ANNIV_DAY) return false; if (PREV.offset) return true; /* modo prueba (?fecha=): siempre se muestra */ try { return localStorage.getItem(ANNIV_INTRO_KEY) !== "1"; } catch (_) { return true; } })();
const RETURNING = (() => { try { return INTRO.skipOnReturn !== false && localStorage.getItem(INTRO_SEEN_KEY) === "1" && new URLSearchParams(location.search).get("intro") !== "1" && !ANNIV_INTRO_PENDING; } catch (_) { return false; } })();
window.ANIV_RETURN = RETURNING;
// Modo "solo cuenta regresiva": la página ES el panel de regalos (sin X, sin presentación, sin "Siguiente")
// hasta que él abra el regalo final (día 2, a la hora del aniversario) y termine el corazón de 7 toques.
// (Si preview.js pide saltar la bienvenida, es para revisar y no se bloquea.)
const STORY_DONE = (() => { if (PREV.offset) return false; try { return localStorage.getItem(ANNIV_INTRO_KEY) === "1"; } catch (_) { return false; } })();
let ANIV_LOCKED = INTRO.lockUntilAnniversary !== false && !PREV.skipIntro && !STORY_DONE;
window.ANIV_LOCKED = ANIV_LOCKED;
// regalos.js lo llama cuando él toca el regalo final: arranca el corazón de 7 toques y, después, toda la historia
window.beginAnnivStory = function () {
  if (nowMs() < ANNIV_START) return; // seguridad: nunca antes de la hora
  ANIV_LOCKED = false; window.ANIV_LOCKED = false;
  document.body.classList.remove("is-countdown"); document.body.classList.add("is-intro");
  $("intro").style.display = "";
  return startIntro(true);
};
const HEART_HINTS = ["Toca el corazón", "¡Eso es! Sigue tocando", "Algo se está despertando…", "Siento cómo late más fuerte", "Ya casi se abre…", "Un poquito más…", "¡Una última vez!"];

function leaveIntro(instant) {
  const intro = $("intro");
  document.body.classList.remove("is-intro");
  [$("presentation"), nav].forEach(el => { el.inert = false; });
  intro.classList.add("is-leaving");
  setTimeout(() => intro.remove(), instant ? 0 : 800);
}

async function startIntro(force) {
  const intro = $("intro");
  if (ANIV_LOCKED) { // antes del aniversario: no hay bienvenida, ni historia, ni carta; regalos.js muestra solo la cuenta regresiva
    document.body.classList.remove("is-intro"); document.body.classList.add("is-countdown");
    intro.style.display = "none";
    return;
  }
  const goSlide = () => { if (PREV.slide > 0) { currentSlide = PREV.slide; slides.forEach((s, i) => { s.hidden = i !== PREV.slide; s.classList.toggle("is-active", i === PREV.slide); s.setAttribute("aria-hidden", String(i !== PREV.slide)); }); updateNavigation(); } revealSlide(slides[currentSlide]); };
  if (!force && (!INTRO.enabled || PREV.skipIntro || RETURNING)) { leaveIntro(true); intro.style.display = "none"; goSlide(); return; }
  [$("presentation"), nav].forEach(el => { el.inert = true; });

  // 1) Corazón: hay que tocarlo varias veces
  const btn = $("heartBtn"), prog = $("heartProgress"), hint = $("heartHint"), N = INTRO.heartTaps;
  prog.innerHTML = "<span>♥</span>".repeat(N);
  let taps = 0;
  await new Promise(done => btn.addEventListener("click", e => {
    if (taps >= N) return;
    taps++;
    const c = center(btn), x = e.detail ? e.clientX : c.x, y = e.detail ? e.clientY : c.y;
    btn.classList.add("is-tapped"); btn.classList.remove("is-shake"); void btn.offsetWidth; btn.classList.add("is-shake");
    btn.style.setProperty("--crack", taps / N);
    prog.children[taps - 1].classList.add("on");
    SFX.tap(taps / N);
    if (taps < N) { popHearts(x, y, 3, 80); buzz(12); hint.textContent = HEART_HINTS[Math.min(taps, HEART_HINTS.length - 1)]; }
    else {
      btn.classList.add("is-open"); hint.textContent = "¡Se abrió! ♥";
      $("introFlash").classList.add("go"); SFX.open(); buzz([30, 40, 80]);
      popHearts(c.x, c.y, 26, 230); confetti.burst(c.x, c.y, 70, 11);
      setTimeout(done, 1300);
    }
  }));

  // 2) Contador de meses
  $("stageHeart").classList.add("is-hidden");
  await sleep(500);
  $("stageCount").classList.remove("is-hidden");
  const num = $("monthNum"), unit = $("monthUnit"), cap = $("monthCaption"), badge = $("monthBadge"), kicker = $("countKicker");
  const ticksBox = $("roadTicks"), fill = $("roadFill"), rb = $("roadBike"), total = 12;
  ticksBox.innerHTML = Array.from({ length: total }, (_, i) => `<i style="left:${i / (total - 1) * 100}%"></i>`).join("");
  const setNum = (n, cls) => { num.textContent = n; num.className = "month-num " + cls; void num.offsetWidth; };
  const stepMs = REDUCE ? 320 : 780;
  await sleep(450);
  for (let n = 1; n <= total; n++) {
    setNum(n, "mn-" + n);
    unit.textContent = n === 1 ? "MES" : "MESES";
    cap.className = "month-caption" + (n === total ? " is-final" : " fade-in");
    cap.textContent = INTRO.captions[n - 1] || "";
    const pct = (n - 1) / (total - 1) * 100;
    fill.style.width = pct + "%"; rb.style.left = pct + "%";
    ticksBox.children[n - 1].classList.add("on");
    SFX.tick(n - 1); buzz(8);
    const b = center(badge);
    confetti.burst(b.x, b.y, n === total ? 130 : 26 + n * 3, n === total ? 13 : 8);
    if (n % 3 === 0) popHearts(b.x, b.y, 8 + n, 150);
    if (n === 6) confetti.petals(b.x, b.y, 40);
    if (n === 12) { $("introFlash").classList.remove("go"); void $("introFlash").offsetWidth; $("introFlash").classList.add("go"); SFX.chime(); }
    await sleep(n === total ? 1700 : stepMs);
  }

  // 3) El 12 se transforma en "1 AÑO CONTIGO"
  kicker.textContent = "";
  num.className = "month-num is-morph"; unit.style.opacity = "0";
  await sleep(600);
  num.textContent = "1"; unit.textContent = "AÑO CONTIGO"; unit.style.opacity = "1";
  badge.classList.add("is-year"); num.className = "month-num is-year";
  cap.className = "month-caption"; cap.textContent = "";
  $("monthRoad").classList.add("is-gone");
  $("introFlash").classList.remove("go"); void $("introFlash").offsetWidth; $("introFlash").classList.add("go");
  SFX.finish(); buzz([60, 40, 60, 40, 160]);
  const bb = center(badge);
  confetti.burst(bb.x, bb.y, 200, 15); confetti.cannons(); confetti.rain(8000);
  popHearts(bb.x, bb.y, 34, 300); explode(bb.x, bb.y, 14, 320, roseMaker); explode(bb.x, bb.y, 20, 320, heartMaker);
  setTimeout(() => { confetti.cannons(); explode(bb.x, bb.y, 16, 300, sparkMaker); }, 900);
  setTimeout(() => { confetti.burst(innerWidth / 2, innerHeight * .3, 120, 13); popHearts(bb.x, bb.y, 22, 280); }, 1800);
  await sleep(700);

  // 4) Llega la moto y aparece el mensaje y el botón
  $("yearFinale").hidden = false;
  await sleep(120);
  $("yearBike").classList.add("is-in"); SFX.whoosh();
  await sleep(1500);
  $("yearMessage").classList.add("is-in");
  await sleep(1100);
  const start = $("startStoryBtn");
  start.classList.add("is-in");
  start.scrollIntoView({ behavior: REDUCE ? "auto" : "smooth", block: "nearest" });
  await new Promise(done => start.addEventListener("click", done, { once: true }));
  SFX.open(); confetti.burst(innerWidth / 2, innerHeight / 2, 120, 13);
  try { localStorage.setItem(INTRO_SEEN_KEY, "1"); if (nowMs() >= ANNIV_START) localStorage.setItem(ANNIV_INTRO_KEY, "1"); } catch (_) {}
  leaveIntro();
  await sleep(500);
  revealSlide(slides[0]);
}

/* =========================================================
   ARRANQUE
   ========================================================= */
hydrateBikes();
buildPetals();
applyPersonalization();
updateNavigation();
(function preloadImages() {
  const c = new Image(); c.src = CONFIG.songPlayer.cover;
  // las miniaturas se descargan cuando el celular está libre, no al abrir la página
  const warm = () => CONFIG.photos.forEach(p => { const i = new Image(); i.src = p.thumb || p.src; });
  if ("requestIdleCallback" in window) requestIdleCallback(warm, { timeout: 4000 }); else setTimeout(warm, 3000);
})();
startIntro();

// Si tenía la página abierta esperando y llega la hora del aniversario: NO se recarga sola (así no se interrumpe nada).
// Se desbloquea la carta y aparece un aviso; al tocarlo, se recarga y sale el corazón de 7 toques (una sola vez).
if (!IS_ANNIV_DAY && !ANIV_LOCKED && !PREV.offset) {
  const watch = setInterval(() => {
    if (nowMs() < ANNIV_START) return;
    clearInterval(watch);
    updateNavigation(); ride.paintLastBtn();
    let seen = false; try { seen = localStorage.getItem(ANNIV_INTRO_KEY) === "1"; } catch (_) {}
    if (seen || document.body.classList.contains("is-intro")) return;
    const b = document.createElement("button");
    b.type = "button"; b.className = "anniv-banner"; b.textContent = "¡Ya es nuestro día! Toca aquí para comenzar ♥";
    b.addEventListener("click", () => location.reload());
    document.body.appendChild(b); SFX.chime(); buzz([40, 30, 80]);
  }, 1000);
}
