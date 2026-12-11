/**
 * canonical / OG / JSON-LD를 data/site.json + 목업에서 생성
 * 사용처: js/main.js — loadData 이후 CNF.applySeo()
 */
(function (root) {
  const CNF = (root.CNF = root.CNF || {});

  /**
   * 현재 페이지(home / process / appliance / space)에 맞는 검색용 메타와 구조화 데이터 삽입
   * 사용처: js/main.js
   */
  CNF.applySeo = function () {
    const { config, content, pageUrl } = CNF;
    if (!config || !content) return;

    const page = document.documentElement.getAttribute("data-page") || "home";
    // 약관·방침 같은 정적 페이지는 canonical/JSON-LD를 HTML 그대로 둠
    if (page === "privacy" || page === "terms") return;

    const processPages = {
      process: {
        path: "process",
        stepsKey: "sofa",
        serviceName: "소파·매트리스·카펫 케어",
        howToName: `${config.name} 소파·매트리스·카펫 8단계 클리닝 공정`,
        howToDesc: `${config.areaLabel} 출장 소파·매트리스·카펫 케어는 사진 상담부터 아로마 마무리까지 표준화된 8단계로 진행합니다.`
      },
      appliance: {
        path: "appliance",
        stepsKey: "appliance",
        serviceName: "에어컨·세탁기 청소·수리",
        howToName: `${config.name} 에어컨·세탁기 8단계 청소·수리 공정`,
        howToDesc: `${config.areaLabel} 출장 에어컨·세탁기 케어는 증상 상담부터 분해 세척, 시운전까지 표준화된 8단계로 진행합니다.`
      },
      space: {
        path: "space",
        stepsKey: "space",
        serviceName: "상가 계단·유리창 청소",
        howToName: `${config.name} 상가 계단·유리창 8단계 청소 공정`,
        howToDesc: `${config.areaLabel} 출장 계단·유리창 케어는 현장 확인부터 세정, 마무리 점검까지 표준화된 8단계로 진행합니다.`
      }
    };

    /** 기존 meta / link 태그의 속성 값을 변경. 사용처: applySeo 내부 */
    function setAttr(selector, attr, value) {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    }

    /** JSON-LD 용 서비스 지역 목록. 사용처: businessNode, process 페이지 Service */
    function areaNodes() {
      return config.areaServed.map((name) => ({
        "@type": "AdministrativeArea",
        name
      }));
    }

    /** 탭/행에서 최저가 수집. 사용처: offerItems */
    function collectPrices(rows, list) {
      (rows || []).forEach((row) => {
        (row.options || []).forEach((option) => {
          if (option.price) list.push(option.price);
        });
      });
    }

    /** 요금 탭을 Offer 목록으로. 사용처: businessNode */
    function offerItems() {
      const plans = content.plans;
      if (Array.isArray(plans)) {
        return plans.map((plan) => {
          const offer = {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: plan.title,
              areaServed: config.areaServed
            }
          };
          if (plan.minPrice) {
            offer.priceSpecification = {
              "@type": "PriceSpecification",
              minPrice: String(plan.minPrice),
              priceCurrency: "KRW"
            };
          }
          return offer;
        });
      }

      return (plans.tabs || []).map((tab) => {
        const prices = [];
        collectPrices(tab.rows, prices);
        (tab.groups || []).forEach((group) => collectPrices(group.rows, prices));
        const offer = {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: tab.label,
            areaServed: config.areaServed
          }
        };
        if (prices.length) {
          offer.priceSpecification = {
            "@type": "PriceSpecification",
            minPrice: String(Math.min(...prices)),
            priceCurrency: "KRW"
          };
        }
        return offer;
      });
    }

    /** 업체·요금 Offer 스키마. 사용처: 메인(home) graph */
    function businessNode() {
      const prices = [];
      (content.plans.tabs || []).forEach((tab) => {
        collectPrices(tab.rows, prices);
        (tab.groups || []).forEach((group) => collectPrices(group.rows, prices));
      });
      const minPrice = prices.length ? Math.min(...prices) : 20000;

      return {
        "@type": "HomeAndConstructionBusiness",
        "@id": `${pageUrl("/")}#business`,
        name: config.name,
        alternateName: config.alternateName,
        url: pageUrl("/"),
        telephone: config.phoneSchema,
        image: config.ogImage,
        priceRange: `₩${minPrice.toLocaleString("ko-KR")}~`,
        areaServed: areaNodes(),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "홈케어 서비스",
          itemListElement: offerItems()
        }
      };
    }

    /** FAQPage 스키마. 사용처: 메인(home) graph */
    function faqNode() {
      return {
        "@type": "FAQPage",
        "@id": `${pageUrl("/")}#faq`,
        mainEntity: content.faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a
          }
        }))
      };
    }

    /** 현재 페이지의 공정 단계 배열. 사용처: howToNode */
    function stepsFor(info) {
      const all = content.steps;
      if (Array.isArray(all)) return all;
      return all[info.stepsKey] || [];
    }

    /** 8단계 공정 HowTo 스키마. 사용처: process / appliance / space graph */
    function howToNode(info) {
      return {
        "@type": "HowTo",
        name: info.howToName,
        description: info.howToDesc,
        totalTime: "PT1H30M",
        step: stepsFor(info).map((item, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          name: item.title,
          text: item.desc
        }))
      };
    }

    /** 페이지 종류에 따라 넣을 JSON-LD 목록을 고름. 사용처: applySeo */
    function graphForPage() {
      const info = processPages[page];
      if (info) {
        return [
          howToNode(info),
          {
            "@type": "Service",
            name: info.serviceName,
            provider: {
              "@type": "HomeAndConstructionBusiness",
              name: config.name,
              telephone: config.phoneSchema,
              url: pageUrl("/")
            },
            areaServed: areaNodes()
          }
        ];
      }

      return [
        businessNode(),
        {
          "@type": "WebSite",
          "@id": `${pageUrl("/")}#website`,
          url: pageUrl("/"),
          name: config.name,
          inLanguage: "ko-KR",
          publisher: { "@id": `${pageUrl("/")}#business` }
        },
        faqNode()
      ];
    }

    const info = processPages[page];
    const canonical = info ? pageUrl(info.path) : pageUrl("/");
    setAttr('link[rel="canonical"]', "href", canonical);
    setAttr('meta[property="og:url"]', "content", pageUrl("/"));
    setAttr('meta[property="og:title"]', "content", "클린앤픽스 | 서울·경기·인천 출장 토탈 홈케어, 보이지 않는 곳까지 깔끔하게");
    setAttr('meta[property="og:description"]', "content", "서울·경기·인천 출장 소파·매트리스·카펫 청소와 에어컨·세탁기 케어를 한 번에. 무료 견적 010-4590-8875");
    setAttr('meta[property="og:image:alt"]', "content", "클린앤픽스 서울·경기·인천 토탈 홈케어");
    setAttr('meta[property="og:image"]', "content", config.ogImage);
    setAttr('meta[name="twitter:image"]', "content", config.ogImage);
    setAttr('meta[name="google-site-verification"]', "content", config.googleVerification);

    document.querySelectorAll('script[type="application/ld+json"][data-cnf-seo]').forEach((el) => el.remove());
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-cnf-seo", "true");
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": graphForPage()
    });
    document.head.appendChild(script);
  };
})(typeof window !== "undefined" ? window : globalThis);
