/**
 * data/*.json 목업을 불러 CNF.config / CNF.content 에 삽입.
 * 사용처: js/main.js 시작 시 await CNF.loadData()
 */
(function (root) {
  const CNF = (root.CNF = root.CNF || {});

  const DATA_FILES = {
    site: "/data/site.json",
    plans: "/data/plans.json",
    faq: "/data/faq.json",
    reviews: "/data/reviews.json",
    steps: "/data/steps.json"
  };

  /**
   * JSON 파일 하나를 가져옴.
   * 사용처: loadData
   */
  async function loadJson(path) {
    const res = await fetch(path);
    if (!res.ok) throw new Error(`${path} 를 불러오지 못했습니다 (${res.status})`);
    return res.json();
  }

  /**
   * 사이트 절대 주소(canonical, JSON-LD, OG) 생성.
   * 사용처: js/seo.js applySeo
   */
  CNF.pageUrl = function (path) {
    const origin = String(CNF.config.origin).replace(/\/$/, "");
    if (!path || path === "/") return `${origin}/`;
    return `${origin}/${String(path).replace(/^\//, "")}`;
  };

  /**
   * tel: 링크용 전화번호 생성.
   * 사용처: js/utils.js applySiteContact
   */
  CNF.telHref = function () {
    return `tel:${CNF.config.phone}`;
  };

  /**
   * 견적 모달 '선택 항목'에 넣을 "상품명 (가격)" 문구를 생성.
   * 사용처: js/main.js 맞춤 견적 등
   */
  CNF.planQuery = function (plan) {
    if (!plan) return "";
    if (plan.plan) return plan.plan;
    return `${plan.title} (${plan.priceLabel})`;
  };

  /**
   * 사이트 설정·요금·FAQ·후기·공정 JSON을 한 번에 불러 메모리에 넣어둠.
   * 사용처: js/main.js
   */
  /**
   * fetch 가 막힌 경우(파일을 더블클릭해 file:// 로 연 경우) 사본 데이터를 불러옴.
   * 사용처: loadData
   */
  function loadFallback() {
    if (root.CNF_FALLBACK_DATA) return Promise.resolve(root.CNF_FALLBACK_DATA);
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "js/data-fallback.js";
      script.onload = () =>
        root.CNF_FALLBACK_DATA ? resolve(root.CNF_FALLBACK_DATA) : reject(new Error("사본 데이터가 비어 있습니다"));
      script.onerror = () => reject(new Error("js/data-fallback.js 를 불러오지 못했습니다"));
      document.head.appendChild(script);
    });
  }

  CNF.loadFallback = loadFallback;

  CNF.loadData = async function () {
    let site, plans, faq, reviews, steps;
    try {
      [site, plans, faq, reviews, steps] = await Promise.all([
        loadJson(DATA_FILES.site),
        loadJson(DATA_FILES.plans),
        loadJson(DATA_FILES.faq),
        loadJson(DATA_FILES.reviews),
        loadJson(DATA_FILES.steps)
      ]);
    } catch (error) {
      console.warn("JSON 을 불러오지 못해 사본 데이터(js/data-fallback.js)를 사용합니다.", error);
      ({ site, plans, faq, reviews, steps } = await loadFallback());
    }

    CNF.config = site;
    CNF.content = { plans, faq, reviews, steps };
    return CNF.content;
  };
})(typeof window !== "undefined" ? window : globalThis);
