(function forceEnglishMicrosoftDocs() {
  const url = new URL(window.location.href);

  if (!url.hostname.endsWith("microsoft.com")) return;

  const pathSegments = url.pathname.split("/").filter(Boolean);

  if (pathSegments.length === 0) return;

  const langSegment = pathSegments[0];
  const isLanguageCode = /^[a-z]{2}-[a-z]{2}$/i.test(langSegment);

  if (!isLanguageCode || langSegment.toLowerCase() === "en-us") return;

  pathSegments[0] = "en-us";

  const newPath = "/" + pathSegments.join("/");
  const newUrl = url.origin + newPath + url.search + url.hash;

  if (newUrl !== window.location.href) {
    history.replaceState(null, "", newUrl);
    location.reload();
  }
})();
