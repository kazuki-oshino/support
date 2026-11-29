(() => {
  const current = document.documentElement.lang;
  const url = new URL(location.href);
  const preferenceKey = "nokoribi.site.language";
  const alternatives = new Map(
    Array.from(document.querySelectorAll('link[rel="alternate"][hreflang]'),
      link => [link.hreflang, new URL(link.href).pathname])
  );

  // The shared URL also serves Japanese. A menu link must still work when
  // storage is blocked, including when it is opened in another tab.
  const explicit = url.searchParams.get("lang");
  const navigationType = performance.getEntriesByType("navigation")[0]?.type;
  if (explicit === current) {
    if (current === "ja") document.addEventListener("DOMContentLoaded", keepJapaneseLinks);
    if (navigationType !== "back_forward" && navigationType !== "reload") {
      try {
        localStorage.setItem(preferenceKey, current);
      } catch {
        // The explicit URL still selects this language.
      }
    }
    return;
  }

  // Back and Forward should restore the page the visitor saw in that entry.
  if (current !== "ja" || navigationType === "back_forward") return;
  const section = document.documentElement.dataset.section;
  if (url.hash && (section === "terms" || section === "privacy" ||
      (section === "support" && url.hash.startsWith("#q-")))) {
    // Historical bilingual links identify a question or clause in a specific language.
    return;
  }

  let preferred = explicit;
  if (!alternatives.has(preferred)) {
    try {
      preferred = localStorage.getItem(preferenceKey);
    } catch {
      // Browsers can expose the language list even when site storage is disabled.
    }
  }
  if (!alternatives.has(preferred)) {
    const requested = navigator.languages?.length ? navigator.languages : [navigator.language];
    preferred = requested.map(matchLanguage).find(Boolean) || "en";
  }
  if (preferred !== current && alternatives.has(preferred)) {
    url.pathname = alternatives.get(preferred);
    location.replace(url.href);
  }

  function matchLanguage(tag) {
    if (!tag) return;
    try {
      const locale = new Intl.Locale(tag).maximize();
      return Array.from(alternatives.keys()).find(code => {
        const supported = new Intl.Locale(code).maximize();
        return locale.language === supported.language && locale.script === supported.script;
      });
    } catch {
      return undefined;
    }
  }

  function keepJapaneseLinks() {
    const home = new URL(document.querySelector(".brand").href);
    for (const link of document.querySelectorAll("a[href]")) {
      if (link.hreflang || link.getAttribute("href").startsWith("#")) continue;
      const target = new URL(link.href);
      if (target.origin !== home.origin || new URL(".", target).pathname !== home.pathname) continue;
      target.searchParams.set("lang", "ja");
      link.href = target.href;
    }
  }
})();
