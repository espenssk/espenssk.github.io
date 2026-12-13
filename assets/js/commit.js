// assets/js/commit.js
// Renders GitHub-style short "commit hashes" for posts/articles.
// Purely cosmetic: deterministic hash derived from a seed string (title + date),
// so the same post always shows the same hash.
(function () {
  function hashHex(str) {
    // Simple FNV-1a hash, formatted as a 7-char hex string (like a git short SHA).
    var hash = 0x811c9dc5;
    for (var i = 0; i < str.length; i++) {
      hash ^= str.charCodeAt(i);
      hash = (hash * 0x01000193) >>> 0;
    }
    return ("0000000" + hash.toString(16)).slice(-7);
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".commit-sha[data-seed]").forEach(function (el) {
      el.textContent = hashHex(el.getAttribute("data-seed"));
    });
  });
})();
