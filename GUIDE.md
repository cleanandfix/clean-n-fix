# 클린앤픽스 사이트 관리 안내

**`data` 폴더의 JSON만** 고치면 요금, 후기, 질문, 연락처, 공정 문구가 바뀝니다.  
HTML·JS 를 만질 필요는 없습니다.

검색엔진이 자바스크립트 없이 읽는 공정·FAQ·후기 문장도 HTML에 들어 있습니다. JSON을 고친 뒤 `node scripts/refresh-seo-snapshot.js` 를 한 번 실행하면 그 문장과 구조화 데이터도 같이 갱신됩니다.

개발·폴더 구조·검색엔진 등록은 [README.md](README.md) 를 보세요.

---

## 어디에 무엇이 있나

| 하고 싶은 일 | 여는 파일 |
| --- | --- |
| 전화번호, 상호, 서비스 지역, 푸터 사업자정보 | `data/site.json` |
| 요금 상품 추가·수정·삭제 | `data/plans.json` |
| 자주 묻는 질문 | `data/faq.json` |
| 고객 후기 | `data/reviews.json` |
| 청소 8단계 문구·아이콘 | `data/steps.json` |
| 공정·후기 사진 파일 넣기 | `assets/` |
| 견적 신청 창 문구·입력칸 | `modal/quote-modal.html` |

---

## JSON을 고칠 때 지킬 것

컴퓨터가 읽는 형식이라, 아래만 지키면 대부분 문제없습니다.

1. **큰따옴표 `"` 만** 사용합니다. 한글 문서의 `“ ”` 는 넣지 마세요.
2. 항목과 항목 사이에는 **쉼표 `,`** 가 필요합니다.
3. **마지막 항목 뒤에는 쉼표를 넣지 않습니다.**
4. 글 안에 큰따옴표가 필요하면 `'` 나 「」 로 바꿔 주세요. 후기는 화면에서 `"후기 내용"` 처럼 따옴표가 자동으로 붙습니다.
5. 고친 뒤 [jsonlint.com](https://jsonlint.com) 에 붙여 넣고 Validate 하면 문법 오류를 바로 알 수 있습니다.

올바른 예:

```json
[
  { "q": "첫 번째 질문", "a": "첫 번째 답변" },
  { "q": "두 번째 질문", "a": "두 번째 답변" }
]
```

잘못된 예 (마지막에 쉼표가 있음):

```json
[
  { "q": "첫 번째 질문", "a": "첫 번째 답변" },
  { "q": "두 번째 질문", "a": "두 번째 답변" },
]
```

---

## 전화번호·지역·상호 (`data/site.json`)

`phone` 을 바꾸면 헤더 전화번호, 푸터 대표전화, 우측 하단 전화 버튼이 함께 바뀝니다.

| 항목 | 언제 고치나 |
| --- | --- |
| `phone` | 화면에 보이는 대표번호. 예: `010-4590-8875` |
| `phoneSchema` | 검색엔진용. `010-4590-8875` → `+82-10-4590-8875` (앞의 0을 빼고 `+82-`) |
| `areaServed` | 검색용 지역. `["서울특별시", "경기도", "인천광역시"]` |
| `areaLabel` | 화면·검색 설명용 짧은 지역. 예: `서울·경기·인천` |
| `name` / `alternateName` | 한글 상호 / 영문 상호 |
| `copyrightYear` | 푸터 연도 |
| `origin` | 사이트 주소. **독립 도메인을 연결한 뒤에만** 바꿉니다. |
| `googleVerification` | 구글 서치 콘솔 코드. 지우지 마세요. |
| `ogImage` | 카카오·문자로 링크를 보낼 때 보이는 대표 이미지 |
| `address` / `email` / `fax` | 푸터 본사 주소, 메일, 팩스 |
| `ceo` | 대표이사 성명 |
| `businessNumber` | 사업자등록번호 |
| `businessCheckUrl` | 공정위 사업자정보확인 링크. 번호에서 하이픈을 뺀 뒤 `https://www.ftc.go.kr/bizCommPop.do?wrkr_no=` 뒤에 붙입니다 |
| `mailOrderNumber` | 통신판매업 신고번호 |
| `hosting` | 호스팅 제공자 |
| `privacyOfficer` / `privacyOfficerEmail` | 개인정보 담당자 |
| `sns` | 푸터 오른쪽 아이콘 주소. 없으면 `"#"` 그대로 둡니다 |

지역을 바꾸면 `areaServed` 와 `areaLabel` 을 **둘 다** 맞추세요.  
히어로·페이지 제목의 `서울·경기·인천` 문구는 `index.html`, `process.html`, `appliance.html`, `space.html` 에 직접 적혀 있으므로 거기도 같이 고치면 화면이 일치합니다.

---

## 요금 바꾸기 (`data/plans.json`)

홈 요금 안내는 **탭 7개**(매트리스, 직물 소파, 가죽 소파, 카펫·러그, 에어컨, 세탁기, 계단 청소)와 표로 그려집니다.  
**가격 숫자만** 바꿔도 화면과 견적 창 문구가 따라갑니다.

### 탭 공통

| 항목 | 의미 |
| --- | --- |
| `tabs` | 위쪽 품목 탭 목록 |
| `id` / `label` | 탭 식별자 / 탭에 보이는 이름 |
| `basis` | 표 위 안내 문구 (사이즈 기준 등) |
| `layout` | `dual`(건식·습식), `single`(가격 하나), `groups`(계단처럼 층별) |
| `columns` | 표 머리글 |
| `rows` | 규격 한 줄씩 |
| `groups` | 층별(계단) 또는 표 아래 상담 묶음(에어컨·세탁기 수리) |
| `addon` | 표 아래 별도 옵션 한 줄 |
| `note` | 해당 탭 하단 주의 문구 |
| `foot` | 요금판 맨 아래 공통 안내 (파일 최상단) |
| `custom` | 탭 아래 “맞춤 견적” 카드 |

### 한 줄(row) · 가격 칸(option)

```json
{
  "title": "3인용",
  "hint": "200cm 이하",
  "popular": true,
  "options": [
    { "label": "건식", "price": 60000 },
    { "label": "습식", "price": 100000, "wet": true }
  ]
}
```

| 항목 | 의미 |
| --- | --- |
| `title` / `hint` | 규격 이름 / 작은 설명 |
| `popular` | `true` 이면 “인기” 표시 |
| `options` | 가격 버튼 |
| `price` | **따옴표 없는 숫자** (`60000`) |
| `label` | 칸 위 작은 글씨 (건식, 주 1회 등) |
| `wet` | `true` 이면 파란색 강조 칸 |
| `from` | `true` 이면 금액 뒤에 `~` (에어컨·세탁기 기본가) |
| `consult` | `true` 이면 숫자 대신 “상담” |
| `plan` | 견적 창에 넣을 문구를 직접 지정. 없으면 자동 생성 |

행을 빼려면 해당 `{ ... }` 블록 전체를 지웁니다. 앞뒤 쉼표가 어색하지 않은지 한 번 확인하세요.

에어컨·세탁기의 “수리 / 공동구매” 칸은 `consult: true` 입니다. 가격이 없는 상담 항목을 넣을 때 이 값을 쓰세요.

---

## 자주 묻는 질문 (`data/faq.json`)

```json
{
  "q": "가죽 소파도 가능한가요?",
  "a": "소재를 확인한 뒤 진행합니다. 사진과 함께 문의해 주세요."
}
```

- `q` : 질문
- `a` : 답변

사이트에서는 **첫 번째 질문**이 기본으로 열린 상태로 보입니다. 검색용 FAQ 스키마도 이 파일을 그대로 씁니다.

---

## 고객 후기 (`data/reviews.json`)

```json
{
  "quote": "얼룩이 깔끔하게 지워져서 만족합니다.",
  "author": "최OO 고객님 · 패브릭 소파 케어",
  "tag": "소파청소",
  "stars": 5,
  "imgSrc": "assets/review/review-sofa.jpg",
  "imgAlt": "소파 케어 후기 사진"
}
```

| 항목 | 의미 |
| --- | --- |
| `quote` | 후기 본문. 앞뒤 큰따옴표는 사이트에서 자동으로 붙습니다 |
| `author` | 이름·시술 항목 |
| `tag` | 카드 위 작은 라벨 |
| `stars` | 별점. `5` 처럼 숫자만 |
| `imgSrc` / `imgAlt` | 후기 사진 경로와 대체 텍스트 |

새 사진은 `assets/review/` 에 넣고 `imgSrc` 를 그 경로로 맞추면 됩니다.

---

## 청소 공정 문구·사진 (`data/steps.json`)

| 키 | 페이지 |
| --- | --- |
| `sofa` | `process.html` 소파·매트리스·카펫 |
| `appliance` | `appliance.html` 에어컨·세탁기 |
| `space` | `space.html` 상가 계단·유리창 |

8단계 각각:

```json
{
  "step": "STEP 01",
  "title": "사진 상담 및 견적",
  "desc": "사진을 보내주시면 견적을 안내해 드립니다.",
  "equip": "상담 채널: 사진 확인 후 안내",
  "imgSrc": "",
  "iconSrc": "assets/sofa/step-01.png"
}
```

사진을 바꾸려면:

1. 새 이미지를 `assets/sofa`, `assets/appliance`, `assets/space` 에 넣습니다. 이름은 `step-01.png` ~ `step-08.png` 처럼 맞추는 것이 나중에 확인하기 좋습니다.
2. `iconSrc` 가 실제 파일 경로와 같은지 확인합니다. 예: `"assets/sofa/step-01.png"`
3. `imgSrc` 는 카드 큰 사진입니다. 지금은 비워 두었고, 넣으면 카드 위에 큰 이미지가 나옵니다.
4. 파일 이름에 공백이나 한글이 있으면 오류가 나기 쉽습니다. 영문·숫자·하이픈을 사용해 주세요.

---

## 견적 신청 창 (`modal/quote-modal.html`)

메인과 공정 안내 페이지가 **같은 견적 창**을 씁니다. 제목, 안내 문구, 입력칸 이름은 이 HTML만 고치면 됩니다.

`id`(`quoteModal`, `quoteForm`, `quotePlanInput` 등)는 프로그램이 찾아 쓰는 이름이므로 지우지 마세요.

---

## 독립 도메인을 연결했을 때

`data/site.json` 의 `origin` 만 바꿔도 검색용 주소의 대부분은 따라갑니다. 아래도 **같은 도메인**으로 맞춰 주세요.

- `robots.txt` 의 Sitemap 줄
- `sitemap.xml` 의 `<loc>` 주소들
- `llms.txt` 의 웹사이트 주소
- `index.html`, `process.html`, `appliance.html`, `space.html` 안의 `canonical`, `og:url`

예: `https://cleanandfix.github.io/clean-n-fix` → `https://www.실제도메인.co.kr`

---

## 저장한 뒤 사이트에 반영하려면

1. 파일을 저장합니다.
2. GitHub에 변경 내용을 올립니다. (Cursor/VS Code에서 커밋 후 Push, 또는 GitHub 웹에서 파일 업로드)
3. 1~2분 뒤 실제 사이트를 **새로고침**합니다. 안 보이면 강력 새로고침(Windows `Ctrl+F5`, Mac `Cmd+Shift+R`)을 해 보세요.

로컬에서 미리 보려면 파일을 더블클릭(`file://`)하면 데이터가 안 나올 수 있습니다.  
VS Code Live Server 로 열거나, GitHub Pages 주소로 확인하세요.

---

## 화면이 비어 있거나 예전 내용만 보일 때

1. JSON 문법 오류가 가장 흔합니다. [jsonlint.com](https://jsonlint.com) 으로 해당 파일을 검사하세요.
2. 쉼표, 큰따옴표, `{ }` `[ ]` 짝이 맞는지 보세요.
3. 사진 경로가 `assets/...` 와 실제 파일 이름이 같은지 보세요.
4. GitHub에 올린 뒤 몇 분 기다렸는지, 브라우저를 새로고침했는지 확인하세요.

그래도 안 되면 `js` 폴더는 건드리지 말고, 고치기 전 파일로 되돌린 다음 한 항목씩 다시 수정하는 것이 안전합니다.

---

## 건드리면 안되는 것
- `google903810274c283359.html` — 구글 검색 등록 확인 파일. **삭제하면 안 됩니다.**
