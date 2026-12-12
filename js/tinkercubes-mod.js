/**
 * TinkerCubes bootstrap – TurboWarp 21 snapshot
 */
(function () {
  "use strict";

  var ASSET_CDN = "https://turbowarp.org/static/assets/";
  var LOGO = "static/assets/96d6f2e7e1f705ab5e59c84a6dc009b2.svg";

  // ---- CDN fallback for every missing static asset ----
  (function () {
    var orig = document.createElement.bind(document);
    document.createElement = function (tag) {
      var el = orig(tag);
      if (String(tag).toLowerCase() === "img") {
        el.addEventListener("error", function handler() {
          var src = el.getAttribute("src") || "";
          if (!src || src.indexOf("turbowarp.org") !== -1 || src.indexOf("data:") === 0) return;
          var m = src.match(/([a-f0-9]{32}\.(?:svg|png|gif|jpg|jpeg|webp))/i);
          if (m) {
            el.removeEventListener("error", handler);
            el.src = ASSET_CDN + m[1];
          }
        }, true);
      }
      return el;
    };
    // Also catch existing images that already failed
    window.addEventListener("error", function (e) {
      if (e.target && e.target.tagName === "IMG") {
        var src = e.target.getAttribute("src") || "";
        var m = src.match(/([a-f0-9]{32}\.(?:svg|png|gif|jpg|jpeg|webp))/i);
        if (m && src.indexOf("turbowarp.org") === -1) {
          e.target.src = ASSET_CDN + m[1];
        }
      }
    }, true);
  })();

  // ---- Force logo into the menu bar (aggressive) ----
  function placeLogo() {
    var selectors = [
      "img.scratchLogo",
      "img[class*='scratch-logo']",
      "img[class*='scratchLogo']",
      "img[class*='logo']",
      ".menu-bar img",
      "[class*='menu-bar'] img",
      "[class*='menuBar'] img"
    ];
    for (var i = 0; i < selectors.length; i++) {
      var imgs = document.querySelectorAll(selectors[i]);
      for (var j = 0; j < imgs.length; j++) {
        var img = imgs[j];
        // Prefer the leftmost / first logo-like image
        if (img.width > 20 || img.height > 10 || !img.src) {
          img.src = LOGO;
          img.alt = "TinkerCubes";
          img.style.height = "1.6rem";
          img.style.maxHeight = "1.6rem";
          return true;
        }
      }
    }
    // Last resort: inject a new img at the start of any menu bar
    var bars = document.querySelectorAll("[class*='menu-bar'], [class*='menuBar'], .menu-bar");
    if (bars.length) {
      var bar = bars[0];
      if (!bar.querySelector("img[data-tinkercubes-logo]")) {
        var img = document.createElement("img");
        img.src = LOGO;
        img.alt = "TinkerCubes";
        img.setAttribute("data-tinkercubes-logo", "1");
        img.style.cssText = "height:1.6rem;max-height:1.6rem;margin-right:0.5rem;align-self:center;";
        bar.insertBefore(img, bar.firstChild);
        return true;
      }
    }
    return false;
  }

  var tries = 0;
  function retryLogo() {
    if (placeLogo() || tries++ > 60) return;
    setTimeout(retryLogo, 200);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", retryLogo);
  } else {
    retryLogo();
  }
  // Also on any later DOM mutations
  try {
    new MutationObserver(function () { placeLogo(); }).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}

  // ---- Compact-ish CSS (best-effort on 2021 DOM) ----
  var s = document.createElement("style");
  s.textContent = [
    "[class*='menu-bar'], .menu-bar { min-height: 2.25rem !important; height: auto !important; }",
    "[class*='menu-bar'] img, .menu-bar img { height: 1.35rem !important; max-height: 1.35rem !important; }",
    "[class*='sprite-selector-item'], [class*='stage-selector'] { padding: 0.2rem !important; }",
    "input, select, button, [class*='button'] { font-size: 0.875rem !important; }",
    "[class*='blocklyToolboxDiv'] { width: 7.25rem !important; }"
  ].join("\n");
  (document.head || document.documentElement).appendChild(s);

  console.info("[TinkerCubes] bootstrap active");
})();
