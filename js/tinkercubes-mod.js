/**
 * TinkerCubes bootstrap – TurboWarp 21 (conservative)
 */
(function () {
  "use strict";

  var ASSET_CDN = "https://turbowarp.org/static/assets/";
  var LOGO = "static/assets/96d6f2e7e1f705ab5e59c84a6dc009b2.svg";

  // CDN fallback only for missing assets (does not touch existing working icons)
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
  })();

  // Logo: only replace the main TurboWarp / Scratch logo, never language or dropdown icons
  function placeLogo() {
    // Prefer an image that is clearly the brand logo (larger, or has logo-related class)
    var candidates = document.querySelectorAll(
      "img.scratchLogo, img[class*='scratch-logo'], img[class*='scratchLogo']"
    );
    if (candidates.length) {
      candidates[0].src = LOGO;
      candidates[0].alt = "TinkerCubes";
      candidates[0].style.height = "1.6rem";
      candidates[0].style.maxHeight = "1.6rem";
      candidates[0].style.width = "auto";
      return true;
    }
    return false;
  }

  var tries = 0;
  function retry() {
    if (placeLogo() || tries++ > 40) return;
    setTimeout(retry, 300);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", retry);
  } else {
    retry();
  }

  console.info("[TinkerCubes] bootstrap active (conservative)");
})();
