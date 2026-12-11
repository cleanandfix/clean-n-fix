/**
 * 로컬 미리보기용 데이터 사본 (index.html 을 더블클릭해 file:// 로 열 때만 사용).
 * 실제 사이트(서버)에서는 data/*.json, modal/quote-modal.html 을 그대로 읽으므로 이 파일은 쓰이지 않습니다.
 * 원본 파일을 고친 뒤 로컬에서 바로 확인하려면 이 파일도 같은 내용으로 갱신해야 합니다.
 */
window.CNF_FALLBACK_DATA = {
  "site": {
    "origin": "https://www.cleanandfix.co.kr",
    "name": "클린앤픽스",
    "alternateName": "CLEAN & FIX",
    "phone": "010-4590-8875",
    "phoneSchema": "+82-10-4590-8875",
    "areaServed": [
      "서울특별시",
      "경기도",
      "인천광역시"
    ],
    "areaLabel": "서울·경기·인천",
    "googleVerification": "XrOXJmOJkGerTyhE4SbT16BVe5wkN-o1KWM9F8lPONY",
    "ogImage": "https://i.ifh.cc/rtOktN.jpg",
    "copyrightYear": 2026,
    "address": "(주소)",
    "email": "cleanandfix@naver.com",
    "fax": "(팩스)",
    "ceo": "김주노",
    "businessNumber": "677-53-00975",
    "businessCheckUrl": "#",
    "mailOrderNumber": "제0000-00-0000호",
    "hosting": "GitHub Pages",
    "privacyOfficer": "김주노",
    "privacyOfficerEmail": "cleanandfix@naver.com",
    "sns": {
      "instagram": "#",
      "youtube": "#",
      "blog": "#",
      "channel": "#"
    }
  },
  "plans": {
    "foot": "* 표기 가격은 VAT 별도이며, 현장 상태에 따라 달라질 수 있습니다. 가격을 누르면 해당 항목으로 견적 문의가 시작됩니다.",
    "custom": {
      "tag": "CUSTOM",
      "title": "코너형 소파 / 가전 · 공간 패키지",
      "desc": "다인용·카우치형 소파, 에어컨·세탁기 분해 세척, 상가 계단·유리창 케어는 사진 확인 후 맞춤 견적으로 안내해 드립니다.",
      "plan": "코너형 소파 / 가전·공간 패키지 (맞춤 견적)"
    },
    "tabs": [
      {
        "id": "mattress",
        "label": "매트리스",
        "basis": "사이즈 기준",
        "layout": "dual",
        "columns": [
          "규격",
          "건식 케어",
          "습식 케어"
        ],
        "rows": [
          {
            "title": "싱글 · 슈퍼싱글",
            "hint": "1인 규격",
            "options": [
              {
                "label": "건식",
                "price": 60000
              },
              {
                "label": "습식",
                "price": 100000,
                "wet": true
              }
            ]
          },
          {
            "title": "더블 · 퀸",
            "hint": "2인 규격",
            "popular": true,
            "options": [
              {
                "label": "건식",
                "price": 70000
              },
              {
                "label": "습식",
                "price": 110000,
                "wet": true
              }
            ]
          },
          {
            "title": "킹",
            "hint": "대형 규격",
            "options": [
              {
                "label": "건식",
                "price": 80000
              },
              {
                "label": "습식",
                "price": 120000,
                "wet": true
              }
            ]
          },
          {
            "title": "라지킹",
            "hint": "특대형 규격",
            "options": [
              {
                "label": "건식",
                "price": 90000
              },
              {
                "label": "습식",
                "price": 130000,
                "wet": true
              }
            ]
          }
        ],
        "addon": {
          "label": "별도 옵션",
          "text": "토퍼 · 매트리스 커버 케어",
          "price": 20000,
          "plan": "매트리스 별도 옵션 · 토퍼·매트리스 커버 케어 (+20,000원)"
        }
      },
      {
        "id": "fabric",
        "label": "직물 소파",
        "basis": "가로 총 길이(팔걸이 포함) 기준",
        "layout": "dual",
        "columns": [
          "규격",
          "건식 케어",
          "습식 케어"
        ],
        "rows": [
          {
            "title": "1인용",
            "hint": "80cm 이하",
            "options": [
              {
                "label": "건식",
                "price": 20000
              },
              {
                "label": "습식",
                "price": 50000,
                "wet": true
              }
            ]
          },
          {
            "title": "2인용",
            "hint": "150cm 이하",
            "options": [
              {
                "label": "건식",
                "price": 40000
              },
              {
                "label": "습식",
                "price": 80000,
                "wet": true
              }
            ]
          },
          {
            "title": "3인용",
            "hint": "200cm 이하",
            "popular": true,
            "options": [
              {
                "label": "건식",
                "price": 60000
              },
              {
                "label": "습식",
                "price": 100000,
                "wet": true
              }
            ]
          },
          {
            "title": "4인용",
            "hint": "250cm 이하",
            "options": [
              {
                "label": "건식",
                "price": 80000
              },
              {
                "label": "습식",
                "price": 120000,
                "wet": true
              }
            ]
          },
          {
            "title": "5인용",
            "hint": "300cm 이하",
            "options": [
              {
                "label": "건식",
                "price": 100000
              },
              {
                "label": "습식",
                "price": 140000,
                "wet": true
              }
            ]
          },
          {
            "title": "6인용",
            "hint": "350cm 이하",
            "options": [
              {
                "label": "건식",
                "price": 110000
              },
              {
                "label": "습식",
                "price": 160000,
                "wet": true
              }
            ]
          }
        ]
      },
      {
        "id": "leather",
        "label": "가죽 소파",
        "basis": "가로 총 길이(팔걸이 포함) 기준 · 가죽 전용 클리닝 단일 옵션",
        "layout": "single",
        "columns": [
          "규격",
          "가죽 클리닝"
        ],
        "rows": [
          {
            "title": "1인용",
            "hint": "80cm 이하",
            "options": [
              {
                "label": "가죽 클리닝",
                "price": 60000,
                "wet": true
              }
            ]
          },
          {
            "title": "2인용",
            "hint": "150cm 이하",
            "options": [
              {
                "label": "가죽 클리닝",
                "price": 90000,
                "wet": true
              }
            ]
          },
          {
            "title": "3인용",
            "hint": "200cm 이하",
            "popular": true,
            "options": [
              {
                "label": "가죽 클리닝",
                "price": 110000,
                "wet": true
              }
            ]
          },
          {
            "title": "4인용",
            "hint": "250cm 이하",
            "options": [
              {
                "label": "가죽 클리닝",
                "price": 130000,
                "wet": true
              }
            ]
          },
          {
            "title": "5인용",
            "hint": "300cm 이하",
            "options": [
              {
                "label": "가죽 클리닝",
                "price": 150000,
                "wet": true
              }
            ]
          },
          {
            "title": "6인용",
            "hint": "350cm 이하",
            "options": [
              {
                "label": "가죽 클리닝",
                "price": 170000,
                "wet": true
              }
            ]
          }
        ]
      },
      {
        "id": "carpet",
        "label": "카펫 · 러그",
        "basis": "긴 변(가로) 길이 기준 · 모르시면 현장에서 확인 후 안내",
        "layout": "dual",
        "columns": [
          "규격",
          "건식 케어",
          "습식 케어"
        ],
        "rows": [
          {
            "title": "1M 이하",
            "hint": "긴 변 100cm 이하",
            "options": [
              {
                "label": "건식",
                "price": 40000
              },
              {
                "label": "습식",
                "price": 60000,
                "wet": true
              }
            ]
          },
          {
            "title": "2M 이하",
            "hint": "긴 변 200cm 이하",
            "popular": true,
            "options": [
              {
                "label": "건식",
                "price": 60000
              },
              {
                "label": "습식",
                "price": 100000,
                "wet": true
              }
            ]
          },
          {
            "title": "3M 이하",
            "hint": "긴 변 300cm 이하",
            "options": [
              {
                "label": "건식",
                "price": 80000
              },
              {
                "label": "습식",
                "price": 120000,
                "wet": true
              }
            ]
          },
          {
            "title": "4M 이하",
            "hint": "긴 변 400cm 이하",
            "options": [
              {
                "label": "건식",
                "price": 100000
              },
              {
                "label": "습식",
                "price": 140000,
                "wet": true
              }
            ]
          },
          {
            "title": "5M 이하",
            "hint": "긴 변 500cm 이하",
            "options": [
              {
                "label": "건식",
                "price": 120000
              },
              {
                "label": "습식",
                "price": 160000,
                "wet": true
              }
            ]
          }
        ]
      },
      {
        "id": "aircon",
        "label": "에어컨",
        "basis": "에어컨 분해청소 · 완전 분해 · 친환경 약품 고압세척 · 피톤치드 살균 포함",
        "layout": "single",
        "columns": [
          "종류",
          "기본가"
        ],
        "rows": [
          {
            "title": "벽걸이 에어컨",
            "options": [
              {
                "price": 80000,
                "from": true,
                "wet": true,
                "plan": "에어컨 벽걸이 에어컨 분해청소 (80,000원~)"
              }
            ]
          },
          {
            "title": "스탠드 에어컨",
            "options": [
              {
                "price": 120000,
                "from": true,
                "wet": true,
                "plan": "에어컨 스탠드 에어컨 분해청소 (120,000원~)"
              }
            ]
          },
          {
            "title": "2in1 에어컨",
            "options": [
              {
                "price": 160000,
                "from": true,
                "wet": true,
                "plan": "에어컨 2in1 에어컨 분해청소 (160,000원~)"
              }
            ]
          },
          {
            "title": "시스템 1way",
            "options": [
              {
                "price": 100000,
                "from": true,
                "wet": true,
                "plan": "에어컨 시스템 1way 분해청소 (100,000원~)"
              }
            ]
          },
          {
            "title": "시스템 2way",
            "options": [
              {
                "price": 120000,
                "from": true,
                "wet": true,
                "plan": "에어컨 시스템 2way 분해청소 (120,000원~)"
              }
            ]
          },
          {
            "title": "시스템 4way",
            "options": [
              {
                "price": 140000,
                "from": true,
                "wet": true,
                "plan": "에어컨 시스템 4way 분해청소 (140,000원~)"
              }
            ]
          },
          {
            "title": "영업용 대형 스탠드",
            "options": [
              {
                "consult": true,
                "wet": true,
                "plan": "에어컨 영업용 대형 스탠드 (상담)"
              }
            ]
          }
        ],
        "groups": [
          {
            "title": "에어컨 냉매(가스) 충전 · 수리",
            "note": "제품 상태와 작업 내용에 따라 금액이 달라져요",
            "className": "price-consult-group",
            "rows": [
              {
                "title": "에어컨 냉매(가스) 충전",
                "options": [
                  {
                    "consult": true,
                    "wet": true,
                    "plan": "에어컨 냉매(가스) 충전 (상담)"
                  }
                ]
              },
              {
                "title": "에어컨 수리",
                "options": [
                  {
                    "consult": true,
                    "wet": true,
                    "plan": "에어컨 수리 (상담)"
                  }
                ]
              },
              {
                "title": "에어컨 청소 공동구매 할인",
                "options": [
                  {
                    "consult": true,
                    "wet": true,
                    "plan": "에어컨 청소 공동구매 할인 (상담)"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "washer",
        "label": "세탁기",
        "basis": "세탁기 분해청소 · 통 안쪽 물때와 곰팡이까지, 간편 세척과는 다른 완전 분해",
        "layout": "single",
        "columns": [
          "종류",
          "기본가"
        ],
        "rows": [
          {
            "title": "통돌이 세탁기",
            "options": [
              {
                "price": 80000,
                "from": true,
                "wet": true,
                "plan": "세탁기 통돌이 세탁기 분해청소 (80,000원~)"
              }
            ]
          },
          {
            "title": "드럼 세탁기",
            "options": [
              {
                "price": 120000,
                "from": true,
                "wet": true,
                "plan": "세탁기 드럼 세탁기 분해청소 (120,000원~)"
              }
            ]
          },
          {
            "title": "건조기",
            "options": [
              {
                "price": 150000,
                "from": true,
                "wet": true,
                "plan": "세탁기 건조기 분해청소 (150,000원~)"
              }
            ]
          },
          {
            "title": "드럼 세탁기 2단",
            "options": [
              {
                "price": 200000,
                "from": true,
                "wet": true,
                "plan": "세탁기 드럼 세탁기 2단 분해청소 (200,000원~)"
              }
            ]
          },
          {
            "title": "드럼 세탁기 + 건조기 2단",
            "options": [
              {
                "price": 250000,
                "from": true,
                "wet": true,
                "plan": "세탁기 드럼 세탁기 + 건조기 2단 분해청소 (250,000원~)"
              }
            ]
          }
        ],
        "groups": [
          {
            "title": "세탁기 수리",
            "note": "제품 상태와 작업 내용에 따라 금액이 달라져요",
            "className": "price-consult-group",
            "rows": [
              {
                "title": "세탁기 수리",
                "options": [
                  {
                    "consult": true,
                    "wet": true,
                    "plan": "세탁기 수리 (상담)"
                  }
                ]
              },
              {
                "title": "세탁기 청소 공동구매 할인",
                "options": [
                  {
                    "consult": true,
                    "wet": true,
                    "plan": "세탁기 청소 공동구매 할인 (상담)"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "stairs",
        "label": "계단 청소",
        "basis": "건물 층수 · 방문 횟수 기준 정기 계단 청소",
        "layout": "groups",
        "columns": [
          "종목",
          "주 1회",
          "주 2회",
          "주 3회"
        ],
        "groups": [
          {
            "title": "3층 계단 청소",
            "rows": [
              {
                "title": "상가계단",
                "options": [
                  {
                    "label": "주 1회",
                    "price": 80000
                  },
                  {
                    "label": "주 2회",
                    "price": 160000
                  },
                  {
                    "label": "주 3회",
                    "price": 220000,
                    "wet": true
                  }
                ]
              },
              {
                "title": "빌라계단",
                "options": [
                  {
                    "label": "주 1회",
                    "price": 70000
                  },
                  {
                    "label": "주 2회",
                    "price": 140000
                  },
                  {
                    "label": "주 3회",
                    "price": 200000,
                    "wet": true
                  }
                ]
              },
              {
                "title": "원룸계단",
                "options": [
                  {
                    "label": "주 1회",
                    "price": 70000
                  },
                  {
                    "label": "주 2회",
                    "price": 140000
                  },
                  {
                    "label": "주 3회",
                    "price": 200000,
                    "wet": true
                  }
                ]
              }
            ]
          },
          {
            "title": "4층 계단 청소",
            "rows": [
              {
                "title": "상가계단",
                "options": [
                  {
                    "label": "주 1회",
                    "price": 90000
                  },
                  {
                    "label": "주 2회",
                    "price": 180000
                  },
                  {
                    "label": "주 3회",
                    "price": 270000,
                    "wet": true
                  }
                ]
              },
              {
                "title": "빌라계단",
                "options": [
                  {
                    "label": "주 1회",
                    "price": 80000
                  },
                  {
                    "label": "주 2회",
                    "price": 160000
                  },
                  {
                    "label": "주 3회",
                    "price": 220000,
                    "wet": true
                  }
                ]
              },
              {
                "title": "원룸계단",
                "options": [
                  {
                    "label": "주 1회",
                    "price": 80000
                  },
                  {
                    "label": "주 2회",
                    "price": 160000
                  },
                  {
                    "label": "주 3회",
                    "price": 220000,
                    "wet": true
                  }
                ]
              }
            ]
          },
          {
            "title": "5층 계단 청소",
            "rows": [
              {
                "title": "상가계단",
                "options": [
                  {
                    "label": "주 1회",
                    "price": 100000
                  },
                  {
                    "label": "주 2회",
                    "price": 200000
                  },
                  {
                    "label": "주 3회",
                    "price": 280000,
                    "wet": true
                  }
                ]
              },
              {
                "title": "빌라계단",
                "options": [
                  {
                    "label": "주 1회",
                    "price": 90000
                  },
                  {
                    "label": "주 2회",
                    "price": 180000
                  },
                  {
                    "label": "주 3회",
                    "price": 250000,
                    "wet": true
                  }
                ]
              },
              {
                "title": "원룸계단",
                "options": [
                  {
                    "label": "주 1회",
                    "price": 90000
                  },
                  {
                    "label": "주 2회",
                    "price": 180000
                  },
                  {
                    "label": "주 3회",
                    "price": 250000,
                    "wet": true
                  }
                ]
              }
            ]
          }
        ],
        "addon": {
          "label": "추가 옵션",
          "text": "E/V(엘리베이터) +10,000원 · 복도 연장 +10,000원"
        },
        "note": "※ 건물·계단·복도 크기 및 현장 상태에 따라 견적이 달라질 수 있습니다."
      }
    ]
  },
  "faq": [
    {
      "q": "사진 상담은 어떻게 신청하나요?",
      "a": "소파·에어컨은 전체 모습과 오염·모델 라벨 사진을, 계단청소는 건물 층수와 계단 사진을 2~4장 정도 보내주시면 현장에 맞춰 투명한 견적을 안내해 드립니다."
    },
    {
      "q": "청소 소요 시간은 얼마나 걸리나요?",
      "a": "품목과 오염도, 건물 규모에 따라 다르지만 소파·매트리스는 1점 기준 약 1시간~1시간 30분 내외가 소요되며, 에어컨 분해 세척과 계단청소도 현장 여건에 맞춰 안내해 드립니다."
    },
    {
      "q": "습식 세척 후 건조는 얼마나 걸리나요?",
      "a": "오염수를 즉시 흡입하는 방식을 사용하며, 실내 환기나 에어컨·제습기를 가동하시면 보통 수 시간 내로 쾌적하게 사용하실 수 있습니다."
    },
    {
      "q": "에어컨 청소 범위와 가능 기종이 궁금해요.",
      "a": "필터·커버뿐 아니라 송풍팬과 드레인판까지 완전 분해해 열교환기를 고압 세척하며, 벽걸이·스탠드·2in1·천정형(1WAY·4WAY)·업소용 기종까지 모두 진행합니다."
    },
    {
      "q": "계단청소는 정기 관리와 1회 청소 모두 되나요?",
      "a": "빌라·원룸·상가의 주 1~3회 정기 관리와 1회 대청소 모두 가능하며, 통행 시간 조율과 미끄럼 주의 표지·물기 제거까지 안전하게 진행합니다."
    }
  ],
  "reviews": [
    {
      "quote": "빨래에서 자꾸 쉰내가 나고 고무패킹에 검은 곰팡이가 보여서 맡겼어요. 통을 분해해서 보여주시는데 안쪽에 낀 찌든 때를 보고 깜짝 놀랐네요. 세척 후에는 통 안쪽이 반짝반짝하고 빨래 냄새도 싹 사라졌습니다. 1년에 한 번씩은 꼭 맡기려고요.",
      "author": "정O화 고객님 · 드럼세탁기 분해 세척",
      "tag": "세탁기 내부청소",
      "stars": 5,
      "imgSrc": "assets/review/review-washer.jpg",
      "imgAlt": "분해 세척 후 깨끗해진 드럼세탁기 내부 통"
    },
    {
      "quote": "밝은 색 패브릭 소파라 손때랑 팔걸이 얼룩이 늘 신경 쓰였어요. 전문 장비를 여러 대 챙겨 오셔서 흡입, 스팀, 습식 세척까지 단계별로 꼼꼼하게 해주셨고요. 작업이 끝나니 처음 샀을 때 색이 돌아온 것 같아요. 건조도 생각보다 빨라서 그날 저녁부터 바로 앉았습니다.",
      "author": "최O영 고객님 · 3인 패브릭 소파 케어",
      "tag": "소파청소",
      "stars": 5,
      "imgSrc": "assets/review/review-sofa.jpg",
      "imgAlt": "소파 클리닝을 위해 준비된 습식 청소기, 물필터 청소기, 스팀 청소기 장비"
    },
    {
      "quote": "비염이 있어서 아침마다 재채기를 달고 살았는데, 매트리스 청소를 받고 나서 확실히 덜해졌어요. 노즐로 오염물을 빨아들일 때 나오는 물 색을 보니 그동안 어디서 잤나 싶더라고요. 작업 과정도 하나하나 설명해 주셔서 믿고 맡길 수 있었습니다.",
      "author": "김O원 고객님 · 퀸 매트리스 딥클리닝",
      "tag": "매트리스 청소",
      "stars": 5,
      "imgSrc": "assets/review/review-mattress.jpg",
      "imgAlt": "습식 노즐로 침대 매트리스 표면을 세척하는 모습"
    }
  ],
  "steps": {
    "sofa": [
      {
        "step": "STEP 01",
        "title": "사진 상담 및 견적",
        "desc": "카카오톡이나 문자로 가구·매트리스 사진을 보내주시면 소재와 오염 상태를 정확히 확인하여 투명한 견적을 안내해 드립니다.",
        "equip": "상담 채널: 사진 확인 후 안내",
        "imgSrc": "",
        "iconSrc": "assets/sofa/step-01.png"
      },
      {
        "step": "STEP 02",
        "title": "사전 점검 및 보양 작업",
        "desc": "원단 및 가죽 상태를 꼼꼼히 체크한 뒤, 주변 공간과 바닥 오염을 방지하기 위한 보양 작업을 철저히 진행합니다.",
        "equip": "작업 기준: 원단 진단 및 바닥 보양",
        "imgSrc": "",
        "iconSrc": "assets/sofa/step-02.png"
      },
      {
        "step": "STEP 03",
        "title": "델핀 건식 딥클렌징 (고속 진동 태핑)",
        "desc": "분당 수만 회의 강력한 고속 진동(태핑) 시스템으로 매트리스와 소파 깊은 층에 박혀 있는 미세먼지, 각질, 집진드기 및 틈새 이물질을 완벽하게 털어내며 1차로 흡입합니다.",
        "equip": "사용 장비: 델핀 드라이 건식 진공청소기",
        "imgSrc": "",
        "iconSrc": "assets/sofa/step-03.png"
      },
      {
        "step": "STEP 04",
        "title": "카처 SC3 고온 스팀 살균",
        "desc": "고온·고압 스팀을 구석구석 분사하여 섬유 속 유해 세균을 99.9% 열살균하고, 찌든 때와 불쾌한 냄새 인자를 부드럽게 이완시킵니다.",
        "equip": "사용 장비: 카처 SC3 고온 스팀기",
        "imgSrc": "",
        "iconSrc": "assets/sofa/step-04.png"
      },
      {
        "step": "STEP 05",
        "title": "맞춤형 얼룩 전처리 (키즈 & 패밀리 안심 케어)",
        "desc": "면역력이 민감한 아이와 반려견이 안심하고 사용할 수 있도록, 인체와 반려동물에게 유해한 독한 화학 성분은 배제하고 안전한 성분만을 선별합니다. 커피, 음식물, 소변 등 오염 성분과 원단 특성에 맞춘 전문 전처리 용액으로 원단 손상 없이 안전하게 얼룩을 분해합니다.",
        "equip": "케어 기준: 키즈 & 패밀리 안심 전처리",
        "imgSrc": "",
        "iconSrc": "assets/sofa/step-05.png"
      },
      {
        "step": "STEP 06",
        "title": "카처 습식 익스트렉션 세척",
        "desc": "묵은 때를 불려낸 뒤, 강력한 고압 분사와 즉시 흡입 시스템으로 오염수와 구정물을 남김없이 뽑아냅니다.",
        "equip": "사용 장비: 카처 Puzzi 10/1 습식 청소기",
        "imgSrc": "",
        "iconSrc": "assets/sofa/step-06.png"
      },
      {
        "step": "STEP 07",
        "title": "툴앤툴 피톤치드 연무 케어",
        "desc": "미세 입자 연무 케어를 통해 실내 공간과 패브릭 전체에 강력한 항균 및 탈취 효과를 고르게 입혀줍니다.",
        "equip": "사용 장비: 툴앤툴 피톤치드 연무기",
        "imgSrc": "",
        "iconSrc": "assets/sofa/step-07.png"
      },
      {
        "step": "STEP 08",
        "title": "아로마케어(우드호텔향)",
        "desc": "고급스러운 '우드호텔향'으로 산뜻하고 쾌적한 공기 케어를 마무리하고, 최종 결과를 고객님과 함께 확인한 후 서비스를 마칩니다.",
        "equip": "사용 재료: 우드호텔향 아로마오일",
        "imgSrc": "",
        "iconSrc": "assets/sofa/step-08.png"
      }
    ],
    "appliance": [
      {
        "step": "STEP 01",
        "title": "사진·증상 상담 및 견적",
        "desc": "제품 사진과 모델명, 냄새·소음·누수·에러코드 등 증상을 알려주시면 청소로 해결 가능한지, 수리가 필요한지 먼저 판단해 견적을 안내해 드립니다.",
        "equip": "상담 채널: 사진·모델명 확인 후 안내",
        "imgSrc": "",
        "iconSrc": "assets/appliance/step-01.png"
      },
      {
        "step": "STEP 02",
        "title": "작동 점검 및 사전 진단",
        "desc": "작업 전 냉방·배수·탈수·소음 상태를 직접 작동해 확인하고, 기존 고장 여부를 고객님과 함께 체크합니다.",
        "equip": "작업 기준: 작동 상태 사전 확인",
        "imgSrc": "",
        "iconSrc": "assets/appliance/step-02.png"
      },
      {
        "step": "STEP 03",
        "title": "전원 차단 및 보양 작업",
        "desc": "안전을 위해 전원을 차단하고, 세척수가 튀지 않도록 벽면·바닥·주변 가구를 꼼꼼하게 보양합니다.",
        "equip": "작업 기준: 전원 차단 및 주변 보양",
        "imgSrc": "",
        "iconSrc": "assets/appliance/step-03.png"
      },
      {
        "step": "STEP 04",
        "title": "부품 분해",
        "desc": "에어컨은 필터·커버·송풍팬·드레인판을, 세탁기는 세탁조와 내부 부품을 분리해 눈에 보이지 않는 곳까지 세척할 수 있도록 준비합니다.",
        "equip": "작업 기준: 제품별 분해 매뉴얼 준수",
        "imgSrc": "",
        "iconSrc": "assets/appliance/step-04.png"
      },
      {
        "step": "STEP 05",
        "title": "고압 세척",
        "desc": "열교환기, 송풍팬, 세탁조 안쪽에 쌓인 곰팡이와 물때, 찌든 때를 고압 세척으로 깨끗하게 씻어냅니다.",
        "equip": "케어 기준: 부위별 맞춤 세척",
        "imgSrc": "",
        "iconSrc": "assets/appliance/step-05.png"
      },
      {
        "step": "STEP 06",
        "title": "살균 및 건조",
        "desc": "세척을 마친 부품을 살균하고 충분히 건조해 곰팡이와 냄새가 다시 생기지 않도록 관리합니다.",
        "equip": "케어 기준: 살균 후 완전 건조",
        "imgSrc": "",
        "iconSrc": "assets/appliance/step-06.png"
      },
      {
        "step": "STEP 07",
        "title": "부품 점검 및 수리",
        "desc": "분해한 김에 배수·센서·소모품 상태를 점검하고, 수리나 교체가 필요한 경우 비용을 먼저 안내해 고객님 동의 후 진행합니다.",
        "equip": "작업 기준: 사전 안내 후 수리 진행",
        "imgSrc": "",
        "iconSrc": "assets/appliance/step-07.png"
      },
      {
        "step": "STEP 08",
        "title": "재조립 및 시운전",
        "desc": "부품을 재조립한 뒤 실제로 작동해 냉방·배수·탈수가 정상인지 확인하고, 결과를 고객님과 함께 확인한 후 마무리합니다.",
        "equip": "작업 기준: 시운전 후 결과 확인",
        "imgSrc": "",
        "iconSrc": "assets/appliance/step-08.png"
      }
    ],
    "space": [
      {
        "step": "STEP 01",
        "title": "현장 확인 및 견적",
        "desc": "건물 층수, 계단 소재, 유리창 면적과 오염 상태를 사진 또는 현장 방문으로 확인하고, 정기·비정기 관리에 맞춰 견적을 안내해 드립니다.",
        "equip": "상담 채널: 사진 확인 또는 현장 방문",
        "imgSrc": "",
        "iconSrc": "assets/space/step-01.png"
      },
      {
        "step": "STEP 02",
        "title": "일정 조율 및 안전 준비",
        "desc": "입주 상가와 이용객 통행에 불편이 없도록 작업 시간을 조율하고, 작업 구역에 안내 표지를 설치해 미끄럼 사고를 예방합니다.",
        "equip": "작업 기준: 통행 동선 확보 및 안내 표지",
        "imgSrc": "",
        "iconSrc": "assets/space/step-02.png"
      },
      {
        "step": "STEP 03",
        "title": "건식 먼지 제거",
        "desc": "계단 모서리, 난간 하부, 구석에 쌓인 먼지와 이물질을 먼저 쓸고 흡입해 습식 세정 시 얼룩이 번지지 않도록 합니다.",
        "equip": "작업 기준: 건식 먼지 선제거",
        "imgSrc": "",
        "iconSrc": "assets/space/step-03.png"
      },
      {
        "step": "STEP 04",
        "title": "바닥·계단 세정",
        "desc": "타일, 석재, 논슬립 등 바닥 소재에 맞는 세제를 사용해 발자국 자국과 찌든 때를 손상 없이 제거합니다.",
        "equip": "케어 기준: 소재별 맞춤 세제",
        "imgSrc": "",
        "iconSrc": "assets/space/step-04.png"
      },
      {
        "step": "STEP 05",
        "title": "난간·손잡이·창틀 닦기",
        "desc": "손이 자주 닿는 난간과 손잡이, 먼지가 쌓이기 쉬운 창틀과 몰딩을 꼼꼼하게 닦아냅니다.",
        "equip": "케어 기준: 손 닿는 곳 집중 관리",
        "imgSrc": "",
        "iconSrc": "assets/space/step-05.png"
      },
      {
        "step": "STEP 06",
        "title": "유리창 세정",
        "desc": "유리 전용 세정제로 물때와 손자국을 불린 뒤, 스퀴지로 얼룩 없이 마무리해 맑은 시야를 되찾아 드립니다.",
        "equip": "작업 기준: 세정 후 스퀴지 마감",
        "imgSrc": "",
        "iconSrc": "assets/space/step-06.png"
      },
      {
        "step": "STEP 07",
        "title": "물기 제거 및 마무리 점검",
        "desc": "바닥에 남은 물기를 완전히 제거해 미끄럼을 방지하고, 놓친 부분이 없는지 층별로 다시 확인합니다.",
        "equip": "작업 기준: 층별 최종 점검",
        "imgSrc": "",
        "iconSrc": "assets/space/step-07.png"
      },
      {
        "step": "STEP 08",
        "title": "결과 확인 및 관리 안내",
        "desc": "작업 결과를 고객님과 함께 확인하고, 정기 관리를 원하시면 공간 상태에 맞는 관리 주기를 안내해 드립니다.",
        "equip": "작업 기준: 결과 확인 및 주기 안내",
        "imgSrc": "",
        "iconSrc": "assets/space/step-08.png"
      }
    ]
  },
  "quoteModalHtml": "<div class=\"modal-backdrop\" id=\"quoteModal\" aria-hidden=\"true\">\n  <div class=\"modal-box\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"quoteModalTitle\">\n    <div class=\"modal-header\">\n      <h3 id=\"quoteModalTitle\">무료 견적 신청</h3>\n      <button type=\"button\" class=\"modal-close\" id=\"closeQuoteModal\" aria-label=\"닫기\">×</button>\n    </div>\n    <form id=\"quoteForm\" class=\"quote-form\">\n      <label>\n        선택 항목\n        <input type=\"text\" name=\"plan\" id=\"quotePlanInput\" placeholder=\"예: 3~4인용 소파 / 퀸 매트리스\" />\n      </label>\n      <label>\n        성함\n        <input type=\"text\" name=\"name\" required placeholder=\"성함을 입력해 주세요\" />\n      </label>\n      <label>\n        연락처\n        <input type=\"tel\" name=\"phone\" required placeholder=\"010-0000-0000\" />\n      </label>\n      <label>\n        문의 내용 (품목, 크기, 오염 상태 등)\n        <textarea name=\"message\" rows=\"4\" placeholder=\"소재나 얼룩 위치 등을 편하게 적어주세요.\"></textarea>\n      </label>\n      <label class=\"consent-box\">\n        <input type=\"checkbox\" name=\"privacyConsent\" required />\n        <span>(필수) 견적 상담을 위해 성함·연락처·문의 내용을 수집하며, 상담 완료 후 1년간 보관 후 파기합니다. 동의를 거부할 수 있으나 이 경우 견적 신청이 어렵습니다. <a href=\"privacy.html\" target=\"_blank\" rel=\"noopener\">개인정보 처리방침 보기</a></span>\n      </label>\n      <button type=\"submit\" class=\"btn-primary full-width\">견적 요청 보내기</button>\n    </form>\n  </div>\n</div>\n"
};
