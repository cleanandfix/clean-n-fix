const stepsData = [
  {
    step: "STEP 01",
    title: "사진 상담 및 견적",
    desc: "카카오톡이나 문자로 가구·매트리스 사진을 보내주시면 소재와 오염 상태를 정확히 확인하여 투명한 견적을 안내해 드립니다.",
    equip: "상담 채널: 사진 확인 후 안내",
    imgSrc: "",
    iconSrc: "assets/sofa/step-01.png"
  },
  {
    step: "STEP 02",
    title: "사전 점검 및 보양 작업",
    desc: "원단 및 가죽 상태를 꼼꼼히 체크한 뒤, 주변 공간과 바닥 오염을 방지하기 위한 보양 작업을 철저히 진행합니다.",
    equip: "작업 기준: 원단 진단 및 바닥 보양",
    imgSrc: "",
    iconSrc: "assets/sofa/step-02.png"
  },
  {
    step: "STEP 03",
    title: "델핀 건식 딥클렌징 (고속 진동 태핑)",
    desc: "분당 수만 회의 강력한 고속 진동(태핑) 시스템으로 매트리스와 소파 깊은 층에 박혀 있는 미세먼지, 각질, 집진드기 및 틈새 이물질을 완벽하게 털어내며 1차로 흡입합니다.",
    equip: "사용 장비: 델핀 드라이 건식 진공청소기",
    imgSrc: "",
    iconSrc: "assets/sofa/step-03.png"
  },
  {
    step: "STEP 04",
    title: "카처 SC3 고온 스팀 살균",
    desc: "고온·고압 스팀을 구석구석 분사하여 섬유 속 유해 세균을 99.9% 열살균하고, 찌든 때와 불쾌한 냄새 인자를 부드럽게 이완시킵니다.",
    equip: "사용 장비: 카처 SC3 고온 스팀기",
    imgSrc: "",
    iconSrc: "assets/sofa/step-04.png"
  },
  {
    step: "STEP 05",
    title: "맞춤형 얼룩 전처리 (키즈 & 패밀리 안심 케어)",
    desc: "면역력이 민감한 아이와 반려견이 안심하고 사용할 수 있도록, 인체와 반려동물에게 유해한 독한 화학 성분은 배제하고 안전한 성분만을 선별합니다. 커피, 음식물, 소변 등 오염 성분과 원단 특성에 맞춘 전문 전처리 용액으로 원단 손상 없이 안전하게 얼룩을 분해합니다.",
    equip: "케어 기준: 키즈 & 패밀리 안심 전처리",
    imgSrc: "",
    iconSrc: "assets/sofa/step-05.png"
  },
  {
    step: "STEP 06",
    title: "카처 습식 익스트렉션 세척",
    desc: "묵은 때를 불려낸 뒤, 강력한 고압 분사와 즉시 흡입 시스템으로 오염수와 구정물을 남김없이 뽑아냅니다.",
    equip: "사용 장비: 카처 Puzzi 10/1 습식 청소기",
    imgSrc: "",
    iconSrc: "assets/sofa/step-06.png"
  },
  {
    step: "STEP 07",
    title: "툴앤툴 피톤치드 연무 케어",
    desc: "미세 입자 연무 케어를 통해 실내 공간과 패브릭 전체에 강력한 항균 및 탈취 효과를 고르게 입혀줍니다.",
    equip: "사용 장비: 툴앤툴 피톤치드 연무기",
    imgSrc: "",
    iconSrc: "assets/sofa/step-07.png"
  },
  {
    step: "STEP 08",
    title: "아로마케어(우드호텔향)",
    desc: "고급스러운 '우드호텔향'으로 산뜻하고 쾌적한 공기 케어를 마무리하고, 최종 결과를 고객님과 함께 확인한 후 서비스를 마칩니다.",
    equip: "사용 재료: 우드호텔향 아로마오일",
    imgSrc: "",
    iconSrc: "assets/sofa/step-08.png"
  }
];

/* 에어컨 & 세탁기 청소·수리 공정 (이미지 준비 시 imgSrc 추가) */
const applianceSteps = [
  {
    step: "STEP 01",
    title: "사진·증상 상담 및 견적",
    desc: "제품 사진과 모델명, 냄새·소음·누수·에러코드 등 증상을 알려주시면 청소로 해결 가능한지, 수리가 필요한지 먼저 판단해 견적을 안내해 드립니다.",
    equip: "상담 채널: 사진·모델명 확인 후 안내",
    imgSrc: "",
    iconSrc: "assets/appliance/step-01.png"
  },
  {
    step: "STEP 02",
    title: "작동 점검 및 사전 진단",
    desc: "작업 전 냉방·배수·탈수·소음 상태를 직접 작동해 확인하고, 기존 고장 여부를 고객님과 함께 체크합니다.",
    equip: "작업 기준: 작동 상태 사전 확인",
    imgSrc: "",
    iconSrc: "assets/appliance/step-02.png"
  },
  {
    step: "STEP 03",
    title: "전원 차단 및 보양 작업",
    desc: "안전을 위해 전원을 차단하고, 세척수가 튀지 않도록 벽면·바닥·주변 가구를 꼼꼼하게 보양합니다.",
    equip: "작업 기준: 전원 차단 및 주변 보양",
    imgSrc: "",
    iconSrc: "assets/appliance/step-03.png"
  },
  {
    step: "STEP 04",
    title: "부품 분해",
    desc: "에어컨은 필터·커버·송풍팬·드레인판을, 세탁기는 세탁조와 내부 부품을 분리해 눈에 보이지 않는 곳까지 세척할 수 있도록 준비합니다.",
    equip: "작업 기준: 제품별 분해 매뉴얼 준수",
    imgSrc: "",
    iconSrc: "assets/appliance/step-04.png"
  },
  {
    step: "STEP 05",
    title: "고압 세척",
    desc: "열교환기, 송풍팬, 세탁조 안쪽에 쌓인 곰팡이와 물때, 찌든 때를 고압 세척으로 깨끗하게 씻어냅니다.",
    equip: "케어 기준: 부위별 맞춤 세척",
    imgSrc: "",
    iconSrc: "assets/appliance/step-05.png"
  },
  {
    step: "STEP 06",
    title: "살균 및 건조",
    desc: "세척을 마친 부품을 살균하고 충분히 건조해 곰팡이와 냄새가 다시 생기지 않도록 관리합니다.",
    equip: "케어 기준: 살균 후 완전 건조",
    imgSrc: "",
    iconSrc: "assets/appliance/step-06.png"
  },
  {
    step: "STEP 07",
    title: "부품 점검 및 수리",
    desc: "분해한 김에 배수·센서·소모품 상태를 점검하고, 수리나 교체가 필요한 경우 비용을 먼저 안내해 고객님 동의 후 진행합니다.",
    equip: "작업 기준: 사전 안내 후 수리 진행",
    imgSrc: "",
    iconSrc: "assets/appliance/step-07.png"
  },
  {
    step: "STEP 08",
    title: "재조립 및 시운전",
    desc: "부품을 재조립한 뒤 실제로 작동해 냉방·배수·탈수가 정상인지 확인하고, 결과를 고객님과 함께 확인한 후 마무리합니다.",
    equip: "작업 기준: 시운전 후 결과 확인",
    imgSrc: "",
    iconSrc: "assets/appliance/step-08.png"
  }
];

/* 상가 계단 & 유리창 청소 공정 (이미지 준비 시 imgSrc 추가) */
const spaceSteps = [
  {
    step: "STEP 01",
    title: "현장 확인 및 견적",
    desc: "건물 층수, 계단 소재, 유리창 면적과 오염 상태를 사진 또는 현장 방문으로 확인하고, 정기·비정기 관리에 맞춰 견적을 안내해 드립니다.",
    equip: "상담 채널: 사진 확인 또는 현장 방문",
    imgSrc: "",
    iconSrc: "assets/space/step-01.png"
  },
  {
    step: "STEP 02",
    title: "일정 조율 및 안전 준비",
    desc: "입주 상가와 이용객 통행에 불편이 없도록 작업 시간을 조율하고, 작업 구역에 안내 표지를 설치해 미끄럼 사고를 예방합니다.",
    equip: "작업 기준: 통행 동선 확보 및 안내 표지",
    imgSrc: "",
    iconSrc: "assets/space/step-02.png"
  },
  {
    step: "STEP 03",
    title: "건식 먼지 제거",
    desc: "계단 모서리, 난간 하부, 구석에 쌓인 먼지와 이물질을 먼저 쓸고 흡입해 습식 세정 시 얼룩이 번지지 않도록 합니다.",
    equip: "작업 기준: 건식 먼지 선제거",
    imgSrc: "",
    iconSrc: "assets/space/step-03.png"
  },
  {
    step: "STEP 04",
    title: "바닥·계단 세정",
    desc: "타일, 석재, 논슬립 등 바닥 소재에 맞는 세제를 사용해 발자국 자국과 찌든 때를 손상 없이 제거합니다.",
    equip: "케어 기준: 소재별 맞춤 세제",
    imgSrc: "",
    iconSrc: "assets/space/step-04.png"
  },
  {
    step: "STEP 05",
    title: "난간·손잡이·창틀 닦기",
    desc: "손이 자주 닿는 난간과 손잡이, 먼지가 쌓이기 쉬운 창틀과 몰딩을 꼼꼼하게 닦아냅니다.",
    equip: "케어 기준: 손 닿는 곳 집중 관리",
    imgSrc: "",
    iconSrc: "assets/space/step-05.png"
  },
  {
    step: "STEP 06",
    title: "유리창 세정",
    desc: "유리 전용 세정제로 물때와 손자국을 불린 뒤, 스퀴지로 얼룩 없이 마무리해 맑은 시야를 되찾아 드립니다.",
    equip: "작업 기준: 세정 후 스퀴지 마감",
    imgSrc: "",
    iconSrc: "assets/space/step-06.png"
  },
  {
    step: "STEP 07",
    title: "물기 제거 및 마무리 점검",
    desc: "바닥에 남은 물기를 완전히 제거해 미끄럼을 방지하고, 놓친 부분이 없는지 층별로 다시 확인합니다.",
    equip: "작업 기준: 층별 최종 점검",
    imgSrc: "",
    iconSrc: "assets/space/step-07.png"
  },
  {
    step: "STEP 08",
    title: "결과 확인 및 관리 안내",
    desc: "작업 결과를 고객님과 함께 확인하고, 정기 관리를 원하시면 공간 상태에 맞는 관리 주기를 안내해 드립니다.",
    equip: "작업 기준: 결과 확인 및 주기 안내",
    imgSrc: "",
    iconSrc: "assets/space/step-08.png"
  }
];

const processData = {
  sofa: stepsData,
  appliance: applianceSteps,
  space: spaceSteps
};

const faqData = [
  {
    q: "사진 상담은 어떻게 신청하나요?",
    a: "소파·에어컨은 전체 모습과 오염·모델 라벨 사진을, 계단청소는 건물 층수와 계단 사진을 2~4장 정도 보내주시면 현장에 맞춰 투명한 견적을 안내해 드립니다."
  },
  {
    q: "청소 소요 시간은 얼마나 걸리나요?",
    a: "품목과 오염도, 건물 규모에 따라 다르지만 소파·매트리스는 1점 기준 약 1시간~1시간 30분 내외가 소요되며, 에어컨 분해 세척과 계단청소도 현장 여건에 맞춰 안내해 드립니다."
  },
  {
    q: "습식 세척 후 건조는 얼마나 걸리나요?",
    a: "오염수를 즉시 흡입하는 방식을 사용하며, 실내 환기나 에어컨·제습기를 가동하시면 보통 수 시간 내로 쾌적하게 사용하실 수 있습니다."
  },
  {
    q: "에어컨 청소 범위와 가능 기종이 궁금해요.",
    a: "필터·커버뿐 아니라 송풍팬과 드레인판까지 완전 분해해 열교환기를 고압 세척하며, 벽걸이·스탠드·2in1·천정형(1WAY·4WAY)·업소용 기종까지 모두 진행합니다."
  },
  {
    q: "계단청소는 정기 관리와 1회 청소 모두 되나요?",
    a: "빌라·원룸·상가의 주 1~3회 정기 관리와 1회 대청소 모두 가능하며, 통행 시간 조율과 미끄럼 주의 표지·물기 제거까지 안전하게 진행합니다."
  }
];

const processGrid = document.getElementById("processGrid");
if (processGrid) {
  const steps = processData[processGrid.dataset.process] || stepsData;
  processGrid.innerHTML = steps
    .map(
      (item) => `
      <article class="card${item.imgSrc ? "" : " no-thumb"}${item.iconSrc ? " has-icon" : ""}">
        ${
          item.imgSrc
            ? `<div class="step-thumb"><img src="${item.imgSrc}" alt="${item.step} ${item.title}" loading="lazy" onerror="this.remove();" /></div>`
            : ""
        }
        ${
          item.iconSrc
            ? `<div class="step-head">
          <div class="step-head-text">
            <span class="step-code">${item.step}</span>
            <h3>${item.title}</h3>
          </div>
          <img class="step-icon" src="${item.iconSrc}" alt="" loading="lazy" onerror="this.remove();" />
        </div>`
            : `<span class="step-code">${item.step}</span>
        <h3>${item.title}</h3>`
        }
        <p>${item.desc}</p>
        <div class="step-equip">${item.equip}</div>
      </article>
    `
    )
    .join("");
}

const faqList = document.getElementById("faqList");
if (faqList) {
  faqList.innerHTML = faqData
    .map(
      (item, idx) => `
      <div class="faq-item ${idx === 0 ? "open" : ""}">
        <button type="button" class="faq-question">
          <span>Q. ${item.q}</span>
          <span>${idx === 0 ? "−" : "+"}</span>
        </button>
        <div class="faq-answer">${item.a}</div>
      </div>
    `
    )
    .join("");

  faqList.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const parent = btn.parentElement;
      const isOpen = parent.classList.toggle("open");
      btn.lastElementChild.textContent = isOpen ? "−" : "+";
    });
  });
}

/* 요금 안내 품목 탭 */
const priceTabs = document.querySelectorAll("[data-price-tab]");
priceTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const key = tab.dataset.priceTab;
    priceTabs.forEach((t) => {
      const on = t === tab;
      t.classList.toggle("active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
    });
    document.querySelectorAll(".price-panel").forEach((panel) => {
      panel.hidden = panel.id !== `price-panel-${key}`;
    });
  });
});

const quoteModal = document.getElementById("quoteModal");
const openQuoteModalBtn = document.getElementById("openQuoteModal");
const heroQuoteBtn = document.getElementById("heroQuoteBtn");
const closeQuoteModalBtn = document.getElementById("closeQuoteModal");
const quotePlanInput = document.getElementById("quotePlanInput");
const quoteForm = document.getElementById("quoteForm");

function openModal(planText = "") {
  if (planText && quotePlanInput) {
    quotePlanInput.value = planText;
  }
  quoteModal.classList.add("open");
  quoteModal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  quoteModal.classList.remove("open");
  quoteModal.setAttribute("aria-hidden", "true");
}

openQuoteModalBtn?.addEventListener("click", () => openModal());
heroQuoteBtn?.addEventListener("click", () => openModal());
closeQuoteModalBtn?.addEventListener("click", closeModal);

document.querySelectorAll(".select-plan-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    openModal(btn.dataset.plan || "");
  });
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
