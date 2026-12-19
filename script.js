/* =========================================================
   PROFILE LINKS: edit these values
   ---------------------------------------------------------
   Paste your full URLs between the quotes. Any link left
   empty ("") stays hidden on the site, so nothing is broken.
   ========================================================= */
const PROFILE_LINKS = {
  linkedin: "https://www.linkedin.com/in/shailesh-kasbekar-2306862a0/",
  github: "https://github.com/shaileshkasbekar",
  leetcode: "https://leetcode.com/u/shailesh888/",
  gfg: "https://www.geeksforgeeks.org/profile/shaileshka40b9?tab=activity",
  hackerrank: "",    // optional: HackerRank profile URL
  researchpilotRepo: "https://github.com/shaileshkasbekar/Research_Pilot",
  researchpilotDemo: "https://researchpilot-ekoh.onrender.com",
  atsRepo: "https://github.com/shaileshkasbekar/ATS-Resume-Analyzer",
  atsDemo: "https://ats-resume-analyzer-fn3a.onrender.com",
  minidbmsRepo: "https://github.com/shaileshkasbekar/MiniDBMS"
};

(function () {
  "use strict";

  /* ---------- Apply profile links ---------- */
  document.querySelectorAll("[data-link]").forEach(function (el) {
    const url = (PROFILE_LINKS[el.dataset.link] || "").trim();
    if (/^https:\/\//i.test(url)) {
      el.href = url;
      el.hidden = false;
    }
  });
  // Badges and notes that should only appear when a given link is set
  document.querySelectorAll("[data-show-if]").forEach(function (el) {
    if (/^https:\/\//i.test((PROFILE_LINKS[el.dataset.showIf] || "").trim())) el.hidden = false;
  });

  /* ---------- Footer year ---------- */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Navbar: scrolled state ---------- */
  const navbar = document.getElementById("navbar");
  const onScroll = function () {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");

  const setMenu = function (open) {
    menu.classList.toggle("open", open);
    navbar.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };

  toggle.addEventListener("click", function () {
    setMenu(!menu.classList.contains("open"));
  });
  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () { setMenu(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });
  document.addEventListener("click", function (e) {
    if (menu.classList.contains("open") && !navbar.contains(e.target)) setMenu(false);
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 880) setMenu(false);
  });

  /* ---------- Active section highlight ---------- */
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = Array.prototype.map.call(navLinks, function (link) {
    return document.querySelector(link.getAttribute("href"));
  }).filter(Boolean);

  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const el = entry.target;
          el.classList.add("visible");
          obs.unobserve(el);
          // Drop the stagger delay afterwards so hover effects respond instantly
          setTimeout(function () { el.style.transitionDelay = ""; }, 1300);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    revealEls.forEach(function (el) {
      // Stagger siblings inside grids for a smoother cascade
      const siblings = el.parentElement ? el.parentElement.querySelectorAll(":scope > .reveal") : [];
      const index = Array.prototype.indexOf.call(siblings, el);
      if (index > 0) el.style.transitionDelay = Math.min(index * 80, 400) + "ms";
      revealer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- Copy email ---------- */
  const toast = document.getElementById("toast");
  let toastTimer;
  const showToast = function (msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2200);
  };

  const copyBtn = document.getElementById("copyEmail");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      const email = copyBtn.dataset.email;
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email)
          .then(function () { showToast("Email copied to clipboard"); })
          .catch(function () { showToast(email); });
      } else {
        showToast(email);
      }
    });
  }

  /* =========================================================
     Dynamic effects
     ========================================================= */
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fineHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hasIO = "IntersectionObserver" in window;
  const hero = document.getElementById("home");

  // Calls cb(true) once when el scrolls into view, or cb(isVisible) on every change if toggle is set.
  const onVisible = function (el, cb, toggle, threshold) {
    if (!hasIO) { cb(true); return; }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (toggle) { cb(entry.isIntersecting); }
        else if (entry.isIntersecting) { cb(true); io.disconnect(); }
      });
    }, { threshold: threshold || 0.3 });
    io.observe(el);
  };

  /* ---------- Scroll progress bar ---------- */
  const progress = document.getElementById("scrollProgress");
  let progressQueued = false;
  const updateProgress = function () {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = "scaleX(" + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ")";
    progressQueued = false;
  };
  window.addEventListener("scroll", function () {
    if (!progressQueued) { progressQueued = true; requestAnimationFrame(updateProgress); }
  }, { passive: true });
  updateProgress();

  /* ---------- Count-up numbers ---------- */
  const countUp = function (el) {
    const target = Number(el.dataset.count);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const start = performance.now();
    const duration = 1400;
    const frame = function (now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = prefix + Math.round(target * eased).toLocaleString("en-US") + suffix;
      if (t < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };
  if (!reduceMotion) {
    document.querySelectorAll("[data-count]").forEach(function (el) {
      el.textContent = (el.dataset.prefix || "") + "0" + (el.dataset.suffix || "");
      onVisible(el, function () { countUp(el); }, false, 0.6);
    });
  }

  /* ---------- Typed rotating words ---------- */
  const typed = document.getElementById("typedText");
  if (typed && !reduceMotion) {
    let words;
    try { words = JSON.parse(typed.dataset.words); } catch (e) { words = [typed.textContent]; }
    let w = 0;
    let len = words[0].length;
    let deleting = true;
    const tick = function () {
      const word = words[w];
      if (deleting) {
        len -= 1;
        typed.textContent = word.slice(0, len);
        if (len <= 0) { deleting = false; w = (w + 1) % words.length; setTimeout(tick, 350); return; }
        setTimeout(tick, 35);
      } else {
        len += 1;
        typed.textContent = word.slice(0, len);
        if (len >= word.length) { deleting = true; setTimeout(tick, 2200); return; }
        setTimeout(tick, 75);
      }
    };
    setTimeout(tick, 2600);
  }

  /* ---------- Terminal: type the query, then print the result ---------- */
  const terminal = document.getElementById("terminal");
  if (terminal && !reduceMotion) {
    const pre = terminal.querySelector(".terminal-body");
    const input = terminal.querySelector(".tl-in");
    const outputs = terminal.querySelectorAll(".tl-out");
    pre.style.minHeight = pre.offsetHeight + "px"; // keep the box size steady while typing

    const nodes = [];
    const walker = document.createTreeWalker(input, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) { nodes.push({ node: node, text: node.textContent }); node.textContent = ""; }
    terminal.classList.add("typing");
    nodes[0].node.textContent = nodes[0].text; // the prompt appears immediately

    let ni = 1;
    let ci = 0;
    const printOutput = function () {
      let k = 0;
      const next = function () {
        if (k < outputs.length) { outputs[k].classList.add("on"); k += 1; setTimeout(next, 70); }
      };
      next();
    };
    const typeStep = function () {
      if (ni >= nodes.length) { setTimeout(printOutput, 250); return; }
      const item = nodes[ni];
      ci += 1;
      item.node.textContent = item.text.slice(0, ci);
      const ch = item.text.charAt(ci - 1);
      if (ci >= item.text.length) { ni += 1; ci = 0; }
      setTimeout(typeStep, ch === "\n" ? 120 : ch === " " ? 10 : 18 + Math.random() * 30);
    };
    onVisible(terminal, function () { setTimeout(typeStep, 500); }, false, 0.4);

    // Gentle 3D tilt that follows the pointer
    if (fineHover) {
      hero.addEventListener("pointermove", function (e) {
        const r = terminal.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
        const y = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
        terminal.style.transform = "perspective(900px) rotateY(" + (x * 10).toFixed(2) + "deg) rotateX(" + (-y * 10).toFixed(2) + "deg)";
      });
      hero.addEventListener("pointerleave", function () { terminal.style.transform = ""; });
    }
  }

  /* ---------- Cursor spotlight on cards ---------- */
  if (fineHover) {
    document.querySelectorAll(".skill-card, .project, .achieve-card, .info-card, .timeline-card, .spotlight")
      .forEach(function (el) {
        el.classList.add("has-spotlight");
        el.addEventListener("pointermove", function (e) {
          const r = el.getBoundingClientRect();
          el.style.setProperty("--mx", (e.clientX - r.left) + "px");
          el.style.setProperty("--my", (e.clientY - r.top) + "px");
        });
      });
  }

  /* ---------- Live project pipelines ---------- */
  if (!reduceMotion) {
    document.querySelectorAll(".pipeline").forEach(function (pipeline) {
      const steps = pipeline.querySelectorAll("li");
      let idx = -1;
      let timer = null;
      const advance = function () {
        idx = (idx + 1) % (steps.length + 1); // one extra beat with every step done
        steps.forEach(function (s, k) {
          s.classList.toggle("active", k === idx);
          s.classList.toggle("done", k < idx);
        });
        pipeline.style.setProperty("--p", idx >= steps.length ? 1 : idx / (steps.length - 1));
      };
      onVisible(pipeline, function (visible) {
        if (visible && !timer) { advance(); timer = setInterval(advance, 1100); }
        else if (!visible && timer) { clearInterval(timer); timer = null; }
      }, true, 0.2);
    });
  }

  /* ---------- Hero network canvas ---------- */
  const canvas = document.getElementById("heroCanvas");
  if (canvas && canvas.getContext && !reduceMotion) {
    const ctx = canvas.getContext("2d");
    const mouse = { x: -9999, y: -9999 };
    let width = 0;
    let height = 0;
    let points = [];
    let rafId = null;
    let heroVisible = true;

    const setup = function () {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(80, (width * height) / 18000));
      points = [];
      for (let i = 0; i < count; i++) {
        points.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35
        });
      }
    };

    const LINK = 130;
    const draw = function () {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      }
      ctx.lineWidth = 1;
      for (let i = 0; i < points.length; i++) {
        const a = points[i];
        for (let j = i + 1; j < points.length; j++) {
          const b = points[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK * LINK) {
            ctx.strokeStyle = "rgba(56, 189, 248, " + ((1 - Math.sqrt(d2) / LINK) * 0.22).toFixed(3) + ")";
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (md < 170) {
          ctx.strokeStyle = "rgba(129, 140, 248, " + ((1 - md / 170) * 0.45).toFixed(3) + ")";
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
        ctx.fillStyle = "rgba(148, 197, 255, 0.7)";
        ctx.beginPath(); ctx.arc(a.x, a.y, 1.6, 0, Math.PI * 2); ctx.fill();
      }
      rafId = requestAnimationFrame(draw);
    };

    const start = function () { if (!rafId && heroVisible && !document.hidden) rafId = requestAnimationFrame(draw); };
    const stop = function () { if (rafId) { cancelAnimationFrame(rafId); rafId = null; } };

    setup();
    onVisible(hero, function (visible) { heroVisible = visible; if (visible) start(); else stop(); }, true, 0);
    document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else start(); });

    let resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(setup, 200);
    });

    if (fineHover) {
      hero.addEventListener("pointermove", function (e) {
        const r = canvas.getBoundingClientRect();
        mouse.x = e.clientX - r.left;
        mouse.y = e.clientY - r.top;
      });
      hero.addEventListener("pointerleave", function () { mouse.x = -9999; mouse.y = -9999; });
    }
    start();
  }
})();
