# context

이 디렉터리는 여러 작업이 함께 기대는 블로그 수준의 판단 맥락을 소유한다. 다음 작업이 이 블로그의 목적·독자·공개 원칙과 지금의 발행 현실을 다시 추론하지 않게 하는 내용 층이다. 한 작업의 진행 기록이나 기존 문서의 링크 목록이 아니다.

진행 중인 일의 목표와 상태는 저장소 맨 위의 [`_threads/`](../_threads/README.md)가, 원고와 발행글은 `content/`가, 사이트 구현은 `site/`가 소유한다. 다른 지침에서 "Project 본문"이라고 하면 이 폴더의 `common/`·`current/`·`guidance/`에 있는 본문을 뜻한다.

## 읽는 경로

작업·주제에 맞는 본문에서 시작하고, 그 본문의 읽기 조건에 따라 필요한 상세만 더한다. 모든 영역을 매번 함께 읽는 필독 묶음으로 만들지 않으며, 이미 이해한 맥락으로 충분하면 다시 읽지 않는다.

- 이 블로그가 누구에게 무엇을 위해 쓰이는지, 어떤 영역을 다루고 무엇을 공개하지 않는지 판단할 때: [블로그의 목적·독자·공개 원칙](common/blog.md)
- 원천을 공개 글로 바꿀 때 무엇을 드러내지 않는지: [원천을 공개 글로 바꾸는 경계](common/public-boundary/INDEX.md)
- 지금 무엇이 발행됐고 무엇이 진행 중인지, 사이트가 원고 형식에 거는 제약을 확인할 때: [현재 발행 현황과 사이트 제약](current/publishing.md)
- 어떤 흐름으로 쓰든 원고에 계속 적용되는 영구 기준(말투, 시각 자료, 발행): [guidance 안내](guidance/INDEX.md)에서 지금 할 일에 맞는 것만 연다.
- 글을 인터뷰·설계·초고·편집하는 절차와 AI 티를 막는 임시 가드레일: [blog-write](../.agents/skills/blog-write/SKILL.md)
- 사이트를 구현·배포할 때의 계약: `site/docs/`
- 지금 기준이 왜 이렇게 정해졌는지 다시 볼 때: 폴더로 둔 기준은 그 폴더의 `_background/README.md`, 파일 하나로 둔 기준은 상위 폴더의 `_background/`, 여러 기준이나 skill·agent·context 구조에 걸친 선택은 [decisions 안내](decisions/README.md). 어느 기준의 이유가 어디 있는지는 [적용 현황](../guides/_background/background/context.md#적용-현황)에 모았다.
- 진행 중인 일을 이어 갈 때: 그 작업 단위의 `recover.md`

질문에 필요한 맥락을 고르고 근거와 대조하는 방법은 [USAGE](USAGE.md), 고른 기준과 이번 작업의 관계는 [읽기와 적용](REFERENCE/reading.md)을 따른다.

## 물리 구조

```text
context/
├── README.md          # 정체성·층별 책임·권위와 주제별 진입
├── USAGE.md           # 질문에 맞는 맥락을 고르고 적용하는 방법
├── CONTENT-POLICY.md  # 본문을 어떤 단위와 파일로 구성하는지
├── MAINTENANCE.md     # 갱신 시점·권한·영향 범위·완료 확인
├── REFERENCE/         # 내용 선별과 읽기의 판단 기준
├── common/            # 블로그의 목적·독자·영역·공개 원칙과 공개 경계
├── current/           # 지금의 발행 현실과 사이트 제약
├── guidance/          # 원고의 영구 기준: 말투(voice)·시각 자료(visuals)·발행(publish)
└── decisions/         # 여러 기준·skill·agent·context 구조에 걸친 결정의 이유
```

`common/`·`current/`·`guidance/`가 내용 층이며, 각 층의 입구 문서(README·INDEX)가 그 층의 문서 위치를 안내한다. 모든 주제에 층마다 문서가 하나씩 필요하지는 않다. `decisions/`는 현재 답을 보조하는 선택 근거이고 `REFERENCE/`는 이 폴더의 구성·읽기 기준이다. 둘 다 네 번째 내용 층이 아니다.

개인의 판단 기준과 AI와 일한 경험을 담는 Personal 층은 아직 두지 않았다. 저자 개인에게 붙은 말투와 지킬 문장은 지금 [voice](guidance/voice.md)에 있고, Personal 층을 만들면 옮길지 다시 본다.

## 층별 책임

### `common/`

작업이 바뀌어도 필요한 블로그의 목적, 독자, 다루는 영역, 공개 원칙과 결정권, 그리고 원천을 공개 문장으로 바꾸는 경계를 소유한다. 한 작업 단위의 목표나 진행은 소유하지 않는다.

### `current/`

지금 발행된 글의 묶음과 진행 중인 원고의 위치, 사이트가 원고 형식에 거는 제약처럼 다음 판단을 바꾸는 현재 사실을 설명한다. 대조한 대상과 시점, 다시 확인할 변화를 함께 밝힌다. 글 목록 자체는 `content/`가, 렌더링 구현은 `site/`가 상세 Owner다.

### `guidance/`

어떤 글쓰기 흐름이나 모델로 쓰든 원고에 계속 적용되는 영구 기준 세 가지([말투와 지킬 문장](guidance/voice.md), [시각 자료](guidance/visuals.md), [발행 기준과 사실 대조 약속](guidance/publish.md))와 그 형성 자료를 소유한다. 특정 흐름에 속하는 절차와 임시 가드레일은 `blog-write`가 맡는다([GUIDANCE-BOUNDARY](../guides/GUIDANCE-BOUNDARY.md)).

`common/`과는 추상성이 아니라 무엇을 소유하는지로 나눈다. 블로그가 무엇을 위해 있는지, 그리고 원천 수집·작업 기록·사이트까지 걸리는 공개 경계와 그 변환 방법은 `common/`이다. 발행 직전에 그 경계와 사실을 어떻게 확인하는지는 `guidance/`다.

### `decisions/`

여러 글쓰기 기준 사이의 책임 배치, writing skill·agent의 역할, `context/` 구조를 바꾼 결정의 이유·기각안·재검토 신호를 보존한다. 한 기준의 의미를 주로 형성한 기록은 그 기준의 `_background/`에 있다([결정 기록을 둘 곳](../guides/BACKGROUND.md#결정-기록을-둘-곳)). 사이트 결정은 `site/decisions/`에 있다.

## 본문과 형성 자료

지금 적용할 본문과, 그 본문이 왜 이렇게 됐는지 보여 주는 형성 자료(`_background/`)를 나누어 둔다. 평소에는 본문만 읽는다. 형성 자료를 언제 읽고 어떻게 남기는지는 [BACKGROUND 지침](../guides/BACKGROUND.md), 본문을 어떤 파일로 구성하는지는 [CONTENT-POLICY](CONTENT-POLICY.md)가 맡는다.

## Authority와 작업 경계

원고 영구 기준의 정본은 `guidance/`, 공개 경계의 정본은 `common/public-boundary/`, 사이트 계약의 정본은 `site/docs/`다. `current/`의 사이트 제약 요약이 `site/docs/`와 어긋나면 `site/docs/`를 우선하고 이 폴더의 본문을 고친다. 이전 판본인 [editorial 보관본](../_archive/editorial-2026-11-17/README.archive.md)과 [guidance 보관본](../_archive/guidance-2026-12-29/README.md)은 현재 답으로 쓰지 않는다.

`common/blog.md`는 블로그 수준의 뜻을 요약하고 상세 기준(공개 경계, 말투, 시각 자료, 발행 확인)을 해당 본문에 맡긴다. 둘이 어긋나면 상세 본문과 실제 원고를 대조해 어느 쪽이 현재 뜻인지 확인하고, 새 원칙이 필요한 차이는 사용자에게 묻는다. 블로그의 목적·독자·공개 원칙을 새로 정하거나 바꾸는 결정은 사용자에게 있다.

한 작업의 목표·진행·후보·시행착오·검증 이력은 [`_threads/`](../_threads/README.md)의 작업 단위에 남긴다. 작업 단위는 이번 목표에 필요한 본문을 이유와 함께 가리키며, 그 내용을 복제하거나 자동으로 채택하지 않는다. 거기서 얻은 내용도 여러 작업에 지속되는 의미와 근거가 확인되면 이 폴더의 본문에 반영할 수 있다. `_archive/`의 이전 기록은 근거로 읽을 수 있지만 그 안의 기준을 현재 답으로 옮기지 않는다.

## 본문을 관리할 때

본문을 구성·복원·갱신하는 주체는 [관리 계약](MAINTENANCE.md)을 직접 읽는다. 관리 계약은 갱신 시점·권한·영향·완료를, [구성 기준](REFERENCE/composition.md)은 무엇을 어떤 주제로 쓸지를 맡는다. 글쓰기 기준을 바꾸는 변경은 [decisions](decisions/README.md)의 기록 조건도 따른다. 본문이 추가되거나 책임이 옮겨지면 위의 읽는 경로도 실제 Owner에 맞추고, 없는 문서를 이미 있는 것처럼 연결하지 않는다.

본문을 한정 갱신하는 전용 스킬은 아직 두지 않아 Main이나 맡은 담당자가 관리 계약을 직접 적용한다. 스킬은 기준을 적용하는 교체 가능한 장치이며 블로그의 의미나 사용자의 수락을 소유하지 않는다.

이 구조가 지금 모습이 된 이유는 다음 결정 기록에 있다.

- 블로그 수준의 맥락을 층으로 나눈 이유와 기각한 대안: [2026-11-16](decisions/2026-11-16-ai-workspace-context-adoption.md)
- 글쓰기 기준을 `editorial/`에서 옮긴 이유: [2026-11-17](decisions/2026-11-17-editorial-into-project-context.md)
- 본문 곁에 형성 자료를 두는 이유: [2026-11-17](decisions/2026-11-17-content-policy-adoption.md)
- 이 폴더에 있던 Work를 `_threads/`로 바꾼 이유: [2026-12-28](decisions/2026-12-28-work-to-threads.md)
- 영구 기준만 `guidance/`에 남기고 중간 폴더 `project/`를 없앤 이유: [2026-12-29](decisions/2026-12-29-writing-harness-overhaul.md)

책임 경계와 제거 가능한 장치의 관계에 `ai-system_context-ownership-boundary.md: 적용`, `ai-system_harness-rippability.md: 적용`.
