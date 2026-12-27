/* ===== ASK OR SEARCH — the box at the top of the home page =====
   A sentence or a question ("I feel anxious", "is interest haram") is asked
   on the Guidance page, which reads the whole sentence; one or two words
   ("Yusuf", "zakat") go to the site search, which finds people, stories,
   hadith and the Sunnah. Each page offers the other when it has nothing. */
(function () {
  var CUE = /[?؟]|\b(i|i'm|im|my|me|we|our|should|can|could|is it|allowed|haram|halal|ruling|feel|how|what|why|when|do i|does)\b|(^|\s)(أشعر|اشعر|حكم|يجوز|حرام|حلال|هل|كيف|ماذا|لماذا|متى|عندي|أنا|انا|أمي|امي|أبي|ابي|زوجي|زوجتي|ابني|بنتي|أريد|اريد|خايف|زعلان)(\s|$)/i;
  function isAr() { return document.documentElement.classList.contains("lang-ar"); }
  function target(q) {
    var words = q.trim().split(/\s+/).filter(Boolean);
    return (words.length >= 3 || CUE.test(q)) ? "guidance.html?q=" : "search.html?q=";
  }
  var form = document.getElementById("askBox");
  var input = document.getElementById("askInput");
  if (form && input) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = input.value.trim();
      if (q.length < 2) { input.focus(); return; }
      location.href = target(q) + encodeURIComponent(q);
    });
    /* Its placeholder is translated by i18n.js, from the dictionary. */
  }
  /* A chip asks its question in the language the page is in. */
  document.querySelectorAll(".ask-chip[data-to]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      var q = isAr() ? a.getAttribute("data-q-ar") : a.getAttribute("data-q");
      if (!q) return;
      e.preventDefault();
      location.href = (a.getAttribute("data-to") === "guidance" ? "guidance.html?q=" : "search.html?q=") + encodeURIComponent(q);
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
