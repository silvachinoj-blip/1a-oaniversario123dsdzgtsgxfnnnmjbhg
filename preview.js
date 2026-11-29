/* SOLO PARA REVISAR. Es opcional: puedes borrar este archivo y su <script> de index.html cuando termines.
   Si abres la página normal (sin nada extra en la dirección), no hace absolutamente nada.

   Se usa agregando cosas al final de la dirección de la página:
     ?vista=1               muestra el botón "Vista previa" con accesos rápidos (lo más fácil)
     ?fecha=2026-12-02      simula que hoy es ese día (sin hora: mediodía; el 2 de dic: 7:00 pm)
     ?fecha=2026-12-02T10:30   igual, con hora (sin hora se usa el mediodía)
     ?saltar=1              se salta la bienvenida (corazón y contador de meses)
     ?pantalla=5            entra directo a la pantalla 1-7 (también salta la bienvenida)
     ?intro=1               vuelve a mostrar la bienvenida aunque ya la hayas visto
     ?reiniciar=1           borra lo que la página guardó (regalos abiertos y bienvenida vista)
   Se pueden combinar:  index.html?vista=1&fecha=2026-12-02&saltar=1 */
(function () {
  var q = new URLSearchParams(location.search);
  var pantalla = parseInt(q.get("pantalla"), 10);
  var hayPantalla = pantalla >= 1 && pantalla <= 7;
  var P = window.PREVIEW = { skipIntro: q.get("saltar") === "1" || hayPantalla, slide: hayPantalla ? pantalla - 1 : 0, offset: 0 };

  if (q.get("reiniciar") === "1") {
    try { Object.keys(localStorage).filter(function (k) { return k.indexOf("aniv-") === 0; }).forEach(function (k) { localStorage.removeItem(k); }); } catch (e) {}
  }
  var f = q.get("fecha"), simulada = "";
  var m = f && /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{1,2}):(\d{2}))?$/.exec(f);
  if (m) {
    var t = new Date(+m[1], +m[2] - 1, +m[3], m[4] ? +m[4] : (m[1] + "-" + m[2] + "-" + m[3] === "2026-12-02" ? 19 : 12), m[5] ? +m[5] : 0, 0).getTime(); // sin hora: mediodía (el 2 de dic: 7 pm)
    P.offset = t - Date.now(); // el reloj sigue corriendo desde esa fecha
    simulada = f;
  }
  if (q.get("vista") !== "1") return;

  function ir(cambios) {
    var n = new URLSearchParams(location.search);
    Object.keys(cambios).forEach(function (k) { if (cambios[k] === null) n.delete(k); else n.set(k, cambios[k]); });
    n.set("vista", "1");
    location.search = n.toString();
  }
  var css = document.createElement("style");
  css.textContent =
    "#pv{position:fixed;z-index:2147483000;top:max(8px,env(safe-area-inset-top));left:64px;font:600 14px system-ui,sans-serif}" +
    "#pv .pv-bar{display:flex;align-items:center;gap:6px}" +
    "#pv .pv-bar button{min-height:44px;min-width:44px;padding:0 14px;border:1px solid #D6AD60;border-radius:22px;background:#171315;color:#fff;font:inherit}" +
    "#pv .pv-bar .pv-day{min-width:0;padding:0 12px;border-radius:22px;background:#C1121F;border:1px solid #D6AD60;color:#fff;min-height:44px;display:grid;place-items:center;font-size:13px;white-space:nowrap}" +
    "#pv .pv-box{display:none;margin-top:6px;padding:10px;border-radius:14px;background:rgba(23,19,21,.97);color:#fff;width:min(260px,calc(100vw - 80px));max-height:calc(100vh - 80px);overflow:auto}" +
    "#pv.open .pv-box{display:block}" +
    "#pv h4{margin:10px 0 6px;font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#D6AD60}" +
    "#pv h4:first-child{margin-top:0}" +
    "#pv .pv-row{display:flex;flex-wrap:wrap;gap:6px}" +
    "#pv .pv-row button{min-height:40px;min-width:40px;padding:0 10px;border:0;border-radius:10px;background:#3a2c30;color:#fff;font:inherit}" +
    "#pv .pv-row button.on{background:#C1121F}" +
    "#pv .pv-row button.wide{flex:1 1 100%}" +
    "#pv p{margin:8px 0 0;font-weight:400;font-size:12px;opacity:.85}";
  document.head.appendChild(css);

  var box = document.createElement("div");
  box.id = "pv";
  var fechas = [["2026-11-27", "27 nov (antes)"], ["2026-11-28", "Día 1 · 28 nov"], ["2026-11-29", "Día 2 · 29 nov"], ["2026-11-30", "Día 3 · 30 nov"], ["2026-12-01", "Día 4 · 1 dic"], ["2026-12-02T12:00", "2 dic · antes de las 7 pm"], ["2026-12-02T19:00", "Día 5 · 2 dic 7:00 pm"]];
  var MES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  function etiqueta() { var d = new Date(Date.now() + P.offset); return d.getDate() + " " + MES[d.getMonth()]; }
  var h = '<div class="pv-bar"><button type="button" id="pvToggle">Vista previa</button>' +
    '<button type="button" data-dia="-1" aria-label="Día anterior">◀</button>' +
    '<span class="pv-day" id="pvDay" aria-live="polite">' + (simulada ? etiqueta() : "hoy") + '</span>' +
    '<button type="button" data-dia="1" aria-label="Día siguiente">▶</button></div><div class="pv-box">';
  h += "<h4>Reloj de los regalos</h4><div class=\"pv-row\">";
  fechas.forEach(function (d) { h += '<button type="button" class="wide' + (simulada.indexOf(d[0]) === 0 ? " on" : "") + '" data-fecha="' + d[0] + '">' + d[1] + "</button>"; });
  h += '<button type="button" class="wide" data-fecha="">Fecha real de hoy</button></div>';
  h += "<h4>Bienvenida</h4><div class=\"pv-row\"><button type=\"button\" class=\"wide\" data-saltar=\"" + (q.get("saltar") === "1" ? "0" : "1") + '">' + (q.get("saltar") === "1" ? "Ver la bienvenida" : "Saltar la bienvenida") + "</button></div>";
  h += "<h4>Ir a la pantalla</h4><div class=\"pv-row\">";
  for (var i = 1; i <= 7; i++) h += '<button type="button" data-pantalla="' + i + '"' + (hayPantalla && pantalla === i ? ' class="on"' : "") + ">" + i + "</button>";
  h += "</div><h4>Limpiar</h4><div class=\"pv-row\"><button type=\"button\" class=\"wide\" data-reiniciar=\"1\">Reiniciar todo (borra lo guardado)</button></div>";
  h += "<p>" + (simulada ? "Reloj simulado: " + simulada : "Reloj real") + ". Solo para revisar.</p></div>";
  box.innerHTML = h;
  // Salta un día adelante/atrás sin recargar: mueve el reloj simulado y vuelve a abrir el panel de regalos
  function saltarDia(n) {
    var ahora = new Date(Date.now() + P.offset);
    var dd = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate() + n), hr = (dd.getMonth() === 11 && dd.getDate() === 2) ? 19 : 12; // el 2 de dic se abre a las 7 pm
    var destino = new Date(dd.getFullYear(), dd.getMonth(), dd.getDate(), hr, 0, 0).getTime();
    P.offset = destino - Date.now(); simulada = "x";
    var d = new Date(destino), iso = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    try { var u = new URL(location.href); u.searchParams.set("fecha", iso); history.replaceState(null, "", u.toString()); } catch (e) {}
    document.getElementById("pvDay").textContent = etiqueta();
    box.classList.remove("open");
    var cerrar = document.getElementById("gpClose"), fab = document.getElementById("giftBtn");
    if (!fab || document.body.classList.contains("is-intro")) return;
    var panel = document.getElementById("giftPanel");
    if (panel && !panel.hidden && cerrar) cerrar.click();      // lo cierra para que se vuelvan a pintar los días
    setTimeout(function () { fab.click(); }, 180);              // y lo abre otra vez con el nuevo día
  }
  box.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.hasAttribute("data-dia")) { saltarDia(parseInt(b.dataset.dia, 10)); return; }
    if (b.id === "pvToggle") { box.classList.toggle("open"); return; }
    if (b.hasAttribute("data-fecha")) ir({ fecha: b.dataset.fecha || null, reiniciar: null });
    else if (b.hasAttribute("data-saltar")) ir({ saltar: b.dataset.saltar === "1" ? "1" : null, pantalla: null, reiniciar: null });
    else if (b.hasAttribute("data-pantalla")) ir({ pantalla: b.dataset.pantalla, reiniciar: null });
    else if (b.hasAttribute("data-reiniciar")) ir({ reiniciar: "1", fecha: null, pantalla: null, saltar: null });
  });
  document.body.appendChild(box);
})();
