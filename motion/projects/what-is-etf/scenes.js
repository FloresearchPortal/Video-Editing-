// "What is ETF?" — 60 Seconds Investor EP 10. Cue times = word starts in videos/what-is-etf/edit/vo.words.json
// (VO = starts at "Dost" — the "okay so" is cut — silences cut at -36 dB, studio chain; see videos/what-is-etf/prep_vo.py).
// Cast (approved): bilal (the dost), aap. Props (client picks): 1A marigold curtain, 2A search-one-by-one phone (filled with songs),
// 3 the ready mehndi playlist. Song titles are generic; PSX symbols are real tickers, shown without prices; ETF numbers are illustrations.
// Layout rule: every block is centred on x = 540 with equal margins; y 960–1500 content stays inside x 130–950 (Instagram safe area).
(function () {
  const { C, tl, el, scene, kin, charsIn, who, life, talk, line, ctaLogo } = K;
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
  const S = `stroke="#0B0F14" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"`;
  const K4 = `stroke="#0B0F14" stroke-width="4"`;
  const art = (p, css, w, h, inner) => el(p, css, `<svg viewBox="0 0 ${w} ${h}" width="${css.width}" height="${css.height}" style="overflow:visible">${inner}</svg>`);
  const COIN = `<circle cx="50" cy="50" r="44" fill="#FFD95A" ${S}/><circle cx="50" cy="50" r="30" fill="#F2B526"/><text x="50" y="62" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="32" fill="#5A3B00">Rs</text>`;
  const NOTE = (s) => `<svg viewBox="0 0 40 40" width="${s}" height="${s}" style="flex:none"><path d="M14,30 V8 L32,4 V26" fill="none" stroke="#0B0F14" stroke-width="4" stroke-linejoin="round"/><circle cx="10" cy="30" r="5" fill="#0B0F14"/><circle cx="28" cy="26" r="5" fill="#0B0F14"/></svg>`;
  const CANDLE = `<svg viewBox="0 0 30 30" width="24" height="24" style="flex:none"><path d="M8,4 V26 M22,2 V24" stroke="#0B0F14" stroke-width="3"/><rect x="4" y="9" width="8" height="12" fill="${C.g}" stroke="#0B0F14" stroke-width="2.5"/><rect x="18" y="6" width="8" height="10" fill="${C.red}" stroke="#0B0F14" stroke-width="2.5"/></svg>`;
  const SYMS = ["OGDC", "HBL", "LUCK", "PSO", "MCB", "UBL", "FFC", "HUBC", "SYS", "MEBL", "PPL", "MARI", "EFERT", "BAHL", "TRG"];
  // client pick 1A: hanging marigold curtain (genda ladiyan)
  const CURTAIN = (() => { let s = `<path d="M10,20 H850" stroke="#0B0F14" stroke-width="6" stroke-linecap="round"/>`;
    for (let i = 0; i < 17; i++) { const x = 30 + i * 50, n = 4 + ((i * 5) % 3);
      s += `<path d="M${x},20 V${20 + n * 30}" stroke="#1F7A00" stroke-width="3"/>` + Array.from({ length: n }, (_, j) => `<circle cx="${x}" cy="${38 + j * 30}" r="14" fill="${(i + j) % 2 ? "#F2A10C" : "#FFC233"}" ${K4}/>`).join("") +
        `<path d="M${x - 6},${20 + n * 30 + 10} q6,12 12,0" fill="#38D100" ${K4}/>`; }
    return s; })();
  const phoneShell = (p, x, y) => { const ph = el(p, { left: x, top: y, width: 300, height: 560, background: "#0B0F14", borderRadius: 44, boxShadow: "0 30px 60px rgba(20,40,20,.16)" });
    const scr = el(ph, { left: 12, top: 12, width: 276, height: 536, background: "#fff", borderRadius: 34, overflow: "hidden" }); return { ph, scr }; };
  const OV = [];

  // ═══ S1 HOOK 0–13.95: the dost bought "bohat si companies" in one click → "itne paise kahan se?" → "bas ek ETF" → Aap puzzled ═══
  const s1 = scene(0, 13.95, { push: 1.012 });
  const lounge = el(s1, { left: 0, top: 0, width: 1080, height: 1920 }); lounge.setAttribute("data-ov-group", "");
  const ARMS = `<rect x="0" y="120" width="130" height="230" rx="44" fill="#fff" ${S}/><rect x="810" y="120" width="130" height="230" rx="44" fill="#fff" ${S}/>`;
  const sofaBack = art(lounge, { left: 130, top: 1100, width: 820, height: 330 }, 940, 360,
    `<rect x="60" y="0" width="820" height="250" rx="54" fill="#DDF3D2" ${S}/><path d="M470,20 V240" stroke="#BFE5AE" stroke-width="8" stroke-linecap="round"/>${ARMS}`);
  const dost = who(lounge, "bilal", 150, 900, 410, { expr: "smile", gesture: "handPhone" });
  const aap = who(lounge, "aap", 520, 900, 410, { expr: "smile", gesture: "none" });
  const seat = art(lounge, { left: 130, top: 1100, width: 820, height: 330 }, 940, 360,
    `<rect x="100" y="210" width="740" height="110" rx="28" fill="#fff" ${S}/><path d="M470,214 V316" stroke="#E3E9E5" stroke-width="6"/>${ARMS}<path d="M160,320 v32 M780,320 v32" ${S}/>`);
  tl.fromTo([sofaBack, seat, dost, aap], { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "power3.out", stagger: 0.03 }, 0);
  life(dost, 0.2, 13.9, "smile", 201); life(aap, 0.2, 13.9, "smile", 202);
  const h1 = kin(s1, "DOST NE *KAHA*", { y: 250, size: 90 }); charsIn.rise(h1, 0.1, 0.02); out(h1, 11.9, 0.2);
  const say = (html, t0, t1, spk, size = 46) => {
    const b = el(s1, { left: 540, top: 680, padding: "24px 38px", borderRadius: 30, background: "#fff", border: `4px solid ${C.ink}`, boxShadow: "0 24px 50px rgba(20,40,20,.10)",
      font: `700 ${size}px/1.15 Manrope`, color: C.text, whiteSpace: "nowrap" }, html);
    gsap.set(b, { xPercent: -50 });
    el(b, { left: `calc(50% + ${Math.round((spk - 540) * 0.6)}px)`, bottom: -30, marginLeft: -26, width: 0, height: 0, borderLeft: "26px solid transparent", borderRight: "26px solid transparent", borderTop: `30px solid ${C.ink}` });
    show(b, t0, 0.3, 16); out(b, t1, 0.15); return b; };
  const DS = 355, AS = 725;
  const B = [
    say(`“Maine ek hi <span style="color:${C.gt}">click</span> mein”`, 1.0, 2.2, DS),
    say(`“bohat si companies ke shares le liye.”`, 2.28, 3.85, DS, 40),
    say(`“Bhai, tumhare paas itne paise”`, 4.6, 6.06, AS),
    say(`“kahan se aaye?”`, 6.14, 7.0, AS),
    say(`“Paise zyada nahi lage,”`, 8.2, 9.5, DS),
    say(`“bas ek <span style="color:${C.gt}">ETF</span> khareeda hai.”`, 9.58, 11.05, DS),
  ];
  talk(dost, [1.08, 1.48, 1.84, 2.28, 2.68, 3.18, 3.4], "smile");
  talk(aap, [4.76, 4.98, 5.36, 5.82, 6.16, 6.5], "smile");
  X(tl, aap.av, "bigO", 3.7);
  X(tl, dost.av, "grinOpen", 7.02);   // "usne haste hue kaha"
  talk(dost, [8.34, 8.68, 9.0, 9.62, 9.8, 10.1, 10.52], "grinOpen");
  X(tl, aap.av, "puzzled", 11.16); K.pose(aap, 11.16, { h: [9, -4, 4], b: [1, 1] }, 0.4);
  const th = art(s1, { left: 545, top: 640, width: 360, height: 300 }, 480, 400,
    `<path d="M70,270 C10,270 10,190 70,180 C60,110 150,80 190,120 C220,60 320,60 340,120 C400,100 460,150 430,210 C480,240 450,310 390,300 C370,350 290,350 260,320 C220,360 130,350 120,310 C100,320 70,310 70,270Z" fill="#fff" ${S}/>
     <circle cx="300" cy="370" r="14" fill="#fff" ${S}/>
     <text x="245" y="238" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="96" letter-spacing="-2" fill="#0B0F14">ETF<tspan fill="${C.gt}">?</tspan></text>`);
  show(th, 11.4, 0.4, 20);
  const q = kin(s1, "*ETF* AAKHIR | HAI KIA?", { y: 250, size: 90 });
  charsIn.rise(q, 12.56, 0.02);
  OV.push(...B, th);

  // ═══ S2 13.95–19.85: 60 Seconds Investor series card (approved stopwatch) ═══
  const s2 = scene(13.95, 19.85);
  const sc2 = K.seriesCard(s2, 14.0, { tSweep: 14.3, tTitle: 14.8, tSeries: 15.9, tTag: 16.56, tEp: 18.0, ep: "EP 10 · WHAT IS ETF" });
  OV.push(sc2.watch);

  // ═══ S3 19.85–30.3: mehndi night, 30 songs → instead of finding each one, put on a ready playlist that has them all ═══
  const s3 = scene(19.85, 30.3, { push: 1.012 });
  const h3 = kin(s3, "MEHNDI KI *RAAT*", { y: 250, size: 96 }); charsIn.rise(h3, 20.0, 0.02);
  const curtain = art(s3, { left: 110, top: 370, width: 860, height: 240 }, 860, 240, CURTAIN);
  show(curtain, 20.3, 0.5, -30);
  const c30 = bigChip(s3, 620, "30 ALAG GAANE", { borderColor: C.ink }); show(c30, 22.08, 0.3, 16); out(c30, 23.6, 0.2);
  // client pick 2A: search + tap one song at a time, screen full of songs, counter creeping up
  const p2 = phoneShell(s3, 390, 640);
  el(p2.scr, { left: 14, top: 18, width: 248, height: 44, borderRadius: 22, border: "2px solid #0B0F14", font: "600 16px/44px Inter", color: "#8A948F", paddingLeft: "40px" },
    `<svg viewBox="0 0 24 24" width="22" height="22" style="position:absolute;left:12px;top:10px"><circle cx="10" cy="10" r="7" fill="none" stroke="#0B0F14" stroke-width="3"/><path d="M15,15 L22,22" stroke="#0B0F14" stroke-width="3" stroke-linecap="round"/></svg>mehndi gaana…`);
  const SONGS = [12, 4, 27, 9, 18, 2, 21, 15, 30, 7, 25, 11, 19];
  const rows = SONGS.map((n, i) => el(p2.scr, { left: 0, top: 74 + i * 36, width: 276, height: 36, borderBottom: "1px solid #E3E9E5", display: "flex", alignItems: "center", gap: "8px", padding: "0 14px", boxSizing: "border-box", font: "600 15px Inter", color: C.text },
    `${NOTE(18)}<span>Gaana ${n}</span><span class="st" style="margin-left:auto;font:700 12px Inter;color:${C.gt};opacity:0">✓ laga diya</span>`));
  const ctr = el(p2.scr, { left: 88, top: 476, width: 100, height: 40, borderRadius: 20, background: C.ink, color: "#fff", font: "800 19px/40px Manrope", textAlign: "center" }, "0 / 30");
  show(p2.ph, 23.88, 0.45, 30);
  [24.24, 24.66, 25.18].forEach((t, i) => {
    tl.to(rows[i], { backgroundColor: "#E8F8DF", duration: 0.12 }, t); tl.to(rows[i].querySelector(".st"), { opacity: 1, duration: 0.15 }, t + 0.12);
    tl.set(ctr, { textContent: `${i + 1} / 30` }, t + 0.12);
  });
  // client pick 3: the ready mehndi playlist replaces it in the same spot
  const p3 = phoneShell(s3, 390, 640);
  const cover = el(p3.scr, { left: 0, top: 0, width: 276, height: 190, background: "linear-gradient(160deg,#FFC233,#38D100)" });
  art(cover, { left: 88, top: 18, width: 100, height: 100 }, 120, 120,
    Array.from({ length: 8 }, (_, a) => `<circle cx="${60 + 38 * Math.cos(a * Math.PI / 4)}" cy="${60 + 38 * Math.sin(a * Math.PI / 4)}" r="16" fill="#F2A10C" ${K4}/>`).join("") + `<circle cx="60" cy="60" r="22" fill="#fff" ${K4}/>`);
  txt(cover, { left: 0, top: 136, width: 276, textAlign: "center", font: "800 22px Manrope" }, "MEHNDI PLAYLIST");
  txt(p3.scr, { left: 16, top: 210, font: "700 15px Inter", color: C.mute }, "30 gaane · tayyar");
  const play = el(p3.scr, { left: 206, top: 198, width: 52, height: 52, borderRadius: 26, background: C.g, border: `3px solid ${C.ink}` },
    `<svg viewBox="0 0 20 20" width="20" height="20" style="position:absolute;left:12.5px;top:13px"><path d="M6,3 L17,10 L6,17Z" fill="#0B0F14"/></svg>`);
  Array.from({ length: 7 }, (_, i) => el(p3.scr, { left: 0, top: 262 + i * 36, width: 276, height: 36, borderBottom: "1px solid #E3E9E5", display: "flex", alignItems: "center", gap: "8px", padding: "0 14px", boxSizing: "border-box", font: "600 15px Inter", color: C.text },
    `<span style="width:20px;font:700 13px 'IBM Plex Mono';color:#8A948F">${i + 1}</span>${NOTE(18)}<span>Mehndi gaana ${i + 1}</span>`));
  txt(p3.scr, { left: 0, top: 516, width: 276, textAlign: "center", font: "600 14px Inter", color: "#8A948F" }, "+ 23 aur");
  tl.to(p2.ph, { opacity: 0, duration: 0.3 }, 26.0);
  hide(p3.ph); tl.fromTo(p3.ph, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out", immediateRender: false }, 26.1);
  tl.to(play, { scale: 0.88, duration: 0.1, yoyo: true, repeat: 1, ease: "power1.inOut" }, 27.26);
  const all = bigChip(s3, 1240, "SAB GAANE SHAMIL ✓", { background: C.g, borderColor: C.g }); show(all, 28.64, 0.3, 16);
  OV.push(c30, p2.ph, p3.ph, all);

  // ═══ S4 30.3–38.4: ETF = Exchange Traded Fund — the same kind of playlist: many companies' shares together, following a fixed list ═══
  const s4 = scene(30.3, 38.4, { push: 1.012 });
  const acr = [["E", "XCHANGE", 31.04], ["T", "RADED", 31.52], ["F", "UND", 31.9]].map(([a, b, t], i) => {
    const r = el(s4, { left: 0, top: 260 + i * 100, width: 1080, textAlign: "center", font: "800 84px/1 Manrope", letterSpacing: "-.02em", color: C.text, whiteSpace: "nowrap" }, `<span style="color:${C.gt}">${a}</span>${b}`);
    show(r, t, 0.35, 20); out(r, 33.3, 0.25); return r; });
  const h4 = kin(s4, "*ETF* = PLAYLIST", { y: 250, size: 92 }); charsIn.rise(h4, 33.6, 0.02);
  const pl = card(s4, { left: 290, top: 600, width: 500, height: 600,   // below the E/T/F rows (client: the card hid "ETF")
    border: `5px solid ${C.g}` });
  el(pl, { left: 0, top: 0, width: 500, height: 84, borderRadius: "28px 28px 0 0", background: C.g, font: "800 32px/84px Manrope", textAlign: "center", color: C.ink }, "ETF · SHARES KI PLAYLIST");
  const rws = SYMS.slice(0, 8).map((s, i) => { const r = el(pl, { left: 30, top: 100 + i * 56, width: 440, height: 52, borderBottom: "1px solid #E3E9E5", display: "flex", alignItems: "center", gap: "14px", font: "800 30px Manrope", color: C.text },
    `<span style="width:30px;font:700 20px 'IBM Plex Mono';color:#8A948F">${i + 1}</span>${CANDLE}<span>${s}</span>`); show(r, 34.52 + i * 0.12, 0.3, 10); return r; });
  show(pl, 32.2, 0.4, 30);
  const fl = bigChip(s4, 1240, "TAY SHUDA LIST ✓", { borderColor: C.g, color: C.gt }); show(fl, 37.34, 0.3, 16);
  OV.push(pl, fl);

  // ═══ S5 38.4–44.2: buy and sell its units on PSX like a share (FloStocks app), and start small ═══
  const s5 = scene(38.4, 44.2, { push: 1.012 });
  const h5 = kin(s5, "SHARE KI *TARAH*", { y: 250, size: 96 }); charsIn.rise(h5, 38.5, 0.02);
  const A5 = K.app(s5, 368, 350, 0.55);
  const hc = A5.card.children; hc[0].textContent = "ETF"; hc[1].textContent = "ETF UNITS"; hc[2].textContent = "Exchange Traded Fund · PSX";
  A5.price.textContent = "15.00"; A5.cShares.textContent = "100"; A5.cCost.textContent = "15.00"; A5.cValue.textContent = "1,500";
  if (A5.finger) gsap.set(A5.finger, { opacity: 0 });
  hide(A5.phone); tl.fromTo(A5.phone, { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out", immediateRender: false }, 38.6);
  tl.set(A5.empty, { opacity: 1 }, 0); tl.to(A5.empty, { opacity: 0, duration: 0.2 }, 40.82);
  tl.set(A5.value, { textContent: "0.00" }, 0); tl.set(A5.value, { textContent: "1,500.00" }, 40.82);
  tl.fromTo(A5.card, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out", immediateRender: false }, 40.82);
  A5.toast.textContent = "100 ETF units · Rs 1,500 ✓";
  tl.fromTo(A5.toast, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out", immediateRender: false }, 42.5);
  const by = bigChip(s5, 1110, "KHAREED", { font: "800 40px Manrope", background: C.g, borderColor: C.g }, 335);
  const sl = bigChip(s5, 1110, "BECH", { font: "800 40px Manrope", borderColor: C.red, color: C.red }, 745);
  show(by, 40.82, 0.3, 14); show(sl, 41.42, 0.3, 14);
  const sm = bigChip(s5, 1230, "CHHOTI RAQAM SE SHURU ✓", { font: "800 42px Manrope", background: C.ink, borderColor: C.ink, color: "#fff" }); show(sm, 42.32, 0.3, 16);
  OV.push(A5.phone, by, sl, sm);

  // ═══ S6 44.2–49.1: your money isn't in one company — it's spread across many (diversify) ═══
  const s6 = scene(44.2, 49.1, { push: 1.012 });
  const h6 = kin(s6, "EK NAHI, *KAI*", { y: 250, size: 100 }); charsIn.rise(h6, 44.3, 0.02);
  const stack = art(s6, { left: 490, top: 370, width: 100, height: 100 }, 100, 100, COIN); show(stack, 44.6, 0.35, 16);
  const one = card(s6, { left: 380, top: 540, width: 320, height: 120, border: `4px solid ${C.ink}` });
  txt(one, { left: 0, top: 0, width: 320, height: 120, display: "flex", alignItems: "center", justifyContent: "center", font: "800 36px/1 Manrope" }, "1 COMPANY");   // centred in the box (client)
  const x1 = el(one, { left: 45, top: 56, width: 230, height: 8,   // strike centred on the text (client)
    borderRadius: 4, background: C.red, transformOrigin: "0% 50%" });
  show(one, 45.8, 0.3, 14); tl.set(x1, { scaleX: 0 }, 0); tl.to(x1, { scaleX: 1, duration: 0.3, ease: "power2.out" }, 46.3); out(one, 46.9, 0.2);
  const grid = SYMS.slice(0, 9).map((s, i) => { const r = Math.floor(i / 3), c = i % 3;
    const t = card(s6, { left: 160 + c * 260, top: 540 + r * 130, width: 240, height: 110, borderRadius: 22 });
    txt(t, { left: 0, top: 32, width: 240, textAlign: "center", font: "800 36px Manrope" }, s);
    show(t, 47.08 + i * 0.05, 0.3, 12); return t; });
  grid.forEach((t, i) => { const r = Math.floor(i / 3), c = i % 3;
    const cn = art(s6, { left: 515, top: 395, width: 50, height: 50 }, 100, 100, COIN);
    hide(cn); tl.fromTo(cn, { opacity: 0, x: 0, y: 0 }, { opacity: 1, x: 160 + c * 260 + 120 - 540, y: 540 + r * 130 + 30 - 420, duration: 0.5, ease: "power2.inOut", immediateRender: false }, 47.3 + i * 0.04);
    tl.to(cn, { opacity: 0, duration: 0.15 }, 47.85 + i * 0.04); });
  out(stack, 47.4, 0.3);
  const dv = bigChip(s6, 960, "DIVERSIFY ✓", { background: C.g, borderColor: C.g }); show(dv, 47.92, 0.3, 16);
  OV.push(dv, ...grid);

  // ═══ S7 49.1–55.5: an ETF doesn't remove risk — if the whole market falls, the ETF can fall too ═══
  const s7 = scene(49.1, 55.5, { push: 1.012 });
  const h7 = kin(s7, "YAAD *RAHE*", { y: 250, size: 110, accent: C.red }); charsIn.rise(h7, 49.2, 0.02);
  const rk = bigChip(s7, 380, "RISK KHATAM NAHI ✕", { font: "800 44px Manrope", borderColor: C.red, color: C.red }); show(rk, 50.48, 0.3, 16);
  const DN = [[0, 0.86], [0.15, 0.8], [0.3, 0.83], [0.45, 0.62], [0.6, 0.55], [0.75, 0.4], [0.9, 0.36], [1, 0.22]];   // falling (line() treats higher y as higher price)
  const mc = card(s7, { left: 150, top: 520, width: 360, height: 320, border: `4px solid ${C.red}` });
  txt(mc, { left: 0, top: 24, width: 360, textAlign: "center", font: "800 32px Manrope" }, "POORI MARKET");
  const ml = line(mc, DN, { x: 30, y: 90, w: 300, h: 200, n: 40, noise: 0.03, color: C.red, grid: true, rows: 2 });
  const ec = card(s7, { left: 570, top: 520, width: 360, height: 320, border: `4px solid ${C.red}` });
  txt(ec, { left: 0, top: 24, width: 360, textAlign: "center", font: "800 32px Manrope" }, "ETF");
  const el7 = line(ec, DN.map(([x, y]) => [x, y * 0.95 + 0.02]), { x: 30, y: 90, w: 300, h: 200, n: 40, noise: 0.03, color: C.red, grid: true, rows: 2 });
  show(mc, 52.42, 0.4, 24); ml.draw(52.78, 0.8);
  show(ec, 53.74, 0.4, 24); el7.draw(53.92, 0.8);
  const both = bigChip(s7, 890, "MARKET ▼ TOU ETF BHI ▼", { font: "800 42px Manrope", background: C.ink, borderColor: C.ink, color: "#fff" }); show(both, 54.84, 0.3, 16);
  OV.push(rk, mc, ec, both);

  // ═══ S8 55.5–66.9: CTA → FloStocks icon → logo → disclaimer ═══
  const s8 = scene(55.5, 66.9, { push: false });
  const t1 = kin(s8, "MARKET KE TERMS", { y: 560, size: 100 }); const t2 = kin(s8, "*AASAAN* ZUBAAN MEIN", { y: 700, size: 86 });
  charsIn.rise(t1, 56.5, 0.02); charsIn.rise(t2, 57.48, 0.02);
  tl.to([t1, t2], { y: -40, opacity: 0, duration: 0.3, ease: "power2.in" }, 59.0);
  const cta = ctaLogo(s8, 59.3, { tDisc: 60.9 });
  OV.push(cta.fl);

  K.linkScenes();
  OV.forEach((e) => e && e.setAttribute("data-ov", ""));
  tl.seek(0);
})();
