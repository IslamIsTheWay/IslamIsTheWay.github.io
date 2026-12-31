/* ============================================
   The pages in the ten other languages (tools/build-lang-pages.py): the
   list of languages, "go to verse", and the way back to the site's own two.
   Nothing on the page needs this file to be read.
   ============================================ */
(function () {
  var list = document.querySelector(".lp-langs");
  if (list) {
    document.addEventListener("click", function (e) { if (list.open && !list.contains(e.target)) list.open = false; });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && list.open) { list.open = false; list.querySelector("summary").focus(); }
    });
  }

  /* English and Arabic share the site's own switch: the English pages send a
     reader who chose Arabic on to the Arabic ones, so the choice made here
     is written down first. */
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a[data-own]") : null;
    if (a) try { localStorage.setItem("iitw-lang", a.getAttribute("data-own")); } catch (er) {}
  });

  var form = document.querySelector(".lp-goto");
  if (form) {
    form.hidden = false;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = document.getElementById("v" + parseInt(form.querySelector("input").value, 10));
      if (v) { history.replaceState(null, "", location.pathname + "#" + v.id); v.scrollIntoView({ behavior: "instant" }); }
    });
  }
})();
