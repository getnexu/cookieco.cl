/* Decoración de fiestas — Cookie Co · hecho por GetNexus (getnexus.cl)
   Se activa sola del 1 de diciembre al 6 de enero (hora de Santiago) y desaparece sola después.
   Para revisarla fuera de fecha: ?navidad=1  ·  para ocultarla: ?navidad=0
   Todo es decorativo: no recibe clics (pointer-events:none) y no tapa textos ni botones.
   La web se arma con React, así que la decoración se vuelve a poner sola si una sección se redibuja. */
(function () {
  "use strict";
  var q = (location.search.match(/[?&]navidad=([01])/) || [])[1];
  var hoy = new Date().toLocaleDateString("en-CA", { timeZone: "America/Santiago" }).split("-");
  var mes = +hoy[1], dia = +hoy[2];
  var temporada = mes === 12 || (mes === 1 && dia <= 6);
  if (q === "0" || (!temporada && q !== "1")) return;

  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var movil = function () { return innerWidth < 760; };
  var COL = ["#E63946", "#2BA84A", "#F4B400", "#3A86FF", "#FF5FA2", "#7B3FBF", "#14B8A6", "#FF8A00"];

  /* ---------- estilos ---------- */
  var css = [
    "html.cn-fiestas{--cn-rojo:#E63946;--cn-verde:#2BA84A;--cn-oro:#F4B400}",
    ".cn-capa{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:0}",
    ".cn-capa.cn-libre{overflow:visible;z-index:2}",
    ".cn-sec{position:relative}",
    ".cn-x{position:absolute;pointer-events:none}",
    /* luces bajo el menú */
    ".cn-luces{position:absolute;left:0;right:0;top:100%;height:30px;pointer-events:none;overflow:hidden;z-index:1}",
    ".cn-luces svg{position:absolute;left:0;top:0;width:100%;height:30px;overflow:visible}",
    ".cn-foco{position:absolute;top:0;width:9px;height:14px;margin-left:-4.5px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:var(--c);box-shadow:0 0 8px 2px var(--c),0 0 18px 4px color-mix(in srgb,var(--c) 45%,transparent)}",
    ".cn-foco::before{content:'';position:absolute;left:1.5px;top:-4px;width:6px;height:5px;border-radius:2px;background:#4B5D4B}",
    ".cn-foco::after{content:'';position:absolute;left:2px;top:2px;width:3px;height:4px;border-radius:50%;background:rgba(255,255,255,.75)}",
    "html.cn-anim .cn-foco{animation:cn-titila 2.4s ease-in-out infinite;animation-delay:var(--dl,0s)}",
    "@keyframes cn-titila{0%,100%{opacity:1;filter:brightness(1.15)}50%{opacity:.38;filter:brightness(.8)}}",
    /* gorro en el logo */
    ".cn-gorro{position:absolute;z-index:3;pointer-events:none;width:34px;left:-9px;top:-17px;transform:rotate(-22deg);filter:drop-shadow(0 2px 2px rgba(0,0,0,.2))}",
    ".cn-gorro svg{display:block;width:100%;height:auto}",
    /* esferas colgantes */
    ".cn-colg{top:0;transform-origin:50% 0;opacity:0;transition:opacity 1s ease calc(var(--i,0)*.1s)}",
    ".cn-on .cn-colg{opacity:1}",
    "html.cn-anim .cn-on .cn-colg{animation:cn-mecer var(--dur,6s) ease-in-out calc(var(--i,0)*-.8s) infinite}",
    ".cn-hilo{display:block;width:2px;height:var(--hilo,40px);margin:0 auto;background:linear-gradient(#C9A227,#F7D774)}",
    ".cn-colg svg{display:block;width:var(--t,40px);height:auto;margin-top:-2px;overflow:visible;filter:drop-shadow(0 8px 10px rgba(69,38,108,.28))}",
    "@keyframes cn-mecer{0%,100%{transform:rotate(-3.5deg)}50%{transform:rotate(3.5deg)}}",
    /* sello «¡Felices Fiestas!» */
    ".cn-sello{z-index:3;opacity:0;transform:scale(.6) rotate(-10deg);transition:opacity .7s ease .6s,transform .9s cubic-bezier(.3,1.6,.5,1) .6s}",
    ".cn-on .cn-sello{opacity:1;transform:scale(1) rotate(-8deg)}",
    "html.cn-anim .cn-on .cn-sello svg{animation:cn-late 3.2s ease-in-out 1.6s infinite}",
    "@keyframes cn-late{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}",
    ".cn-sello svg{display:block;width:100%;height:auto;overflow:visible;filter:drop-shadow(0 10px 14px rgba(69,38,108,.3))}",
    /* figuras a los costados y moño */
    ".cn-fig{opacity:0;transform:translateY(16px) rotate(var(--r,0deg));transition:opacity .9s ease calc(var(--i,0)*.15s),transform 1s cubic-bezier(.3,1.4,.5,1) calc(var(--i,0)*.15s)}",
    ".cn-on .cn-fig{opacity:1;transform:rotate(var(--r,0deg))}",
    ".cn-fig svg{display:block;width:100%;height:auto;overflow:visible;filter:drop-shadow(0 8px 12px rgba(69,38,108,.25))}",
    "html.cn-anim .cn-on .cn-fig.cn-flota svg{animation:cn-flota 5s ease-in-out infinite;animation-delay:calc(var(--i,0)*-1.3s)}",
    "@keyframes cn-flota{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}",
    "@media (max-width:1379px){.cn-margen{display:none}}",
    /* chispas que caen */
    ".cn-lluvia{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:45}",
    ".cn-gota{position:absolute;top:-30px;left:var(--x);opacity:.72}",
    "html.cn-anim .cn-gota{animation:cn-cae var(--dur,12s) linear var(--dl,0s) infinite}",
    "html.cn-anim .cn-gota>i{animation:cn-gira var(--g,3s) linear infinite}",
    ".cn-gota>i{display:block}",
    ".cn-chispa{width:5px;height:13px;border-radius:3px;background:var(--c)}",
    ".cn-copo{color:var(--c);font-style:normal;font-size:var(--t,14px);line-height:1;text-shadow:0 0 6px rgba(255,255,255,.9)}",
    "@keyframes cn-cae{0%{transform:translate3d(0,0,0)}50%{transform:translate3d(var(--dx,20px),55vh,0)}100%{transform:translate3d(0,112vh,0)}}",
    "@keyframes cn-gira{to{transform:rotate(360deg)}}",
    "html:not(.cn-anim) .cn-lluvia{display:none}"
  ].join("");
  var st = document.createElement("style"); st.id = "cn-estilos"; st.textContent = css; document.head.appendChild(st);
  document.documentElement.classList.add("cn-fiestas");
  if (!reduce) document.documentElement.classList.add("cn-anim");

  /* ---------- dibujos ---------- */
  var nId = 0;
  function esfera(c, tipo) {
    var id = "cng" + (nId++);
    var deco = tipo === 0 ? '<path d="M3 26 Q24 33 45 26" stroke="#fff" stroke-width="3" fill="none" opacity=".85"/><path d="M4 33 Q24 40 44 33" stroke="' + "#F7D774" + '" stroke-width="2.5" fill="none"/>'
      : tipo === 1 ? '<circle cx="15" cy="28" r="3" fill="#fff" opacity=".9"/><circle cx="26" cy="35" r="3" fill="#fff" opacity=".9"/><circle cx="35" cy="24" r="3" fill="#fff" opacity=".9"/><circle cx="22" cy="20" r="2.2" fill="#F7D774"/><circle cx="33" cy="38" r="2.2" fill="#F7D774"/>'
      : '<path d="M24 15 L27 24 L36 24 L29 30 L31.5 39 L24 33.5 L16.5 39 L19 30 L12 24 L21 24 Z" fill="#F7D774" opacity=".95"/>';
    return '<svg viewBox="0 0 48 58" aria-hidden="true"><defs><radialGradient id="' + id + '" cx="35%" cy="32%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="' + c + '"/><stop offset="1" stop-color="' + c + '" stop-opacity="1"/></radialGradient></defs>' +
      '<rect x="18" y="2" width="12" height="9" rx="2" fill="#E2B93B"/><rect x="18" y="8" width="12" height="2" fill="#B88A12"/>' +
      '<circle cx="24" cy="32" r="22" fill="url(#' + id + ')"/><circle cx="24" cy="32" r="22" fill="none" stroke="rgba(0,0,0,.12)"/>' + deco +
      '<ellipse cx="15" cy="22" rx="5" ry="7" fill="#fff" opacity=".45" transform="rotate(30 15 22)"/></svg>';
  }
  var DIB = {
    gorro: '<svg viewBox="0 0 60 50" aria-hidden="true"><path d="M6 40 C12 18 26 4 44 8 C52 10 56 18 54 26 C50 20 44 18 40 22 C36 28 38 36 40 40 Z" fill="#E63946"/><path d="M14 40 C18 26 28 14 40 12" stroke="#B8232F" stroke-width="3" fill="none" opacity=".5"/><rect x="2" y="36" width="44" height="12" rx="6" fill="#fff"/><circle cx="54" cy="28" r="6.5" fill="#fff"/></svg>',
    jengibre: '<svg viewBox="0 0 80 96" aria-hidden="true"><path d="M40 4 a14 14 0 0 1 14 14 a14 14 0 0 1 -5 10 L66 34 a8 8 0 0 1 -4 15 L52 46 L52 60 L62 84 a8 8 0 0 1 -14 6 L40 72 L32 90 a8 8 0 0 1 -14 -6 L28 60 L28 46 L18 49 a8 8 0 0 1 -4 -15 L31 28 a14 14 0 0 1 -5 -10 A14 14 0 0 1 40 4 Z" fill="#C8783A"/><path d="M40 4 a14 14 0 0 1 14 14 a14 14 0 0 1 -5 10 L66 34 a8 8 0 0 1 -4 15 L52 46 L52 60 L62 84 a8 8 0 0 1 -14 6 L40 72 L32 90 a8 8 0 0 1 -14 -6 L28 60 L28 46 L18 49 a8 8 0 0 1 -4 -15 L31 28 a14 14 0 0 1 -5 -10 A14 14 0 0 1 40 4 Z" fill="none" stroke="#fff" stroke-width="2.2" stroke-dasharray="4 3" transform="translate(40 48) scale(.86) translate(-40 -48)"/><circle cx="35" cy="16" r="2.4" fill="#3B1F12"/><circle cx="45" cy="16" r="2.4" fill="#3B1F12"/><path d="M35 23 Q40 27 45 23" stroke="#3B1F12" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="40" cy="40" r="3.4" fill="#E63946"/><circle cx="40" cy="50" r="3.4" fill="#2BA84A"/><circle cx="40" cy="60" r="3.4" fill="#F4B400"/><path d="M30 34 L40 38 L50 34 L50 41 L40 38 L30 41 Z" fill="#3A86FF"/></svg>',
    baston: '<svg viewBox="0 0 50 110" aria-hidden="true"><defs><clipPath id="cnbc"><path d="M14 104 L14 30 A18 18 0 0 1 50 30 L50 36 L38 36 L38 30 A6 6 0 0 0 26 30 L26 104 Z"/></clipPath></defs><path d="M14 104 L14 30 A18 18 0 0 1 50 30 L50 36 L38 36 L38 30 A6 6 0 0 0 26 30 L26 104 Z" fill="#fff" stroke="#E7DDF3" stroke-width="1"/><g clip-path="url(#cnbc)" fill="#E63946"><path d="M0 20 L60 -10 L60 -2 L0 28Z"/><path d="M0 40 L60 10 L60 18 L0 48Z"/><path d="M0 60 L60 30 L60 38 L0 68Z"/><path d="M0 80 L60 50 L60 58 L0 88Z"/><path d="M0 100 L60 70 L60 78 L0 108Z"/><path d="M0 120 L60 90 L60 98 L0 128Z"/></g><circle cx="22" cy="96" r="0" /></svg>',
    regalo: function (c, cinta) { return '<svg viewBox="0 0 80 80" aria-hidden="true"><rect x="8" y="30" width="64" height="46" rx="5" fill="' + c + '"/><rect x="4" y="22" width="72" height="14" rx="4" fill="' + c + '"/><rect x="4" y="22" width="72" height="14" rx="4" fill="#000" opacity=".1"/><rect x="34" y="22" width="12" height="54" fill="' + cinta + '"/><path d="M40 22 C30 6 14 8 18 18 C21 24 32 23 40 22 Z" fill="' + cinta + '"/><path d="M40 22 C50 6 66 8 62 18 C59 24 48 23 40 22 Z" fill="' + cinta + '"/><circle cx="40" cy="22" r="5" fill="' + cinta + '"/><circle cx="20" cy="54" r="3" fill="#fff" opacity=".55"/><circle cx="58" cy="62" r="3" fill="#fff" opacity=".55"/><circle cx="56" cy="44" r="2.4" fill="#fff" opacity=".55"/></svg>'; },
    estrella: '<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M30 3 L37.5 21 L57 22.5 L42 35 L46.5 54 L30 44 L13.5 54 L18 35 L3 22.5 L22.5 21 Z" fill="#F4B400" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/><path d="M30 12 L34 23" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".7"/></svg>',
    acebo: '<svg viewBox="0 0 90 60" aria-hidden="true"><path d="M44 34 C36 22 22 26 10 18 C14 26 8 30 12 36 C20 34 24 42 30 40 C34 36 40 38 44 34 Z" fill="#2BA84A"/><path d="M46 34 C54 22 68 26 80 18 C76 26 82 30 78 36 C70 34 66 42 60 40 C56 36 50 38 46 34 Z" fill="#23913F"/><circle cx="40" cy="38" r="6" fill="#E63946"/><circle cx="50" cy="38" r="6" fill="#E63946"/><circle cx="45" cy="30" r="6" fill="#C9283A"/><circle cx="43" cy="28" r="1.8" fill="#fff" opacity=".7"/></svg>',
    mono: '<svg viewBox="0 0 160 90" aria-hidden="true"><path d="M80 34 C60 4 18 0 22 26 C25 44 58 42 80 36 Z" fill="#E63946"/><path d="M80 34 C100 4 142 0 138 26 C135 44 102 42 80 36 Z" fill="#E63946"/><path d="M78 34 C64 14 36 10 34 24" stroke="#B8232F" stroke-width="3" fill="none"/><path d="M82 34 C96 14 124 10 126 24" stroke="#B8232F" stroke-width="3" fill="none"/><path d="M74 38 L58 86 L70 80 L76 90 L80 42 Z" fill="#C9283A"/><path d="M86 38 L102 86 L90 80 L84 90 L80 42 Z" fill="#C9283A"/><rect x="68" y="24" width="24" height="20" rx="8" fill="#F04D5B"/><rect x="72" y="27" width="8" height="5" rx="2.5" fill="#fff" opacity=".5"/></svg>',
    sello: '<svg viewBox="0 0 220 120" aria-hidden="true"><defs><pattern id="cnrayas" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="16" height="16" fill="#fff"/><rect width="8" height="16" fill="#E63946"/></pattern></defs><rect x="4" y="10" width="212" height="100" rx="50" fill="url(#cnrayas)"/><rect x="14" y="20" width="192" height="80" rx="40" fill="#5E3691"/><text x="110" y="56" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="30" fill="#fff">¡Felices</text><text x="110" y="88" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="30" fill="#F7D774">Fiestas!</text><circle cx="30" cy="60" r="4" fill="#F7D774"/><circle cx="190" cy="60" r="4" fill="#F7D774"/></svg>'
  };

  function el(tag, cls, html, estilo) { var e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; if (estilo) e.setAttribute("style", estilo); e.setAttribute("aria-hidden", "true"); return e; }
  var vista = "IntersectionObserver" in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("cn-on"); vista.unobserve(e.target); } }); }, { rootMargin: "0px 0px -10% 0px" }) : null;
  function mostrar(capa) { vista ? vista.observe(capa) : capa.classList.add("cn-on"); }

  /* ---------- luces bajo el menú ---------- */
  function luces(hdr) {
    if (hdr.querySelector(":scope > .cn-luces")) return;
    var c = el("div", "cn-luces"), w = hdr.offsetWidth, paso = movil() ? 34 : 42, n = Math.ceil(w / paso) + 1, d = "M0 2";
    for (var i = 0; i < n; i++) d += " Q" + (i * paso + paso / 2) + " 13 " + ((i + 1) * paso) + " 2";
    c.innerHTML = '<svg aria-hidden="true" viewBox="0 0 ' + (n * paso) + ' 30" preserveAspectRatio="xMinYMin slice" width="' + (n * paso) + '" style="width:' + (n * paso) + 'px"><path d="' + d + '" stroke="#3E5A3E" stroke-width="1.6" fill="none"/></svg>';
    for (var k = 0; k < n; k++) {
      var f = el("i", "cn-foco"); f.style.left = (k * paso + paso / 2) + "px"; f.style.top = "8px";
      f.style.setProperty("--c", COL[k % COL.length]); f.style.setProperty("--dl", (-(k * 0.37) % 2.4).toFixed(2) + "s");
      c.appendChild(f);
    }
    hdr.appendChild(c);
  }
  function gorro(hdr) {
    var logo = hdr.querySelector("img"); if (!logo) return;
    var cont = logo.parentElement; if (cont.querySelector(":scope > .cn-gorro")) return;
    if (getComputedStyle(cont).position === "static") cont.classList.add("cn-sec");
    var g = el("span", "cn-gorro", DIB.gorro);
    g.style.left = (logo.offsetLeft - 9) + "px"; g.style.top = (logo.offsetTop - 17) + "px";
    cont.appendChild(g);
  }

  /* ---------- inicio: esferas y sello ---------- */
  function hero(sec) {
    if (sec.querySelector(":scope > .cn-capa")) return;
    sec.classList.add("cn-sec");
    var capa = el("div", "cn-capa"), W = sec.offsetWidth, m = movil();
    capa.style.zIndex = "2";
    // posiciones relativas al ancho; los largos de hilo evitan el título (izquierda) y la foto (derecha)
    var esferas = m
      ? [[.08, 40, 30], [.27, 14, 24], [.47, 52, 32], [.68, 24, 26], [.9, 46, 30]]
      : [[.03, 70, 46], [.11, 22, 34], [.2, 110, 50], [.3, 40, 38], [.4, 86, 44], [.5, 150, 54], [.555, 260, 40], [.6, 30, 34], [.7, 18, 30], [.79, 30, 36], [.9, 260, 52], [.97, 120, 40]];
    esferas.forEach(function (e, i) {
      var x = el("div", "cn-x cn-colg", '<span class="cn-hilo"></span>' + esfera(COL[(i * 3) % COL.length], i % 3));
      x.style.left = "calc(" + (e[0] * 100) + "% - " + (e[2] / 2) + "px)";
      x.style.setProperty("--hilo", e[1] + "px"); x.style.setProperty("--t", e[2] + "px");
      x.style.setProperty("--i", i); x.style.setProperty("--dur", (5 + (i % 4) * .7) + "s");
      capa.appendChild(x);
    });
    var s = el("div", "cn-x cn-sello", DIB.sello);
    if (m) { s.style.width = "108px"; s.style.right = "8px"; s.style.top = "92px"; }
    else if (W >= 1100) { s.style.width = "190px"; s.style.left = "calc(50% - 150px)"; s.style.bottom = "84px"; }
    else { s.style.width = "150px"; s.style.left = "calc(50% - 130px)"; s.style.bottom = "36px"; }
    capa.appendChild(s);
    sec.appendChild(capa); mostrar(capa);
  }

  /* ---------- moño de regalo en la tarjeta de cookies ---------- */
  function mono(sec) {
    if (sec.querySelector(":scope > .cn-libre")) return;
    sec.classList.add("cn-sec");
    var capa = el("div", "cn-capa cn-libre"), m = movil(), w = m ? 110 : 150;
    var x = el("div", "cn-x cn-fig", DIB.mono, "left:calc(50% - " + (w / 2) + "px);top:-" + Math.round(w * .3) + "px;width:" + w + "px;--i:0");
    capa.appendChild(x); sec.appendChild(capa); mostrar(capa);
  }

  /* ---------- figuras en los márgenes (pantallas de 1380 px o más) ---------- */
  var FIGS = [
    function () { return [DIB.jengibre, 74, "-8deg"]; },
    function () { return [DIB.regalo("#3A86FF", "#F4B400"), 70, "6deg"]; },
    function () { return [DIB.baston, 44, "12deg"]; },
    function () { return [DIB.estrella, 58, "-10deg"]; },
    function () { return [DIB.regalo("#E63946", "#2BA84A"), 66, "-6deg"]; },
    function () { return [DIB.acebo, 80, "0deg"]; },
    function () { return [DIB.jengibre, 66, "10deg"]; },
    function () { return [DIB.regalo("#FF5FA2", "#7B3FBF"), 62, "8deg"]; }
  ];
  function margenes(sec, n) {
    if (sec.querySelector(":scope > .cn-margen")) return;
    sec.classList.add("cn-sec");
    var capa = el("div", "cn-capa cn-libre cn-margen");
    [0, 1].forEach(function (lado) {
      var f = FIGS[(n * 2 + lado) % FIGS.length](), w = f[1];
      var izq = lado === 0 ? "calc((100% - 100vw) / 4 - " + (w / 2) + "px)" : "calc(100% + (100vw - 100%) / 4 - " + (w / 2) + "px)";
      var x = el("div", "cn-x cn-fig cn-flota", f[0], "left:" + izq + ";top:" + (lado ? 46 : 18) + "%;width:" + w + "px;--r:" + f[2] + ";--i:" + lado);
      capa.appendChild(x);
    });
    sec.appendChild(capa); mostrar(capa);
  }

  /* ---------- chispas de colores que caen ---------- */
  function lluvia() {
    if (reduce || document.querySelector(".cn-lluvia")) return;
    var c = el("div", "cn-lluvia"), n = movil() ? 10 : 22;
    for (var i = 0; i < n; i++) {
      var copo = i % 3 === 2, g = el("div", "cn-gota");
      g.innerHTML = copo ? '<i class="cn-copo">❄</i>' : '<i class="cn-chispa"></i>';
      g.style.setProperty("--x", ((i * 37.3) % 100).toFixed(1) + "%");
      g.style.setProperty("--dur", (10 + (i * 7) % 9) + "s");
      g.style.setProperty("--dl", (-((i * 2.9) % 18)).toFixed(1) + "s");
      g.style.setProperty("--dx", (((i % 5) - 2) * 18) + "px");
      g.style.setProperty("--g", (2 + (i % 4)) + "s");
      g.style.setProperty("--c", copo ? ["#BFD8FF", "#E7DDF3", "#FFFFFF"][i % 3] : COL[i % COL.length]);
      if (copo) g.style.setProperty("--t", (12 + (i % 3) * 4) + "px");
      c.appendChild(g);
    }
    document.body.appendChild(c);
  }

  /* ---------- aplicar (y volver a aplicar si React redibuja) ---------- */
  function aplicar() {
    var hdr = document.querySelector("header");
    if (hdr) { luces(hdr); gorro(hdr); }
    var h = document.querySelector("main > section[data-no-tilt]");
    if (h && h === document.querySelector("main > section")) hero(h);
    var c = document.querySelector('section[aria-label="Nuestras cookies"]');
    if (c) mono(c);
    var n = 0;
    [].forEach.call(document.querySelectorAll("main > section"), function (s) {
      if (s.hasAttribute("data-no-tilt") || s.offsetWidth >= innerWidth - 40 || s.offsetHeight < 260) return;
      margenes(s, n++);
    });
    lluvia();
  }
  var espera = null;
  function programar() { if (espera) return; espera = setTimeout(function () { espera = null; aplicar(); }, 250); }
  function iniciar() {
    aplicar();
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) {
        var t = ms[i].target;
        if (t.closest && t.closest(".cn-capa,.cn-luces,.cn-gorro,.cn-lluvia")) continue;
        return programar();
      }
    }).observe(document.body, { childList: true, subtree: true });
    var ancho = innerWidth;
    addEventListener("resize", function () {
      if (Math.abs(innerWidth - ancho) < 60) return; ancho = innerWidth;
      [].forEach.call(document.querySelectorAll(".cn-capa,.cn-luces,.cn-gorro,.cn-lluvia"), function (e) { e.remove(); });
      programar();
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();
