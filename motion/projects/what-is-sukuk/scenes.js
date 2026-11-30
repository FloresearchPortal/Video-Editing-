// "What is Sukuk?" — 60 Seconds Investor EP 08. Cue times = word starts in videos/what-is-sukuk/edit/vo.words.json
// (VO = starts at "Phuppo" — the "okay so" is cut — silences cut at -36 dB, studio chain; see videos/what-is-sukuk/prep_vo.py).
// Cast: phuppo (NEW, client pick B: grey bun, reading glasses, green kameez), aap, bilal (the dost). School van: client-approved prop.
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
  const BLD = `<rect x="30" y="20" width="140" height="180" rx="8" fill="#fff" ${S}/><rect x="20" y="192" width="160" height="14" rx="4" fill="#0B0F14"/>
     ${[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => `<rect x="${48 + c * 38}" y="${36 + r * 36}" width="26" height="22" rx="3" fill="${r === 1 && c === 1 ? C.g : "#E3F1F4"}" stroke="#0B0F14" stroke-width="4"/>`).join("")).join("")}
     <rect x="86" y="168" width="28" height="32" rx="3" fill="#C98A4B" stroke="#0B0F14" stroke-width="4"/>`;
  // road = motorway toll plaza (client pick C on the road options sheet)
  const ROAD = `<g stroke="#0B0F14" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
     <path d="M0,182 L70,96 H170 L240,182 Z" fill="#5F6B66"/><rect x="20" y="20" width="200" height="34" rx="6" fill="#1F7A00"/>
     <path d="M40,54 V110 M120,54 V104 M200,54 V110"/><rect x="58" y="80" width="30" height="34" rx="4" fill="#fff"/><rect x="152" y="80" width="30" height="34" rx="4" fill="#fff"/>
     <path d="M88,100 H112" stroke="#E4002B" stroke-width="5"/><path d="M128,100 H152" stroke="#E4002B" stroke-width="5"/></g>
     <text x="120" y="44" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="18" fill="#fff">TOLL PLAZA</text>
     <path d="M120,124 V138 M120,150 V170" stroke="#FFD95A" stroke-width="6" stroke-linecap="round"/>`;
  // client-approved school van (Sukuk sheet)
  const VAN = `<g stroke="#0B0F14" stroke-width="8" stroke-linejoin="round" stroke-linecap="round">
    <path d="M40,220 V96 Q40,60 76,60 H372 Q398,60 414,82 L470,160 Q480,172 480,190 V220 Z" fill="#FFD95A"/><path d="M40,176 H480" stroke="#1F7A00" stroke-width="18"/>
    <rect x="70" y="86" width="86" height="64" rx="10" fill="#E3F1F4"/><rect x="172" y="86" width="86" height="64" rx="10" fill="#E3F1F4"/><rect x="274" y="86" width="86" height="64" rx="10" fill="#E3F1F4"/>
    <path d="M378,86 H398 L446,152 H378 Z" fill="#E3F1F4"/><path d="M30,222 H490"/>
    <circle cx="128" cy="230" r="36" fill="#0B0F14"/><circle cx="128" cy="230" r="13" fill="#C9D3CD"/><circle cx="392" cy="230" r="36" fill="#0B0F14"/><circle cx="392" cy="230" r="13" fill="#C9D3CD"/>
    <rect x="462" y="180" width="22" height="16" rx="4" fill="#fff"/></g>
    <rect x="150" y="16" width="200" height="40" rx="10" fill="#0B0F14"/><text x="250" y="45" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="24" fill="#FFD95A">SCHOOL VAN</text>`;
  // geometric 8-point star (Islamic pattern motif, no religious text) for the certificate
  const STAR = (cx, cy, r, f) => `<g transform="translate(${cx},${cy})"><rect x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" fill="${f}" stroke="#0B0F14" stroke-width="4"/><rect x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" fill="${f}" stroke="#0B0F14" stroke-width="4" transform="rotate(45)"/><circle r="${r * 0.42}" fill="#fff" stroke="#0B0F14" stroke-width="4"/></g>`;
  const OV = [];

  // ═══ S1 HOOK 0–7.9: Phuppo on the sofa: "Mera paisa to sukuks mein laga hai, jis se mujhe regular profit milta hai." → Aap puzzled ═══
  const s1 = scene(0, 7.9, { push: 1.012 });
  const lounge = el(s1, { left: 0, top: 0, width: 1080, height: 1920 }); lounge.setAttribute("data-ov-group", "");
  const ARMS = `<rect x="0" y="120" width="130" height="230" rx="44" fill="#fff" ${S}/><rect x="810" y="120" width="130" height="230" rx="44" fill="#fff" ${S}/>`;
  const sofaBack = art(lounge, { left: 130, top: 1100, width: 820, height: 330 }, 940, 360,
    `<rect x="60" y="0" width="820" height="250" rx="54" fill="#DDF3D2" ${S}/><path d="M470,20 V240" stroke="#BFE5AE" stroke-width="8" stroke-linecap="round"/>${ARMS}`);
  const phuppo = who(lounge, "phuppo", 150, 900, 410, { expr: "smile", gesture: "none" });
  const aap = who(lounge, "aap", 520, 900, 410, { expr: "smile", gesture: "none" });
  const seat = art(lounge, { left: 130, top: 1100, width: 820, height: 330 }, 940, 360,
    `<rect x="100" y="210" width="740" height="110" rx="28" fill="#fff" ${S}/><path d="M470,214 V316" stroke="#E3E9E5" stroke-width="6"/>${ARMS}<path d="M160,320 v32 M780,320 v32" ${S}/>`);
  tl.fromTo([sofaBack, seat, phuppo, aap], { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "power3.out", stagger: 0.03 }, 0);
  life(phuppo, 0.2, 7.8, "smile", 181); life(aap, 0.2, 7.8, "smile", 182);
  const h1 = kin(s1, "PHUPPO NE *KAHA*", { y: 250, size: 90 }); charsIn.rise(h1, 0.1, 0.02); out(h1, 5.9, 0.2);
  // one-line bubbles (client rule), centred on the frame; the tail leans toward the speaker
  const say = (html, t0, t1, spk) => {
    const b = el(s1, { left: 540, top: 680, padding: "24px 40px", borderRadius: 30, background: "#fff", border: `4px solid ${C.ink}`, boxShadow: "0 24px 50px rgba(20,40,20,.10)",
      font: "700 48px/1.15 Manrope", color: C.text, whiteSpace: "nowrap" }, html);
    gsap.set(b, { xPercent: -50 });
    el(b, { left: `calc(50% + ${Math.round((spk - 540) * 0.6)}px)`, bottom: -30, marginLeft: -26, width: 0, height: 0, borderLeft: "26px solid transparent", borderRight: "26px solid transparent", borderTop: `30px solid ${C.ink}` });
    show(b, t0, 0.3, 16); out(b, t1, 0.15); return b; };
  const b1 = say(`“Mera paisa to <span style="color:${C.gt}">sukuks</span> mein laga hai,”`, 1.1, 2.98, 355);
  const b2 = say("“jis se mujhe”", 3.12, 3.5, 355);
  const b3 = say(`“<span style="color:${C.gt}">regular profit</span> milta hai.”`, 3.6, 4.82, 355);
  talk(phuppo, [1.2, 1.42, 1.78, 1.92, 2.38, 2.56, 3.18, 3.4, 3.64, 4.04, 4.38], "smile");
  X(tl, phuppo.av, "happy", 4.5);
  X(tl, aap.av, "puzzled", 4.9); K.pose(aap, 4.9, { h: [9, -4, 4], b: [1, 1] }, 0.4);
  const th = art(s1, { left: 545, top: 640, width: 360, height: 300 }, 480, 400,
    `<path d="M70,270 C10,270 10,190 70,180 C60,110 150,80 190,120 C220,60 320,60 340,120 C400,100 460,150 430,210 C480,240 450,310 390,300 C370,350 290,350 260,320 C220,360 130,350 120,310 C100,320 70,310 70,270Z" fill="#fff" ${S}/>
     <circle cx="300" cy="370" r="14" fill="#fff" ${S}/>
     <text x="245" y="234" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="78" letter-spacing="-2" fill="#0B0F14">SUKUK<tspan fill="${C.gt}">?</tspan></text>`);
  show(th, 5.14, 0.4, 20);
  const q = kin(s1, "*SUKUK* AAKHIR | HAI KIA?", { y: 250, size: 88 });
  charsIn.rise(q, 6.14, 0.02);
  OV.push(b1, b2, b3, th);

  // ═══ S2 7.9–13.0: 60 Seconds Investor series card (approved stopwatch) ═══
  const s2 = scene(7.9, 13.0);
  const sc2 = K.seriesCard(s2, 7.95, { tSweep: 8.2, tTitle: 8.36, tSeries: 9.3, tTag: 10.1, tEp: 11.6, ep: "EP 08 · WHAT IS SUKUK" });
  OV.push(sc2.watch);

  // ═══ S3 13.0–22.1: you + a friend buy a school van together, rent it to a school → rent every month, your share stays yours ═══
  const s3 = scene(13.0, 22.1, { push: 1.012 });
  const h3 = kin(s3, "SCHOOL *VAN*", { y: 250, size: 100 }); charsIn.rise(h3, 13.2, 0.02);
  const van = art(s3, { left: 280, top: 370, width: 520, height: 300 }, 520, 300, VAN);
  show(van, 15.06, 0.45, 24);
  const a3 = who(s3, "aap", 540 - 200 - 140, 1000, 280, { expr: "smile", gesture: "none" });
  const d3 = who(s3, "bilal", 540 + 200 - 140, 1000, 280, { expr: "smile", gesture: "none" });
  show(a3, 13.54, 0.4, 24); show(d3, 14.02, 0.4, 24); life(a3, 13.8, 22, "smile", 183); life(d3, 14.2, 22, "smile", 184);
  const ta = tag(s3, 340, 1290, "AAP · 50%"); const td = tag(s3, 740, 1290, "DOST · 50%");
  show(ta, 15.78, 0.3, 12); show(td, 15.86, 0.3, 12);
  const rent = bigChip(s3, 720, "SCHOOL KO KIRAYE PAR", { font: "800 42px Manrope", borderColor: C.ink }); show(rent, 16.7, 0.3, 16); out(rent, 18.0, 0.2);
  const monthly = bigChip(s3, 720, "HAR MAHINE KIRAYA", { background: C.g, borderColor: C.g }); show(monthly, 18.26, 0.3, 16); out(monthly, 20.9, 0.2);
  // rent coins: from the van to both owners, twice (= every month)
  [18.6, 19.3].forEach((t0, m) => [340, 740].forEach((cx, k) => {
    const c = art(s3, { left: 502, top: 560, width: 76, height: 76 }, 100, 100, COIN);
    hide(c); tl.fromTo(c, { opacity: 0, x: 0, y: 0, scale: 0.7 }, { opacity: 1, x: cx - 540, y: 420, scale: 1, duration: 0.6, ease: "power2.inOut", immediateRender: false }, t0 + k * 0.06);
    tl.to(c, { opacity: 0, scale: 0.6, duration: 0.25 }, t0 + 0.62 + k * 0.06);
  }));
  X(tl, a3.av, "happy", 18.9); X(tl, d3.av, "happy", 19.0);
  const keep = bigChip(s3, 720, "HISSA BHI AAP KA ✓", { borderColor: C.g, color: C.gt }); show(keep, 21.0, 0.3, 16);
  tl.to(ta, { background: C.g, color: C.ink, duration: 0.3 }, 20.74);
  OV.push(van, rent, monthly, keep, ta, td);

  // ═══ S4 22.1–30.0: Sukuk = Islamic certificates showing your ownership share in an asset (a building or a road) ═══
  const s4 = scene(22.1, 30.0, { push: 1.012 });
  const h4 = kin(s4, "*SUKUK* BHI AISAY HI", { y: 250, size: 90 }); charsIn.rise(h4, 22.2, 0.02);
  const cert = card(s4, { left: 290, top: 370, width: 500, height: 320, border: `5px solid ${C.g}` });
  art(cert, { left: 24, top: 24, width: 80, height: 80 }, 80, 80, STAR(40, 40, 26, C.g));
  art(cert, { left: 396, top: 24, width: 80, height: 80 }, 80, 80, STAR(40, 40, 26, C.g));
  txt(cert, { left: 0, top: 44, width: 500, textAlign: "center", font: "800 52px Manrope" }, "SUKUK");
  txt(cert, { left: 0, top: 120, width: 500, textAlign: "center", font: "700 28px Inter", color: C.mute }, "Islamic certificate");
  el(cert, { left: 60, top: 184, width: 380, height: 3, background: "#E3E9E5" });
  const own = txt(cert, { left: 0, top: 214, width: 500, textAlign: "center", font: "800 32px Manrope", color: C.gt }, "OWNERSHIP KA HISSA");
  show(cert, 23.9, 0.45, 30); show(own, 28.42, 0.3, 10);
  const bc = card(s4, { left: 150, top: 740, width: 360, height: 280 });
  art(bc, { left: 105, top: 26, width: 150, height: 160 }, 200, 210, BLD); txt(bc, { left: 0, top: 206, width: 360, textAlign: "center", font: "800 32px Manrope" }, "BUILDING");
  const rc = card(s4, { left: 570, top: 740, width: 360, height: 280 });
  art(rc, { left: 80, top: 40, width: 200, height: 158 }, 240, 190, ROAD); txt(rc, { left: 0, top: 206, width: 360, textAlign: "center", font: "800 32px Manrope" }, "ROAD");
  show(bc, 26.8, 0.4, 24); show(rc, 27.54, 0.4, 24);
  const ah = bigChip(s4, 1080, "ASSET MEIN AAP KA HISSA", { font: "800 42px Manrope", background: C.g, borderColor: C.g }); show(ah, 28.9, 0.3, 16);
  OV.push(cert, bc, rc, ah);

  // ═══ S5 30.0–37.1: regular profit from the asset's rent or profit; at maturity your money comes back ═══
  const s5 = scene(30.0, 37.1, { push: 1.012 });
  const h5 = kin(s5, "REGULAR *PROFIT*", { y: 250, size: 96 }); charsIn.rise(h5, 30.1, 0.02);
  const tc = card(s5, { left: 130, top: 380, width: 820, height: 400 });
  txt(tc, { left: 0, top: 30, width: 820, textAlign: "center", font: "800 28px Manrope", color: C.mute, letterSpacing: ".06em" }, "SUKUK KI MUDDAT");
  const TL = art(tc, { left: 60, top: 150, width: 700, height: 120 }, 700, 120,
    `<path d="M20,60 H680" stroke="#0B0F14" stroke-width="7" stroke-linecap="round"/><circle cx="20" cy="60" r="16" fill="${C.ink}"/>
     <circle class="end" cx="680" cy="60" r="20" fill="#fff" stroke="#0B0F14" stroke-width="7"/>`);
  txt(tc, { left: 40, top: 290, font: "800 28px Manrope" }, "AAJ");
  const endL = txt(tc, { left: 0, top: 290, width: 780, textAlign: "right", font: "800 28px Manrope", color: C.gt }, "MUDDAT POORI");
  show(tc, 30.2, 0.4, 30);
  const coins = [0, 1, 2, 3, 4].map((i) => { const c = art(tc, { left: 60 + 130 + i * 110 - 30, top: 120, width: 60, height: 60 }, 100, 100, COIN);
    hide(c); tl.fromTo(c, { opacity: 0, y: 16, scale: 0.6 }, { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: "power2.out", immediateRender: false }, 31.2 + i * 0.32); return c; });
  const kr = bigChip(s5, 820, "KIRAYA", { borderColor: C.g }, 335); const mn = bigChip(s5, 820, "MUNAFA", { borderColor: C.g }, 745);
  show(kr, 31.2, 0.3, 14); show(mn, 31.8, 0.3, 14);
  tl.to(TL.querySelector(".end"), { attr: { fill: C.g }, duration: 0.3 }, 34.2);
  const back = bigChip(s5, 950, "PAISA WAPAS ✓", { background: C.g, borderColor: C.g }); show(back, 35.74, 0.3, 16);
  OV.push(tc, kr, mn, back);

  // ═══ S6 37.1–39.95: so it is not based on interest (sood) — it is asset-based ═══
  const s6 = scene(37.1, 39.95, { push: 1.012 });
  const sood = bigChip(s6, 400, "SOOD", { font: "800 64px Manrope", borderColor: C.red, color: C.red });
  const x6 = el(sood, { left: "8%", top: "50%", width: "84%", height: 8, marginTop: -4, borderRadius: 4, background: C.red, transformOrigin: "0% 50%" });
  show(sood, 37.3, 0.35, 16); tl.set(x6, { scaleX: 0 }, 0); tl.to(x6, { scaleX: 1, duration: 0.35, ease: "power2.out" }, 38.14);
  const nh = kin(s6, "PAR *NAHI*", { y: 560, size: 84, accent: C.red }); charsIn.rise(nh, 38.2, 0.02);
  const ab = card(s6, { left: 240, top: 720, width: 600, height: 300, border: `5px solid ${C.g}` });
  art(ab, { left: 60, top: 40, width: 150, height: 160 }, 200, 210, BLD); art(ab, { left: 360, top: 50, width: 190, height: 150 }, 240, 190, ROAD);
  txt(ab, { left: 0, top: 220, width: 600, textAlign: "center", font: "800 40px Manrope", color: C.gt }, "ASSET PAR BASED ✓");
  show(ab, 38.8, 0.4, 24);
  OV.push(sood, ab);

  // ═══ S7 39.95–45.9: profit depends on the asset's and the issuer's performance — understand the details first ═══
  const s7 = scene(39.95, 45.9, { push: 1.012 });
  const h7 = kin(s7, "YAAD *RAHE*", { y: 250, size: 110, accent: C.red }); charsIn.rise(h7, 40.05, 0.02);
  const ac = card(s7, { left: 150, top: 400, width: 360, height: 300 });
  art(ac, { left: 105, top: 30, width: 150, height: 160 }, 200, 210, BLD); txt(ac, { left: 0, top: 220, width: 360, textAlign: "center", font: "800 34px Manrope" }, "ASSET");
  const ic = card(s7, { left: 570, top: 400, width: 360, height: 300 });
  K.icon(ic, "bank", 100, 40, 160, 142).querySelectorAll("text").forEach((t) => t.remove());   // client: keep the bank icon, no "BANK" label
  txt(ic, { left: 0, top: 220, width: 360, textAlign: "center", font: "800 34px Manrope" }, "ISSUER");
  show(ac, 40.62, 0.4, 24); show(ic, 41.5, 0.4, 24);
  const dp = bigChip(s7, 750, "PERFORMANCE PAR DEPEND", { font: "800 42px Manrope", borderColor: C.ink }); show(dp, 42.08, 0.3, 16);
  const risk = bigChip(s7, 880, `<svg viewBox="0 0 48 44" width="66" height="60" style="display:block"><path d="M24,3 L46,41 H2Z" fill="#FFD95A" stroke="#0B0F14" stroke-width="4" stroke-linejoin="round"/><path d="M24,16 V28 M24,34 V35" stroke="#0B0F14" stroke-width="5" stroke-linecap="round"/></svg>PEHLE DETAILS SAMJHEIN`, { font: "800 44px Manrope", background: C.ink, borderColor: C.ink, color: "#fff", display: "flex", alignItems: "center", gap: "18px", padding: "14px 44px" });
  show(risk, 44.08, 0.35, 16);
  OV.push(ac, ic, dp, risk);

  // ═══ S8 45.9–57.2: CTA → FloStocks icon → logo → disclaimer ═══
  const s8 = scene(45.9, 57.2, { push: false });
  const t1 = kin(s8, "MARKET KE TERMS", { y: 560, size: 100 }); const t2 = kin(s8, "*AASAAN* ZUBAAN MEIN", { y: 700, size: 86 });
  charsIn.rise(t1, 46.92, 0.02); charsIn.rise(t2, 47.9, 0.02);
  tl.to([t1, t2], { y: -40, opacity: 0, duration: 0.3, ease: "power2.in" }, 49.4);
  const cta = ctaLogo(s8, 49.7, { tDisc: 51.3 });
  OV.push(cta.fl);

  K.linkScenes();
  OV.forEach((e) => e && e.setAttribute("data-ov", ""));
  tl.seek(0);
})();
