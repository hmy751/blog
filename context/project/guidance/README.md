# Project guidance — 글쓰기 기준

이 폴더는 원고를 쓰고 고치고 검토하고 발행을 준비할 때 지킬 글쓰기 기준을 소유한다. 글의 단계와 시작점, 작업 모드별 결과물, 글 유형별 재료, 판단 렌즈, 레퍼런스 사용, 발행 전 확인이 여기에 있다. 블로그의 목적·독자·공개 경계처럼 이 기준들이 공통으로 기대는 뜻은 [common](../common/README.md)이, 지금의 발행 현실은 [current](../current/README.md)가 맡는다.

2026-11-17까지 이 기준은 `editorial/`에 있었다. 그때의 판본은 [_archive/editorial-2026-11-17](../../../_archive/editorial-2026-11-17/README.archive.md)에 그대로 보관했고, 지금 판단에는 이 폴더의 본문을 쓴다.

사이트를 구현하고 배포할 때의 계약(플랫폼 경계, content·markdown·design·SEO·독자 행동 계약, 배포)은 `site/docs/`가 소유한다. 이 폴더로 옮기지 않았다.

## 무엇이 있는가

| 기준 | 맡는 것 |
| --- | --- |
| [writing-stages](writing-stages/INDEX.md) | Material → Shaping → Texture → Prepublish 네 단계의 책임, 현재 원고에 맞는 시작 단계와 전환 |
| [output-contracts](output-contracts.md) | `new-draft`, `review-only`, `edit`, `polish`, `shape`, `publish-ready`와 reader-flow·artifact gap·reference-guided 작업이 끝났을 때 남겨야 할 것 |
| [article-types](article-types/INDEX.md) | 글 유형의 이름과 정의, 유형별로 살아 있어야 할 재료(material signature) |
| [reference-use](reference-use/INDEX.md) | 참고 글·캡처·"이런 느낌"을 표면 규칙이 아니라 패턴으로 옮기는 방법. 그렇게 뽑아 둔 [기술 글 페이지 리듬](reference-use/INDEX.technical-blog-page-cadence.md)을 나눈 본문으로 함께 둔다 |
| [lenses/](#렌즈는-단계가-아니다) | 원고를 볼 때 켜는 판단 렌즈 여섯 개 |
| [prepublish-check](prepublish-check.md) | `content/drafts/`에서 `content/posts/`로 옮기기 전 확인 목록과 검사 스크립트 |

원천을 공개 문장으로 바꾸는 경계는 원고 작업만이 아니라 원천 수집, 작업 기록, 사이트 문서에서도 읽는 블로그 전체의 제약이라 [common/public-boundary](../common/public-boundary/INDEX.md)에 두었다. 이 폴더의 문서는 원고 작업에서 그 경계를 언제 적용하는지를 다루고, 발행 전 확인도 그 경계를 기준으로 한다.

### 폴더로 둔 기준과 형성 자료

`writing-stages/`, `article-types/`, `reference-use/`, `lenses/` 아래 일부 렌즈는 폴더로 두었다. 폴더 안의 `INDEX.md`가 지금 적용할 기준 본문이고, `README.md`는 그 폴더의 구성과 읽기 안내다. `_background/`는 그 기준이 왜 지금 모습이 되었는지(의도·배경·선택·근거)를 보존한다. 원고를 쓰고 검토할 때는 `INDEX.md`만 읽는다. 기준의 의미를 바꾸거나 지금 문장만으로 의도를 확신하기 어려울 때 `_background/README.md`에서 필요한 자료를 고른다. 구성 원칙은 [CONTENT-POLICY](../../CONTENT-POLICY.md)를 따른다.

파일 하나로 둔 기준은 그 파일이 본문이고, 형성 자료는 상위 폴더의 `_background/<문서 이름>/`에 둔다. 이 폴더에서는 [output-contracts](_background/output-contracts/README.md)와 [prepublish-check](_background/prepublish-check/README.md)가 그렇고, 파일 하나로 둔 렌즈의 형성 자료는 `lenses/_background/`에 둔다. 이 README가 왜 지킬 것과 비춰 볼 것을 가르고 렌즈를 단계와 구별하는지는 [guidance-readme](_background/guidance-readme/README.md)에 있다. 이 자료도 기준의 뜻을 바꿀 때만 읽는다. 기준마다 어디까지 구성했는지는 [적용 현황](../../../guides/_background/background/context.md#적용-현황)에 있다.

## 언제 무엇을 읽는가

모든 문서를 한 번에 읽지 않는다. 지금 요청과 원고 상태에 필요한 것만 연다. 아래 이름은 이 폴더 안의 기준이며, 폴더로 둔 기준은 그 `INDEX.md`를 읽는다.

| 상황 | 먼저 읽을 기준 |
| --- | --- |
| 새 글, 글감 확장 | writing-stages, output-contracts. 글 유형별 재료나 목소리 차이가 판단에 필요하면 article-types와 관련 렌즈 |
| 기존 원고의 구성 변경, 편집, polish | writing-stages의 해당 단계, output-contracts, 실제 쟁점과 관련된 렌즈 |
| review-only | output-contracts, 사용자가 요청한 판단을 맡은 렌즈나 공개 경계 |
| 가독성, 독자 흐름 | reader-flow 렌즈, output-contracts, 필요하면 developer 렌즈 |
| 표·코드·이미지·도식이 필요한지 | supporting-materials 렌즈, output-contracts. 공개 경계가 걸리면 common/public-boundary |
| 레퍼런스를 받고 편집 | reference-use, 필요하면 그 안의 기술 글 페이지 리듬과 관련 렌즈 |
| 공개 기술 글이 남기는 인상 | portfolio-signal 렌즈, developer 렌즈 |
| 톤 | voice 렌즈, 필요하면 edit-patterns 렌즈 |
| 기술 구현·복기, 제품·아키텍처, 회사 프로젝트 글 | article-types, voice 렌즈, developer 렌즈. 회사·제품 글은 common/public-boundary도 |
| 회고 | article-types의 Retrospective, voice 렌즈 |
| 학습·실험 글 | article-types의 Learning / Experiment, voice 렌즈, developer 렌즈, 필요하면 기존 발행글 |
| 발행 전 | prepublish-check, output-contracts의 후보 슬롯 기준 |

## 지켜야 하는 것과 비춰 보는 것

- **반드시 지킨다**(본문에서 guard라고 부르는 것): [공개 경계](../common/public-boundary/INDEX.md), [발행 전 확인](prepublish-check.md)의 필수 항목, [결과 계약](output-contracts.md#supporting-material-candidate-slot)의 "발행 원고에 후보 슬롯을 남기지 않는다".
- **비춰 본다**: 단계, 글 유형, 여섯 렌즈. 글을 틀에 끼우는 규칙이 아니라 원고가 의도한 목소리와 구조에서 벗어나는지 보는 거울이다. 시리즈 연결도 별도 템플릿 없이 기존 발행글과 지금 원고의 중심 질문을 비교해 필요한 만큼만 다룬다.

## 렌즈는 단계가 아니다

렌즈는 어느 단계에서든 지금 쟁점에 맞는 것만 켠다. 단계마다 정해진 렌즈를 순서대로 적용하지 않는다.

| 렌즈 | 보는 것 |
| --- | --- |
| [voice](lenses/voice.md)(단일 파일) | 글 유형별 목소리와 모든 글에 공통인 톤 |
| [developer](lenses/developer/INDEX.md) | 문제 정의, 제약, 선택, 트레이드오프, 바뀐 판단 |
| [portfolio-signal](lenses/portfolio-signal/INDEX.md) | 동료 개발자와 글쓴이를 궁금해하는 개발자에게 남는 역량 신호 |
| [reader-flow](lenses/reader-flow/INDEX.md) | 페이지 감각, 문단 호흡, 스캔 경로, 정보 배치, 판단 흐름 |
| [supporting-materials](lenses/supporting-materials/INDEX.md) | artifact gap을 확인한 뒤 표·코드·이미지·도식·그래프·스크린샷 중 무엇으로 풀지 |
| [edit-patterns](lenses/edit-patterns.md)(단일 파일) | 저자가 반복해서 거부한 수정 방향과 지켜야 할 문장 |

`edit-patterns`는 이 블로그보다 저자 개인에게 붙은 기준이다. 개인 판단 기준을 담는 Personal 층을 만들면 옮길 첫 후보다.

## 이 기준을 누가 어떻게 쓰는가

원고 작업에서 Main이 이 기준을 언제 적용하고 어떤 agent를 부르는지는 [blog-write](../../../.claude/skills/blog-write/SKILL.md)가 정한다. agent 정의는 필요한 기준의 위치를 가리킬 뿐 기준 본문을 갖지 않는다. 글 하나의 작업 단위에서는 이 가운데 그 글에 필요한 문서를 골라 `recover.md`에 이유와 함께 가리킨다.

## 기준을 고칠 때

새 렌즈, 새 단계, 결과 계약이나 글 유형처럼 여러 글에 영향을 주는 기준을 바꾸면 기록을 남기고, 이 표와 영향받는 skill·agent의 안내를 함께 맞춘다. 기록을 그 기준의 `_background/records/`와 [decisions](../decisions/README.md) 가운데 어디에 둘지는 [BACKGROUND의 결정 기록을 둘 곳](../../../guides/BACKGROUND.md#결정-기록을-둘-곳)을 따르고, 기준의 의미를 바꾸면 `_background/context.md`의 설명도 함께 고친다. 파일 하나로 둔 기준도 같은 곳의 규칙을 따른다. 오타, 링크, 이미 합의한 기준의 표현만 다듬는 변경은 기록하지 않아도 된다. 고친 뒤 구조가 어긋났는지 보고 싶으면 `blog-harness-observer`를 report-only로 부른다.
