(function () {
  "use strict";
  var $ = function (s) {
    return document.querySelector(s);
  };
  var $$ = function (s) {
    return Array.prototype.slice.call(document.querySelectorAll(s));
  };

  /* Mobile menu */
  var burger = $("#burger"),
    menu = $("#menu");
  function setMenu(open) {
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  burger.addEventListener("click", function () {
    setMenu(!menu.classList.contains("open"));
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  /* Architecture page: cache hit / miss toggle */
  var flow = $("#flow");
  if (flow) {
    var copy = {
      hit: [
        "Cache hit: fastest path",
        "The edge already holds the file, so the response is quick and S3 is not contacted.",
      ],
      miss: [
        "Cache miss: fetch from origin",
        "CloudFront asks the private S3 bucket for the file, caches it, then delivers it. Later requests become cache hits.",
      ],
    };
    $$(".mode").forEach(function (b) {
      b.addEventListener("click", function () {
        var m = b.dataset.mode;
        flow.className = "flow " + m;
        $$(".mode").forEach(function (x) {
          x.classList.toggle("on", x === b);
          x.setAttribute("aria-pressed", x === b);
        });
        $("#steps-hit").hidden = m !== "hit";
        $("#steps-miss").hidden = m !== "miss";
        $("#mode-title").textContent = copy[m][0];
        $("#mode-text").textContent = copy[m][1];
      });
    });
  }

  /* Contact page: copy the team email address */
  var copyBtn = $("#copy");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var addr = $("#addr").textContent,
        out = $("#copied");
      function done(msg) {
        out.textContent = msg;
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(addr).then(
          function () {
            done("Copied " + addr);
          },
          function () {
            done("Copy failed. Select the address and copy it manually.");
          },
        );
      } else {
        done(
          "Copy is not available here. Select the address and copy it manually.",
        );
      }
    });
  }
})();
