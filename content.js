(function () {
  "use strict";

  function fixLinks() {
    document
      .querySelectorAll('a[href^="https://t.co/"]')
      .forEach((a) => {
        const text = a.innerText.trim();
        if (
          text.startsWith("http://") ||
          text.startsWith("https://")
        ) {
          a.href = text;
        }
      });
  }

  const observer = new MutationObserver(fixLinks);
  observer.observe(document.body, { childList: true, subtree: true });

  fixLinks();
})();
