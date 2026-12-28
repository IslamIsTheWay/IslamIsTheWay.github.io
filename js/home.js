/* ===== ASK OR SEARCH — the box at the top of the home page =====
   A sentence or a question ("I feel anxious", "is interest haram") is asked
   on the Guidance page, which reads the whole sentence; one or two words
   ("Yusuf", "zakat") go to the site search, which finds people, stories,
   hadith and the Sunnah. Each page offers the other when it has nothing. */
(function () {
  /* The rule that tells a question from a name lives in js/nav.js
     (iitwAskTarget), so the header search on every page routes the same way. */
  function isAr() { return document.documentElement.classList.contains("lang-ar"); }
  function target(q) {
    return window.iitwAskTarget ? window.iitwAskTarget(q) : "search.html?q=";
  }
  var form = document.getElementById("askBox");
  var input = document.getElementById("askInput");
  if (form && input) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = input.value.trim();
      if (q.length < 2) { input.focus(); return; }
      location.href = (window.iitwPageHref || String)(target(q) + encodeURIComponent(q));
    });
    /* Its placeholder is translated by i18n.js, from the dictionary. */
  }
  /* A chip asks its question in the language the page is in. */
  document.querySelectorAll(".ask-chip[data-to]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      var q = isAr() ? a.getAttribute("data-q-ar") : a.getAttribute("data-q");
      if (!q) return;
      e.preventDefault();
      location.href = (window.iitwPageHref || String)((a.getAttribute("data-to") === "guidance" ? "guidance.html?q=" : "search.html?q=") + encodeURIComponent(q));
    });
  });
  /* Only one door open at a time on a phone, so the page does not grow
     into a column of open lists. */
  var doors = document.querySelectorAll(".door");
  doors.forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (!d.open || window.innerWidth > 640) return;
      doors.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });
})();
