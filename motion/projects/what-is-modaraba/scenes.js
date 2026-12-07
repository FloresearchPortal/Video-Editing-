// "What is Modaraba?" — 60 Seconds Investor EP 09. Cue times = word starts in videos/what-is-modaraba/edit/vo.words.json
// (VO = starts at "Mamu" — the "okay so" is cut — silences cut at -36 dB, studio chain; see videos/what-is-modaraba/prep_vo.py).
// Cast: mamu (NEW, client pick B: thick moustache, green kurta), aap, bilal (the dost). Clothing-brand props: client-approved
// ("DESI THREADS" is made up; prices, profit split and track-record bars are illustrations).
// Layout rule: every block is centred on x = 540 with equal margins; y 960–1500 content stays inside x 130–950 (Instagram safe area).
(function () {
  const { C, tl, el, scene, kin, charsIn, who, life, talk, ctaLogo } = K;
  const X = CAST.expr;
  const card = (p, css) => el(p, Object.assign({ background: "#fff", borderRadius: 32, border: "2px solid #E3E9E5", boxShadow: "0 24px 50px rgba(20,40,20,.10)" }, css));
  const txt = (p, css, html) => el(p, Object.assign({ font: "700 40px Manrope", color: C.text, whiteSpace: "nowrap" }, css), html);
  const fadeUp = (e, t, d = 0.45, y = 40) => tl.fromTo(e, { y, opacity: 0 }, { y: 0, opacity: 1, duration: d, ease: "power3.out", immediateRender: false }, t);
  const hide = (...e) => e.forEach((x) => tl.set(x, { opacity: 0 }, 0));
  const show = (e, t, d, y) => { hide(e); fadeUp(e, t, d, y); return e; };
  const out = (e, t, d = 0.2) => tl.to(e, { opacity: 0, duration: d, ease: "power2.in" }, t);
  const chip = (p, css, html) => el(p, Object.assign({ padding: "12px 26px", borderRadius: 999, background: "#fff", border: `4px solid ${C.g}`,
    font: "800 34px Manrope", color: C.text, whiteSpace: "nowrap" }, css), html);
  const bigChip = (p, top, html, css = {}, cx = 540) => {
    const c = chip(p, Object.assign({ left: cx, top, padding: "18px 44px", font: "800 48px Manrope", borderWidth: 5 }, css), html);
    gsap.set(c, { xPercent: -50 }); return c; };
  const tag = (p, cx, top, html, css = {}) => { const t = el(p, Object.assign({ left: cx, top, padding: "8px 20px", borderRadius: 14, background: C.ink, color: "#fff", font: "800 28px Manrope", whiteSpace: "nowrap" }, css), html); gsap.set(t, { xPercent: -50 }); return t; };
  const S = `stroke="#0B0F14" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"`;
  const art = (p, css, w, h, inner) => el(p, css, `<svg viewBox="0 0 ${w} ${h}" width="${css.width}" height="${css.height}" style="overflow:visible">${inner}</svg>`);
  const COIN = `<circle cx="50" cy="50" r="44" fill="#FFD95A" ${S}/><circle cx="50" cy="50" r="30" fill="#F2B526"/><text x="50" y="62" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="32" fill="#5A3B00">Rs</text>`;
  const STACK = `${[0, 1, 2, 3].map((i) => `<ellipse cx="100" cy="${170 - i * 26}" rx="70" ry="22" fill="#F2B526" stroke="#0B0F14" stroke-width="7"/><path d="M30,${170 - i * 26} v-14 M170,${170 - i * 26} v-14" stroke="#0B0F14" stroke-width="7"/>`).join("")}
     <ellipse cx="100" cy="76" rx="70" ry="22" fill="#FFD95A" stroke="#0B0F14" stroke-width="7"/><text x="100" y="86" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="28" fill="#5A3B00">Rs</text>`;
  const BOXES = `<g stroke="#0B0F14" stroke-width="7" stroke-linejoin="round"><rect x="10" y="110" width="110" height="100" rx="6" fill="#E0B479"/><rect x="130" y="110" width="110" height="100" rx="6" fill="#E0B479"/><rect x="70" y="14" width="110" height="100" rx="6" fill="#E0B479"/>
     <path d="M40,110 V150 M90,110 V150 M160,110 V150 M210,110 V150 M100,14 V54 M150,14 V54" stroke-width="5"/></g>
     <rect x="26" y="168" width="78" height="26" rx="5" fill="#fff" stroke="#0B0F14" stroke-width="4"/><text x="65" y="187" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="16" fill="#0B0F14">STOCK</text>
     <rect x="146" y="168" width="78" height="26" rx="5" fill="#fff" stroke="#0B0F14" stroke-width="4"/><text x="185" y="187" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="16" fill="#0B0F14">STOCK</text>`;
  const SHIRT = (c) => `<svg viewBox="0 0 100 90" width="70" height="56"><path d="M30,8 L50,16 L70,8 L94,26 L82,42 L74,36 V84 H26 V36 L18,42 L6,26 Z" fill="${c}" stroke="#0B0F14" stroke-width="5" stroke-linejoin="round"/></svg>`;
  // the dost's online store (client-approved prop, made-up brand)
  const store = (p, x, y) => {
    const ph = el(p, { left: x, top: y, width: 230, height: 420, background: "#0B0F14", borderRadius: 36, boxShadow: "0 30px 60px rgba(20,40,20,.16)" });
    const scr = el(ph, { left: 10, top: 10, width: 210, height: 400, background: "#fff", borderRadius: 28, overflow: "hidden" });
    el(scr, { left: 0, top: 0, width: 210, height: 54, background: "#1F7A00", font: "800 19px/54px Manrope", color: "#fff", textAlign: "center", letterSpacing: ".06em" }, "DESI THREADS");
    [["#38D100", "Kurta", "2,499"], ["#F4F1E8", "Shirt", "1,799"], ["#1F7A00", "Kurta", "2,999"], ["#9BE07A", "T-shirt", "999"]].forEach(([c, n, pr], i) => {
      el(scr, { left: 10 + (i % 2) * 100, top: 66 + Math.floor(i / 2) * 120, width: 90, height: 110, border: "2px solid #E3E9E5", borderRadius: 12, textAlign: "center", font: "700 12px/1.2 Inter", color: C.text },
        `${SHIRT(c)}<div>${n}</div><div style="font:800 12px 'IBM Plex Mono';color:${C.gt}">Rs ${pr}</div>`); });
    const toast = el(scr, { left: 20, top: 316, width: 170, height: 36, borderRadius: 18, background: C.ink, color: "#fff", font: "700 15px/36px Inter", textAlign: "center" }, "Naya order ✓");
    el(scr, { left: 20, top: 352, width: 170, height: 38, borderRadius: 19, background: C.g, font: "800 16px/38px Manrope", textAlign: "center", color: C.ink }, "SHOP NOW");
    return { ph, toast };
  };
  const OV = [];

  // ═══ S1 HOOK 0–5.95: Mamu on the sofa: "Meri savings modaraba mein lagi hain." → Aap puzzled → "ye modaraba aakhir hai kia?" ═══
  const s1 = scene(0, 5.95, { push: 1.012 });
  const lounge = el(s1, { left: 0, top: 0, width: 1080, height: 1920 }); lounge.setAttribute("data-ov-group", "");
  const ARMS = `<rect x="0" y="120" width="130" height="230" rx="44" fill="#fff" ${S}/><rect x="810" y="120" width="130" height="230" rx="44" fill="#fff" ${S}/>`;
  const sofaBack = art(lounge, { left: 130, top: 1100, width: 820, height: 330 }, 940, 360,
    `<rect x="60" y="0" width="820" height="250" rx="54" fill="#DDF3D2" ${S}/><path d="M470,20 V240" stroke="#BFE5AE" stroke-width="8" stroke-linecap="round"/>${ARMS}`);
  const mamu = who(lounge, "mamu", 150, 900, 410, { expr: "smile", gesture: "none" });
  const aap = who(lounge, "aap", 520, 900, 410, { expr: "smile", gesture: "none" });
  const seat = art(lounge, { left: 130, top: 1100, width: 820, height: 330 }, 940, 360,
    `<rect x="100" y="210" width="740" height="110" rx="28" fill="#fff" ${S}/><path d="M470,214 V316" stroke="#E3E9E5" stroke-width="6"/>${ARMS}<path d="M160,320 v32 M780,320 v32" ${S}/>`);
  tl.fromTo([sofaBack, seat, mamu, aap], { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "power3.out", stagger: 0.03 }, 0);
  life(mamu, 0.2, 5.9, "smile", 191); life(aap, 0.2, 5.9, "smile", 192);
  const h1 = kin(s1, "MAMU NE *KAHA*", { y: 250, size: 90 }); charsIn.rise(h1, 0.1, 0.02); out(h1, 3.95, 0.2);
  const say = (html, t0, t1, spk) => {
    const b = el(s1, { left: 540, top: 680, padding: "24px 40px", borderRadius: 30, background: "#fff", border: `4px solid ${C.ink}`, boxShadow: "0 24px 50px rgba(20,40,20,.10)",
      font: "700 46px/1.15 Manrope", color: C.text, whiteSpace: "nowrap" }, html);
    gsap.set(b, { xPercent: -50 });
    el(b, { left: `calc(50% + ${Math.round((spk - 540) * 0.6)}px)`, bottom: -30, marginLeft: -26, width: 0, height: 0, borderLeft: "26px solid transparent", borderRight: "26px solid transparent", borderTop: `30px solid ${C.ink}` });
    show(b, t0, 0.3, 16); out(b, t1, 0.15); return b; };
  const b1 = say(`“Meri savings <span style="color:${C.gt}">modaraba</span> mein lagi hain.”`, 1.0, 2.95, 355);
  talk(mamu, [1.06, 1.46, 1.8, 2.02, 2.54, 2.68], "smile");
  X(tl, mamu.av, "happy", 2.9);
  X(tl, aap.av, "puzzled", 3.1); K.pose(aap, 3.1, { h: [9, -4, 4], b: [1, 1] }, 0.4);
  const th = art(s1, { left: 520, top: 630, width: 410, height: 330 }, 480, 400,
    `<path d="M70,270 C10,270 10,190 70,180 C60,110 150,80 190,120 C220,60 320,60 340,120 C400,100 460,150 430,210 C480,240 450,310 390,300 C370,350 290,350 260,320 C220,360 130,350 120,310 C100,320 70,310 70,270Z" fill="#fff" ${S}/>
     <circle cx="300" cy="370" r="14" fill="#fff" ${S}/>
     <text x="245" y="232" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="54" letter-spacing="-1" fill="#0B0F14">MODARABA<tspan fill="${C.gt}">?</tspan></text>`);
  show(th, 3.3, 0.4, 20);
  const q = kin(s1, "*MODARABA* AAKHIR | HAI KIA?", { y: 250, size: 84 });
  charsIn.rise(q, 4.18, 0.02);
  OV.push(b1, th);

  // ═══ S2 5.95–11.3: 60 Seconds Investor series card (approved stopwatch) ═══
  const s2 = scene(5.95, 11.3);
  const sc2 = K.seriesCard(s2, 6.0, { tSweep: 6.3, tTitle: 6.66, tSeries: 7.2, tTag: 8.26, tEp: 9.8, ep: "EP 09 · WHAT IS MODARABA" });
  OV.push(sc2.watch);

  // ═══ S3 11.3–23.4: you have money, your friend has the skill to run an online clothing brand → you fund the stock, he runs it, profit split in a fixed ratio ═══
  const s3 = scene(11.3, 23.4, { push: 1.012 });
  const h3 = kin(s3, "PAISA *+* HUNAR", { y: 250, size: 100 }); charsIn.rise(h3, 11.5, 0.02);
  const a3 = who(s3, "aap", 330 - 130, 1000, 260, { expr: "smile", gesture: "none" });
  const d3 = who(s3, "bilal", 750 - 130, 1000, 260, { expr: "smile", gesture: "none" });
  show(a3, 11.68, 0.4, 24); show(d3, 12.92, 0.4, 24); life(a3, 11.9, 23.3, "smile", 193); life(d3, 13.1, 23.3, "smile", 194);
  const ta = tag(s3, 330, 1290, "AAP · PAISA"); const td = tag(s3, 750, 1290, "DOST · HUNAR");
  show(ta, 12.22, 0.3, 12); show(td, 15.8, 0.3, 12);
  const stack = art(s3, { left: 230, top: 470, width: 200, height: 200 }, 200, 200, STACK); show(stack, 12.22, 0.4, 24);
  const st = store(s3, 635, 380); show(st.ph, 13.9, 0.45, 24);
  // "aap inventory ke liye paise lagate ho": the money turns into stock
  const boxes = art(s3, { left: 200, top: 460, width: 260, height: 220 }, 260, 220, BOXES); hide(boxes);
  [0, 1, 2].forEach((k) => { const c = art(s3, { left: 292, top: 520, width: 76, height: 76 }, 100, 100, COIN);
    hide(c); tl.fromTo(c, { opacity: 0, y: -60, scale: 0.7 }, { opacity: 1, y: 40, scale: 1, duration: 0.4, ease: "power2.in", immediateRender: false }, 16.4 + k * 0.14);
    tl.to(c, { opacity: 0, duration: 0.15 }, 16.8 + k * 0.14); });
  out(stack, 16.5, 0.25); tl.fromTo(boxes, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out", immediateRender: false }, 16.98);
  const inv = tag(s3, 330, 700, "INVENTORY", { background: C.g, color: C.ink }); show(inv, 17.1, 0.3, 10);
  // "aur wo brand chalata hai": orders come in
  hide(st.toast); tl.fromTo(st.toast, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out", immediateRender: false }, 18.7);
  X(tl, d3.av, "happy", 18.7);
  // "munafa pehle se tay hisse mein ... baant lete ho"
  const mf = bigChip(s3, 830, "MUNAFA · TAY HISSA 50 : 50", { font: "800 40px Manrope", background: C.g, borderColor: C.g }); show(mf, 19.78, 0.3, 16);
  [330, 750].forEach((cx, k) => { const c = art(s3, { left: 502, top: 840, width: 76, height: 76 }, 100, 100, COIN);
    hide(c); tl.fromTo(c, { opacity: 0, x: 0, y: 0 }, { opacity: 1, x: cx - 540, y: 140, duration: 0.55, ease: "power2.inOut", immediateRender: false }, 22.58 + k * 0.06);
    tl.to(c, { opacity: 0, duration: 0.2 }, 23.15 + k * 0.04); });
  X(tl, a3.av, "happy", 22.9);
  OV.push(stack, st.ph, boxes, mf, ta, td);

  // ═══ S4 23.4–29.1: Modaraba = this kind of partnership — one side puts in the money, the other runs the business ═══
  const s4 = scene(23.4, 29.1, { push: 1.012 });
  const h4 = kin(s4, "*MODARABA* = PARTNERSHIP", { y: 250, size: 64 }); charsIn.rise(h4, 23.5, 0.02);
  const lc = card(s4, { left: 150, top: 420, width: 360, height: 380, border: `4px solid ${C.g}` });
  art(lc, { left: 110, top: 34, width: 140, height: 140 }, 200, 200, STACK);
  txt(lc, { left: 0, top: 210, width: 360, textAlign: "center", font: "800 34px Manrope" }, "PAISA");
  txt(lc, { left: 0, top: 256, width: 360, textAlign: "center", font: "800 34px Manrope", color: C.gt }, "LAGANE WALA");
  const rc = card(s4, { left: 570, top: 420, width: 360, height: 380, border: `4px solid ${C.ink}` });
  art(rc, { left: 105, top: 40, width: 150, height: 127 }, 260, 220, BOXES);
  txt(rc, { left: 0, top: 210, width: 360, textAlign: "center", font: "800 34px Manrope" }, "BUSINESS");
  txt(rc, { left: 0, top: 256, width: 360, textAlign: "center", font: "800 34px Manrope", color: C.gt }, "CHALANE WALA");
  show(lc, 25.38, 0.4, 24); show(rc, 27.16, 0.4, 24);
  const hs = bigChip(s4, 860, "DONO PARTNERS ✓", { borderColor: C.g, color: C.gt }); show(hs, 28.4, 0.3, 16);
  OV.push(lc, rc, hs);

  // ═══ S5 29.1–35.6: modarabas are listed on PSX — buy their certificates and become the money partner (FloStocks app = buying/holding) ═══
  const s5 = scene(29.1, 35.6, { push: 1.012 });
  const h5 = kin(s5, "PSX PAR *LISTED*", { y: 250, size: 96 }); charsIn.rise(h5, 29.2, 0.02);
  const A5 = K.app(s5, 352, 360, 0.6);
  const hc = A5.card.children; hc[0].textContent = "MOD"; hc[1].textContent = "MODARABA"; hc[2].textContent = "Certificates · PSX";
  A5.price.textContent = "10.00"; A5.cShares.textContent = "1,000"; A5.cCost.textContent = "10.00"; A5.cValue.textContent = "10,000";
  if (A5.finger) gsap.set(A5.finger, { opacity: 0 });
  hide(A5.phone); tl.fromTo(A5.phone, { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out", immediateRender: false }, 29.4);
  tl.set(A5.empty, { opacity: 1 }, 0); tl.to(A5.empty, { opacity: 0, duration: 0.2 }, 32.2);
  tl.set(A5.value, { textContent: "0.00" }, 0); tl.set(A5.value, { textContent: "10,000.00" }, 32.2);
  tl.fromTo(A5.card, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out", immediateRender: false }, 32.2);
  tl.fromTo(A5.card, { boxShadow: "0 0 0 0 rgba(56,209,0,0)" }, { boxShadow: "0 0 0 8px rgba(56,209,0,.55)", duration: 0.3, immediateRender: false }, 32.6);
  A5.toast.textContent = "Certificates khareed liye ✓";
  tl.fromTo(A5.toast, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out", immediateRender: false }, 32.66);
  const pp = bigChip(s5, 1190, "AAP = PAISA LAGANE WALE PARTNER", { font: "800 36px Manrope", background: C.ink, borderColor: C.ink, color: "#fff" }); show(pp, 33.66, 0.3, 16);
  OV.push(A5.phone, pp);

  // ═══ S6 35.6–44.6: profit comes in a fixed ratio, but no guarantee — check the modaraba's track record before investing ═══
  const s6 = scene(35.6, 44.6, { push: 1.012 });
  const h6 = kin(s6, "YAAD *RAKHIYE*", { y: 250, size: 104, accent: C.red }); charsIn.rise(h6, 35.7, 0.02);
  const fx = bigChip(s6, 380, "MUNAFA: TAY HISSA ✓", { font: "800 42px Manrope", borderColor: C.g, color: C.gt }); show(fx, 37.36, 0.3, 16);
  const ng = bigChip(s6, 490, "GUARANTEE NAHI ✕", { font: "800 42px Manrope", borderColor: C.red, color: C.red }); show(ng, 39.5, 0.3, 16);
  const tr = card(s6, { left: 130, top: 600, width: 820, height: 336 });
  txt(tr, { left: 40, top: 26, font: "800 28px Manrope", color: C.mute, letterSpacing: ".06em" }, "TRACK RECORD · MUNAFA");
  const bars = [0.55, 0.7, 0.42, 0.78, 0.6].map((v, i) => {
    const bx = 120 + i * 130, bh = 170 * v;
    const b = el(tr, { left: bx, top: 284 - bh, width: 70, height: bh, borderRadius: "10px 10px 0 0", background: i === 2 ? "#F4B6B6" : C.g, border: `3px solid ${C.ink}`, transformOrigin: "50% 100%" });
    txt(tr, { left: bx - 15, top: 292, width: 100, textAlign: "center", font: "700 20px 'IBM Plex Mono'", color: C.mute }, `SAAL ${i + 1}`);
    tl.set(b, { scaleY: 0 }, 0); tl.to(b, { scaleY: 1, duration: 0.4, ease: "power2.out" }, 42.94 + i * 0.08); return b; });
  el(tr, { left: 80, top: 284, width: 660, height: 4, background: C.ink });
  show(tr, 42.6, 0.4, 24);
  const risk = bigChip(s6, 1020, `<svg viewBox="0 0 48 44" width="60" height="55" style="display:block"><path d="M24,3 L46,41 H2Z" fill="#FFD95A" stroke="#0B0F14" stroke-width="4" stroke-linejoin="round"/><path d="M24,16 V28 M24,34 V35" stroke="#0B0F14" stroke-width="5" stroke-linecap="round"/></svg>PEHLE TRACK RECORD DEKHEIN`, { font: "800 38px Manrope", background: C.ink, borderColor: C.ink, color: "#fff", display: "flex", alignItems: "center", gap: "16px", padding: "14px 40px" });
  show(risk, 43.56, 0.35, 16);
  OV.push(fx, ng, tr, risk);

  // ═══ S7 44.6–55.7: CTA → FloStocks icon → logo → disclaimer ═══
  const s7 = scene(44.6, 55.7, { push: false });
  const t1 = kin(s7, "MARKET KE TERMS", { y: 560, size: 100 }); const t2 = kin(s7, "*AASAAN* ZUBAAN MEIN", { y: 700, size: 86 });
  charsIn.rise(t1, 45.54, 0.02); charsIn.rise(t2, 46.48, 0.02);
  tl.to([t1, t2], { y: -40, opacity: 0, duration: 0.3, ease: "power2.in" }, 48.0);
  const cta = ctaLogo(s7, 48.3, { tDisc: 49.9 });
  OV.push(cta.fl);

  K.linkScenes();
  OV.forEach((e) => e && e.setAttribute("data-ov", ""));
  tl.seek(0);
})();
