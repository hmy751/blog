# context

이 폴더는 블로그라는 도메인의 맥락, 기준, 결정만 담는다. 블로그가 누구에게 무엇을 위해 쓰이는지, 좋은 글을 무엇으로 가르는지, 지금 무엇이 발행돼 있는지, 그 기준들을 왜 그렇게 정했는지가 여기에 있다. 다음 작업이 이것을 다시 추론하지 않게 하려는 것이다.

이 폴더를 어떻게 읽고, 구성하고, 고치는지 같은 운영 규약은 [guides/CONTEXT.md](../guides/CONTEXT.md)가 맡는다. 진행 중인 일의 목표와 상태는 [`_threads/`](../_threads/README.md)가, 원고와 발행 글은 `content/`가, 사이트 구현은 `site/`가 소유한다. 다른 지침에서 "Project 본문"이라고 하면 이 폴더의 `common/`·`current/`·`guidance/`에 있는 본문을 뜻한다.

## 읽는 경로

지금 할 일에 맞는 것만 연다. 모두 읽는 필독 묶음이 아니다.

| 알고 싶은 것 | 여는 문서 |
| --- | --- |
| **좋은 글인지 무엇으로 가르고, 규칙끼리 부딪치면 무엇을 고르나** | [글의 바닥선과 최상위 기준](common/north-star.md) |
| 누구에게 무엇을 위해 쓰는 블로그이고, 무엇을 다루며, 누가 무엇을 정하나 | [블로그의 목적·독자·공개 원칙](common/blog.md) |
| 코드, 로그, 회사 경험, 메모를 공개 글로 바꿀 때 무엇을 드러내지 않나 | [원천을 공개 글로 바꾸는 경계](common/public-boundary.md) |
| 무엇이 발행됐고 어떤 원고가 멈춰 있나 | [현재 발행 현황](current/publishing.md) |
| 원고의 말투, 시각 자료, 발행은 무엇을 따르나 | [guidance 안내](guidance/INDEX.md)에서 할 일에 맞는 것 하나 |
| 지금 기준은 왜 이렇게 정해졌나 | 기준 곁의 `_background/README.md`, 여러 기준이나 skill·agent에 걸쳤으면 [decisions 안내](decisions/README.md) |

글을 인터뷰·설계·초고·편집하는 절차와 AI 티를 막는 임시 가드레일은 [blog-write](../.agents/skills/blog-write/SKILL.md), 다 쓴 원고의 진단은 [blog-eval](../.agents/skills/blog-eval/SKILL.md), 사이트의 계약은 `site/docs/`에서 찾는다.

## 물리 구조

```text
context/
├── README.md               # 이 폴더의 정체성과 읽는 경로
├── common/                 # 블로그 전체에 걸리는 기준
│   ├── north-star.md       #   글의 바닥선, 최상위 기준, 충돌 판정 원칙
│   ├── blog.md             #   목적·독자·영역·결정권
│   ├── public-boundary.md  #   공개하지 않을 것과 바꿔 쓰는 방법
│   └── _background/        #   north-star/, blog/, public-boundary/의 형성 자료
├── current/
│   └── publishing.md       # 발행 묶음과 멈춘 원고
├── guidance/               # 원고에 계속 적용되는 하위 기준
│   ├── INDEX.md
│   ├── voice.md            #   말투와 지킬 문장
│   ├── visuals.md          #   시각 자료
│   ├── publish.md          #   발행 확인
│   └── _background/        #   세 기준의 형성 자료
└── decisions/              # 여러 기준·skill·agent·구조에 걸친 결정의 이유
    ├── README.md
    ├── YYYY-MM-DD-*.md     #   지금도 유효한 결정
    └── superseded/         #   뒤의 결정으로 대체된 기록
```

## 층마다 맡는 것

- **`common/`:** 글 하나나 한 단계가 아니라 블로그 전체에 걸리는 뜻이다. `north-star.md`가 원고를 가르는 가장 위의 기준이고, 공개 경계는 원천 수집·작업 기록·사이트까지 걸리므로 여기에 둔다.
- **`current/`:** 바뀔 때마다 교체되는 지금의 사실이다. 글 목록 자체는 `content/posts/`가 정본이다.
- **`guidance/`:** 어떤 흐름이나 모델로 쓰든 원고에 적용되는 하위 기준이다. 특정 흐름에 속하는 절차와 임시 가드레일은 `blog-write`가 맡는다.
- **`decisions/`:** 여러 기준 사이의 책임 배치, writing skill·agent의 역할, `context/`·`guides/`·`_threads/`의 구조를 바꾼 이유와 버린 안이다. 한 기준의 뜻을 주로 바꾼 기록은 그 기준의 `_background/`에 있다. 사이트 결정은 `site/decisions/`에 있다.

평소에는 본문만 읽는다. `_background/`와 `decisions/`는 기준을 고치거나 지난 판단을 대조할 때 연다.

## 어긋날 때 따르는 정본

| 주제 | 정본 |
| --- | --- |
| 글의 바닥선, 좋은 글의 기준, 규칙 사이의 우선순위 | [common/north-star.md](common/north-star.md) |
| 블로그의 목적·독자·영역·결정권 | [common/blog.md](common/blog.md) |
| 공개 경계 | [common/public-boundary.md](common/public-boundary.md) |
| 말투·시각 자료·발행 확인 | [guidance/](guidance/INDEX.md)의 해당 문서 |
| 사이트의 렌더링과 원고 계약 | `site/docs/` |

블로그의 목적·독자·공개 원칙과 최상위 기준을 바꾸는 결정은 사용자에게 있다. `_archive/`의 [editorial 보관본](../_archive/editorial-2026-11-17/README.archive.md)과 [guidance 보관본](../_archive/guidance-2026-12-29/README.md)은 과거의 근거로만 읽고 현재 답으로 쓰지 않는다.

본문을 더하거나 옮기거나 고칠 때는 [guides/CONTEXT.md](../guides/CONTEXT.md)를 먼저 읽고, 바뀐 자리에 맞춰 위의 읽는 경로와 물리 구조도 고친다. 이 구조가 지금 모습이 된 이유는 [2026-12-30 결정](decisions/2026-12-30-blog-eval-and-design-advisor.md)에, 그 이전의 변화는 [decisions 안내](decisions/README.md)에 있다.
