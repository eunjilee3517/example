const CORE_TASKS = [
  {
    id: "basic-livelihood",
    category: "welfare",
    categoryLabel: "사회복지",
    badgeClass: "badge-welfare",
    title: "기초생활보장제도",
    summary: "생활이 어려운 국민에게 생계·의료·주거·교육 급여를 지원하여 최저생활을 보장합니다.",
    target: "소득인정액이 급여별 선정기준(기준 중위소득 일정 비율) 이하인 가구",
    benefits: [
      "생계급여: 일상생활에 필요한 식료품비, 의복비 등 현금 지원",
      "의료급여: 질병·부상 등에 대한 진찰·검사·치료비 지원",
      "주거급여: 임차료 지원 및 자가 가구 주택 개보수 지원",
      "교육급여: 초·중·고 학생 교육활동지원비 등 지원"
    ],
    apply: "거주지 읍·면·동 행정복지센터 방문 신청 또는 '복지로(bokjiro.go.kr)' 온라인 신청 (문의: 129)"
  },
  {
    id: "emergency-welfare",
    category: "welfare",
    categoryLabel: "사회복지",
    badgeClass: "badge-welfare",
    title: "긴급복지지원제도",
    summary: "갑작스러운 위기 상황으로 생계유지가 곤란해진 가구에 신속하게 생계·의료·주거를 지원합니다.",
    target: "주소득자의 사망·실직·질병, 화재, 가정폭력 등으로 위기 상황에 처한 저소득 가구",
    benefits: [
      "위기 사유 발생 시 선(先)지원 후(後)조사 원칙으로 신속 지원",
      "생계지원, 의료지원, 주거지원, 복지시설 이용, 교육지원 등",
      "지자체 및 보건복지상담센터(129)를 통한 24시간 위기 상담"
    ],
    apply: "보건복지상담센터(129) 전화 신고·상담 또는 시·군·구청, 읍·면·동 행정복지센터 방문"
  },
  {
    id: "disability-support",
    category: "welfare",
    categoryLabel: "사회복지",
    badgeClass: "badge-welfare",
    title: "장애인 자립 및 활동지원",
    summary: "장애인의 일상생활과 사회참여를 돕기 위해 활동지원서비스, 장애인연금, 보조기기 등을 제공합니다.",
    target: "만 6세 이상~65세 미만의 등록 장애인 중 서비스 지원 종합조사 결과에 따라 선정된 분",
    benefits: [
      "장애인 활동지원: 활동지원사가 가정을 방문해 신체·가사·사회활동 지원",
      "장애인연금 및 장애수당 지급을 통한 소득 보전",
      "발달장애인 주간활동 및 방과후활동 서비스 제공"
    ],
    apply: "읍·면·동 행정복지센터 방문 또는 복지로 온라인 신청 (문의: 129)"
  },
  {
    id: "essential-medical",
    category: "health",
    categoryLabel: "보건의료",
    badgeClass: "badge-health",
    title: "필수의료 및 지역의료 강화",
    summary: "중증·응급·분만·소아 등 생명과 직결된 필수의료를 어디서나 제때 이용할 수 있도록 지원합니다.",
    target: "전 국민 (특히 의료 취약지 및 중증·응급·소아 환자)",
    benefits: [
      "권역·지역 응급의료센터 확충 및 응급환자 이송·전원 체계 개선",
      "야간·휴일 소아 진료를 위한 달빛어린이병원 운영 확대",
      "지역 거점 국립대병원 및 지방의료원 역량 강화"
    ],
    apply: "응급의료포털(E-Gen) 또는 119·129를 통해 이용 가능한 의료기관 실시간 확인"
  },
  {
    id: "mental-health",
    category: "health",
    categoryLabel: "보건의료",
    badgeClass: "badge-health",
    title: "전 국민 마음건강 투자 지원",
    summary: "우울·불안 등 정서적 어려움을 겪는 국민에게 전문 심리상담 서비스를 지원합니다.",
    target: "정신건강복지센터, 의료기관 등에서 심리상담이 필요하다고 인정된 국민",
    benefits: [
      "전문 심리상담 서비스 바우처 제공 (총 8회기 등)",
      "자살예방 상담전화(109) 24시간 운영",
      "지역 정신건강복지센터를 통한 무료 상담 및 사례관리"
    ],
    apply: "읍·면·동 행정복지센터 방문 또는 복지로 온라인 신청 (긴급 심리상담: 109)"
  },
  {
    id: "infectious-disease",
    category: "health",
    categoryLabel: "보건의료",
    badgeClass: "badge-health",
    title: "감염병 예방 및 국가예방접종",
    summary: "질병관리청 등과 협력하여 국가예방접종 지원 및 신종 감염병 대비·대응 체계를 운영합니다.",
    target: "어린이, 임신부, 어르신 등 국가예방접종 지원 대상자 및 전 국민",
    benefits: [
      "어린이 필수 예방접종 및 어르신 인플루엔자·폐렴구균 무료 접종",
      "감염병 전문병원 구축 및 의료기관 감염관리 지원",
      "예방접종 도우미 누리집을 통한 접종 이력 및 지정 의료기관 안내"
    ],
    apply: "가까운 보건소 또는 국가예방접종 지정 위탁의료기관 방문"
  },
  {
    id: "health-insurance",
    category: "insurance",
    categoryLabel: "건강보험·연금",
    badgeClass: "badge-insurance",
    title: "국민건강보험 및 의료비 지원",
    summary: "질병이나 부상으로 인한 과도한 의료비 부담을 덜어주는 사회보장 제도를 운영합니다.",
    target: "국내에 거주하는 전 국민 (직장가입자, 지역가입자, 피부양자)",
    benefits: [
      "진찰·입원·수술·약제비 등 건강보험 급여 적용",
      "본인부담상한제 및 재난적 의료비 지원으로 고액 의료비 부담 완화",
      "생애주기별 국가건강검진(일반검진, 암검진 등) 무료 또는 저비용 제공"
    ],
    apply: "국민건강보험공단 고객센터(1577-1000) 또는 The건강보험 앱/누리집"
  },
  {
    id: "national-pension",
    category: "insurance",
    categoryLabel: "건강보험·연금",
    badgeClass: "badge-insurance",
    title: "국민연금 노후소득 보장",
    summary: "노령·장애·사망 시 본인이나 유족에게 연금을 지급하여 안정적인 노후 생활을 지원합니다.",
    target: "만 18세 이상 60세 미만 국내 거주 국민",
    benefits: [
      "노령연금: 가입기간 10년 이상 시 수급 연령 도달 후 평생 매월 지급",
      "장애연금 및 유족연금을 통한 예기치 못한 위험 대비",
      "두루누리 사회보험료 지원 등 저소득 근로자·농어업인 보험료 지원"
    ],
    apply: "국민연금공단 고객센터(1355) 또는 내 곁에 국민연금 앱/누리집"
  },
  {
    id: "parent-child",
    category: "population",
    categoryLabel: "인구·아동·노인",
    badgeClass: "badge-population",
    title: "부모급여 및 아동수당 지원",
    summary: "출산과 양육 초기의 경제적 부담을 완화하고 아동의 건강한 성장을 지원합니다.",
    target: "만 0~1세 아동 양육 가정(부모급여), 만 8세 미만 아동(아동수당)",
    benefits: [
      "부모급여: 0세 아동 월 100만 원, 1세 아동 월 50만 원 지원",
      "아동수당: 만 8세 미만 모든 아동에게 매월 10만 원 지급",
      "첫만남이용권: 출생 아동당 200만 원(둘째 이상 300만 원) 바우처 지급"
    ],
    apply: "출생신고 시 행정복지센터 통합 신청 또는 복지로·정부24 온라인 신청"
  },
  {
    id: "basic-pension",
    category: "population",
    categoryLabel: "인구·아동·노인",
    badgeClass: "badge-population",
    title: "기초연금 및 노인돌봄",
    summary: "어르신의 안정적인 노후 생활을 돕기 위해 기초연금을 지급하고 맞춤형 돌봄을 제공합니다.",
    target: "만 65세 이상 대한민국 국적자 중 소득인정액이 선정기준액 이하인 어르신",
    benefits: [
      "기초연금 매월 지급으로 노후 기본 소득 보전",
      "노인맞춤돌봄서비스: 독거노인 등 취약 어르신 안부 확인 및 생활 지원",
      "노인일자리 및 사회활동 지원사업을 통한 활기찬 노후 지원"
    ],
    apply: "읍·면·동 행정복지센터, 국민연금공단 지사 방문 또는 복지로 온라인 신청"
  }
];

const LIFECYCLE_DATA = {
  pregnancy: {
    title: "임신·출산기 맞춤 지원",
    description: "건강한 임신과 안전한 출산을 위해 의료비와 초기 양육 기반을 지원합니다.",
    items: [
      { title: "첫만남이용권", desc: "출생 아동에게 200만 원(둘째 이상 300만 원) 국민행복카드 바우처 지원" },
      { title: "임신·출산 진료비 지원", desc: "국민행복카드를 통해 임신 1회당 100만 원(다태아 140만 원) 의료비 지원" },
      { title: "산모·신생아 건강관리", desc: "출산 가정에 건강관리사가 방문해 산후 회복과 신생아 돌봄 지원" },
      { title: "난임부부 시술비 지원", desc: "체외수정 및 인공수정 시술비 지원으로 출산 희망 가정 지원" }
    ]
  },
  infant: {
    title: "영유아기 맞춤 지원",
    description: "아이와 부모가 함께 행복한 시간을 보낼 수 있도록 보육과 양육비를 지원합니다.",
    items: [
      { title: "부모급여 지원", desc: "0세 월 100만 원, 1세 월 50만 원 현금(또는 보육료) 지원" },
      { title: "보육료·유아학비 지원", desc: "어린이집·유치원 이용 시 연령별 보육료 및 누리과정비 지원" },
      { title: "영유아 국가건강검진", desc: "생후 14일부터 71개월까지 성장·발달 단계별 무료 건강검진" },
      { title: "시간제 보육 서비스", desc: "가정양육 중 필요한 시간만큼 어린이집을 이용할 수 있는 돌봄 지원" }
    ]
  },
  youth: {
    title: "아동·청소년기 맞춤 지원",
    description: "모든 아동·청소년이 차별 없이 건강하게 성장할 수 있는 환경을 만듭니다.",
    items: [
      { title: "아동수당 지급", desc: "만 8세 미만 모든 아동에게 매월 10만 원 지급" },
      { title: "디딤씨앗통장", desc: "취약계층 아동의 자립 준비를 위해 적립금 매칭 지원" },
      { title: "드림스타트 사업", desc: "취약계층 아동에게 건강·복지·보육 맞춤형 통합서비스 제공" },
      { title: "청소년 심리·정서 지원", desc: "정신건강복지센터 등을 통한 마음건강 상담 및 조기 개입" }
    ]
  },
  young: {
    title: "청년기 맞춤 지원",
    description: "청년의 자립과 자산 형성, 마음건강을 든든하게 뒷받침합니다.",
    items: [
      { title: "청년내일저축계좌", desc: "일하는 저소득 청년이 매월 저축 시 정부지원금 추가 적립" },
      { title: "청년 마음건강 지원", desc: "심리적 어려움을 겪는 청년에게 전문 심리상담 바우처 제공" },
      { title: "자립준비청년 지원", desc: "보호종료 청년에게 자립수당, 주거, 취업 등 종합 지원" },
      { title: "국가건강검진", desc: "2030 청년 대상 일반건강검진(정신건강 검사 포함) 지원" }
    ]
  },
  middle: {
    title: "중장년기 맞춤 지원",
    description: "일과 가정, 건강과 노후 준비가 균형을 이루도록 지원합니다.",
    items: [
      { title: "국민연금 노후 준비", desc: "가입이력 조회, 추후납부, 예상연금액 확인으로 노후 설계" },
      { title: "국가 암검진 지원", desc: "위암·대장암·유방암 등 주요 암 조기 발견을 위한 검진 지원" },
      { title: "긴급복지지원", desc: "실직·질병 등 갑작스러운 위기 시 생계·의료·주거 신속 지원" },
      { title: "일상돌봄 서비스", desc: "질병·부상 등으로 돌봄이 필요한 중장년에게 재가 돌봄 제공" }
    ]
  },
  senior: {
    title: "어르신 맞춤 지원",
    description: "존엄하고 활기찬 노후를 위해 소득·건강·돌봄을 통합 지원합니다.",
    items: [
      { title: "기초연금 지급", desc: "만 65세 이상 소득 하위 70% 어르신께 매월 기초연금 지급" },
      { title: "노인맞춤돌봄서비스", desc: "취약 어르신 안전 확인, 가사 지원, 사회참여 프로그램 제공" },
      { title: "노인장기요양보험", desc: "고령이나 노인성 질병으로 일상생활이 어려운 분께 요양급여 지원" },
      { title: "노인일자리 지원", desc: "어르신의 경험과 역량을 살린 다양한 일자리 및 사회활동 연계" }
    ]
  },
  disability: {
    title: "장애인 맞춤 지원",
    description: "장애인의 자립생활과 사회참여를 위한 맞춤형 복지서비스를 제공합니다.",
    items: [
      { title: "장애인 활동지원", desc: "일상생활 및 사회활동이 어려운 장애인에게 활동보조·방문간호 지원" },
      { title: "장애인연금·수당", desc: "중증장애인 연금 및 경증장애인 수당 지급을 통한 생활 안정" },
      { title: "장애인 보조기기 교부", desc: "저소득 장애인에게 휠체어, 보청기 등 맞춤형 보조기기 지원" },
      { title: "발달장애인 지원", desc: "주간활동·방과후활동 서비스 및 부모 상담 지원" }
    ]
  }
};

// DOM 요소
const tasksGrid = document.getElementById("tasksGrid");
const tabButtons = document.querySelectorAll(".tab-btn");
const searchForm = document.getElementById("policySearchForm");
const searchInput = document.getElementById("policySearchInput");
const searchStatus = document.getElementById("searchStatus");
const searchStatusText = document.getElementById("searchStatusText");
const resetSearchBtn = document.getElementById("resetSearchBtn");
const keywordChips = document.querySelectorAll(".keyword-chip");
const quickCards = document.querySelectorAll(".quick-card");

const lifecyclePills = document.querySelectorAll(".pill-btn");
const lifecyclePanel = document.getElementById("lifecyclePanel");

const modal = document.getElementById("policyModal");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalConfirmBtn = document.getElementById("modalConfirmBtn");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalSummary = document.getElementById("modalSummary");
const modalTarget = document.getElementById("modalTarget");
const modalBenefits = document.getElementById("modalBenefits");
const modalApply = document.getElementById("modalApply");

const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNav = document.getElementById("mobileNav");

let currentCategory = "all";
let currentQuery = "";

// 주요업무 카드 렌더링
function renderTasks() {
  const query = currentQuery.trim().toLowerCase();

  const filtered = CORE_TASKS.filter((task) => {
    const matchCategory = currentCategory === "all" || task.category === currentCategory;
    const matchQuery =
      !query ||
      task.title.toLowerCase().includes(query) ||
      task.summary.toLowerCase().includes(query) ||
      task.categoryLabel.toLowerCase().includes(query) ||
      task.benefits.some((b) => b.toLowerCase().includes(query));
    return matchCategory && matchQuery;
  });

  if (query) {
    searchStatus.hidden = false;
    searchStatusText.textContent = `'${currentQuery}' 검색 결과 (${filtered.length}건)`;
  } else {
    searchStatus.hidden = true;
  }

  if (filtered.length === 0) {
    tasksGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 48px 20px; background: #fff; border-radius: 14px; border: 1px solid #e2e8f0;">
        <p style="font-size: 1.05rem; font-weight: 700; margin-bottom: 8px;">검색 조건에 맞는 주요업무가 없습니다.</p>
        <p style="color: #64748b; font-size: 0.9rem;">다른 검색어를 입력하거나 전체 보기를 선택해 주세요.</p>
      </div>
    `;
    return;
  }

  tasksGrid.innerHTML = filtered
    .map(
      (task) => `
      <article class="task-card">
        <span class="task-badge ${task.badgeClass}">${task.categoryLabel}</span>
        <h3>${task.title}</h3>
        <p>${task.summary}</p>
        <button type="button" class="task-detail-btn" data-task-id="${task.id}">자세히 보기</button>
      </article>
    `
    )
    .join("");
}

// 생애주기별 패널 렌더링
function renderLifecycle(stage) {
  const data = LIFECYCLE_DATA[stage];
  if (!data) return;

  lifecyclePanel.innerHTML = `
    <div class="lifecycle-intro">
      <h3>${data.title}</h3>
      <p>${data.description}</p>
    </div>
    <div class="lifecycle-items">
      ${data.items
        .map(
          (item) => `
        <div class="lifecycle-item-card">
          <h4>${item.title}</h4>
          <p>${item.desc}</p>
        </div>
      `
        )
        .join("")}
    </div>
  `;
}

// 모달 열기/닫기
function openModal(taskId) {
  const task = CORE_TASKS.find((t) => t.id === taskId);
  if (!task) return;

  modalCategory.textContent = task.categoryLabel;
  modalTitle.textContent = task.title;
  modalSummary.textContent = task.summary;
  modalTarget.textContent = task.target;
  modalBenefits.innerHTML = task.benefits.map((b) => `<li>${b}</li>`).join("");
  modalApply.textContent = task.apply;

  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

// 이벤트 리스너
tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    currentCategory = btn.dataset.category;
    renderTasks();
  });
});

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  currentQuery = searchInput.value;
  renderTasks();
  document.getElementById("core-tasks").scrollIntoView({ behavior: "smooth" });
});

keywordChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const kw = chip.dataset.keyword;
    searchInput.value = kw;
    currentQuery = kw;
    renderTasks();
    document.getElementById("core-tasks").scrollIntoView({ behavior: "smooth" });
  });
});

resetSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  currentQuery = "";
  currentCategory = "all";
  tabButtons.forEach((b) => {
    const isAll = b.dataset.category === "all";
    b.classList.toggle("active", isAll);
    b.setAttribute("aria-selected", isAll ? "true" : "false");
  });
  renderTasks();
});

quickCards.forEach((card) => {
  card.addEventListener("click", () => {
    const cat = card.dataset.filterCategory;
    if (!cat) return;
    currentCategory = cat;
    tabButtons.forEach((b) => {
      const match = b.dataset.category === cat;
      b.classList.toggle("active", match);
      b.setAttribute("aria-selected", match ? "true" : "false");
    });
    renderTasks();
  });
});

tasksGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".task-detail-btn");
  if (btn) {
    openModal(btn.dataset.taskId);
  }
});

lifecyclePills.forEach((pill) => {
  pill.addEventListener("click", () => {
    lifecyclePills.forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    renderLifecycle(pill.dataset.stage);
  });
});

modalCloseBtn.addEventListener("click", closeModal);
modalConfirmBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

mobileMenuBtn.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");
  mobileMenuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  });
});

// 초기 렌더링
renderTasks();
renderLifecycle("pregnancy");
