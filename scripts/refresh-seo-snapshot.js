/**
 * data/faq.json, data/reviews.json, data/steps.json 을
 * 검색엔진이 JS 없이 읽는 HTML 초기 본문과 JSON-LD로 옮긴다.
 * 사용처: FAQ·후기·공정 문구를 고친 뒤 `node scripts/refresh-seo-snapshot.js`
 */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const site = JSON.parse(fs.readFileSync(path.join(root, "data/site.json"), "utf8"));
const faq = JSON.parse(fs.readFileSync(path.join(root, "data/faq.json"), "utf8"));
const reviews = JSON.parse(fs.readFileSync(path.join(root, "data/reviews.json"), "utf8"));
const steps = JSON.parse(fs.readFileSync(path.join(root, "data/steps.json"), "utf8"));
const origin = String(site.origin).replace(/\/$/, "");

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function pageUrl(pathname) {
  if (!pathname || pathname === "/") return `${origin}/`;
  return `${origin}/${String(pathname).replace(/^\//, "")}`;
}

function read(file) {
  return fs.readFileSync(path.join(root, file), "utf8");
}

function write(file, html) {
  fs.writeFileSync(path.join(root, file), html);
}

function replaceMarked(html, marker, inner) {
  const start = `<!-- ${marker} -->`;
  const end = `<!-- /${marker} -->`;
  const block = `${start}\n${inner}\n        ${end}`;
  if (html.includes(start) && html.includes(end)) {
    return html.replace(new RegExp(`${start}[\\s\\S]*?${end}`), block);
  }
  return null;
}

function stepArticles(key) {
  return steps[key]
    .map((item) => {
      const src = item.iconSrc ? `/${String(item.iconSrc).replace(/^\//, "")}` : "";
      const icon = src
        ? `<img class="step-icon" src="${esc(src)}" alt="" loading="lazy" />`
        : "";
      return `          <article class="card no-thumb has-icon">
            <div class="step-head">
              <div class="step-head-text">
                <span class="step-code">${esc(item.step)}</span>
                <h3>${esc(item.title)}</h3>
              </div>
              ${icon}
            </div>
            <p>${esc(item.desc)}</p>
            <div class="step-equip">${esc(item.equip)}</div>
          </article>`;
    })
    .join("\n");
}

function fillProcess(file, key) {
  const marker = `seo-snapshot:${key}`;
  let html = read(file);
  const marked = replaceMarked(html, marker, stepArticles(key));
  if (marked) {
    write(file, marked);
    return;
  }
  const empty = `<div class="grid-4" id="processGrid" data-process="${key}"></div>`;
  if (!html.includes(empty)) throw new Error(`${file} 공정 영역을 찾지 못했습니다`);
  const filled = `<div class="grid-4" id="processGrid" data-process="${key}">
        <!-- ${marker} -->
${stepArticles(key)}
        <!-- /${marker} -->
      </div>`;
  write(file, html.replace(empty, filled));
}

function faqItems() {
  return faq
    .map((item, index) => {
      const open = index === 0 ? " open" : "";
      const symbol = index === 0 ? "−" : "+";
      return `          <div class="faq-item${open}">
            <button type="button" class="faq-question">
              <span>Q. ${esc(item.q)}</span>
              <span>${symbol}</span>
            </button>
            <div class="faq-answer">${esc(item.a)}</div>
          </div>`;
    })
    .join("\n");
}

function reviewCards() {
  return reviews
    .map((item) => {
      const src = item.imgSrc ? `/${String(item.imgSrc).replace(/^\//, "")}` : "";
      const thumb = src
        ? `<div class="review-thumb"><img src="${esc(src)}" alt="${esc(item.imgAlt || "")}" loading="lazy" /></div>`
        : "";
      const tag = item.tag ? `<span class="review-tag">${esc(item.tag)}</span>` : "";
      const stars = item.stars
        ? `<span class="review-stars" aria-label="별점 ${esc(item.stars)}점">${"★".repeat(Number(item.stars) || 0)}</span>`
        : "";
      const meta = tag || stars ? `<div class="review-meta">${tag}${stars}</div>` : "";
      return `          <article class="card review-card">
            ${thumb}
            ${meta}
            <p>"${esc(item.quote)}"</p>
            <strong>${esc(item.author)}</strong>
          </article>`;
    })
    .join("\n");
}

function fillHomeBlock(html, idClass, id, marker, inner) {
  const marked = replaceMarked(html, marker, inner);
  if (marked) return marked;
  const empty = `<div class="${idClass}" id="${id}"></div>`;
  if (!html.includes(empty)) throw new Error(`index.html ${id} 영역을 찾지 못했습니다`);
  const filled = `<div class="${idClass}" id="${id}">
        <!-- ${marker} -->
${inner}
        <!-- /${marker} -->
      </div>`;
  return html.replace(empty, filled);
}

function metaContent(html, name) {
  const match = html.match(new RegExp(`<meta name="${name}" content="([^"]*)"`));
  return match ? match[1].replace(/&amp;/g, "&").replace(/&quot;/g, '"') : "";
}

function titleOf(html) {
  const match = html.match(/<title>([^<]*)<\/title>/);
  return match ? match[1].replace(/&amp;/g, "&") : site.name;
}

function areaNodes() {
  return site.areaServed.map((name) => ({ "@type": "AdministrativeArea", name }));
}

function businessRef() {
  return {
    "@type": "HomeAndConstructionBusiness",
    "@id": `${pageUrl("/")}#business`,
    name: site.name,
    url: pageUrl("/"),
    telephone: site.phoneSchema,
    image: site.ogImage,
    areaServed: areaNodes()
  };
}

function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": `${pageUrl("/")}#website`,
    url: pageUrl("/"),
    name: site.name,
    inLanguage: "ko-KR",
    publisher: { "@id": `${pageUrl("/")}#business` }
  };
}

function webPageNode(canonical, html, extra) {
  return Object.assign(
    {
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: titleOf(html),
      description: metaContent(html, "description"),
      inLanguage: "ko-KR",
      isPartOf: { "@id": `${pageUrl("/")}#website` }
    },
    extra || {}
  );
}

function breadcrumbNode(canonical, items) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${canonical}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.item
    }))
  };
}

function howToNode(canonical, info) {
  const list = steps[info.stepsKey] || [];
  const node = {
    "@type": "HowTo",
    "@id": `${canonical}#howto`,
    name: info.howToName,
    description: info.howToDesc,
    step: list.map((item, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: item.title,
      text: item.desc
    }))
  };
  if (info.stepsKey === "sofa") node.totalTime = "PT1H30M";
  return node;
}

const processPages = {
  process: {
    path: "process",
    crumb: "소파·매트리스·카펫 케어",
    stepsKey: "sofa",
    serviceName: "소파·매트리스·카펫 케어",
    howToName: `${site.name} 소파·매트리스·카펫 8단계 클리닝 공정`,
    howToDesc: `${site.areaLabel} 출장 소파·매트리스·카펫 케어는 사진 상담부터 아로마 마무리까지 표준화된 8단계로 진행합니다.`
  },
  appliance: {
    path: "appliance",
    crumb: "에어컨·세탁기 청소·수리",
    stepsKey: "appliance",
    serviceName: "에어컨·세탁기 청소·수리",
    howToName: `${site.name} 에어컨·세탁기 8단계 청소·수리 공정`,
    howToDesc: `${site.areaLabel} 출장 에어컨·세탁기 케어는 증상 상담부터 분해 세척, 시운전까지 표준화된 8단계로 진행합니다.`
  },
  space: {
    path: "space",
    crumb: "상가 계단·유리창 청소",
    stepsKey: "space",
    serviceName: "상가 계단·유리창 청소",
    howToName: `${site.name} 상가 계단·유리창 8단계 청소 공정`,
    howToDesc: `${site.areaLabel} 출장 계단·유리창 케어는 현장 확인부터 세정, 마무리 점검까지 표준화된 8단계로 진행합니다.`
  }
};

function graphFor(file) {
  const html = read(file);
  if (file === "index.html") {
    const canonical = pageUrl("/");
    return [
      businessRef(),
      websiteNode(),
      webPageNode(canonical, html, { about: { "@id": `${pageUrl("/")}#business` } }),
      {
        "@type": "FAQPage",
        "@id": `${canonical}#faq`,
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a }
        }))
      }
    ];
  }
  const legal = {
    "privacy.html": { path: "privacy", crumb: "개인정보 처리방침" },
    "terms.html": { path: "terms", crumb: "이용약관" }
  }[file];
  if (legal) {
    const canonical = pageUrl(legal.path);
    return [
      businessRef(),
      websiteNode(),
      webPageNode(canonical, html),
      breadcrumbNode(canonical, [
        { name: "홈", item: pageUrl("/") },
        { name: legal.crumb, item: canonical }
      ])
    ];
  }
  const info = processPages[file.replace(/\.html$/, "")];
  const canonical = pageUrl(info.path);
  return [
    businessRef(),
    websiteNode(),
    webPageNode(canonical, html, { mainEntity: { "@id": `${canonical}#howto` } }),
    howToNode(canonical, info),
    {
      "@type": "Service",
      "@id": `${canonical}#service`,
      name: info.serviceName,
      url: canonical,
      provider: { "@id": `${pageUrl("/")}#business` },
      areaServed: areaNodes()
    },
    breadcrumbNode(canonical, [
      { name: "홈", item: pageUrl("/") },
      { name: "서비스 소개", item: `${pageUrl("/")}#service` },
      { name: info.crumb, item: canonical }
    ])
  ];
}

function upsertJsonLd(file) {
  let html = read(file);
  const json = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graphFor(file)
  }).replace(/</g, "\\u003c");
  const script = `<script type="application/ld+json" data-cnf-seo="true">${json}</script>`;
  const pattern = /<script type="application\/ld\+json" data-cnf-seo="true">[\s\S]*?<\/script>\n?/;
  if (pattern.test(html)) html = html.replace(pattern, `${script}\n`);
  else html = html.replace("</head>", `  ${script}\n</head>`);
  write(file, html);
}

fillProcess("process.html", "sofa");
fillProcess("appliance.html", "appliance");
fillProcess("space.html", "space");

let home = read("index.html");
home = fillHomeBlock(home, "faq-list", "faqList", "seo-snapshot:faq", faqItems());
home = fillHomeBlock(home, "grid-3", "reviewList", "seo-snapshot:reviews", reviewCards());
write("index.html", home);

["index.html", "process.html", "appliance.html", "space.html", "privacy.html", "terms.html"].forEach(upsertJsonLd);
console.log("seo snapshot updated");
