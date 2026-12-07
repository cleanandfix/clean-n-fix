# 클린앤픽스 웹사이트 (VS Code 수정용)

## 폴더 구조
- `index.html` : 메인 페이지 마크업
- `css/style.css` : 전체 스타일 및 프라이머리 컬러(`#0050aa`) 설정
- `js/main.js` : 클리닝 공정 8단계 데이터, FAQ 아코디언, 견적 신청 모달 스크립트
- `assets/` : 히어로 배너(`hero-sofa-care.jpg`) 및 공정별 이미지(`step-01.jpg` ~ `step-08.jpg`)를 넣는 폴더

## VS Code에서 여는 방법
1. `cleanfix-vscode-project.zip` 파일의 압축을 풉니다.
2. VS Code에서 **파일(File) > 폴더 열기(Open Folder)**를 눌러 `cleanfix-vscode-project` 폴더를 선택합니다.
3. 실제 보유하신 사진 파일들을 `assets/` 폴더 안에 이름에 맞춰 넣으면 화면에 바로 반영됩니다.
   - `assets/hero-sofa-care.jpg`
   - `assets/step-01.jpg` ~ `assets/step-08.jpg`

---

## 프로젝트 폴더 구조 및 파일별 설명

내용(요금, FAQ, 후기, 연락처)을 바꿀 때는 `data/` 와 `GUIDE.md` 를 먼저 보시면 됩니다.

```text
clean-n-fix/
├── index.html                 메인 페이지 (서비스, 요금, FAQ, 후기)
├── process.html               소파·매트리스·카펫 8단계 공정
├── appliance.html             에어컨·세탁기 8단계 공정
├── space.html                 상가 계단·유리창 8단계 공정
├── GUIDE.md                   비개발자용 콘텐츠 수정 안내
├── README.md                  이 파일
├── robots.txt                 검색엔진 크롤 허용 + sitemap 위치
├── sitemap.xml                검색엔진에 알릴 페이지 목록
├── llms.txt                   AI 검색용 업체 요약
├── site.webmanifest           홈 화면 추가/아이콘 정보
├── google903810274c283359.html  구글 서치 콘솔 소유 확인용 (삭제 금지)
├── data/                      화면·검색에 쓰는 목업 데이터
│   ├── site.json              도메인, 상호, 전화, 서비스 지역
│   ├── plans.json             요금 탭·표
│   ├── faq.json               자주 묻는 질문
│   ├── reviews.json           고객 후기
│   └── steps.json             sofa / appliance / space 공정
├── modal/
│   └── quote-modal.html       견적 신청 모달 마크업
├── js/
│   ├── main.js                진입점. JSON을 불러 화면에 그림
│   ├── data.js                data/*.json 로드
│   ├── seo.js                 canonical, OG, JSON-LD 생성
│   ├── utils.js               연락처 반영, FAQ 아코디언, 모달 열기/닫기
│   └── motion.js              스크롤·호버 애니메이션 (main.js가 렌더 후 로드)
├── css/
│   ├── style.css              레이아웃, 색, 컴포넌트
│   └── motion.css             애니메이션 전용 스타일
└── assets/
    ├── CF_logo.png            헤더 로고
    ├── service_01.png 등      서비스 소개 썸네일
    ├── step-01.png ~ 08.png   공정 단계 이미지
    └── favicon/               파비콘, 애플 터치 아이콘
```

| 파일 | 역할 |
| --- | --- |
| `index.html` | 홈. 헤더·섹션 뼈대만 두고 요금/FAQ/후기는 JSON으로 채움 |
| `process.html` | 소파·매트리스·카펫 공정. 헤더 구성은 `index.html` 과 동일 |
| `appliance.html` | 에어컨·세탁기 공정 |
| `space.html` | 상가 계단·유리창 공정 |
| `data/site.json` | 전화번호, 지역, 사이트 주소. 바꾸면 푸터·전화 버튼·검색용 스키마가 따라감 |
| `data/plans.json` | 요금 탭·표. 가격 숫자는 여기만 수정 |
| `data/faq.json` | 자주 묻는 질문 |
| `data/reviews.json` | 고객 후기 |
| `data/steps.json` | `sofa` / `appliance` / `space` 8단계 공정 문구·아이콘 경로 |
| `modal/quote-modal.html` | 견적 모달 HTML. 메인/공정 페이지가 같이 사용 |
| `js/main.js` | `loadData` → 렌더 → SEO·모달·모션 순서 |
| `js/data.js` | JSON fetch, `pageUrl` / `telHref` / `planQuery` |
| `js/seo.js` | 검색용 구조화 데이터 (`home` / `process`) |
| `js/utils.js` | 공통 DOM 유틸, FAQ, 모달 로드·이벤트 |
| `js/motion.js` | 장식 애니메이션. 카드가 그려진 뒤에만 로드 |
| `robots.txt` | 크롤 허용, sitemap URL |
| `sitemap.xml` | `/`, `/process.html`, `/appliance.html`, `/space.html` 목록 |
| `llms.txt` | ChatGPT 등 AI가 인용하기 쉬운 업체 정보 |
| `GUIDE.md` | 데이터 추가·수정 방법 (비개발자용) |

---

## TODO

코드에 남아 있는 것과 배포 후 직접 해야 하는 일

**사이트 파일**

- [ ] 독립 도메인 연결 시 주소 일괄 변경
  - `data/site.json` 의 `origin`
  - `index.html`, `process.html` 의 `canonical`, `og:url` (`TODO 도메인 구매시 변경할 곳`)
  - `robots.txt`, `sitemap.xml`, `llms.txt` 안의 GitHub Pages URL
- [ ] 요금 안내 출장비 문구 추가 (`index.html` 요금 섹션 `TODO: 출장비 관련 안내 추가 필요`)
- [ ] 네이버 서치어드바이저 인증 코드를 `index.html` 의 `NAVER_VERIFICATION_CODE` 에 넣기
- [ ] `index.html` 의 플레이스홀더 `GOOGLE_VERIFICATION_CODE` 제거 (위에 실제 구글 확인 태그가 이미 있음)
- [ ] 카카오/문자 공유용 `ogImage` (`data/site.json`) 를 자체 호스팅 이미지로 교체할지 검토
- [ ] 푸터 사업자정보 실값 입력 (`data/site.json` 주소·등록번호·메일·SNS 등). 이용약관·개인정보 처리방침 페이지는 아직 `#`

**검색 노출 (코드 밖)**

- [ ] Google Search Console에 sitemap 재제출, 색인 요청
- [ ] 네이버 서치어드바이저 등록
- [ ] 구글 비즈니스 프로필, 네이버 스마트플레이스에 상호·전화·서울/경기/인천 출장·사이트 URL 일치시키기
- [ ] 도메인 연결 후 Search Console에 새 속성 추가, `site:실제도메인` 으로 색인 확인

---

## 검색엔진 작업 안내

사이트 코드 쪽 SEO(canonical, robots, sitemap, JSON-LD, llms.txt)는 이미 들어가 있습니다.  
이제부터는 **검색엔진에 알리고, 지도·플레이스에 업체를 올리는 일**입니다. 등록만 해서는 바로 안 뜨고, 색인까지 며칠에서 몇 주 걸릴 수 있습니다.

### 지금 바로 (구글)

1. 배포가 최신인지 확인합니다. 작업한 내용이 GitHub Pages에 올라가 있어야 합니다.
2. [Google Search Console](https://search.google.com/search-console)을 엽니다.  
   속성은 지금 주소 기준입니다.  
   `https://cleanandfix.github.io/clean-n-fix/`
3. **sitemap 제출** — `Sitemaps` 메뉴에 아래 주소를 넣습니다.

   `https://cleanandfix.github.io/clean-n-fix/sitemap.xml`

4. **색인 요청** — URL 검사에서 아래 둘을 넣고 “색인 생성 요청”을 합니다.
   - `https://cleanandfix.github.io/clean-n-fix/`
   - `https://cleanandfix.github.io/clean-n-fix/process.html`
   - `https://cleanandfix.github.io/clean-n-fix/appliance.html`
   - `https://cleanandfix.github.io/clean-n-fix/space.html`
5. **확인** — 며칠 뒤 구글에서 `site:cleanandfix.github.io/clean-n-fix` 로 검색합니다. 페이지가 보이면 색인이 된 것입니다.

### 지금 바로 (네이버)

국내 청소 검색은 네이버 비중이 큽니다.

1. [네이버 서치어드바이저](https://searchadvisor.naver.com/)에 사이트를 등록합니다.
2. 소유 확인용 HTML 태그를 받으면 `index.html`의 `NAVER_VERIFICATION_CODE`를 **그 코드로 교체**합니다.
3. 사이트맵 주소는 구글과 같습니다.

   `https://cleanandfix.github.io/clean-n-fix/sitemap.xml`

4. **네이버 스마트플레이스**에 업체를 만듭니다.  
   상호 `클린앤픽스`, 전화 `010-4590-8875`, 지역 **서울·경기·인천 출장**, 웹사이트 URL을 사이트와 **똑같이** 적습니다.

네이버에서 “내 근처 소파청소”에 뜨려면 웹사이트보다 **스마트플레이스**가 더 중요합니다.

### 지도 (구글)

[Google 비즈니스 프로필](https://www.google.com/business/)을 만듭니다.  
상호, 전화, 출장 지역, 웹사이트 URL을 사이트·스마트플레이스와 맞춥니다.  
“서울 소파청소” 같은 지도 결과는 여기가 핵심입니다.

### 사이트에서 한 가지 정리

`index.html`에 구글 확인 태그가 **두 개** 있습니다. 위에 있는 실제 코드는 두고, 아래 플레이스홀더는 지웁니다.

```html
<meta name="google-site-verification" content="GOOGLE_VERIFICATION_CODE" />
```

가짜 값이 남아 있으면 나중에 혼동만 됩니다.

### 독립 도메인을 연결한 뒤

그때는 검색 등록을 **처음부터 다시** 합니다.

1. GitHub Pages에 커스텀 도메인 연결
2. `data/site.json`의 `origin`, `canonical`, `og:url`, `robots.txt`, `sitemap.xml`, `llms.txt` 주소를 새 도메인으로 변경
3. Search Console·네이버에 **새 속성**으로 사이트 추가
4. sitemap 다시 제출, 색인 다시 요청
5. 스마트플레이스·구글 비즈니스의 웹사이트 URL도 새 주소로 수정

GitHub Pages 하위 경로(`github.io/clean-n-fix`)보다 **자체 도메인이 검색에 유리**합니다.

### 기대치

- Search Console 등록 ≠ 검색 1페이지
- 웹사이트만으로는 “내 근처 청소업체”에 잘 안 뜹니다. **플레이스 + 전화 + 후기**가 같이 가야 합니다.
- 확인할 검색어 예: `클린앤픽스`, `서울 소파청소`, `인천 매트리스 청소`

