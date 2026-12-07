# 클린앤픽스 사이트 관리 안내

**`data` 폴더의 파일만** 고치면 페이지 내 표기된 요금, 후기, 질문, 연락처를 바꿀 수 있습니다.

> 요렇게 하는 이유: 유지보수도 편하고 한 파일에서 모든 걸 관리하면 복잡도가 높아지기 때문임니다.

---

## 어디에 무엇이 있나

| 하고 싶은 일 | 여는 파일 |
| --- | --- |
| 전화번호, 상호, 서비스 지역, 푸터 사업자정보 바꾸기 | `data/site.json` |
| 요금 상품 추가·수정·삭제 | `data/plans.json` |
| 자주 묻는 질문 추가·수정 | `data/faq.json` |
| 고객 후기 추가·수정 | `data/reviews.json` |
| 청소 8단계 문구·사진 바꾸기 | `data/steps.json` |
| 공정 단계 사진 파일 넣기 | `assets/` 폴더 |
| 견적 신청 모달 문구·입력칸 바꾸기 | `modal/quote-modal.html` |

---

## JSON 파일을 고칠 때 꼭 지킬 것

이 파일들은 컴퓨터가 읽는 형식입니다. 아래만 지키면 대부분 문제없습니다.

1. **큰따옴표 `"` 만 사용**합니다. 한글 문서의 `“ ”` 는 넣지 마세요.
2. 항목과 항목 사이에는 **쉼표 `,`** 가 필요합니다.
3. **마지막 항목 뒤에는 쉼표를 넣지 않습니다.**
4. 글 안에 큰따옴표가 필요하면 `\"` 가 아니라, 가능하면 `'` 나 「」 로 바꿔 주세요. 후기는 이미 화면에서 `"후기 내용"` 처럼 자동으로 따옴표가 붙습니다.
5. 고친 뒤 [jsonlint.com](https://jsonlint.com) 에 내용을 붙여 넣고 “Validate JSON”을 눌러 보시면 문법 오류를 바로 알 수 있습니다.

**올바른 예**

```json
[
  { "q": "첫 번째 질문", "a": "첫 번째 답변" },
  { "q": "두 번째 질문", "a": "두 번째 답변" }
]
```

**잘못된 예** (마지막에 쉼표가 있음)

```json
[
  { "q": "첫 번째 질문", "a": "첫 번째 답변" },
  { "q": "두 번째 질문", "a": "두 번째 답변" },
]
```

---

## 요금 바꾸기 (`data/plans.json`)

홈 요금 안내는 탭(매트리스, 직물 소파, 가죽 소파, 카펫, 에어컨, 계단)과 표로 그려집니다. **가격 숫자만** 바꾸면 화면과 견적 문구가 따라갑니다.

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
| `tabs` | 위쪽 품목 탭 목록. `id`, `label`, `basis`, `layout`, `columns`, `rows` |
| `layout` | `dual`(건식·습식), `single`(가격 하나), `groups`(계단처럼 층별) |
| `title` / `hint` | 규격 이름 / 작은 설명 |
| `popular` | `true` 이면 인기 표시 |
| `options` | 가격 버튼. `price` 는 **따옴표 없는 숫자** (`60000`) |
| `wet` | `true` 이면 파란색 강조 칸 |
| `original` | 할인 전 가격. 에어컨 탭에서만 사용 |
| `custom` | 표 아래 맞춤 견적 안내 |

행을 빼려면 해당 `{ ... }` 블록 전체를 지우면 됩니다. 앞뒤 쉼표가 어색하지 않은지 한 번 확인하세요.

---

## 자주 묻는 질문 추가하기 (`data/faq.json`)

```json
{
  "q": "가죽 소파도 가능한가요?",
  "a": "소재를 확인한 뒤 진행합니다. 사진과 함께 문의해 주세요."
}
```

- `q` : 질문
- `a` : 답변

사이트에서는 첫 번째 질문이 기본으로 열린 상태로 보입니다.

---

## 고객 후기 추가하기 (`data/reviews.json`)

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

- `quote` : 후기 본문. 앞뒤 큰따옴표는 사이트에서 자동으로 붙습니다.
- `author` : 이름·시술 항목
- `tag` : 카드 위 작은 라벨
- `stars` : 별점 개수. `5` 처럼 숫자만
- `imgSrc` / `imgAlt` : 후기 사진 경로와 대체 텍스트

---

## 청소 공정 문구·사진 바꾸기 (`data/steps.json`)

공정은 서비스마다 키가 다릅니다.

| 키 | 페이지 |
| --- | --- |
| `sofa` | `process.html` 소파·매트리스·카펫 |
| `appliance` | `appliance.html` 에어컨·세탁기 |
| `space` | `space.html` 상가 계단·유리창 |

8단계 각각은 아래와 같습니다.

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

1. 새 이미지를 `assets/sofa`, `assets/appliance`, `assets/space` 폴더에 넣습니다. 이름은 `step-01.png` ~ `step-08.png` 처럼 맞추는 것이 나중에 확인하기 좋습니다.
2. `iconSrc` 값이 실제 파일 경로와 같은지 확인합니다. 예: `"assets/sofa/step-01.png"`
3. 파일 이름에 공백이나 한글이 있으면 오류가 나기 쉽습니다. 되도록 영문·숫자·하이픈을 사용해 주세요.

---

## 견적 신청 창 문구 바꾸기 (`modal/quote-modal.html`)

메인과 공정 안내 페이지가 같은 견적 창을 씁니다. 제목, 안내 문구, 입력칸 이름은 이 HTML 파일만 고치면 됩니다. `id`(예: `quoteModal`, `quoteForm`)는 프로그램이 찾아 쓰는 이름이므로 지우지 마세요.

---

## 전화번호·지역·상호 바꾸기 (`data/site.json`)

```json
{
  "origin": "https://cleanandfix.github.io/clean-n-fix",
  "name": "클린앤픽스",
  "alternateName": "CLEAN & FIX",
  "phone": "010-4590-8875",
  "phoneSchema": "+82-10-4590-8875",
  "areaServed": ["서울특별시", "경기도", "인천광역시"],
  "areaLabel": "서울·경기·인천",
  "googleVerification": "XrOXJmOJkGerTyhE4SbT16BVe5wkN-o1KWM9F8lPONY",
  "ogImage": "https://i.ifh.cc/rtOktN.jpg",
  "copyrightYear": 2026,
  "address": "(주소)",
  "email": "(이메일)",
  "fax": "(팩스)",
  "ceo": "(성명)",
  "businessNumber": "000-00-00000",
  "businessCheckUrl": "#",
  "mailOrderNumber": "제0000-00-0000호",
  "hosting": "GitHub Pages",
  "privacyOfficer": "(성명)",
  "privacyOfficerEmail": "(이메일)",
  "sns": {
    "instagram": "#",
    "youtube": "#",
    "blog": "#",
    "channel": "#"
  }
}
```

| 항목 | 언제 고치나 |
| --- | --- |
| `phone` | 대표번호. 화면에 `010-4590-8875` 형태로 보입니다. |
| `phoneSchema` | 검색엔진용. 한국 번호는 `+82-` 뒤에 0을 뺀 나머지입니다. `010-4590-8875` → `+82-10-4590-8875` |
| `areaServed` | 검색용 지역. `["서울특별시", "경기도", "인천광역시"]` 처럼 배열 |
| `areaLabel` | 화면용 짧은 지역. 예: `서울·경기·인천` |
| `name` / `alternateName` | 한글 상호 / 영문 상호 |
| `copyrightYear` | 푸터 연도 |
| `origin` | 사이트 주소. **독립 도메인을 연결한 뒤에만** 바꿉니다. |
| `googleVerification` | 구글 서치 콘솔 코드. 함부로 지우지 마세요. |
| `ogImage` | 카카오·문자로 링크를 보낼 때 보이는 대표 이미지 |
| `address` | 푸터 본사 주소 |
| `email` / `fax` | 푸터 메일, 팩스 |
| `ceo` | 대표이사 성명 |
| `businessNumber` | 사업자등록번호 |
| `businessCheckUrl` | 공정위 사업자정보확인 링크. 번호에서 하이픈을 뺀 뒤 `https://www.ftc.go.kr/bizCommPop.do?wrkr_no=` 뒤에 붙입니다 |
| `mailOrderNumber` | 통신판매업 신고번호 |
| `hosting` | 호스팅 제공자 |
| `privacyOfficer` / `privacyOfficerEmail` | 개인정보 담당자 이름·메일 |
| `sns` | 푸터 오른쪽 아이콘 주소. 없으면 `"#"` 그대로 둡니다 |

`phone` 을 바꾸면 헤더 전화번호, 푸터 대표전화, 전화 버튼이 함께 바뀝니다.

지역을 바꾸면 `areaServed` 와 `areaLabel` 을 **둘 다** 맞추세요.  
메인 화면 큰 글씨(히어로, 페이지 제목)는 `index.html` / `process.html` 에 직접 적혀 있으므로, 거기 적힌 `서울·경기·인천` 문구도 같이 고치면 화면이 일치합니다.

---

## 독립 도메인을 연결했을 때

`data/site.json` 의 `origin` 만 바꾸면 검색용 주소의 대부분은 따라갑니다. 아래 파일의 주소도 **같은 도메인**으로 맞춰 주세요.

- `robots.txt` 의 Sitemap 줄
- `sitemap.xml` 의 `<loc>` 주소들
- `llms.txt` 의 웹사이트 주소
- `index.html`, `process.html` 안의 `canonical`, `og:url` (파일에 `TODO 도메인 구매시 변경할 곳` 표시가 있습니다)

예: `https://cleanandfix.github.io/clean-n-fix` → `https://www.실제도메인.co.kr`

---

## 저장한 뒤 사이트에 반영하려면

1. 파일을 저장합니다.
2. GitHub에 변경 내용을 올립니다. (Cursor/VS Code에서 커밋 후 Push, 또는 GitHub 웹에서 파일 업로드)
3. 1~2분 뒤 실제 사이트를 **새로고침**합니다. 안 보이면 주소창에서 새로고침하거나, 캐시를 날려보세용.

로컬에서 미리 보려면 파일을 더블클릭(`file://`)하면 데이터가 안 나올 수 있습니다. 반드시 웹 주소(GitHub Pages)로 확인하세요.

---

## 화면이 비어 있거나 예전 내용만 보일 때

1. JSON 문법 오류가 가장 흔합니다. [jsonlint.com](https://jsonlint.com) 으로 해당 파일을 검사하세요.
2. 쉼표, 큰따옴표, `{ }` `[ ]` 짝이 맞는지 보세요.
3. 사진 경로가 `assets/파일이름.png` 과 실제 파일 이름이 같은지 보세요.
4. GitHub에 올린 뒤 몇 분 기다렸는지, 브라우저를 새로고침했는지 확인하세요.

그래도 안 되면 `js` 폴더는 건드리지 말고, 고치기 전 파일로 되돌린 다음 한 항목씩 다시 수정하는 것이 안전합니다.

---

## 건드리지 않아도 되는 것

- `js/` — 화면을 그리는 프로그램
- `css/` — 색, 간격, 애니메이션
- `google903810274c283359.html` — 구글 검색 등록 확인 파일입니다. 삭제하면 안댑니다!!

검색에 더 잘 뜨게 하려면 구글 서치 콘솔·네이버 스마트플레이스에 상호, 전화, 지역을 이 사이트와 같게 적어 두는 것이 중요! 코드만으로는 “내 근처 청소업체”에 바로 오르지 않습니다.
