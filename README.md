# 클린앤픽스 웹사이트

서울·경기·인천 출장 홈케어 업체 **클린앤픽스**의 정적 사이트입니다.  
요금·FAQ·후기·연락처는 HTML이 아니라 `data/*.json` 에서 읽어 그립니다.

- 라이브: [https://www.cleanandfix.co.kr/](https://www.cleanandfix.co.kr/)
- 콘텐츠만 바꿀 때: **[GUIDE.md](GUIDE.md)** (비개발자용)

---

## 페이지

| 파일 | 주소 | 역할 |
| --- | --- | --- |
| `index.html` | `/` | 홈. 서비스 소개, 요금, FAQ, 후기 |
| `process.html` | `/process` | 소파·매트리스·카펫 8단계 공정 |
| `appliance.html` | `/appliance` | 에어컨·세탁기 8단계 공정 |
| `space.html` | `/space` | 상가 계단·유리창 8단계 공정 |
| `privacy.html` | `/privacy` | 개인정보 처리방침 |
| `terms.html` | `/terms` | 이용약관 |

파일은 루트의 `process.html` 그대로 둡니다. GitHub Pages가 이 파일을 `/process` 로도 보여 주고, `js/router.js` 가 주소창의 `.html` 을 지웁니다. 검색엔진에는 `.html` 없는 주소만 제출합니다.

네 페이지 모두 같은 헤더·푸터·견적 모달을 쓰고, `<html data-page="home|process|appliance|space">` 로 SEO 종류만 갈립니다.

---

## 폴더 구조

```text
clean-n-fix/
├── index.html / process.html / appliance.html / space.html / privacy.html / terms.html
├── 404.html                   없는 주소. 끝의 / 가 붙은 주소를 /process 처럼 다시 보냄
├── GUIDE.md                   콘텐츠 수정 안내
├── README.md                  이 파일
├── robots.txt                 크롤 허용 + sitemap 위치
├── sitemap.xml                검색엔진에 알릴 페이지 목록
├── llms.txt                   AI 검색용 업체 요약
├── site.webmanifest           홈 화면 추가 / 아이콘
├── google903810274c283359.html  구글 서치 콘솔 확인용 (삭제 금지)
├── data/                      화면·검색에 쓰는 목업
│   ├── site.json              도메인, 상호, 전화, 지역, 푸터 사업자정보
│   ├── plans.json             요금 탭·표 (7개 품목)
│   ├── faq.json               자주 묻는 질문
│   ├── reviews.json           고객 후기
│   └── steps.json             sofa / appliance / space 공정
├── modal/
│   └── quote-modal.html       공통 견적 신청 창
├── js/
│   ├── router.js              주소창에서 .html 제거
│   ├── main.js                진입점. JSON으로 화면 렌더
│   ├── data.js                data/*.json 로드
│   ├── seo.js                 canonical, OG, JSON-LD
│   ├── utils.js               연락처 반영, FAQ, 모달
│   └── motion.js              스크롤·호버 애니메이션 (렌더 후 로드)
├── css/
│   ├── style.css              레이아웃, 색, 컴포넌트
│   └── motion.css             애니메이션
└── assets/
    ├── CF_logo.png
    ├── service_01.jpg ~ 03.jpg
    ├── sofa/ / appliance/ / space/   공정 아이콘 step-01.png ~ 08.png
    ├── review/                후기 사진
    └── favicon/
```

요금·FAQ·후기·연락처를 바꿀 때는 `data/` 와 [GUIDE.md](GUIDE.md) 만 보시면 됩니다.

---

## 화면이 그려지는 순서

1. `js/utils.js` → `js/data.js` → `js/seo.js` → `js/main.js` 순으로 로드
2. `data/*.json` 을 한 번에 fetch
3. `seo.js` 가 canonical, OG 이미지, Google 확인 태그, JSON-LD 를 `data/site.json` 기준으로 채움
4. 요금 탭·FAQ·후기·공정 카드를 그림
5. 푸터·전화 버튼에 연락처를 넣고, `modal/quote-modal.html` 을 붙임
6. 카드가 생긴 뒤에 `js/motion.js` 를 로드

JSON을 `file://` 로 열면 fetch 가 막혀 요금·FAQ가 비어 보입니다. 미리 보려면 VS Code Live Server 나 `npx serve .` 처럼 **로컬 HTTP** 로 열거나, GitHub Pages 배포 주소를 쓰세요.

---

## 코드에 이미 들어가 있는 SEO

검색엔진 **코드 작업**은 끝난 상태입니다.

| 항목 | 위치 |
| --- | --- |
| canonical / OG URL·이미지 | `js/seo.js` 가 `data/site.json` 의 `origin`, `ogImage` 로 덮어씀 |
| 업체·요금 Offer, FAQPage | 홈 JSON-LD |
| HowTo + Service | 공정 3페이지 JSON-LD |
| 크롤 허용 | `robots.txt` |
| 페이지 목록 | `sitemap.xml` (`/`, `process`, `appliance`, `space`) |
| AI 인용용 요약 | `llms.txt` |

이제 남은 일은 **검색엔진·플레이스에 등록**하는 쪽입니다. 아래 TODO 와 [검색엔진 등록](#검색엔진-등록) 을 보세요.

---

## TODO

### 사이트 파일

- [ ] 독립 도메인 연결 시 주소 일괄 변경
  - `data/site.json` 의 `origin` (JS canonical / OG / JSON-LD 가 여기를 봄)
  - `index.html`, `process.html`, `appliance.html`, `space.html` 의 `canonical`, `og:url` (JS 없는 크롤러용 폴백)
  - `robots.txt`, `sitemap.xml`, `llms.txt` 안의 GitHub Pages URL
- [ ] 요금 안내 출장비 문구 (`index.html` 요금 섹션 `TODO: 출장비 관련 안내 추가 필요`)
- [ ] 네이버 서치어드바이저 코드를 `index.html` 의 `NAVER_VERIFICATION_CODE` 에 넣기
- [ ] `index.html` 의 플레이스홀더 `GOOGLE_VERIFICATION_CODE` 태그 제거 (위에 실제 구글 확인 태그가 이미 있음)
- [ ] 카카오/문자 공유용 `ogImage` (`data/site.json`) 를 자체 호스팅 이미지로 바꿀지 검토
- [ ] 푸터 사업자정보 실값 (`data/site.json` 주소·등록번호·메일·SNS). 이용약관·개인정보 처리방침 페이지는 아직 `#`

### 검색 노출 (코드 밖)

- [ ] Google Search Console에 sitemap 제출, 색인 요청
- [ ] 네이버 서치어드바이저 등록
- [ ] 구글 비즈니스 프로필, 네이버 스마트플레이스에 상호·전화·서울/경기/인천 출장·사이트 URL 맞추기
- [ ] 도메인 연결 후 Search Console에 새 속성 추가, `site:실제도메인` 으로 색인 확인

---

## 검색엔진 등록

코드 쪽 SEO는 이미 있습니다. 등록만 해서는 바로 안 뜨고, 색인까지 며칠에서 몇 주 걸릴 수 있습니다.

### 구글

1. 최신 코드가 GitHub Pages에 올라가 있는지 확인합니다.
2. [Google Search Console](https://search.google.com/search-console) 속성:  
   `https://www.cleanandfix.co.kr/`
3. **sitemap 제출** — `Sitemaps` 에 아래 주소를 넣습니다.

   `https://www.cleanandfix.co.kr/sitemap.xml`

4. **색인 요청** — URL 검사에서 아래를 넣고 “색인 생성 요청”을 합니다.
   - `https://www.cleanandfix.co.kr/`
   - `https://www.cleanandfix.co.kr/process`
   - `https://www.cleanandfix.co.kr/appliance`
   - `https://www.cleanandfix.co.kr/space`
5. 며칠 뒤 구글에서 `site:www.cleanandfix.co.kr` 로 검색해 색인을 확인합니다.

### 네이버

국내 청소 검색은 네이버 비중이 큽니다.

1. [네이버 서치어드바이저](https://searchadvisor.naver.com/)에 사이트를 등록합니다.
2. 소유 확인용 HTML 태그를 받으면 `index.html` 의 `NAVER_VERIFICATION_CODE` 를 **그 코드로 교체**합니다.
3. 사이트맵 주소는 구글과 같습니다.

   `https://www.cleanandfix.co.kr/sitemap.xml`

4. **네이버 스마트플레이스**에 업체를 만듭니다.  
   상호 `클린앤픽스`, 전화 `010-4590-8875`, 지역 **서울·경기·인천 출장**, 웹사이트 URL을 사이트와 **똑같이** 적습니다.

“내 근처 소파청소”에 뜨려면 웹사이트보다 **스마트플레이스**가 더 중요합니다.

### 구글 지도

[Google 비즈니스 프로필](https://www.google.com/business/)을 만듭니다.  
상호, 전화, 출장 지역, 웹사이트 URL을 사이트·스마트플레이스와 맞춥니다.

### 사이트에서 한 가지 정리

`index.html` 에 구글 확인 태그가 **두 개** 있습니다. 위에 있는 실제 코드는 두고, 아래 플레이스홀더는 지웁니다.

```html
<meta name="google-site-verification" content="GOOGLE_VERIFICATION_CODE" />
```

### 독립 도메인을 연결한 뒤

검색 등록은 **처음부터 다시** 합니다.

1. GitHub Pages에 커스텀 도메인 연결
2. `data/site.json` 의 `origin`, 각 HTML 의 `canonical` / `og:url`, `robots.txt`, `sitemap.xml`, `llms.txt` 주소를 새 도메인으로 변경
3. Search Console·네이버에 **새 속성**으로 사이트 추가
4. sitemap 다시 제출, 색인 다시 요청
5. 스마트플레이스·구글 비즈니스의 웹사이트 URL도 새 주소로 수정

GitHub Pages 하위 경로(`github.io/clean-n-fix`)보다 **자체 도메인이 검색에 유리**합니다.

### 기대치

- Search Console 등록 ≠ 검색 1페이지
- 웹사이트만으로는 “내 근처 청소업체”에 잘 안 뜹니다. **플레이스 + 전화 + 후기**가 같이 가야 합니다.
- 확인할 검색어 예: `클린앤픽스`, `서울 소파청소`, `인천 매트리스 청소`
