/* =====================================================================
   GIC motion: GSAP + ScrollTrigger (self-hosted in assets/vendor/).
   Pure enhancement. If GSAP is missing, this file errors, or the visitor
   prefers reduced motion, the site simply shows without animation.
   Only transform and opacity are animated, so nothing reflows.
   ===================================================================== */
(() => {
  "use strict";
  const html = document.documentElement, { gsap, ScrollTrigger } = window;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const EXPO = "expo.out";
  const safe = (fn) => { try { fn(); } catch (err) { console.error(err); } };

  if (!gsap || !ScrollTrigger || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    html.classList.remove("has-intro", "js-motion");
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  /* Wrap every word in a clipping mask so it can rise into place.
     Returns the inner spans. CSS hides the text until this has run. */
  function split(el) {
    const words = [];
    (function walk(node) {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 1) return walk(n);
        if (n.nodeType !== 3 || !n.textContent.trim()) return;
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) return frag.append(part);
          const mask = document.createElement("span"), inner = document.createElement("span");
          mask.className = "wm"; inner.className = "wi"; inner.textContent = part;
          mask.append(inner); frag.append(mask); words.push(inner);
        });
        n.replaceWith(frag);
      });
    })(el);
    el.style.visibility = "visible";
    return words;
  }

  /* ---- intro: a waybill is stamped DISPATCHED, then the screen lifts away ---- */
  function intro(done) {
    const loader = $(".loader");
    if (!loader || !html.classList.contains("has-intro")) { html.classList.remove("has-intro"); return done(); }
    try { sessionStorage.setItem("gic-seen", "1"); } catch { /* private mode */ }
    scrollTo(0, 0);
    const card = $(".loader__card", loader), bar = $(".loader__bar i", loader), stamp = $(".stamp", loader);
    gsap.set(stamp, { opacity: 0 });
    gsap.timeline({ defaults: { ease: EXPO } })
      .from(card, { y: 40, rotation: -4, opacity: 0, duration: 1 })
      .from($$(".logo-mark > *", loader), { scale: 0, transformOrigin: "50% 50%", stagger: 0.06, duration: 0.7 }, 0.1)
      .to(bar, { scaleX: 0.85, duration: 1.1, ease: "power2.out" }, 0.2);
    // never longer than 2.6s; never shorter than 1.1s, so the bar and stamp always get seen
    const fonts = Promise.all([document.fonts ? document.fonts.ready : 0, new Promise((r) => setTimeout(r, 1100))]);
    Promise.race([fonts, new Promise((r) => setTimeout(r, 2600))]).then(() => {
      gsap.timeline({ onComplete: () => { html.classList.remove("has-intro"); loader.remove(); ScrollTrigger.refresh(); } })
        .to(bar, { scaleX: 1, duration: 0.25, ease: "power1.out" })
        .fromTo(stamp, { scale: 2.6, rotation: -24, opacity: 0 }, { scale: 1, rotation: 14, opacity: 1, duration: 0.22, ease: "power4.in" })
        .fromTo(card, { x: -8 }, { x: 0, duration: 0.6, ease: "elastic.out(1, .25)" }, "<0.2")
        .add(done, "+=0.3")
        .to(card, { y: -60, opacity: 0, rotation: 3, duration: 0.5, ease: "power3.in" }, "<")
        .to(loader, { yPercent: -100, duration: 0.95, ease: "expo.inOut" }, "<0.1");
    });
  }

  /* ---- hero: words rise, the rest follows, the stamp lands; on scroll the title tears apart ---- */
  function hero() {
    const h1 = $("main h1");
    if (!h1) return () => {};
    const root = $("[data-hero]"), words = split(h1);
    const tl = gsap.timeline({ paused: true, defaults: { ease: EXPO } }).from(words, { yPercent: 115, duration: 1.3, stagger: 0.07 });
    if (root) {
      const items = $$(".grid > div:first-child > :not(h1), li", root), stamp = $(".stamp", root), masks = $$(".wm", h1);
      tl.from(items, { y: 24, opacity: 0, duration: 1, stagger: 0.07 }, 0.35)
        .from(stamp, { scale: 2.2, rotation: 40, opacity: 0, duration: 0.5, ease: "power4.in" }, 0.9);
      const st = { trigger: root, start: "top top", end: "bottom top", scrub: true };
      masks.forEach((m, i) => gsap.to(m, { xPercent: i < masks.length / 2 ? -14 : 14, ease: "none", scrollTrigger: st }));
      gsap.to(stamp, { y: 60, ease: "none", scrollTrigger: st });
      gsap.fromTo(root, { backgroundPositionY: 0 }, { backgroundPositionY: 160, ease: "none", scrollTrigger: st });
    }
    return () => tl.play();
  }

  /* ---- statement: each word fills in as you scroll through it ---- */
  function statement() {
    const el = $(".statement__text");
    if (!el) return;
    const words = split(el);
    gsap.set(words, { opacity: 0.16 });
    gsap.to(words, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 50%", scrub: true } });
  }

  /* ---- section headings rise word by word; waybill cards print in ---- */
  function reveals() {
    $$("main h2").forEach((h) => gsap.from(split(h), { yPercent: 115, duration: 1.1, stagger: 0.06, ease: EXPO, scrollTrigger: { trigger: h, start: "top 88%", once: true } }));
    $$(".waybill").filter((c) => !c.closest("[data-hero]")).forEach((c) =>
      gsap.from(c, { y: 48, rotation: 1.2, opacity: 0, duration: 1.1, ease: EXPO, clearProps: "transform,opacity", scrollTrigger: { trigger: c, start: "top 90%", once: true } }));
  }

  /* ---- ticker: keeps its pace, then speeds up with your scroll and settles ---- */
  function ticker() {
    const t = $("#ticker");
    if (!t) return;
    t.parentElement.classList.add("is-gsap");
    const tw = gsap.to(t, { xPercent: -50, duration: 28, ease: "none", repeat: -1 });
    ScrollTrigger.create({ onUpdate: (self) => gsap.to(tw, {
      timeScale: 1 + Math.min(Math.abs(self.getVelocity()) / 250, 6), duration: 0.15, overwrite: true,
      onComplete: () => gsap.to(tw, { timeScale: 1, duration: 1.2 }) }) });
  }

  /* ---- chrome: shipment-progress bar, and a header that steps aside while you read down ---- */
  function chrome() {
    const bar = document.createElement("div");
    bar.className = "progress"; bar.setAttribute("aria-hidden", "true"); document.body.append(bar);
    gsap.to(bar, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.2 } });
    const menuOpen = () => { const m = $("#nav-menu"); return m && !m.classList.contains("hidden") && getComputedStyle(m).display !== "none"; };
    ScrollTrigger.create({ start: 0, end: "max", onUpdate: (s) => document.body.classList.toggle("nav-hidden", s.direction === 1 && s.scroll() > 300 && !menuOpen()) });
    const nav = $("[data-nav]");
    if (nav) nav.addEventListener("focusin", () => document.body.classList.remove("nav-hidden"));
  }

  /* ---- boot: every part runs on its own, so one failure never strands the page ---- */
  let play = () => {};
  safe(() => { play = hero(); });
  [statement, reveals, ticker, chrome].forEach(safe);
  safe(() => intro(() => play()));
  if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
})();
