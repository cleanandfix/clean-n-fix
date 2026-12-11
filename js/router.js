/**
 * 주소창에서 .html 과 끝의 / 를 지웁니다.
 * GitHub Pages는 process.html 파일을 /process 주소로도 그대로 보여 줍니다.
 * 없는 주소(404)에서는 같은 규칙으로 실제 페이지로 다시 이동합니다.
 * 사용처: 각 페이지 <head>, 404.html
 */
(function () {
  if (location.protocol === "file:") return;

  var path = location.pathname;
  var clean = path;

  if (/\/index\.html$/i.test(clean)) clean = clean.replace(/\/index\.html$/i, "") || "/";
  else if (/\.html$/i.test(clean) && !/\/google[a-z0-9]*\.html$/i.test(clean)) {
    clean = clean.replace(/\.html$/i, "");
  }

  if (clean.length > 1 && clean.endsWith("/")) clean = clean.slice(0, -1);
  if (!clean) clean = "/";
  if (clean === path) return;

  var next = clean + location.search + location.hash;
  if (document.documentElement.getAttribute("data-router") === "recover") location.replace(next);
  else history.replaceState(null, "", next);
})();
