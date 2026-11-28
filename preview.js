/* SOLO PARA REVISAR. Es opcional: puedes borrar este archivo y su <script> de index.html.
   No hace nada visible si abres la página normalmente.

   Atajos (se añaden a la dirección de la página):
     ?saltar=1        salta la bienvenida (corazón y contador) y entra directo a la portada
     ?pantalla=3      entra directo a la pantalla 1-7 (implica saltar la bienvenida)
     ?vista=1         muestra un botón "Vista previa" con accesos rápidos a cada parte
     ?fecha=2026-12-01          simula que hoy es ese día (para probar los regalos; el reloj sigue corriendo)
     ?fecha=2026-12-01&hora=23:59:50   igual, con hora: así ves cómo se desbloquea a las 00:00
   Ejemplo: index.html?pantalla=6&vista=1 */
(function () {
  var q = new URLSearchParams(location.search);
  var pantalla = parseInt(q.get("pantalla"), 10);
  var fecha = q.get("fecha"), offset = 0;
  if (fecha) {
    var sim = new Date(fecha + "T" + (q.get("hora") || "12:00:00")).getTime();
    if (!isNaN(sim)) offset = sim - Date.now();
  }
  window.PREVIEW = {
    offset: offset,
    skipIntro: q.get("saltar") === "1" || (pantalla >= 1 && pantalla <= 7),
    slide: pantalla >= 1 && pantalla <= 7 ? pantalla - 1 : 0
  };
  if (q.get("vista") !== "1") return;

  var css = document.createElement("style");
  css.textContent =
    "#pv{position:fixed;z-index:99999;top:max(8px,env(safe-area-inset-top));left:8px;font:600 14px system-ui,sans-serif}" +
    "#pv>button{min-height:44px;padding:0 14px;border:0;border-radius:22px;background:#171315;color:#fff;opacity:.9}" +
    "#pv .pv-box{display:none;margin-top:6px;padding:10px;border-radius:14px;background:rgba(23,19,21,.96);color:#fff;width:220px}" +
    "#pv.open .pv-box{display:grid;gap:6px}" +
    "#pv .pv-box p{margin:0 0 2px;font-weight:400;font-size:12px;opacity:.8}" +
    "#pv .pv-box a{display:block;padding:11px 12px;border-radius:10px;background:#3a2c30;color:#fff;text-decoration:none;text-align:center}" +
    "#pv .pv-box a.on{background:#C1121F}";
  document.head.appendChild(css);

  var items = [["", "Bienvenida (corazón + contador)"], ["saltar=1", "Portada sin bienvenida"],
    ["pantalla=2", "2 · Nuestra canción"], ["pantalla=3", "3 · Doce razones"], ["pantalla=4", "4 · Galería"],
    ["pantalla=5", "5 · Rosas y poema"], ["pantalla=6", "6 · Enciende nuestro amor"], ["pantalla=7", "7 · Carta final"]];
  var box = document.createElement("div");
  box.id = "pv";
  box.innerHTML = '<button type="button">Vista previa</button><div class="pv-box"><p>Solo para revisar. Elige dónde entrar:</p>' +
    items.map(function (i) { return '<a href="?vista=1' + (i[0] ? "&" + i[0] : "") + '">' + i[1] + "</a>"; }).join("") + "</div>";
  box.firstChild.addEventListener("click", function () { box.classList.toggle("open"); });
  document.addEventListener("DOMContentLoaded", function () { document.body.appendChild(box); });
  if (document.body) document.body.appendChild(box);
})();
