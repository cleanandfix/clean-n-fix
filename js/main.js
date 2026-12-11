/**
 * 페이지 진입점.
 * 사용처: index.html, process.html, appliance.html, space.html 하단 스크립트.
 * JSON을 불러 화면을 그리고 SEO·모달·애니메이션을 켭니다.
 */
(async function () {
  try {
    await CNF.loadData();
  } catch (error) {
    console.error(error);
    return;
  }

  const { content, escapeHtml } = CNF;

  /**
   * JSON의 assets/... 경로를 사이트 루트 기준으로 바꿉니다.
   * 페이지 주소가 달라도 이미지가 사이트 루트에서 불러와지게 합니다.
   */
  function publicSrc(src) {
    if (!src) return "";
    if (/^(?:[a-z][a-z0-9+.-]*:|\/)/i.test(src)) return src;
    return `/${src.replace(/^\.\//, "")}`;
  }

  /** 숫자를 화면용 원화 문구로. 사용처: renderPricing */
  function formatWon(value) {
    return `${Number(value).toLocaleString("ko-KR")}원`;
  }

  /**
   * 견적 모달 '선택 항목'에 넣을 문구.
   * 사용처: renderPricing 가격 버튼 data-plan
   */
  function optionPlan(tab, row, option, group) {
    if (option.plan) return option.plan;
    if (option.consult) return `${tab.label} ${row.title} (상담)`;
    const won = option.price != null ? ` (${formatWon(option.price)}${option.from ? "~" : ""})` : "";
    if (group) {
      const floor = group.title.replace(/\s*계단 청소\s*$/, "");
      return `${floor} ${row.title} 청소 · ${option.label}${won}`;
    }
    const label = option.label
      ? /건식|습식/.test(option.label) && !/케어$/.test(option.label)
        ? ` · ${option.label} 케어`
        : ` · ${option.label}`
      : "";
    return `${tab.label} ${row.title}${label}${won}`;
  }

  /** 가격 버튼 한 칸. 사용처: renderRow */
  function priceCell(tab, row, option, group) {
    const plan = escapeHtml(optionPlan(tab, row, option, group));
    const wet = option.wet ? " wet" : "";
    const consult = option.consult ? " consult" : "";
    const label = option.label ? `<span class="price-cell-label">${escapeHtml(option.label)}</span>` : "";
    const orig =
      option.original != null ? `<s class="price-orig">${escapeHtml(formatWon(option.original))}</s>` : "";
    let amount = "";
    if (option.consult) {
      amount = `<span class="price-amount">상담</span>`;
    } else if (option.price != null) {
      amount = `<span class="price-amount">${escapeHtml(formatWon(option.price))}${option.from ? "~" : ""}</span>`;
    }
    return `<button type="button" class="price-cell${wet}${consult} select-plan-btn" data-plan="${plan}">${label}${orig}${amount}</button>`;
  }

  /** 규격 한 줄. 사용처: renderPanel */
  function renderRow(tab, row, group) {
    const layoutClass = tab.layout === "single" ? " single" : tab.layout === "groups" ? " triple" : "";
    const popular = row.popular ? " popular" : "";
    const hint = row.hint ? `<span>${escapeHtml(row.hint)}</span>` : "";
    const off = row.off ? `<em class="price-off">${escapeHtml(row.off)}</em>` : "";
    const pop = row.popular ? ` <em class="price-pop">인기</em>` : "";
    const cells = (row.options || []).map((option) => priceCell(tab, row, option, group)).join("");
    return `
      <div class="price-row${layoutClass}${popular}">
        <div class="price-size"><strong>${escapeHtml(row.title)}</strong>${hint}${off}${pop}</div>
        ${cells}
      </div>
    `;
  }

  /** 표 머리글. 사용처: renderPanel */
  function renderHead(tab) {
    const layoutClass = tab.layout === "single" ? " single" : tab.layout === "groups" ? " triple" : "";
    const cols = (tab.columns || []).map((col) => `<span>${escapeHtml(col)}</span>`).join("");
    return `<div class="price-row price-head${layoutClass}" aria-hidden="true">${cols}</div>`;
  }

  /** 별도 옵션 줄. 사용처: renderPanel */
  function renderAddon(tab) {
    const addon = tab.addon;
    if (!addon) return "";
    const button =
      addon.price != null
        ? priceCell(
            tab,
            { title: addon.text },
            {
              price: addon.price,
              plan: addon.plan,
              label: addon.priceLabel
            }
          )
        : "";
    return `
      <div class="price-addon">
        <span><strong>${escapeHtml(addon.label)}</strong> ${escapeHtml(addon.text)}</span>
        ${button}
      </div>
    `;
  }

  /** 한 탭의 요금 패널. 사용처: renderPricing */
  function renderPanel(tab, index) {
    const hidden = index === 0 ? "" : " hidden";
    let body = "";
    if (tab.layout === "groups") {
      body = (tab.groups || [])
        .map(
          (group) => `
          <div class="price-group">
            <h4 class="price-group-title">${escapeHtml(group.title)}</h4>
            ${renderHead(tab)}
            ${(group.rows || []).map((row) => renderRow(tab, row, group)).join("")}
          </div>
        `
        )
        .join("");
    } else {
      const extraGroups = (tab.groups || [])
        .map((group) => {
          const klass = group.className ? ` ${escapeHtml(group.className)}` : "";
          const groupNote = group.note ? `<p class="price-note">${escapeHtml(group.note)}</p>` : "";
          return `
          <div class="price-group${klass}">
            <h4 class="price-group-title">${escapeHtml(group.title)}</h4>
            ${groupNote}
            ${(group.rows || []).map((row) => renderRow(tab, row)).join("")}
          </div>
        `;
        })
        .join("");
      body = `${renderHead(tab)}${(tab.rows || []).map((row) => renderRow(tab, row)).join("")}${extraGroups}`;
    }
    const note = tab.note ? `<p class="price-note">${escapeHtml(tab.note)}</p>` : "";
    return `
      <div class="price-panel" role="tabpanel" id="price-panel-${escapeHtml(tab.id)}" aria-labelledby="price-tab-${escapeHtml(tab.id)}"${hidden}>
        <p class="price-basis">${escapeHtml(tab.basis)}</p>
        ${body}
        ${renderAddon(tab)}
        ${note}
      </div>
    `;
  }

  /**
   * data/plans.json 으로 요금 탭·표 렌더링.
   * 사용처: index.html #priceTabs, #priceBoard, #priceCustom
   */
  function renderPricing() {
    const tabsEl = document.getElementById("priceTabs");
    const board = document.getElementById("priceBoard");
    if (!tabsEl || !board || !content.plans || !content.plans.tabs) return;

    const tabs = content.plans.tabs;
    tabsEl.innerHTML = tabs
      .map((tab, index) => {
        const selected = index === 0 ? "true" : "false";
        const active = index === 0 ? " active" : "";
        return `<button type="button" class="price-tab${active}" role="tab" id="price-tab-${escapeHtml(tab.id)}" aria-controls="price-panel-${escapeHtml(tab.id)}" aria-selected="${selected}" data-price-tab="${escapeHtml(tab.id)}">${escapeHtml(tab.label)}</button>`;
      })
      .join("");

    const foot = content.plans.foot
      ? `<div class="price-foot"><p>${escapeHtml(content.plans.foot)}</p></div>`
      : "";
    board.innerHTML = `${tabs.map((tab, index) => renderPanel(tab, index)).join("")}${foot}`;

    const customEl = document.getElementById("priceCustom");
    const custom = content.plans.custom;
    if (customEl && custom) {
      customEl.innerHTML = `
        <div>
          <span class="plan-tag">${escapeHtml(custom.tag)}</span>
          <h3>${escapeHtml(custom.title)}</h3>
          <p>${escapeHtml(custom.desc)}</p>
        </div>
        <button type="button" class="btn-outline select-plan-btn" data-plan="${escapeHtml(custom.plan)}">맞춤 견적 문의</button>
      `;
    }
  }

  /**
   * 요금 안내 품목 탭 전환.
   * 사용처: index.html [data-price-tab]
   */
  function initPriceTabs() {
    const tabs = document.querySelectorAll("[data-price-tab]");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.dataset.priceTab;
        tabs.forEach((item) => {
          const on = item === tab;
          item.classList.toggle("active", on);
          item.setAttribute("aria-selected", on ? "true" : "false");
        });
        document.querySelectorAll(".price-panel").forEach((panel) => {
          panel.hidden = panel.id !== `price-panel-${key}`;
        });
      });
    });
  }

  /**
   * data/faq.json 으로 자주 묻는 질문 카드 렌더링.
   * 사용처: index.html #faqList
   */
  function renderFaq() {
    const list = document.getElementById("faqList");
    if (!list) return;

    list.innerHTML = content.faq
      .map(
        (item, idx) => `
        <div class="faq-item${idx === 0 ? " open" : ""}">
          <button type="button" class="faq-question">
            <span>Q. ${escapeHtml(item.q)}</span>
            <span>${idx === 0 ? "−" : "+"}</span>
          </button>
          <div class="faq-answer">${escapeHtml(item.a)}</div>
        </div>
      `
      )
      .join("");
  }

  /**
   * data/reviews.json 으로 고객 후기 카드 렌더링.
   * 사용처: index.html #reviewList
   */
  function renderReviews() {
    const list = document.getElementById("reviewList");
    if (!list) return;

    list.innerHTML = content.reviews
      .map((item) => {
        const thumb = item.imgSrc
          ? `<div class="review-thumb"><img src="${escapeHtml(publicSrc(item.imgSrc))}" alt="${escapeHtml(item.imgAlt || "")}" loading="lazy" /></div>`
          : "";
        const tag = item.tag ? `<span class="review-tag">${escapeHtml(item.tag)}</span>` : "";
        const stars = item.stars
          ? `<span class="review-stars" aria-label="별점 ${item.stars}점">${"★".repeat(Number(item.stars) || 0)}</span>`
          : "";
        const meta = tag || stars ? `<div class="review-meta">${tag}${stars}</div>` : "";
        return `
        <article class="card review-card">
          ${thumb}
          ${meta}
          <p>"${escapeHtml(item.quote)}"</p>
          <strong>${escapeHtml(item.author)}</strong>
        </article>
      `;
      })
      .join("");
  }

  /**
   * data/steps.json 으로 8단계 공정 카드 렌더링.
   * 사용처: process.html / appliance.html / space.html #processGrid
   */
  function renderProcess() {
    const grid = document.getElementById("processGrid");
    if (!grid) return;

    const all = content.steps;
    const key = grid.dataset.process || "sofa";
    const steps = Array.isArray(all) ? all : all[key] || [];

    grid.innerHTML = steps
      .map((item) => {
        const classes = ["card"];
        if (!item.imgSrc) classes.push("no-thumb");
        if (item.iconSrc) classes.push("has-icon");
        const thumb = item.imgSrc
          ? `<div class="step-thumb"><img src="${escapeHtml(publicSrc(item.imgSrc))}" alt="${escapeHtml(item.step)} ${escapeHtml(item.title)}" loading="lazy" onerror="this.remove();" /></div>`
          : "";
        const head = item.iconSrc
          ? `<div class="step-head">
              <div class="step-head-text">
                <span class="step-code">${escapeHtml(item.step)}</span>
                <h3>${escapeHtml(item.title)}</h3>
              </div>
              <img class="step-icon" src="${escapeHtml(publicSrc(item.iconSrc))}" alt="" loading="lazy" onerror="this.remove();" />
            </div>`
          : `<span class="step-code">${escapeHtml(item.step)}</span>
            <h3>${escapeHtml(item.title)}</h3>`;
        return `
          <article class="${classes.join(" ")}">
            ${thumb}
            ${head}
            <p>${escapeHtml(item.desc)}</p>
            <div class="step-equip">${escapeHtml(item.equip)}</div>
          </article>
        `;
      })
      .join("");
  }

  /**
   * 카드가 그려진 뒤에 애니메이션 스크립트를 넣습니다.
   * 사용처: 이 파일 맨 아래. 대상 파일은 js/motion.js
   */
  function loadMotion() {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "/js/motion.js";
      script.onload = resolve;
      script.onerror = () => reject(new Error("js/motion.js 를 불러오지 못했습니다"));
      document.body.appendChild(script);
    });
  }

  CNF.applySeo();
  CNF.applySiteContact();
  renderPricing();
  initPriceTabs();
  renderFaq();
  renderReviews();
  renderProcess();
  CNF.initFaq(document.getElementById("faqList"));
  await CNF.initQuoteModal();
  await loadMotion();
})();
