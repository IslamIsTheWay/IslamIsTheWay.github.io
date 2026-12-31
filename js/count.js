/* The visitor count for the pages in the ten other languages. WRITTEN BY
   tools/build-lang-pages.py from the marked parts of js/main.js: change it there. */
const IITW_STAFF_KEY = "iitw-staff-session";
const IITW_STAFF_HOURS = 12;
const IITW_COUNTER = {
  host: "countapi.mileshilliard.com",
  since: "2026-11-20",
  prefix: "iitw-islamistheway-2026-",
  hit(key) { return "https://countapi.mileshilliard.com/api/v1/hit/" + this.prefix + encodeURIComponent(key); },
  get(key) { return "https://countapi.mileshilliard.com/api/v1/get/" + this.prefix + encodeURIComponent(key); }
};
const IITW_NOT_A_PERSON = new RegExp([
  "googlebot", "google-inspectiontool", "googleother", "google-extended", "adsbot", "mediapartners",
  "apis-google", "feedfetcher", "storebot-google", "bingbot", "bingpreview", "msnbot", "adidxbot",
  "slurp", "duckduckbot", "duckassistbot", "baiduspider", "yandexbot", "yandexrenderresourcesbot",
  "exabot", "facebookexternalhit", "facebot", "meta-externalagent", "meta-externalfetcher",
  "ia_archiver", "applebot", "petalbot", "semrushbot", "ahrefsbot", "mj12bot", "dotbot", "rogerbot",
  "seznambot", "qwantbot", "ccbot", "gptbot", "chatgpt-user", "oai-searchbot", "claudebot",
  "claude-searchbot", "claude-user", "perplexitybot", "bytespider", "amazonbot", "twitterbot",
  "linkedinbot", "telegrambot", "discordbot", "slackbot", "whatsapp/", "pinterestbot", "embedly",
  "crawler", "spider", "headlesschrome", "phantomjs", "lighthouse", "pagespeed", "gtmetrix",
  "python-requests", "curl/", "wget/"
].join("|"), "i");

function iitwSignedInStaff() {
  try {
    const s = JSON.parse(localStorage.getItem(IITW_STAFF_KEY) || "null");
    if (s && s.user && Date.now() - s.at < IITW_STAFF_HOURS * 3600e3) return true;
  } catch (e) {}
  try { return sessionStorage.getItem("islamIsTheWayStaff") === "true"; } catch (e) { return false; }
}

function iitwMayCount() {
  try {
    if (["livebythequran.com", "www.livebythequran.com", "islamistheway.github.io"]
          .indexOf(location.hostname) < 0) return false;
    if (/[?&]lbq-test=1(&|$)/.test(location.search) || sessionStorage.getItem("lbq-test") === "1") return false;
    if (navigator.webdriver) return false;
    if (IITW_NOT_A_PERSON.test(navigator.userAgent || "")) return false;
    if (iitwSignedInStaff()) return false;
    const page = (location.pathname.split("/").pop() || "").toLowerCase();
    if (page === "staff.html" || page === "login.html") return false;
    return true;
  } catch (e) { return false; }
}

function iitwCountOnce(key, seen) {
  try { if (window.iitwCloudCount) window.iitwCloudCount(key); } catch (e) {}
  try {
    if (!iitwMayCount()) return;
    seen = seen || "iitw-c-" + key;
    if (sessionStorage.getItem(seen)) return;
    sessionStorage.setItem(seen, "1");
    fetch(IITW_COUNTER.hit(key)).catch(() => {});
  } catch (e) {}
}
const IITW_CLOUD = {
  url: "https://uvuvbrxqrljnqazlaqxp.supabase.co/rest/v1/rpc/lbq_add" +
       "?apikey=sb_publishable_d5k_5EPDr9IM810XwzuRvA_fRidJjfC",
  rpc(fn) { return this.url.replace("/rpc/lbq_add?", "/rpc/" + fn + "?"); }
};
(function () {
  let test = false;
  try {
    if (/[?&]lbq-test=1(&|$)/.test(location.search)) sessionStorage.setItem("lbq-test", "1");
    test = sessionStorage.getItem("lbq-test") === "1";
  } catch (e) {}
  if (!test && !iitwMayCount()) return;
  try {
    const clip = (s, n) => String(s == null ? "" : s).replace(/\s+/g, " ").trim().slice(0, n);
    const rid = () => {
      try {
        const a = new Uint8Array(10); crypto.getRandomValues(a);
        return Array.from(a, b => (b % 36).toString(36)).join("");
      } catch (e) { return (Math.random().toString(36).slice(2) + Date.now().toString(36)).slice(0, 16); }
    };

    let visit = "", cameBack = null;
    try {
      visit = sessionStorage.getItem("lbq-visit") || "";
      if (!visit) {
        visit = rid();
        sessionStorage.setItem("lbq-visit", visit);
        let seen = null;
        try { seen = localStorage.getItem("lbq-seen"); localStorage.setItem("lbq-seen", "1"); } catch (e) {}
        sessionStorage.setItem("lbq-back", seen ? "1" : "0");
      }
      cameBack = sessionStorage.getItem("lbq-back") === "1";
    } catch (e) { visit = visit || rid(); }

    const ua = navigator.userAgent || "";
    const touchMac = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
    const os = /iPhone|iPod/.test(ua) ? "ios" : (/iPad/.test(ua) || touchMac) ? "ipados"
             : /Android/.test(ua) ? "android" : /Windows/.test(ua) ? "windows"
             : /Mac OS X/.test(ua) ? "mac" : /CrOS/.test(ua) ? "chromeos"
             : /Linux/.test(ua) ? "linux" : "other";
    const br = /FBAN|FBAV|FB_IAB|Instagram|Snapchat|TikTok|musical_ly|Line\/|WhatsApp/i.test(ua) ? "inapp"
             : /SamsungBrowser/.test(ua) ? "samsung" : /EdgA?\/|EdgiOS/.test(ua) ? "edge"
             : /OPR\/|Opera/.test(ua) ? "opera" : /CriOS|Chrome\//.test(ua) ? "chrome"
             : /FxiOS|Firefox\//.test(ua) ? "firefox" : /Safari\//.test(ua) ? "safari" : "other";
    let app = false;
    try { app = !!(navigator.standalone || (window.matchMedia && matchMedia("(display-mode: standalone)").matches)); } catch (e) {}
    const agent = os + "-" + br + (app ? "-app" : "");
    const width = Math.round(window.innerWidth || 0);
    const device = (os === "ipados" || (os === "android" && !/Mobile/.test(ua))) ? "tablet"
                 : (os === "ios" || /Mobi|Android/.test(ua) || (width && width <= 700)) ? "phone" : "computer";
    let tz = "", blang = "";
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
    try { blang = navigator.language || ""; } catch (e) {}
    let ref = "";
    try {
      if (document.referrer) {
        const r = new URL(document.referrer);
        ref = r.hostname === location.hostname ? r.pathname + r.hash : r.hostname.replace(/^www\./, "");
      }
    } catch (e) {}

    const queue = [];
    let timer = 0, made = 0;
    const langNow = () => {
      if (window.IITW_LP) return document.documentElement.lang;      // a page in one of the ten other languages
      if (document.documentElement.classList.contains("lang-ar")) return "ar";
      try { return localStorage.getItem("iitw-lang") === "ar" ? "ar" : "en"; } catch (e) { return "en"; }
    };
    function row(event, label, extra) {
      if (made >= 300) return;
      made++;
      queue.push({
        visit: visit, came_back: cameBack, event: event,
        page: clip(location.pathname, 200) || "/",
        label: label == null || label === "" ? null : clip(label, 300),
        lang: langNow(),
        device: device, agent: clip(agent, 40), width: width,
        ref: event === "view" ? clip(ref, 200) : null,
        tz: clip(tz, 60), blang: clip(blang, 20),
        secs: extra && extra.secs != null ? extra.secs : null,
        depth: extra && extra.depth != null ? extra.depth : null,
        test: test
      });
      if (!timer) timer = setTimeout(flush, 2500);
    }
    function flush(leaving) {
      clearTimeout(timer); timer = 0;
      while (queue.length) {
        const body = JSON.stringify(queue.splice(0, 40));   // the function takes 50 at most
        try {
          if (leaving && navigator.sendBeacon && navigator.sendBeacon(IITW_CLOUD.url, body)) continue;
          fetch(IITW_CLOUD.url, { method: "POST", body: body, keepalive: !!leaving }).catch(() => {});
        } catch (e) {}
      }
    }
    function textOf(el) {
      try {
        if (el.querySelector(".en-only")) {
          const c = el.cloneNode(true);
          c.querySelectorAll(".ar-only").forEach(x => x.remove());
          const t = clip(c.textContent, 140);
          if (t) return t;
        }
      } catch (e) {}
      return clip(el.textContent, 140);
    }
    function where(el) {
      const h = el.parentElement && el.parentElement.closest("[id]");
      return h && h !== document.body ? " ‹" + clip(h.id, 40) + "›" : "";
    }
    function nameOf(el) {
      if (el.closest("form, #readerBox, .reader-box, .nav-login, [data-private]"))
        return "(" + (el.id || el.tagName.toLowerCase()) + ")" + where(el);
      const t = el.getAttribute("data-track") || el.getAttribute("aria-label") || "";
      let txt = t || clip(textOf(el), 100);
      if (!/[A-Za-z؀-ۿ0-9]/.test(txt)) txt = el.getAttribute("title") || el.id || txt || el.className;
      return clip(txt, 100) + where(el);
    }

    row("view", document.title);
    if (location.hash.length > 1) row("jump", location.hash);
    flush();

    const watchParts = () => {
      try {
        const seenPart = new Set();
        const io = new IntersectionObserver(entries => {
          entries.forEach(en => {
            if (!en.isIntersecting) return;
            const s = en.target;
            if (seenPart.has(s.id)) return;
            seenPart.add(s.id); io.unobserve(s);
            const h = s.querySelector("h1, h2, h3, .section-title, summary");
            row("section", s.id + (h ? " · " + clip(textOf(h), 80) : ""));
          });
        }, { rootMargin: "0px 0px -45% 0px" });
        document.querySelectorAll("section[id], article.judge-card[id]").forEach(s => io.observe(s));
      } catch (e) {}
    };
    if (document.readyState === "loading")
      document.addEventListener("DOMContentLoaded", () => setTimeout(watchParts, 300));
    else setTimeout(watchParts, 300);

    document.addEventListener("click", e => {
      try {
        const t = e.target && e.target.closest ? e.target : null;
        if (!t) return;
        const sm = t.closest("summary");
        if (sm) {
          const d = sm.parentElement;
          if (d && d.tagName === "DETAILS" && !d.open) row("open", clip(textOf(sm), 120) + where(d));
          return;
        }
        const a = t.closest("a[href]");
        if (a) {
          const href = a.getAttribute("href") || "";
          let u = null;
          try { u = new URL(href, document.baseURI); } catch (er) {}
          if (!u || /^javascript:/i.test(href)) { row("click", nameOf(a)); return; }
          if (u.hostname === location.hostname) {
            if (u.pathname === location.pathname && u.hash) row("jump", u.hash + " ← " + nameOf(a));
            else row("link", u.pathname + u.hash + " ← " + nameOf(a));
          } else {
            row("out", u.hostname.replace(/^www\./, "") + u.pathname + " ← " + nameOf(a));
          }
          reportTime(true);
          flush(true);
          return;
        }
        const b = t.closest("button, [role=button], [onclick], .adhkar-tab");
        if (b) row("click", nameOf(b));
      } catch (er) {}
    }, true);
    document.addEventListener("change", e => {
      try {
        const s = e.target;
        if (!s || s.tagName !== "SELECT" || s.closest("form, [data-private]")) return;
        const o = s.options[s.selectedIndex];
        row("choose", (s.id || "list") + ": " + clip(o ? o.textContent : s.value, 100));
      } catch (er) {}
    }, true);

    const pause = new WeakMap();
    document.addEventListener("input", e => {
      try {
        const el = e.target;
        if (!el || el.tagName !== "INPUT") return;
        const isSearch = (el.type || "").toLowerCase() === "search" || /search$/i.test(el.id || "") || el.id === "searchInput";
        if (!isSearch || /pass|user|mail|phone|name|token|code|account|pay/i.test(el.id + " " + el.name)) return;
        clearTimeout(pause.get(el));
        pause.set(el, setTimeout(() => {
          const v = clip(el.value, 120);
          if (v.length < 2 || el.getAttribute("data-lbq-last") === v) return;
          el.setAttribute("data-lbq-last", v);
          row("search", (el.id || "search") + ": " + v);
        }, 1800));
      } catch (er) {}
    }, true);

    window.iitwCloudCount = function (key) {
      if (key === "total" || /^page-/.test(key)) return;   // the view row is that
      row("count", key);
    };

    let shownAt = document.visibilityState === "visible" ? Date.now() : 0, deepest = 0, ticking = false;
    const depthNow = () => {
      const h = document.documentElement.scrollHeight || 0;
      return h ? Math.min(100, Math.round((window.scrollY + window.innerHeight) / h * 100)) : 0;
    };
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      setTimeout(() => { ticking = false; const d = depthNow(); if (d > deepest) deepest = d; }, 400);
    }, { passive: true });
    function reportTime(goOn) {
      if (!shownAt) return;
      const s = Math.round((Date.now() - shownAt) / 1000);
      shownAt = goOn && document.visibilityState === "visible" ? Date.now() : 0;
      if (s >= 1) row("time", null, { secs: Math.min(s, 86400), depth: Math.max(deepest, depthNow()) });
    }
    setInterval(() => {
      if (shownAt && Date.now() - shownAt >= 120000) reportTime(true);
    }, 30000);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") { reportTime(); flush(true); }
      else shownAt = Date.now();
    });
    window.addEventListener("pagehide", () => { reportTime(); flush(true); });
    window.addEventListener("pageshow", e => {
      if (!e.persisted) return;
      shownAt = Date.now();
      row("view", document.title + " (back)");
    });

    let errs = 0;
    window.addEventListener("error", e => {
      if (errs++ >= 5) return;
      const f = String(e.filename || "").split("/").pop().split("?")[0];
      row("error", (e.message || "error") + (f ? " @ " + f + ":" + (e.lineno || 0) : ""));
    });
    window.addEventListener("unhandledrejection", e => {
      if (errs++ >= 5) return;
      const r = e.reason;
      row("error", "promise: " + clip(r && r.message ? r.message : r, 200));
    });
  } catch (e) {}
})();

(function () {
  try {
    let page = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    page = page.replace(".html", "") || "index";
    if (window.location.pathname.indexOf("/verse/") >= 0) page = "verse";
    if (window.location.pathname.indexOf("/surah/") >= 0) page = "surah";
    if (window.location.pathname.indexOf("/miracles/") >= 0) page = "miracles";
    if (/\/(answers|prophets|companions|stories|hadith|golden|judgement|angels|sunnah|adhkar)\//.test(window.location.pathname)) page = "topics";
    if (window.IITW_LP) page = "lang";
    iitwCountOnce("total", "iitw-session");
    iitwCountOnce("page-" + page, "iitw-pv-" + page);
  } catch (e) {}
  try {
    (window.IITW_COUNT_LATER || []).forEach(k => iitwCountOnce(k));
    window.IITW_COUNT_LATER = [];
  } catch (e) {}
})();
