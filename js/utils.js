/**
 * 공통 유틸.
 * 사용처: js/main.js 가 화면을 그린 뒤 연락처 반영, FAQ, 견적 모달을 초기화할 때 호출합니다.
 */
(function (root) {
  const CNF = (root.CNF = root.CNF || {});

  /** 요소 하나 찾기. 사용처: applySiteContact (전화 버튼 등) */
  CNF.$ = (selector, rootEl = document) => rootEl.querySelector(selector);

  /** 요소 여러 개 찾기. 사용처: applySiteContact (data-site-* 일괄 반영) */
  CNF.$$ = (selector, rootEl = document) => Array.from(rootEl.querySelectorAll(selector));

  /**
   * HTML에 넣어도 깨지지 않게 특수문자를 이스케이프.
   * 사용처: applySiteContact, js/main.js 의 renderPricing / renderFaq / renderReviews / renderProcess
   */
  CNF.escapeHtml = function (value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  };

  /**
   * data/site.json 의 상호·전화·사업자정보를 헤더, 푸터, 전화 버튼에 반영.
   * 사용처: js/main.js (데이터 로드 직후)
   */
  CNF.applySiteContact = function () {
    const { config, telHref } = CNF;
    if (!config) return;

    function setText(selector, value) {
      if (value == null || value === "") return;
      CNF.$$(selector).forEach((el) => {
        el.textContent = value;
      });
    }

    function setMail(selector, value) {
      if (value == null || value === "") return;
      CNF.$$(selector).forEach((el) => {
        el.textContent = value;
        el.setAttribute("href", value.includes("@") ? `mailto:${value}` : "#");
      });
    }

    function setHref(selector, value) {
      if (!value) return;
      CNF.$$(selector).forEach((el) => el.setAttribute("href", value));
    }

    CNF.$$("[data-site-phone]").forEach((el) => {
      if (el.tagName === "A") el.setAttribute("href", telHref());
      if (!el.closest(".fab-call")) el.textContent = config.phone;
    });

    setText("[data-site-name]", config.name);
    setText("[data-site-address]", config.address);
    setMail("[data-site-email]", config.email);
    setText("[data-site-fax]", config.fax);
    setText("[data-site-ceo]", config.ceo);
    setText("[data-site-biz-no]", config.businessNumber);
    setHref("[data-site-biz-check]", config.businessCheckUrl);
    setText("[data-site-mail-order]", config.mailOrderNumber);
    setText("[data-site-hosting]", config.hosting);
    setText("[data-site-privacy-officer]", config.privacyOfficer);
    setMail("[data-site-privacy-email]", config.privacyOfficerEmail);

    const sns = config.sns || {};
    CNF.$$("[data-site-sns]").forEach((el) => {
      const url = sns[el.getAttribute("data-site-sns")];
      if (url) el.setAttribute("href", url);
    });

    CNF.$$("[data-site-copyright]").forEach((el) => {
      el.innerHTML = `© ${config.copyrightYear} ${CNF.escapeHtml(config.alternateName)}. All rights reserved.`;
    });

    const fab = CNF.$(".fab-call");
    if (fab) {
      fab.setAttribute("href", telHref());
      fab.setAttribute("aria-label", `전화 상담 ${config.phone}`);
    }
  };

  /**
   * FAQ 아코디언 클릭 시 열고 닫음.
   * 사용처: js/main.js — index.html 의 #faqList 를 그린 후
   */
  CNF.initFaq = function (list) {
    if (!list) return;
    list.querySelectorAll(".faq-question").forEach((btn) => {
      btn.addEventListener("click", () => {
        const parent = btn.parentElement;
        const isOpen = parent.classList.toggle("open");
        btn.lastElementChild.textContent = isOpen ? "−" : "+";
      });
    });
  };

  /**
   * modal/quote-modal.html 을 불러 페이지에 넣습니다. 이미 있으면 건너뜀.
   * 사용처: initQuoteModal
   */
  CNF.loadQuoteModal = async function () {
    if (document.getElementById("quoteModal")) return;

    let html;
    try {
      const res = await fetch("/modal/quote-modal.html");
      if (!res.ok) throw new Error("modal/quote-modal.html 를 불러오지 못했습니다");
      html = await res.text();
    } catch (error) {
      // 파일을 더블클릭해 연 경우(file://) 사본 사용
      const fallback = CNF.loadFallback ? await CNF.loadFallback() : null;
      if (!fallback || !fallback.quoteModalHtml) throw error;
      html = fallback.quoteModalHtml;
    }
    document.body.insertAdjacentHTML("beforeend", html);
  };

  /**
   * 견적 모달 열기/닫기, 요금 카드·헤더 버튼과 연결.
   * 사용처: js/main.js (요금 카드 렌더 이후)
   * 열리는 곳: #openQuoteModal, .select-plan-btn, #heroQuoteBtn, .hero-cta(motion.js)
   */
  CNF.initQuoteModal = async function () {
    await CNF.loadQuoteModal();

    const quoteModal = document.getElementById("quoteModal");
    const openQuoteModalBtn = document.getElementById("openQuoteModal");
    const heroQuoteBtn = document.getElementById("heroQuoteBtn");
    const closeQuoteModalBtn = document.getElementById("closeQuoteModal");
    const quotePlanInput = document.getElementById("quotePlanInput");
    const quoteForm = document.getElementById("quoteForm");

    /** 모달을 열고, 요금제 이름이 있으면 선택 항목에 삽입. */
    function openModal(planText = "") {
      if (planText && quotePlanInput) quotePlanInput.value = planText;
      quoteModal.classList.add("open");
      quoteModal.setAttribute("aria-hidden", "false");
    }

    /** 모달닫기. 닫기 버튼, 배경 클릭, 제출 후 사용. */
    function closeModal() {
      quoteModal.classList.remove("open");
      quoteModal.setAttribute("aria-hidden", "true");
    }

    openQuoteModalBtn?.addEventListener("click", () => openModal());
    heroQuoteBtn?.addEventListener("click", () => openModal());
    closeQuoteModalBtn?.addEventListener("click", closeModal);

    document.addEventListener("click", (event) => {
      const planBtn = event.target.closest(".select-plan-btn");
      if (planBtn) openModal(planBtn.dataset.plan || "");
    });

    quoteModal?.addEventListener("click", (e) => {
      if (e.target === quoteModal) closeModal();
    });

    quoteForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("견적 문의 내용이 접수되었습니다. 확인 후 빠르게 안내해 드리겠습니다.");
      quoteForm.reset();
      closeModal();
    });
  };
})(typeof window !== "undefined" ? window : globalThis);
