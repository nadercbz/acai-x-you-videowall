// Monitor 4 (ganz rechts): das Menü. Bleibt immer stehen und zeigt "Build it YOUR way".
// Seit 21.11.2026 minimal (Nader: zu voll, einfacher, größere Elemente): oben Titel und "Alles inklusive",
// darunter die drei Größen groß mit Preis, unten Saucen, Früchte, Crunch als ruhige Liste ohne Bilder.
// Bewegung nur ganz leise: die Schritte leuchten nacheinander auf, die Becher schweben, YOUR atmet.
(function () {
  const K = window.K, D = window.DATEN;
  const TAKT = 16;   // ein Durchgang der leuchtenden Schritte 1 bis 4

  function spalte(eltern, nr, titel, hinweis, eintraege) {
    const sp = K.el("div", "mspalte", eltern);
    const kopf = K.el("div", "mschritt", sp, `<span class="nr">${nr}</span><b>${titel}</b><i>${hinweis}</i>`);
    K.el("ul", "", sp, eintraege.map(([, name]) => `<li>${name}</li>`).join(""));
    return sp;
  }

  function bauen() {
    const s = K.el("section", "schirm menu", document.getElementById("board"));
    s.style.left = "5760px";
    const g = K.el("div", "jgrund", s);
    g.style.backgroundImage = "url(assets/grund/m4.jpg)";

    K.bild("assets/logo.webp", "mlogo", s);
    const titel = K.el("h1", "", s, "Build it <em>YOUR</em> way.");
    const your = titel.querySelector("em");
    const basis = D.basis.filter(([slug]) => slug !== "schoko-granola").map(([, n]) => n);
    K.el("div", "inkl", s, `<b>Alles inklusive. Du zahlst nur die Größe.</b><span>${basis.slice(0, -1).join(", ")} und ${basis.at(-1)} immer drin.</span>`);

    // 1 Größe
    const g1 = K.el("div", "mschritt", s, `<span class="nr">1</span><b>Größe</b><i>S, M oder L</i>`);
    g1.style.cssText = "left:70px;top:226px";
    const karten = D.bowls.map((b, i) => {
      const k = K.el("div", "mkarte", s,
        `<img src="assets/becher/${b.bild}.webp" alt=""><div><span class="gr">${b.id}</span><span class="ml">${b.ml} ml</span><div class="preis">${K.preis(b.preis)}</div></div>` +
        (b.beliebt ? '<span class="beliebt">Beliebt</span>' : ""));
      k.style.left = 70 + i * 610 + "px";
      return k;
    });

    // 2 bis 4 Zutaten
    const zut = K.el("div", "mzutaten", s);
    const spalten = [
      spalte(zut, 2, "Saucen", `bis zu ${D.grenzen.saucen}`, D.saucen),
      spalte(zut, 3, "Früchte", `bis zu ${D.grenzen.fruechte}`, D.fruechte),
      spalte(zut, 4, "Crunch", `bis zu ${D.grenzen.crunch}`, D.crunch),
    ];
    const nummern = [g1, ...spalten.map((sp) => sp.querySelector(".mschritt"))];

    K.el("footer", "mfuss", s,
      `<div><b>Iced Matcha</b> ab ${K.preis(D.matcha.classic[0])}<i></i><b>Limeades</b> ab ${K.preis(D.limeades.preise[0])}<i></i><b>Kaffee</b> ab ${K.preis(D.kaffee[0].preis)}</div>` +
      `<div class="klein">Allergene: frag unser Team · Preise in Euro inkl. MwSt.</div>`);

    const fen = (u, a, b, w = 0.8) => K.sanft(K.seg(u, a, a + w)) * (1 - K.sanft(K.seg(u, b - w, b)));
    const bilder = karten.map((k) => k.querySelector("img"));

    K.szenen.push((t) => {
      const u = t % TAKT, schritt = TAKT / 4;
      your.style.setProperty("--an", 0.9 + 0.1 * Math.sin(t * 2.2));
      nummern.forEach((n, i) => n.style.setProperty("--w", fen(u, i * schritt, (i + 1) * schritt).toFixed(3)));
      spalten.forEach((sp, i) => sp.style.setProperty("--w", fen(u, (i + 1) * schritt, (i + 2) * schritt).toFixed(3)));
      // Größen: M (beliebt) leuchtet dauerhaft leicht, im Schritt 1 leuchten alle nacheinander
      const w1 = fen(u, 0, schritt);
      karten.forEach((k, i) => {
        const welle = w1 * Math.max(0, Math.sin(((u / schritt) * 3 - i) * Math.PI * 0.5 + 0.2)) ** 2;
        k.style.setProperty("--w", Math.max(D.bowls[i].beliebt ? 0.55 : 0, welle).toFixed(3));
      });
      bilder.forEach((b, i) => (b.style.transform = `translate3d(0,${Math.sin(t * 1.1 + i * 1.3) * 6}px,0)`));
    });
  }

  K.menuBauen = bauen;
})();
