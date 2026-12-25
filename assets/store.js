(function () {
  const CFG = window.TIDORA_CONFIG || {};
  const INK = "#1E2A2F", PAPER = "#F6F1E9", HOT = "#D9532B";
  const $ = (s, r = document) => r.querySelector(s);
  const money = (n) => "$" + n.toFixed(2);

  
  function dots(cx, cy, r, step) {
    let out = "";
    for (let x = cx - r; x <= cx + r; x += step)
      for (let y = cy - r; y <= cy + r; y += step)
        if ((x - cx) ** 2 + (y - cy) ** 2 <= (r - 4) ** 2)
          out += `<circle cx="${x}" cy="${y}" r="3.2"/>`;
    return out;
  }
  const ART = {
    lint: `<svg viewBox="0 0 400 400" role="img" aria-label="Fabric shaver">
      <g fill="${HOT}"><circle cx="70" cy="110" r="9"/><circle cx="98" cy="150" r="6"/><circle cx="60" cy="176" r="5"/>
      <circle cx="330" cy="300" r="8"/><circle cx="352" cy="262" r="5"/><circle cx="312" cy="338" r="5"/></g>
      <g transform="rotate(-18 200 200)">
        <rect x="150" y="150" width="100" height="196" rx="46" fill="${INK}"/>
        <rect x="170" y="238" width="60" height="78" rx="22" fill="${PAPER}" opacity=".2"/>
        <circle cx="200" cy="262" r="9" fill="${HOT}"/>
        <circle cx="200" cy="128" r="80" fill="${INK}"/>
        <circle cx="200" cy="128" r="63" fill="${PAPER}"/>
        <g fill="${INK}">${dots(200, 128, 58, 15)}</g>
      </g></svg>`,
    shoe: `<svg viewBox="0 0 400 400" role="img" aria-label="Sneaker wash bag">
      <rect x="62" y="84" width="276" height="240" rx="52" fill="${PAPER}" stroke="${INK}" stroke-width="7"/>
      <path d="M96 120 H304" stroke="${INK}" stroke-width="7" stroke-dasharray="3 11" stroke-linecap="round"/>
      <rect x="292" y="106" width="34" height="28" rx="8" fill="${HOT}"/>
      <path d="M112 258 q0 -30 30 -34 l38 -6 q20 -30 46 -34 l14 22 q30 26 58 32 q22 6 22 24 v8 h-208 z" fill="${INK}"/>
      <path d="M106 270 h220 v8 q0 14 -14 14 h-192 q-14 0 -14 -14 z" fill="${HOT}"/>
      <g stroke="${PAPER}" stroke-width="5" stroke-linecap="round"><path d="M196 214 l16 14"/><path d="M212 204 l16 14"/><path d="M228 196 l14 12"/></g>
    </svg>`,
    travel: `<svg viewBox="0 0 400 400" role="img" aria-label="Compression bag and pump">
      <rect x="48" y="112" width="232" height="212" rx="16" fill="${PAPER}" stroke="${INK}" stroke-width="7"/>
      <rect x="48" y="112" width="232" height="30" rx="14" fill="${INK}"/>
      <rect x="74" y="246" width="180" height="26" rx="13" fill="${INK}" opacity=".85"/>
      <rect x="74" y="280" width="180" height="22" rx="11" fill="${INK}" opacity=".55"/>
      <rect x="74" y="216" width="180" height="22" rx="11" fill="${INK}" opacity=".3"/>
      <circle cx="226" cy="182" r="22" fill="${HOT}"/><circle cx="226" cy="182" r="9" fill="${PAPER}"/>
      <rect x="306" y="150" width="56" height="130" rx="26" fill="${INK}"/>
      <rect x="322" y="124" width="24" height="32" rx="6" fill="${INK}"/>
      <circle cx="334" cy="246" r="8" fill="${HOT}"/>
      <g stroke="${HOT}" stroke-width="5" stroke-linecap="round"><path d="M300 92 l-10 -14"/><path d="M334 84 v-18"/><path d="M368 92 l10 -14"/></g>
    </svg>`
  };

  const ICONS = {
    phone: `<rect x="128" y="56" width="144" height="288" rx="30" fill="${INK}"/><rect x="142" y="82" width="116" height="212" rx="12" fill="${PAPER}"/><circle cx="200" cy="318" r="12" fill="${HOT}"/>`,
    car: `<circle cx="200" cy="200" r="126" fill="none" stroke="${INK}" stroke-width="26"/><circle cx="200" cy="200" r="36" fill="${INK}"/><g stroke="${INK}" stroke-width="22" stroke-linecap="round"><path d="M200 236 V314"/><path d="M166 190 L86 168"/><path d="M234 190 L314 168"/></g><circle cx="200" cy="200" r="13" fill="${HOT}"/>`,
    wallet: `<rect x="150" y="70" width="100" height="120" rx="10" fill="${HOT}"/><rect x="176" y="96" width="100" height="120" rx="10" fill="${PAPER}" stroke="${INK}" stroke-width="7"/><rect x="92" y="160" width="216" height="170" rx="26" fill="${INK}"/><rect x="246" y="222" width="62" height="46" rx="14" fill="${PAPER}"/><circle cx="268" cy="245" r="8" fill="${HOT}"/>`,
    kitchen: `<rect x="70" y="110" width="210" height="190" rx="26" fill="${PAPER}" stroke="${INK}" stroke-width="7"/><circle cx="108" cy="148" r="12" fill="${INK}"/><path d="M306 84 q34 70 0 150 z" fill="${INK}"/><rect x="298" y="234" width="20" height="92" rx="10" fill="${HOT}"/>`,
    clean: `<rect x="186" y="52" width="28" height="190" rx="14" fill="${INK}"/><rect x="120" y="232" width="160" height="44" rx="14" fill="${INK}"/><g stroke="${HOT}" stroke-width="12" stroke-linecap="round"><path d="M140 290 v46"/><path d="M170 290 v54"/><path d="M200 290 v58"/><path d="M230 290 v54"/><path d="M260 290 v46"/></g>`,
    home: `<path d="M74 196 L200 84 L326 196 V324 H74 Z" fill="${PAPER}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><rect x="172" y="232" width="56" height="92" rx="8" fill="${INK}"/><rect x="160" y="318" width="80" height="12" rx="6" fill="${HOT}"/>`,
    pet: `<g fill="${INK}"><ellipse cx="130" cy="170" rx="26" ry="34"/><ellipse cx="180" cy="130" rx="26" ry="34"/><ellipse cx="236" cy="134" rx="26" ry="34"/><ellipse cx="280" cy="178" rx="26" ry="34"/><path d="M200 196 c52 0 86 44 86 82 c0 30 -24 46 -50 40 c-24 -6 -48 -6 -72 0 c-26 6 -50 -10 -50 -40 c0 -38 34 -82 86 -82 z"/></g><circle cx="322" cy="306" r="26" fill="${HOT}"/>`,
    money: `<g fill="${PAPER}" stroke="${INK}" stroke-width="7"><ellipse cx="200" cy="296" rx="104" ry="32"/><ellipse cx="200" cy="254" rx="104" ry="32"/><ellipse cx="200" cy="212" rx="104" ry="32"/></g><ellipse cx="200" cy="170" rx="104" ry="32" fill="${HOT}" stroke="${INK}" stroke-width="7"/><path d="M200 50 v56 M176 84 l24 26 l24 -26" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`,
    tools: `<polygon points="200,70 312,135 312,265 200,330 88,265 88,135" fill="${INK}"/><circle cx="200" cy="200" r="62" fill="${PAPER}"/><circle cx="200" cy="200" r="16" fill="${HOT}"/>`,
    light: `<g stroke="${HOT}" stroke-width="10" stroke-linecap="round"><path d="M200 44 v30"/><path d="M92 92 l22 22"/><path d="M308 92 l-22 22"/></g><circle cx="200" cy="184" r="84" fill="${PAPER}" stroke="${INK}" stroke-width="7"/><rect x="164" y="262" width="72" height="26" rx="8" fill="${INK}"/><rect x="172" y="296" width="56" height="22" rx="8" fill="${INK}"/><circle cx="200" cy="184" r="22" fill="${HOT}"/>`,
    mic: `<rect x="160" y="60" width="80" height="170" rx="40" fill="${INK}"/><path d="M124 180 q0 86 76 86 q76 0 76 -86" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><rect x="194" y="266" width="12" height="50" fill="${INK}"/><rect x="150" y="314" width="100" height="16" rx="8" fill="${INK}"/><circle cx="200" cy="110" r="12" fill="${HOT}"/>`
  };
  function iconArt(p) {
    return `<svg viewBox="0 0 400 400" role="img" aria-label="${p.name}">${ICONS[p.icon] || ICONS.home}</svg>`;
  }

  
  const PRODUCTS = [
    {
      id: "lint", name: "Fabric Shaver", kicker: "Clothes care", tile: "#EAD9C3",
      tagline: "Shave off the pilling. Keep the sweater.",
      blurb: "Those little fuzz balls make a good knit look worn out. A few light passes lift them off.",
      options: [{ k: "a", label: "1 shaver", price: 24.99 }, { k: "b", label: "2 shavers", price: 39.99 }],
      bullets: ["Lifts pilling off sweaters, coats, leggings and sofa cushions",
        "Fuzz collects in a chamber you empty over the bin",
        "Small enough to live in a drawer"],
      steps: ["Lay the garment flat on a table.", "Glide in light passes. Don't press down.", "Empty the lint chamber when it fills."],
      know: ["Test a hidden spot first.",
        "Go easy on delicate or loosely knitted fabrics. Any shaver can catch a loose thread.",
        "Keep away from buttons, zips and embroidery."],
      faq: [["Will it damage my sweater?", "It can if you press hard or catch a loose thread. Work flat, use light passes and test a hidden area first. We don't recommend it for very delicate or open-weave knits."],
        ["Does it work on furniture?", "It works on pilled upholstery fabric the same way it does on clothes. Test a hidden area first."]]
    },
    {
      id: "shoe", name: "Sneaker Wash Bags", kicker: "Sneaker care", tile: "#CFE0D2",
      tagline: "Wash your sneakers like laundry.",
      blurb: "Zip your sneakers in and run them with the towels. The soft lining cushions them so they don't bang around the drum.",
      options: [{ k: "a", label: "2-pack", price: 19.99 }, { k: "b", label: "4-pack", price: 32.99 }],
      bullets: ["Soft, padded lining cushions the shoe in the drum",
        "Reusable, wash after wash",
        "Folds flat when you're done"],
      steps: ["Knock off loose dirt and pull out the insoles.", "Zip the sneakers into the bags.", "Wash on a cool, gentle cycle with a couple of towels. Air dry."],
      know: ["For canvas, mesh and knit sneakers.", "Not for leather or suede.",
        "Don't tumble dry. Heat can warp soles and loosen glue.",
        "Check your shoe brand's care advice first."],
      faq: [["Can I put them in the dryer?", "No. Air dry at room temperature. Heat can warp soles and loosen glue."],
        ["Which shoes can I wash?", "Canvas, mesh and knit sneakers. Skip leather, suede and anything your shoe brand says not to machine wash."]]
    },
    {
      id: "travel", name: "Carry-On Compression Kit", kicker: "Travel", tile: "#CAD9EA",
      paused: true,
      tagline: "Pack the puffer. Still close the suitcase.",
      blurb: "Seal bulky clothes in the bag, attach the pump and watch the air leave. The pump travels with you, so you can do it again for the trip home.",
      options: [{ k: "a", label: "1 kit", price: 39.99 }, { k: "b", label: "2 kits", price: 69.99 }],
      bullets: ["Flattens bulky clothes like puffer jackets and sweaters",
        "The pump is small enough to pack. No vacuum cleaner needed",
        "Reusable bags"],
      steps: ["Fill the bag and close the seal.", "Attach the pump to the valve.", "Let it run until the bag is flat, then cap the valve."],
      know: ["Compression saves space, not weight. Check your airline's weight limit.",
        "Clothes can come out creased.",
        "Don't overfill. The seal needs to close cleanly."],
      faq: [["Do I need a vacuum cleaner?", "No. The kit includes a small pump, so you can repack at your hotel."],
        ["Will my clothes wrinkle?", "Some creasing is normal. Fold flat before sealing and hang clothes when you arrive."]]
    }
  ];
  (window.TIDORA_EXTRA || []).forEach((p) => PRODUCTS.push(p));
  const SHOP = PRODUCTS.filter((p) => !p.paused);
  window.TIDORA = { PRODUCTS, ART, CFG, money };

  
  function visual(p) {
    const photos = (CFG.photos && CFG.photos[p.id]) || [];
    return photos.length ? `<img class="ph" src="${photos[0]}" alt="${p.name}">` : (ART[p.id] || iconArt(p));
  }
  function shipLine() {
    return CFG.shippingEstimate
      ? `Ships to the United States. Estimated delivery: ${CFG.shippingEstimate}.`
      : "Ships to the United States.";
  }
  function pendingBanner() {
    if (!CFG.preview) return "";
    const miss = [];
    const links = SHOP.flatMap((p) => p.options.map((o) => ((CFG.checkout || {})[p.id] || {})[o.k]));
    const noLink = links.filter((u) => !u).length;
    if (noLink) miss.push(`${noLink} de ${links.length} enlaces de pago`);
    if (!CFG.shippingEstimate) miss.push("plazo de entrega real");
    if (!CFG.contactEmail) miss.push("correo de contacto");
    const noPhoto = SHOP.filter((p) => !((CFG.photos || {})[p.id] || []).length).length;
    if (noPhoto) miss.push(`fotos reales de ${noPhoto} productos`);
    const noSpec = SHOP.filter((p) => !(CFG.specsConfirmed || {})[p.id]).length;
    if (noSpec) miss.push(`medidas y piezas de ${noSpec} productos`);
    return `<div class="preview"><b>VISTA PREVIA.</b> ${miss.length ? "Falta: " + miss.join(" \u00b7 ") + "." : "Todo conectado: pon preview en false en config.js."}</div>`;
  }
  function chrome(inner) {
    return `${pendingBanner()}
      <header class="top"><a class="brand" href="index.html">${CFG.brand || "Tidyna"}</a>
        <nav><a href="index.html#shop">Shop</a><a href="policies.html">Shipping &amp; returns</a></nav></header>
      <main>${inner}</main>
      <footer class="foot"><span>\u00a9 ${new Date().getFullYear()} ${CFG.brand || "Tidyna"}</span>
        <span><a href="policies.html">Shipping &amp; returns</a> \u00b7 <a href="policies.html#contact">Contact</a> \u00b7 <a href="policies.html#privacy">Privacy</a></span></footer>`;
  }

  
  function home() {
    const cards = SHOP.map((p) => `
      <a class="card" href="product.html?id=${p.id}">
        <div class="tile" style="background:${p.tile}">${visual(p)}</div>
        <div class="meta"><span class="kicker">${p.kicker}</span><h3>${p.name}</h3>
          <p>${p.tagline}</p><span class="price">from ${money(p.options[0].price)}</span></div></a>`).join("");
    return chrome(`
      <section class="hero"><div>
        <span class="kicker">Clothes \u00b7 Car \u00b7 Kitchen \u00b7 Home</span>
        <h1>Handy things for the house, the car and the kitchen.</h1>
        <p>Tidyna is a small online shop. We sell ${SHOP.length} products. Each page shows real photos and lists what the product does and where it falls short, so you know before you buy.</p>
        <a class="btn" href="#shop">Shop all ${SHOP.length}</a></div>
        <div class="heroart">${SHOP.slice(0, 3).map((p) => `<div style="background:${p.tile}">${visual(p)}</div>`).join("")}</div>
      </section>
      <section id="shop" class="grid">${cards}</section>
      <section class="strip"><div><b>The limits, up front</b><span>Each page lists what the product is not good for.</span></div>
        <div><b>${CFG.returnsDays || 30}-day returns</b><span>Not for you? Send it back.</span></div>
        <div><b>US shipping</b><span>${CFG.shippingEstimate ? "Estimated " + CFG.shippingEstimate + "." : "See Shipping & returns."}</span></div></section>`);
  }

  function product() {
    const id = new URLSearchParams(location.search).get("id");
    const p = PRODUCTS.find((x) => x.id === id) || PRODUCTS[0];
    document.title = `${p.name} | ${CFG.brand || "Tidyna"}`;
    const opts = p.options.map((o, i) => `
      <label class="opt"><input type="radio" name="opt" value="${o.k}" ${i === 0 ? "checked" : ""}>
        <span><b>${o.label}</b><em>${money(o.price)}</em></span></label>`).join("");
    const faq = p.faq.concat([["What if it isn't for me?", `Send it back within ${CFG.returnsDays || 30} days. See Shipping & returns for how.`]])
      .map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("");
    const ph = (CFG.photos && CFG.photos[p.id]) || [];
    const banner = ph[1]
      ? `<figure class="scene"><img src="${ph[1]}" alt="${p.name} in use" loading="lazy"></figure>`
      : `<figure class="scene"><img src="assets/escenas/${p.id}.jpg" alt="" loading="lazy" onerror="this.parentNode.remove()">
        <figcaption>Illustrative image made with AI. It shows the problem, not the product.</figcaption></figure>`;
    const pool = SHOP.filter((x) => x.id !== p.id);
    const others = pool.filter((x) => x.kicker === p.kicker).concat(pool.filter((x) => x.kicker !== p.kicker)).slice(0, 4).map((x) => `
      <a class="mini" href="product.html?id=${x.id}"><div style="background:${x.tile}">${visual(x)}</div><span>${x.name}<em>from ${money(x.options[0].price)}</em></span></a>`).join("");
    return chrome(`
      <section class="pdp">
        <div class="shot" style="background:${p.tile}">${visual(p)}</div>
        <div class="buy"><span class="kicker">${p.kicker}</span><h1>${p.name}</h1>
          <p class="tag">${p.tagline}</p><p>${p.blurb}</p>
          ${p.paused ? `<p class="buymsg">This product is not available right now.</p>` : `<form id="buyform"><div class="opts">${opts}</div>
            <button class="btn wide" type="submit">Buy now</button>
            <p id="buymsg" class="buymsg" hidden></p></form>`}
          <p class="ship">${shipLine()} ${CFG.returnsDays || 30}-day returns.</p>
          <ul class="ticks">${p.bullets.map((b) => `<li>${b}</li>`).join("")}</ul></div>
      </section>
      ${banner}
      <section class="two">
        <div><h2>How to use it</h2><ol class="steps">${p.steps.map((s) => `<li>${s}</li>`).join("")}</ol></div>
        <div class="know"><h2>Good to know</h2><ul>${p.know.map((k) => `<li>${k}</li>`).join("")}</ul></div>
      </section>
      <section class="faq"><h2>Questions</h2>${faq}</section>
      <section class="more"><h2>Also from ${CFG.brand || "Tidyna"}</h2><div>${others}</div></section>`);
  }

  function policies() {
    const ig = (CFG.ar && CFG.ar.instagram) || "";
    const reach = CFG.contactEmail ? `at <a href="mailto:${CFG.contactEmail}">${CFG.contactEmail}</a>` : `on <a href="https://ig.me/m/${ig}">Instagram (@${ig})</a>`;
    const days = CFG.returnsDays || 30;
    return chrome(`<section class="doc">
      <h1>Shipping &amp; returns</h1>
      <h2 id="shipping">Shipping</h2>
      <p>We ship to addresses in the United States. ${CFG.shippingEstimate ? "Estimated delivery is " + CFG.shippingEstimate + " from the day you order." : ""} You get a tracking number by email when your order leaves the warehouse.</p>
      <p>Orders are packed and sent by our supplier overseas, which is why delivery takes longer than from a US warehouse. If your tracking hasn't moved for 7 days, write to us and we'll chase it or refund you. If the order hasn't arrived 30 days after it ships, we refund it in full.</p>
      <h2 id="returns">Returns and refunds</h2>
      <p>You have ${days} days from delivery to return an item for a refund. Write to us ${reach} with your order number and we'll send the return instructions.</p>
      <p>If an item arrives damaged or isn't what you ordered, send a photo and we'll replace it or refund it. You don't need to send it back.</p>
      <h2 id="contact">Contact</h2><p>Write to us ${reach}. We usually answer within two business days.</p>
      <h2 id="privacy">Privacy</h2>
      <p>We use your name, address and email to deliver your order and answer your questions. Payment is handled by Whop, our payment provider; we never see your card number. We don't sell your data.</p>
      <h2 id="about">Who we are</h2>
      <p>Tidyna is a small independent shop run from Argentina. We don't keep stock in the United States: each order is sent to you directly by our supplier.</p>
    </section>`);
  }

  
  document.addEventListener("DOMContentLoaded", () => {
    const page = document.body.dataset.page;
    if (!$("#app")) return;
    $("#app").innerHTML = page === "product" ? product() : page === "policies" ? policies() : home();
    const form = $("#buyform");
    if (form) form.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = new URLSearchParams(location.search).get("id") || PRODUCTS[0].id;
      const k = new FormData(form).get("opt");
      const url = ((CFG.checkout || {})[id] || {})[k];
      if (url) { location.href = url; return; }
      const m = $("#buymsg"); m.hidden = false;
      m.textContent = "Checkout isn't connected yet. This is a preview of the store.";
    });
  });
})();
