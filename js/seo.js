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

    const processPages = {
      process: {
        path: "process",
        crumb: "소파·매트리스·카펫 케어",
        stepsKey: "sofa",
        serviceName: "소파·매트리스·카펫 케어",
        howToName: `${config.name} 소파·매트리스·카펫 8단계 클리닝 공정`,
        howToDesc: `${config.areaLabel} 출장 소파·매트리스·카펫 케어는 사진 상담부터 아로마 마무리까지 표준화된 8단계로 진행합니다.`
      },
      appliance: {
        path: "appliance",
        crumb: "에어컨·세탁기 청소·수리",
        stepsKey: "appliance",
        serviceName: "에어컨·세탁기 청소·수리",
        howToName: `${config.name} 에어컨·세탁기 8단계 청소·수리 공정`,
        howToDesc: `${config.areaLabel} 출장 에어컨·세탁기 케어는 증상 상담부터 분해 세척, 시운전까지 표준화된 8단계로 진행합니다.`
      },
      space: {
        path: "space",
        crumb: "상가 계단·유리창 청소",
        stepsKey: "space",
        serviceName: "상가 계단·유리창 청소",
        howToName: `${config.name} 상가 계단·유리창 8단계 청소 공정`,
        howToDesc: `${config.areaLabel} 출장 계단·유리창 케어는 현장 확인부터 세정, 마무리 점검까지 표준화된 8단계로 진행합니다.`
      }
    };

    const legalPages = {
      privacy: { path: "privacy", crumb: "개인정보 처리방침" },
      terms: { path: "terms", crumb: "이용약관" }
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
        description: pageCopy().description,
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

    /** 문서 제목·설명. 사용처: 소셜 메타, WebPage 스키마 */
    function pageCopy() {
      const description = document.querySelector('meta[name="description"]');
      return {
        title: document.title.trim(),
        description: description ? description.getAttribute("content") || "" : ""
      };
    }

    /** 8단계 공정 HowTo 스키마. 사용처: process / appliance / space graph */
    function howToNode(info, canonical) {
      const node = {
        "@type": "HowTo",
        "@id": `${canonical}#howto`,
        name: info.howToName,
        description: info.howToDesc,
        step: stepsFor(info).map((item, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          name: item.title,
          text: item.desc
        }))
      };
      if (info.stepsKey === "sofa") node.totalTime = "PT1H30M";
      return node;
    }

    /** 사이트 공통 WebSite 노드. 사용처: graphForPage */
    function websiteNode() {
      return {
        "@type": "WebSite",
        "@id": `${pageUrl("/")}#website`,
        url: pageUrl("/"),
        name: config.name,
        inLanguage: "ko-KR",
        publisher: { "@id": `${pageUrl("/")}#business` }
      };
    }

    /** 현재 문서 WebPage 노드. 사용처: graphForPage */
    function webPageNode(canonical, extra) {
      const copy = pageCopy();
      return Object.assign(
        {
          "@type": "WebPage",
          "@id": `${canonical}#webpage`,
          url: canonical,
          name: copy.title,
          description: copy.description,
          inLanguage: "ko-KR",
          isPartOf: { "@id": `${pageUrl("/")}#website` }
        },
        extra || {}
      );
    }

    /** 화면 경로와 같은 BreadcrumbList. 사용처: 홈 외 페이지 graph */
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

    /** 하위 페이지에서 홈 업체 노드를 가리키는 최소 정보. 사용처: graphForPage */
    function businessRef() {
      return {
        "@type": "HomeAndConstructionBusiness",
        "@id": `${pageUrl("/")}#business`,
        name: config.name,
        url: pageUrl("/"),
        telephone: config.phoneSchema,
        image: config.ogImage,
        areaServed: areaNodes()
      };
    }

    /** 페이지 종류에 따라 넣을 JSON-LD 목록을 고름. 사용처: applySeo */
    function graphForPage(canonical) {
      const legal = legalPages[page];
      if (legal) {
        return [
          businessRef(),
          websiteNode(),
          webPageNode(canonical),
          breadcrumbNode(canonical, [
            { name: "홈", item: pageUrl("/") },
            { name: legal.crumb, item: canonical }
          ])
        ];
      }

      const info = processPages[page];
      if (info) {
        return [
          businessRef(),
          websiteNode(),
          webPageNode(canonical, { mainEntity: { "@id": `${canonical}#howto` } }),
          howToNode(info, canonical),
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

      return [
        businessNode(),
        websiteNode(),
        webPageNode(canonical, { about: { "@id": `${pageUrl("/")}#business` } }),
        faqNode()
      ];
    }

    const info = processPages[page];
    const legal = legalPages[page];
    const canonical = info || legal ? pageUrl((info || legal).path) : pageUrl("/");
    const copy = pageCopy();
    setAttr('link[rel="canonical"]', "href", canonical);
    setAttr('meta[property="og:url"]', "content", canonical);
    setAttr('meta[property="og:title"]', "content", copy.title);
    setAttr('meta[property="og:description"]', "content", copy.description);
    setAttr('meta[property="og:image:alt"]', "content", copy.title);
    setAttr('meta[property="og:image"]', "content", config.ogImage);
    if (config.googleVerification) {
      setAttr('meta[name="google-site-verification"]', "content", config.googleVerification);
    }

    document.querySelectorAll('script[type="application/ld+json"][data-cnf-seo]').forEach((el) => el.remove());
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-cnf-seo", "true");
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": graphForPage(canonical)
    });
    document.head.appendChild(script);
  };
})(typeof window !== "undefined" ? window : globalThis);
