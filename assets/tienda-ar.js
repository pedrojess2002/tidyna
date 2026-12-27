(function () {
  const CFG = window.TIDORA.CFG, AR = CFG.ar || {};
  const PRODUCTOS = window.TIDYNA_AR || [];
  const $ = (s) => document.querySelector(s);
  const pesos = (n) => "$" + Math.round(n).toLocaleString("es-AR");
  const seVende = (id) => !!(AR.precios || {})[id];
  const precio = (id) => (seVende(id) ? pesos(AR.precios[id]) : "No se vende en Argentina");
  const foto = (p, i) => `<img class="ph" src="../${p.fotos[i || 0]}" alt="${p.nombre}" loading="lazy">`;
  const porId = (id) => PRODUCTOS.find((p) => p.id === id);

  const COMBOS = [
    { id: "zapatilleria", nombre: "Combo Zapatillería", art: "shoe", para: "Zapatillerías, casas de deportes y lavaderos",
      trae: "24 packs de bolsas para lavar zapatillas", idea: "Para vender en el mostrador o sumar a la venta de cada par." },
    { id: "lavadero", nombre: "Combo Lavadero", art: "lint", para: "Lavaderos, tintorerías y locales de ropa",
      trae: "12 quitapelusas eléctricos", idea: "Va en el mostrador, para el cliente que pasa a retirar la ropa." },
    { id: "bazar", nombre: "Combo Bazar", art: "herb", para: "Bazares, regalerías y polirrubros",
      trae: "12 tijeras de 5 hojas, 12 cepillos para ranuras y 6 tablas de acero", idea: "Tres productos de cocina y limpieza para probar cuál sale más." },
    { id: "auto", nombre: "Combo Auto", art: "windshield", para: "Lubricentros, lavaderos de autos y casas de accesorios",
      trae: "12 limpiadores de parabrisas y 12 soportes magnéticos para el celu", idea: "Se venden solos al lado de la caja." }
  ];

  
  const wa = (texto) => (AR.whatsapp ? `https://wa.me/${AR.whatsapp}?text=${encodeURIComponent(texto)}` : "");
  const ig = () => (AR.instagram ? `https://ig.me/m/${AR.instagram}` : "");
  const canal = () => (AR.whatsapp ? "WhatsApp o Instagram" : "Instagram");
  function botones(texto, etiqueta) {
    const w = wa(texto), i = ig();
    const b = [];
    if (w) b.push(`<a class="btn wa" href="${w}" target="_blank" rel="noopener">${etiqueta || "Pedir"} por WhatsApp</a>`);
    if (i) b.push(`<a class="btn ${w ? "ghost" : ""}" href="${i}" target="_blank" rel="noopener">${w ? "Escribir" : etiqueta || "Consultar"} por Instagram</a>`);
    return b.length ? `<div class="acciones">${b.join("")}</div>` : `<p class="buymsg">Todavía no hay un canal de contacto cargado.</p>`;
  }

  function aviso() {
    if (!CFG.preview) return "";
    const f = [];
    if (!AR.whatsapp) f.push("número de WhatsApp");
    if (!AR.instagram) f.push("usuario de Instagram");
    if (!AR.correo) f.push("correo");
    if (!AR.zonaEntrega) f.push("zona de entrega");
    if (!AR.plazoEntrega) f.push("plazo de entrega real");
    const sinPrecio = PRODUCTOS.filter((p) => !(AR.precios || {})[p.id]).length;
    if (sinPrecio) f.push(`${sinPrecio} precios en pesos`);
    const sinCombo = COMBOS.filter((c) => !((AR.combos || {})[c.id] || {}).precioTotal).length;
    if (sinCombo) f.push(`precio de ${sinCombo} combos`);
    return `<div class="preview"><b>VISTA PREVIA.</b> ${f.length ? "Falta: " + f.join(" · ") + "." : "Todo cargado: poné preview en false en config.js."}</div>`;
  }
  function marco(inner) {
    return `${aviso()}
      <header class="top"><a class="brand" href="index.html">${CFG.brand}</a>
        <nav><a href="index.html#productos">Productos</a><a href="mayoristas.html">Para locales</a><a href="cambios.html">Envíos y cambios</a><a href="cambios.html#arrepentimiento">Botón de arrepentimiento</a></nav></header>
      <main>${inner}</main>
      <footer class="foot"><span>© ${new Date().getFullYear()} ${CFG.brand} · Argentina</span>
        <span><a href="cambios.html">Envíos y cambios</a> · <a href="cambios.html#arrepentimiento"><b>Botón de arrepentimiento</b></a> · <a href="mayoristas.html">Para locales</a></span></footer>`;
  }
  const entrega = (p) => (p && p.entrega ? p.entrega : AR.zonaEntrega && AR.plazoEntrega
    ? `Viene del exterior: enviamos a ${AR.zonaEntrega} y tarda ${AR.plazoEntrega} en llegar.`
    : "Te confirmamos zona y plazo de entrega antes de que pagues.");

  
  function inicio() {
    const cards = PRODUCTOS.filter((p) => seVende(p.id)).concat(PRODUCTOS.filter((p) => !seVende(p.id))).map((p) => `
      <a class="card" href="producto.html?id=${p.id}">
        <div class="tile">${foto(p)}</div>
        <div class="meta"><span class="kicker">${p.rubro}</span><h3>${p.nombre}</h3>
          <p>${p.frase}</p><span class="price">${precio(p.id)}</span></div></a>`).join("");
    const tapa = ["lint", "catball", "shoe"].map(porId).filter(Boolean);
    return marco(`
      <section class="hero"><div>
        <span class="kicker">Casa · Auto · Cocina · Mascotas</span>
        <h1>Cosas prácticas para la casa, el auto y la cocina.</h1>
        <p>Somos una tienda chica. Elegís lo que te sirve y nos escribís por ${canal()} para comprarlo. ${AR.plazoEntrega ? `Una parte sale de Buenos Aires y llega en días; el resto viene del exterior y tarda ${AR.plazoEntrega}. En cada producto dice cuánto tarda.` : "Te confirmamos el plazo de entrega antes de que pagues."}</p>
        <a class="btn" href="#productos">Ver los ${PRODUCTOS.length} productos</a></div>
        <div class="heroart">${tapa.map((p) => `<div>${foto(p)}</div>`).join("")}</div>
      </section>
      <section id="productos" class="grid">${cards}</section>
      <section class="strip"><div><b>Cómo comprar</b><span>Nos escribís, te confirmamos el pedido y te pasamos cómo pagar.</span></div>
        <div><b>Mercado Pago o transferencia</b><span>Pagás recién cuando te confirmamos el pedido.</span></div>
        <div><b>${AR.cambiosDias || 10} días para arrepentirte</b><span>Si no es para vos, lo devolvés.</span></div></section>
      <section class="locales"><div><span class="kicker">¿Tenés un local?</span><h2>Combos para comercios, entregados en tu local.</h2>
        <p>Armás el pedido por mensaje, pagás una seña y te lo llevamos. Sin ir a buscar mercadería.</p></div>
        <a class="btn" href="mayoristas.html">Ver combos</a></section>`);
  }

  function producto() {
    const id = new URLSearchParams(location.search).get("id");
    const p = porId(id) || PRODUCTOS[0];
    document.title = `${p.nombre} | ${CFG.brand}`;
    const resto = PRODUCTOS.filter((x) => x.id !== p.id);
    const otros = resto.filter((x) => x.rubro === p.rubro).concat(resto.filter((x) => x.rubro !== p.rubro)).slice(0, 4).map((x) => `
      <a class="mini" href="producto.html?id=${x.id}"><div>${foto(x)}</div><span>${x.nombre}<em>${precio(x.id)}</em></span></a>`).join("");
    return marco(`
      <section class="pdp">
        <div class="shot">${foto(p)}</div>
        <div class="buy"><span class="kicker">${p.rubro}</span><h1>${p.nombre}</h1>
          <p>${p.texto}</p>
          <p class="precio-ar">${precio(p.id)}</p>
          ${seVende(p.id) ? botones(`Hola ${CFG.brand}, quiero comprar: ${p.nombre}.`, "Comprar") + `
          <p class="ship">${entrega(p)} Pagás con Mercado Pago o transferencia.</p>` : `<p class="buymsg">Por ahora no lo vendemos en Argentina.</p>`}
          ${p.ojo ? `<div class="know"><h2>Tené en cuenta</h2><p>${p.ojo}</p></div>` : ""}
          <p class="ship">Foto ilustrativa: el modelo puede variar.</p></div>
      </section>
      ${(p.fotos || []).length > 2 ? `<div class="scenes">${p.fotos.slice(1).map((f) => `<img src="../${f}" alt="${p.nombre}" loading="lazy">`).join("")}</div>` : (p.fotos[1] ? `<figure class="scene"><img src="../${p.fotos[1]}" alt="${p.nombre}" loading="lazy"></figure>` : "")}
      <section class="more"><h2>También en ${CFG.brand}</h2><div>${otros}</div></section>`);
  }

  function mayoristas() {
    const cs = COMBOS.map((c) => {
      const d = (AR.combos || {})[c.id] || {};
      const linea = d.precioTotal ? `<b>${pesos(d.precioTotal)}</b> el combo` : "<b>Pedí cotización</b>";
      return `<article class="combo"><div class="tile">${foto(porId(c.art))}</div>
        <div><span class="kicker">${c.para}</span><h3>${c.nombre}</h3>
          <p><b>Trae:</b> ${c.trae}.</p><p>${c.idea}</p><p class="price">${linea}</p>
          ${botones(`Hola ${CFG.brand}, tengo un local y quiero el ${c.nombre} (${c.trae}). ¿Me pasan precio y plazo de entrega?`, "Pedir este combo")}</div></article>`;
    }).join("");
    return marco(`
      <section class="doc ancho">
        <span class="kicker">Para locales y comercios</span>
        <h1>Combos entregados en tu local.</h1>
        <p>Elegís un combo, pagás una seña del ${AR.senaPorciento || 50}% y te lo llevamos al local. El resto lo pagás cuando lo recibís. ${AR.plazoLocal ? "Plazo: " + AR.plazoLocal + "." : "Te confirmamos el plazo antes de cobrarte la seña."}</p>
      </section>
      <section class="combos">${cs}</section>
      <section class="strip"><div><b>Sin ir a buscar nada</b><span>Lo recibís en el local.</span></div>
        <div><b>Seña y saldo</b><span>${AR.senaPorciento || 50}% para confirmar, el resto contra entrega.</span></div>
        <div><b>Combo a medida</b><span>¿Otros productos u otras cantidades? Escribinos y lo armamos.</span></div></section>
      <section class="doc"><h2>Preguntas de locales</h2>
        <details><summary>¿Tienen stock?</summary><p>Trabajamos a pedido. Antes de cobrarte la seña confirmamos que la mercadería está disponible y te decimos qué día llega.</p></details>
        <details><summary>¿Puedo armar otro combo?</summary><p>Sí. Decinos qué productos y cuántas unidades y te pasamos el precio.</p></details>
        <details><summary>¿Qué pasa si algo llega fallado?</summary><p>Nos mandás una foto y te lo cambiamos sin costo.</p></details>
      </section>`);
  }

  function cambios() {
    const mail = AR.correo ? `<p>También podés escribir a <a href="mailto:${AR.correo}">${AR.correo}</a>.</p>` : "";
    const dias = AR.cambiosDias || 10;
    return marco(`<section class="doc">
      <h1>Envíos y cambios</h1>
      <h2 id="envios">Envíos</h2>
      <p>${AR.zonaEntrega && AR.plazoEntrega ? `Enviamos a ${AR.zonaEntrega}. Una parte de los productos sale de Buenos Aires: llega en 3 a 5 días hábiles a CABA y GBA y en 3 a 12 días al resto del país, y el envío cuesta $9.990 por pedido (gratis si el pedido llega a $50.000 en productos que salen de Buenos Aires). El resto viene del exterior y tarda ${AR.plazoEntrega} desde que se acredita el pago. En cada producto dice cuál es su caso.` : "La zona y el plazo de entrega te los confirmamos por mensaje antes de cobrarte, según el producto y dónde estés."} Te avisamos por mensaje cuando sale.</p>
      <h2 id="pagos">Pagos</h2>
      <p>Mercado Pago (tarjeta, débito o dinero en cuenta) o transferencia. Te pasamos el link o el alias por mensaje después de confirmar el pedido.</p>
      <h2 id="cambios">Cambios y fallas</h2>
      <p>Si el producto llega roto o no es lo que pediste, mandanos una foto y te lo cambiamos o te devolvemos la plata.</p>
      <h2 id="arrepentimiento">Botón de arrepentimiento</h2>
      <p>Tenés ${dias} días corridos desde que recibís el producto para arrepentirte de la compra, sin dar explicaciones. Te devolvemos lo que pagaste.</p>
      ${botones(`Hola ${CFG.brand}, quiero arrepentirme de mi compra. Mi nombre y fecha de compra son:`, "Arrepentirme")}
      ${mail}
    </section>`);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const app = $("#app-ar"); if (!app) return;
    const page = document.body.dataset.page;
    app.innerHTML = page === "producto" ? producto() : page === "mayoristas" ? mayoristas() : page === "cambios" ? cambios() : inicio();
  });
})();
