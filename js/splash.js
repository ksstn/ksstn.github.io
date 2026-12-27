/* js/splash.js (index.html only): plays on load/reload, skipped when arriving from another page of the site; removes itself when done */
(function () {
  var splash = document.getElementById("splash");
  if (!splash) return;

  var template = splash.cloneNode(true); // pristine copy for replay
  var timer;

  function finish(el) {
    clearTimeout(timer);
    el.remove();
  }

  function bind(el) {
    el.addEventListener("animationend", function (e) {
      if (e.target === el) finish(el);
    });
    timer = setTimeout(function () { finish(el); }, 5000); // fallback
  }

  if (document.documentElement.classList.contains("no-intro")) {
    splash.remove(); // arrived from another page of the site: no intro 
  } else {
    bind(splash);
  }

  var replay = document.getElementById("replay-intro");
  if (replay) {
    replay.addEventListener("click", function () {
      document.documentElement.classList.remove("no-intro");
      var old = document.getElementById("splash");
      if (old) old.remove();
      var fresh = template.cloneNode(true);
      document.body.prepend(fresh);
      bind(fresh);
    });
  }
})();