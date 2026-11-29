/* =========================================================
   CUENTA REGRESIVA DE REGALOS · del 28 de noviembre al 2 de diciembre
   Un regalo nuevo se desbloquea cada día a las 00:00 (el del aniversario, a las 7:00 pm).
   Cambia aquí los textos. Todo lo demás funciona solo.
   ========================================================= */
const REGALOS = {
  // Fecha y hora del aniversario: el último regalo (y el contador) se abren a esa hora de ese día.
  // La fecha/hora del aniversario y la zona horaria se cambian UNA sola vez, en CONFIG.intro (script.js).
  aniversario: CONFIG.intro.anniversaryDate,
  horaAniversario: CONFIG.intro.anniversaryTime,

  // null  = las 00:00 según el reloj del celular de él (lo normal).
  // -360  = siempre las 00:00 de la Ciudad de México (UTC-6), esté donde esté.
  utcOffset: CONFIG.intro.utcOffset,

  kicker: "hasta nuestro aniversario",
  titulo: "Cuenta regresiva",
  texto: "Un regalo nuevo cada día, a las 00:00, y el último a las 7:00 pm, hasta llegar a nuestra meta.",
  firma: "Con todo mi amor ♥",

  // date: día en que se abre (00:00, o la hora de "time": "HH:MM" en 24 h) · icon: heart | rose | helmet | wheel | flag | key
  // mechanic: open (tocar) | scratch (rascar) | hold (mantener presionado)
  // coupon: texto del "Vale por" (opcional: si lo quitas, ese día no muestra vale) · bigHeart: true = corazón grande en el vale
  // photo: foto opcional (guárdala junto a index.html) · finale: true = confeti grande y botón a la carta
  gifts: [
    {
      date: "2026-11-28", icon: "helmet", mechanic: "open",
      title: "El casco de la suerte",
      teaser: "Algo para cuidarte en cada curva…",
      hint: "Toca el casco para abrirlo",
      message: "Primero lo primero: la seguridad. Este casco no te lo puedo poner desde aquí, pero va cargado de todo lo que quiero para ti: que llegues lejos, que te cuides y que siempre tengas un lugar a donde volver. Conmigo.",
      coupon: "un abrazo de esos largos, sin prisa y sin celular."
    },
    {
      date: "2026-11-29", icon: "wheel", mechanic: "scratch",
      title: "Rasca la ruta",
      teaser: "Hay un camino escondido bajo el asfalto…",
      hint: "Rasca con el dedo",
      message: "Hay rutas que se planean y otras que simplemente se encuentran. La mía te encontró a ti, y desde entonces ya no necesito mapa.",
      bigHeart: true,
      coupon: "un corazón grande, enorme, con todo mi amor para ti."
    },
    {
      date: "2026-11-30", icon: "key", mechanic: "hold",
      title: "Arranca el motor",
      teaser: "Una llave, un motor y mucho corazón…",
      hint: "Mantén presionado hasta llenar el tablero",
      message: "Un motor necesita un momento para calentarse; a mí me basta con verte para ponerme a mil. Gracias por hacer que cada día sea una buena salida."
    },
    {
      date: "2026-12-01", icon: "flag", mechanic: "open", photo: "foto-7.jpg",
      title: "El podio",
      teaser: "Mañana es la gran meta, pero hoy toca subir al podio…",
      hint: "Toca la bandera",
      message: "Mañana cruzamos la meta del primer año, pero hoy quería que lo supieras: en mi podio, el primer lugar es tuyo desde hace mucho. No hay carrera ni rivales. Solo tú.",
      coupon: "un deseo: pídeme lo que quieras (dentro de lo razonable ♥)."
    },
    {
      date: CONFIG.intro.anniversaryDate, time: CONFIG.intro.anniversaryTime, icon: "heart", mechanic: "hold", finale: true,
      title: "¡Meta alcanzada!",
      teaser: "La bandera a cuadros ya se ve a lo lejos…",
      hint: "Acelera con todo hasta llegar a la meta",
      message: "Un año, 365 días y miles de kilómetros de risas… y lo mejor es que apenas empezamos la siguiente vuelta. Feliz aniversario, mi amor. Gracias por manejar esta vida conmigo.",
      coupon: "otro año completo conmigo. Sin devoluciones.",
      button: "VER NUESTRA CARTA ♥"
    }
  ],
  hoyEsElDia: "¡Hoy es nuestro día! Feliz aniversario, mi amor ♥"
};

(function () {
  "use strict";

  /* ---------- Tiempo ---------- */
  // preview.js (solo para revisar) puede adelantar el reloj con ?fecha=AAAA-MM-DD
  // Antes del aniversario el panel ES la página: no se puede cerrar (script.js define window.ANIV_LOCKED)
  const isLocked = () => !!window.ANIV_LOCKED;
  const now = () => Date.now() + ((window.PREVIEW && window.PREVIEW.offset) || 0);
  const midnight = (ds, hm) => {
    const [y, m, d] = ds.split("-").map(Number);
    const [hh, mm] = (hm || "00:00").split(":").map(Number);
    return REGALOS.utcOffset == null ? new Date(y, m - 1, d, hh, mm, 0, 0).getTime() : Date.UTC(y, m - 1, d, hh, mm) - REGALOS.utcOffset * 60000;
  };
  // "19:00" → "7:00 pm" · "00:00" → "00:00"
  const clock = hm => { const [hh, mm] = (hm || "00:00").split(":").map(Number); return hh === 0 && mm === 0 ? "00:00" : `${hh % 12 || 12}:${p2(mm)} ${hh < 12 ? "am" : "pm"}`; };
  const MES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  const dayOf = ds => Number(ds.split("-")[2]);
  const monthOf = ds => MES[Number(ds.split("-")[1]) - 1];
  const short = ds => dayOf(ds) + " " + monthOf(ds).slice(0, 3);
  const long = ds => dayOf(ds) + " de " + monthOf(ds);
  const p2 = n => String(n).padStart(2, "0");
  const split = ms => { const t = Math.max(0, Math.floor(ms / 1000)); return { d: Math.floor(t / 86400), h: Math.floor(t % 86400 / 3600), m: Math.floor(t % 3600 / 60), s: t % 60 }; };

  const list = REGALOS.gifts.map((g, i) => Object.assign({ i, t: midnight(g.date, g.time) }, g));
  const T_END = midnight(REGALOS.aniversario, REGALOS.horaAniversario), T_FIRST = list[0].t, T_LAST = list[list.length - 1].t;
  const isOpen = i => now() >= list[i].t;

  /* ---------- Regalos ya abiertos (se recuerdan en el celular) ---------- */
  const KEY = "aniv-regalos-abiertos-v1";
  let seen = new Set();
  try { seen = new Set(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch (_) { /* sin almacenamiento: no pasa nada */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(Array.from(seen))); } catch (_) {} };
  const wasSeen = i => seen.has(i) && !(list[i].finale && isLocked());
  const pending = () => list.filter(g => isOpen(g.i) && !wasSeen(g.i)).length;

  const html = s => esc(s).replace(/\n/g, "<br>");
  const sym = icon => (typeof ICONS !== "undefined" && ICONS[icon]) || "ic-heart";
  const icon = (name, cls) => `<svg class="${cls || ""}" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><use href="#${sym(name)}" width="100" height="100"/></svg>`;

  /* ---------- Botón flotante ---------- */
  const fab = document.createElement("button");
  fab.className = "gift-btn after-intro"; fab.type = "button"; fab.id = "giftBtn";
  fab.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 10h18v3H3zM5 13h14v8H5zM12 10v11" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 10C9 10 6.5 8.6 7.2 6.6 8 4.5 11.2 5.4 12 10c.8-4.6 4-5.5 4.8-3.4C17.5 8.6 15 10 12 10z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg><span class="gift-badge" id="giftBadge" hidden>0</span>';
  document.body.appendChild(fab);
  const badge = $("giftBadge"), coverBtn = $("coverGiftBtn");

  function paintBadge() {
    const n = pending();
    badge.hidden = n === 0; badge.textContent = n;
    fab.classList.toggle("has-new", n > 0);
    fab.setAttribute("aria-label", n > 0 ? `Regalos: tienes ${n} sin abrir` : "Regalos y cuenta regresiva");
    if (coverBtn) coverBtn.textContent = n > 0 ? "MI REGALO DEL DÍA ♥" : "MI CUENTA REGRESIVA ♥";
  }

  /* ---------- Panel ---------- */
  let panel = null, main, detail, grid, toastEl, lastOpener = null, timer = 0, lastOpenCount = -1, cleanup = null, toastTimer = 0;
  const q = id => panel.querySelector("#" + id);

  function build() {
    panel = document.createElement("div");
    panel.className = "gift-panel"; panel.id = "giftPanel"; panel.hidden = true;
    panel.setAttribute("role", "dialog"); panel.setAttribute("aria-modal", "true"); panel.setAttribute("aria-labelledby", "gpTitle");
    panel.innerHTML = `
      <button class="gp-close" id="gpClose" type="button" aria-label="Cerrar">✕</button>
      <div class="gp-main" id="gpMain">
        <div class="race-ribbon" aria-hidden="true"></div>
        <p class="kicker">${esc(REGALOS.kicker)}</p>
        <h2 class="display gp-title" id="gpTitle">${esc(REGALOS.titulo)}</h2>
        <p class="gp-lead">${esc(REGALOS.texto)}</p>
        <div class="gp-clock" id="gpClock">
          <p class="gp-clock-label">Para nuestro aniversario faltan</p>
          <div class="gp-digits" role="timer">
            <div class="gp-cell"><b id="gpD">00</b><span>días</span></div><i>:</i>
            <div class="gp-cell"><b id="gpH">00</b><span>horas</span></div><i>:</i>
            <div class="gp-cell"><b id="gpM">00</b><span>min</span></div><i>:</i>
            <div class="gp-cell"><b id="gpS">00</b><span>seg</span></div>
          </div>
        </div>
        <p class="gp-today" id="gpToday" hidden>${esc(REGALOS.hoyEsElDia)}</p>
        <p class="gp-next" id="gpNext"></p>
        <div class="gp-road" aria-hidden="true">
          <div class="gp-road-line"><i id="gpFill"></i></div>
          <div class="gp-road-ticks" id="gpTicks"></div>
          <div class="gp-road-bike" id="gpBike"></div>
        </div>
        <div class="gp-grid" id="gpGrid"></div>
        <p class="gp-toast" id="gpToast" aria-live="polite"></p>
      </div>
      <div class="gp-detail" id="gpDetail" hidden></div>`;
    document.body.appendChild(panel);
    main = q("gpMain"); detail = q("gpDetail"); grid = q("gpGrid"); toastEl = q("gpToast");
    q("gpClose").addEventListener("click", closePanel);

    // posiciones de la carretera
    q("gpTicks").innerHTML = list.map((g, i) => `<i style="left:${i / (list.length - 1) * 100}%"><em>${dayOf(g.date)}</em></i>`).join("");
    const bike = q("gpBike"), tpl = $("tplBike");
    if (document.body.classList.contains("has-bike-img") && typeof CONFIG !== "undefined" && CONFIG.bikeImage) {
      const im = new Image(); im.className = "bike-svg bike-img"; im.alt = ""; im.src = CONFIG.bikeImage; bike.appendChild(im);
    } else if (tpl) bike.appendChild(tpl.content.cloneNode(true));

    grid.addEventListener("click", e => {
      const tile = e.target.closest(".gp-tile"); if (!tile) return;
      const g = list[Number(tile.dataset.i)];
      if (!isOpen(g.i)) { lockedNudge(tile, g); return; }
      if (g.finale && isLocked()) { launchStory(); return; } // el regalo final = corazón de 7 toques + toda la historia
      openGift(g, tile);
    });
  }

  function launchStory() {
    SFX.open(); buzz([30, 40, 80]);
    closePanel(true);
    if (typeof window.beginAnnivStory === "function") window.beginAnnivStory();
  }

  function renderGrid() {
    grid.innerHTML = list.map(g => {
      const open = isOpen(g.i), done = wasSeen(g.i);
      const state = !open ? "is-locked" : done ? "is-opened" : "is-new";
      const status = !open ? `Se abre el ${short(g.date)} · ${clock(g.time)}` : done ? "Abierto ♥" : "¡Ábrelo!";
      return `<button type="button" class="gp-tile ${state}" data-i="${g.i}" ${!open ? 'aria-disabled="true"' : ""}>
        <span class="gp-day">Día ${g.i + 1}</span>
        <span class="gp-date">${short(g.date)}</span>
        <span class="gp-ico">${icon(g.icon)}${!open ? '<svg class="gp-lock" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5" fill="#171315" stroke="#D6AD60" stroke-width="1.6"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="#D6AD60" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="16" r="1.6" fill="#D6AD60"/></svg>' : ""}</span>
        <span class="gp-name">${open ? esc(g.title) : "Sorpresa"}</span>
        <span class="gp-sub">${open ? "" : esc(g.teaser)}</span>
        <span class="gp-state">${status}</span>
      </button>`;
    }).join("");
  }

  function paintClock() {
    const t = now(), left = T_END - t;
    const over = left <= 0;
    q("gpClock").hidden = over; q("gpToday").hidden = !over;
    if (!over) {
      const r = split(left);
      q("gpD").textContent = p2(r.d); q("gpH").textContent = p2(r.h); q("gpM").textContent = p2(r.m); q("gpS").textContent = p2(r.s);
    }
    const nxt = list.find(g => t < g.t), nextEl = q("gpNext");
    if (nxt) {
      const r = split(nxt.t - t);
      nextEl.textContent = `Próximo regalo en ${r.d ? r.d + " d " : ""}${p2(r.h)}:${p2(r.m)}:${p2(r.s)}`;
    } else nextEl.textContent = "Todos los regalos están desbloqueados ♥";
    const pct = Math.min(1, Math.max(0, (t - T_FIRST) / (T_LAST - T_FIRST))) * 100;
    q("gpFill").style.width = pct + "%"; q("gpBike").style.left = pct + "%";
  }

  function tick() {
    if (!panel || panel.hidden) return;
    paintClock();
    const n = list.filter(g => isOpen(g.i)).length;
    if (lastOpenCount >= 0 && n > lastOpenCount) { // se acaba de pasar la medianoche
      renderGrid(); paintBadge();
      if (detail.hidden) { SFX.chime(); buzz([40, 30, 80]); confetti.burst(innerWidth / 2, innerHeight * .35, 110, 12); toast("¡Se desbloqueó un regalo nuevo! ♥"); }
    }
    lastOpenCount = n;
  }

  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add("on");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove("on"), 3600);
  }
  function lockedNudge(tile, g) {
    tile.classList.remove("is-shake"); void tile.offsetWidth; tile.classList.add("is-shake");
    buzz(25); SFX.pop();
    toast(`Todavía no ⏳ Este regalo se abre el ${long(g.date)} a las ${clock(g.time)}.`);
  }

  /* ---------- Abrir / cerrar el panel ---------- */
  function openPanel(opener) {
    if (!panel) build();
    if (!panel.hidden) return;
    if (typeof ride !== "undefined" && typeof currentSlide !== "undefined" && currentSlide === 5) ride.stopSound();
    lastOpener = opener || null;
    showMain();
    panel.hidden = false; panel.scrollTop = 0;
    setPageLocked(true);
    lastOpenCount = -1; paintClock(); tick();
    clearInterval(timer); timer = setInterval(tick, 1000);
    q("gpClose").focus({ preventScroll: true });
  }
  function closePanel(force) {
    if (isLocked() && !force) return;
    if (!panel || panel.hidden) return;
    if (cleanup) { cleanup(); cleanup = null; }
    clearInterval(timer);
    panel.hidden = true; setPageLocked(false);
    paintBadge();
    if (lastOpener && document.contains(lastOpener)) lastOpener.focus({ preventScroll: true });
  }
  function showMain() {
    if (cleanup) { cleanup(); cleanup = null; }
    detail.hidden = true; detail.innerHTML = ""; main.hidden = false;
    renderGrid(); paintBadge();
  }
  fab.addEventListener("click", () => { SFX.pop(); openPanel(fab); });
  if (coverBtn) coverBtn.addEventListener("click", () => { SFX.pop(); openPanel(coverBtn); });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape" || !panel || panel.hidden) return;
    if (!detail.hidden) { showMain(); const t = grid.querySelector(".gp-tile"); if (t) t.focus({ preventScroll: true }); } else closePanel();
  });

  /* ---------- Un regalo ---------- */
  const couponHTML = g => {
    if (!g.coupon && !g.bigHeart) return "";
    const big = g.bigHeart ? `<svg class="gd-bigheart" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><use href="#ic-heart" width="100" height="100"/></svg>` : "";
    const txt = g.coupon ? `<small>Vale por</small><strong>${esc(g.coupon)}</strong>` : "";
    return `<div class="gd-coupon${g.bigHeart ? " has-bigheart" : ""}">${big}${txt}</div>`;
  };

  function openGift(g, opener) {
    const already = seen.has(g.i);
    const inScratch = g.mechanic === "scratch" && !already;
    const photo = g.photo ? `<figure class="gd-photo"><img src="${esc(g.photo)}" alt="" decoding="async"></figure>` : "";
    detail.innerHTML = `
      <div class="gd-wrap">
        <button class="gd-back" type="button">← Mis regalos</button>
        <p class="kicker">Regalo ${g.i + 1} de ${list.length} · ${esc(long(g.date))}</p>
        <h2 class="display gd-title">${esc(g.title)}</h2>
        <div class="gd-stage" id="gdStage"></div>
        <div class="gd-reveal" id="gdReveal" hidden>
          ${photo}
          <p class="gd-msg">${html(g.message)}</p>
          ${inScratch ? "" : couponHTML(g)}
          <p class="gd-sign">${esc(REGALOS.firma)}</p>
          ${g.finale ? `<button class="race-button gd-letter" id="gdLetter" type="button">${esc(g.button || "VER NUESTRA CARTA ♥")}</button>` : ""}
        </div>
      </div>`;
    main.hidden = true; detail.hidden = false; panel.scrollTop = 0;
    const stage = detail.querySelector("#gdStage"), reveal = detail.querySelector("#gdReveal");
    const back = detail.querySelector(".gd-back");
    back.addEventListener("click", () => { showMain(); const t = grid.querySelector(`[data-i="${g.i}"]`); if (t) t.focus({ preventScroll: true }); });
    const letter = detail.querySelector("#gdLetter");
    if (letter) letter.addEventListener("click", () => { SFX.open(); closePanel(); goToSlide(6); });

    const show = (celebrate) => {
      seen.add(g.i); save(); paintBadge();
      if (g.mechanic !== "scratch") stage.hidden = true;
      reveal.hidden = false; reveal.classList.add("is-in");
      if (celebrate) celebrateGift(g);
      setTimeout(() => reveal.scrollIntoView({ block: "start", behavior: REDUCE ? "auto" : "smooth" }), 80);
    };

    if (already) { // ya lo abrió antes: se muestra directo
      if (g.mechanic === "scratch") stage.hidden = true;
      stage.hidden = true; reveal.hidden = false; reveal.classList.add("is-in");
      back.focus({ preventScroll: true });
      return;
    }
    const mech = { open: mechOpen, scratch: mechScratch, hold: mechHold }[g.mechanic] || mechOpen;
    cleanup = mech(g, stage, show);
    back.focus({ preventScroll: true });
  }

  function celebrateGift(g) {
    if (g.finale) {
      SFX.finish(); buzz([60, 40, 60, 40, 160]);
      confetti.cannons(); confetti.rain(9000);
      setTimeout(() => confetti.cannons(), 900);
      popHearts(innerWidth / 2, innerHeight * .4, 30, 280);
    } else {
      SFX.chime(); buzz([30, 30, 70]);
      confetti.burst(innerWidth / 2, innerHeight * .38, 90, 11); popHearts(innerWidth / 2, innerHeight * .4, 14, 200);
    }
  }

  /* Mecánica 1 · tocar para abrir */
  function mechOpen(g, stage, show) {
    stage.innerHTML = `<button class="gd-open" type="button" aria-label="${esc(g.hint || "Abrir")}">${icon(g.icon, "gd-open-ico")}<span class="gd-open-ring" aria-hidden="true"></span></button><p class="gd-hint">${esc(g.hint || "Toca para abrir")}</p>`;
    const btn = stage.querySelector(".gd-open"); let done = false, tm = 0;
    btn.addEventListener("click", e => {
      if (done) return; done = true;
      btn.classList.add("is-open"); SFX.open(); buzz([20, 30, 50]);
      const c = center(btn); popHearts(c.x, c.y, 16, 170);
      tm = setTimeout(() => show(true), REDUCE ? 50 : 750);
    });
    return () => clearTimeout(tm);
  }

  /* Mecánica 2 · rascar la ruta */
  function mechScratch(g, stage, show) {
    stage.innerHTML = `<div class="gd-scratch"><div class="gd-scratch-under">${couponHTML(g)}</div><canvas class="gd-scratch-cv" aria-hidden="true"></canvas></div>
      <p class="gd-hint">${esc(g.hint || "Rasca con el dedo")}</p>
      <button class="gd-skip" type="button">Revelar sin rascar</button>`;
    const box = stage.querySelector(".gd-scratch"), cv = stage.querySelector("canvas"), ctx = cv.getContext("2d");
    const hint = stage.querySelector(".gd-hint"), skip = stage.querySelector(".gd-skip");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, down = false, last = null, moves = 0, finished = false;

    function paint() {
      const r = box.getBoundingClientRect(); w = Math.round(r.width); h = Math.round(r.height);
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#2a2326"; ctx.fillRect(0, 0, w, h);
      for (let n = 0; n < 520; n++) { ctx.fillStyle = Math.random() < .5 ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.28)"; ctx.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2.4, 1 + Math.random() * 2.4); }
      ctx.strokeStyle = "#D6AD60"; ctx.lineWidth = 4; ctx.setLineDash([22, 16]);
      ctx.beginPath(); ctx.moveTo(0, h - 24); ctx.lineTo(w, h - 24); ctx.stroke(); ctx.setLineDash([]);
      ctx.textAlign = "center";
      ctx.fillStyle = "#FFF8F5"; ctx.font = "italic 800 32px 'Barlow Condensed','Arial Narrow',Impact,sans-serif"; ctx.fillText("RASCA LA RUTA", w / 2, h / 2 - 4);
      ctx.fillStyle = "#F4A6AD"; ctx.font = "italic 600 19px 'Cormorant Garamond',Georgia,serif"; ctx.fillText("tu premio está debajo ♥", w / 2, h / 2 + 24);
    }
    paint();

    function scratchTo(x, y) {
      ctx.globalCompositeOperation = "destination-out"; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineWidth = 46;
      ctx.beginPath(); ctx.moveTo(last ? last.x : x, last ? last.y : y); ctx.lineTo(x + .01, y); ctx.stroke(); last = { x, y };
    }
    function cleared() {
      const data = ctx.getImageData(0, 0, cv.width, cv.height).data, step = Math.max(1, Math.round(14 * dpr));
      let total = 0, clear = 0;
      for (let y = 0; y < cv.height; y += step) for (let x = 0; x < cv.width; x += step) { total++; if (data[(y * cv.width + x) * 4 + 3] < 20) clear++; }
      return clear / total;
    }
    function finish() {
      if (finished) return; finished = true;
      cv.classList.add("is-gone"); hint.hidden = true; skip.hidden = true;
      SFX.open(); buzz([20, 30, 60]);
      setTimeout(() => show(true), REDUCE ? 50 : 450);
    }
    const pos = e => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    cv.addEventListener("pointerdown", e => { if (finished) return; e.preventDefault(); down = true; last = null; try { cv.setPointerCapture(e.pointerId); } catch (_) {} const p = pos(e); scratchTo(p.x, p.y); SFX.pop(); });
    cv.addEventListener("pointermove", e => {
      if (!down || finished) return; e.preventDefault();
      const p = pos(e); scratchTo(p.x, p.y);
      if (++moves % 7 === 0) { buzz(4); if (cleared() > .5) finish(); }
    });
    const up = () => { down = false; last = null; if (!finished && cleared() > .5) finish(); };
    cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
    skip.addEventListener("click", finish);
    return () => { finished = true; };
  }

  /* Mecánica 3 · mantener presionado para arrancar el motor */
  function mechHold(g, stage, show) {
    const D = "M20 108A80 80 0 0 1 180 108";
    stage.innerHTML = `<div class="gd-engine">
        <svg class="gd-tach" viewBox="0 0 200 124" aria-hidden="true" focusable="false">
          <path class="t-track" d="${D}" pathLength="1"/><path class="t-fill" id="gdFill" d="${D}" pathLength="1"/>
          <g id="gdNeedle"><line x1="100" y1="108" x2="100" y2="42"/></g><circle cx="100" cy="108" r="9"/>
        </svg>
        <p class="gd-rpm" id="gdRpm" aria-hidden="true">0%</p>
        <button class="race-button race-button-hot gd-hold" type="button">MANTÉN PRESIONADO</button>
      </div>
      <p class="gd-hint">${esc(g.hint || "Mantén presionado")}</p>`;
    const btn = stage.querySelector(".gd-hold"), fill = stage.querySelector("#gdFill"), needle = stage.querySelector("#gdNeedle"), rpm = stage.querySelector("#gdRpm");
    let p = 0, holding = false, raf = 0, lastT = 0, lastSnd = 0, ended = false;
    const paint = () => {
      fill.style.strokeDasharray = `${p} 1`;
      needle.setAttribute("transform", `rotate(${-90 + p * 180} 100 108)`);
      rpm.textContent = Math.round(p * 100) + "%";
    };
    function frame(t) {
      const dt = Math.min(.05, ((t - lastT) / 1000) || 0); lastT = t;
      p = Math.min(1, Math.max(0, p + (holding ? dt / 2.4 : -dt / 1.1)));
      paint();
      if (holding && t - lastSnd > 170) { SFX.tap(p); buzz(6); lastSnd = t; }
      if (p >= 1 && !ended) {
        ended = true; holding = false; raf = 0;
        btn.textContent = "¡LISTO!"; btn.disabled = true;
        SFX.start(); buzz([40, 40, 120]); setTimeout(() => SFX.engineOff(), 2800);
        const c = center(btn); confetti.burst(c.x, c.y, 80, 12);
        setTimeout(() => show(true), REDUCE ? 50 : 900);
        return;
      }
      raf = (holding || p > 0) ? requestAnimationFrame(frame) : 0;
    }
    const kick = () => { if (!raf && !ended) { lastT = performance.now(); raf = requestAnimationFrame(frame); } };
    const press = () => { if (ended) return; holding = true; btn.classList.add("is-held"); kick(); };
    const release = () => { holding = false; btn.classList.remove("is-held"); };
    btn.addEventListener("pointerdown", e => { e.preventDefault(); try { btn.setPointerCapture(e.pointerId); } catch (_) {} press(); });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(ev => btn.addEventListener(ev, release));
    btn.addEventListener("contextmenu", e => e.preventDefault());
    btn.addEventListener("keydown", e => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); press(); } });
    btn.addEventListener("keyup", e => { if (e.key === " " || e.key === "Enter") release(); });
    btn.addEventListener("blur", release);
    paint();
    return () => { holding = false; ended = true; cancelAnimationFrame(raf); SFX.engineOff(); setTimeout(() => SFX.engineOff(), 1000); };
  }

  /* ---------- Arranque ---------- */
  paintBadge();
  setInterval(paintBadge, 15000); // el punto rojo aparece solo cuando llega la medianoche
  // Mientras no haya abierto el regalo final: la cuenta regresiva con los regalos es lo único que se ve, y no hay forma de cerrarla.
  // (Una vez vista la historia ya no se abre sola: los regalos se ven con el botón del regalito.)
  if (isLocked()) openPanel(null);
})();
