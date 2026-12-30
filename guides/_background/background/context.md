# 형성 자료 지침과 본문 구성 원칙이 지금 모습이 된 이유와 적용 현황

[CONTEXT 지침](../../CONTEXT.md)의 본문 구성 원칙(2026-12-30까지 [CONTENT-POLICY](../../../_archive/context-meta-2026-12-30/CONTENT-POLICY.md))과 거기서 떼어 낸 [BACKGROUND 지침](../../BACKGROUND.md)의 원칙을 blog에 왜 들였고, Reference에서 무엇을 바꿨으며, 지금 어디까지 적용했는지 설명한다. 근거 원문은 [evidence](evidence.md)에, 결정과 기각한 대안은 [2026-11-17 결정 기록](../../../context/decisions/superseded/2026-11-17-content-policy-adoption.md)에 있다.

## 처음에 왜 빠졌고 왜 다시 들였나

2026-11-16에 ai-workspace를 적용할 때 Main은 이 정책을 뺐다. "blog는 선택 이유를 decision 기록과 Work records에 남긴다"는 이유였고, 사용자가 정한 제외는 아니었다. [근거](evidence.md#2026-11-16에-이-정책을-뺀-기록)

하지만 decision 기록은 결정을 하나씩 남길 뿐, 한 기준이 왜 지금 모습인지는 설명하지 않았다. reader-flow 렌즈 하나에 기록이 10개였다. 렌즈의 목적이 "판단 흐름 장치"에서 "좋은 글처럼 읽히는 감각"으로 바뀐 일, 너무 약한 적용과 너무 센 적용 사이를 오간 일은 기록을 다 읽고 직접 조립해야 보였다. 2026-05 기록 대부분은 사용자 피드백을 요약만 했다. 원문은 Codex 세션 기록에만 남아 있었다. [근거](evidence.md#적용-직전-blog의-형성-자료-상태)

2026-11-17 커밋 전에 사용자가 이 정책을 다시 보자고 했고, Main의 적용안을 승인했다. 정책이 채우는 빈자리는 결정 기록이 아니라 지금 이해를 설명하는 `context.md`와, 판단을 다시 볼 수 있게 하는 원문 발췌(`evidence.md`)다.

## 왜 형성 자료 지침을 떼어 냈나

처음에는 본문 구성 원칙과 형성 자료 원칙을 `CONTENT-POLICY.md` 한 문서에 두었다. 문서 이름에서 `_background/` 이야기가 드러나지 않았고, 본문 파일 구성, 옮기는 법, 형성 자료를 읽는 때가 섞여 있어 필요한 규칙을 찾기 어려웠다. 2026-12-28에 사용자가 이미 있는 규칙이더라도 명확히 보이게 나누자고 했다. [근거](evidence.md#형성-자료-지침을-나누자는-요청)

그래서 읽는 때가 다른 둘을 갈랐다. 기준의 뜻을 바꾸거나 이유를 남길 때는 `guides/BACKGROUND.md`를, 본문 파일을 만들거나 옮길 때는 `CONTENT-POLICY.md`를 읽게 했다. 이때 원칙의 뜻과 `_background/` 안의 배치는 그대로 두었다. 표현을 다듬고 "두는 곳과 두지 않는 곳" 표를 더하면서 dev-reference 저장소의 `background` 규격을 참고했다.

같은 날 Work가 `_threads/`로 바뀌면서, 논의를 미뤄 두었던 Work와 형성 자료의 관계도 정했다. 작업 단위는 `current/`와 `records/`가 지금 상태와 지난 경과를 이미 가르므로 `_background/`를 만들지 않는다.

## 왜 위치를 다시 정했나

형성 자료 지침을 `guides/`로 떼어 낸 뒤에도 두 문서의 형성 자료는 `context/_background/content-policy/`에 남아 있었다. `BACKGROUND`를 고치려는 사람이 다른 폴더에서, 다른 문서의 이름으로 이유를 찾아야 했다. 또 그때의 규칙은 `guides/`의 지침은 `_background/`를 두지 않고 decisions에만 이유를 남긴다고 했는데, `BACKGROUND` 자신은 예외인 셈이었다. 형성 자료를 본문 곁에 둔다는 원칙을 원칙 문서가 지키지 않은 것이다.

같은 날 사용자가 `_background`의 위치가 다 정리됐는지 묻고, 안 됐으면 고치라고 했다. 아래 위치와 방식은 Main이 제안하고 정했으며 사용자가 구체적으로 지정한 것은 아니다. [근거](evidence.md#위치가-정리됐는지-묻고-고치게-한-요청)

- 두 문서의 형성 자료를 `guides/_background/background/`에 함께 둔다. `CONTENT-POLICY.md`는 그때 `context/`에 있었지만 형성 과정이 같아 둘로 나누지 않고 링크한다.
- `guides/`의 지침도 곁에 이유를 둘 수 있다. 여러 구조에 걸친 결정은 계속 decisions에 둔다.
- 단일 파일 기준은 폴더로 바꾸지 않고도 상위 폴더의 `_background/<문서 이름>/`에 형성 자료를 둘 수 있다. 전에는 기록이 처음 생기면 폴더로 바꾸게 했다. 이유를 남기려고 본문의 경로까지 바꾸면 skill·agent·사이트 문서의 링크를 모두 고쳐야 하는데, 본문을 읽는 데 나아지는 것은 없었다.

기각한 안과 범위는 [위치 결정 기록](../../../context/decisions/2026-12-28-background-placement.md)에 있다.

## 왜 관리 문서를 CONTEXT 지침 하나로 합쳤나

2026-12-30까지 `context/` 본문을 다루는 법은 `USAGE`(읽기), `CONTENT-POLICY`(파일 구성), `MAINTENANCE`(갱신), `REFERENCE/`의 `composition`(선별)과 `reading`(적용) 다섯 문서에 나뉘어 있었다. 서로를 가리키며 같은 원칙을 조금씩 다르게 되풀이했고, 본문 하나를 고치려면 그 링크를 돌아야 뜻이 섰다. 내용 층인 `context/` 안에 그 층을 다루는 법이 섞여 있다는 점도 [GUIDANCE-BOUNDARY](../../GUIDANCE-BOUNDARY.md)의 "대상 하나와 그 대상을 다루는 법은 다른 단위"라는 선과 맞지 않았다.

그래서 읽기, 선별, 구성, 갱신을 `guides/CONTEXT.md` 하나로 합치고 원문은 [보관본](../../../_archive/context-meta-2026-12-30/README.md)으로 옮겼다. 질문에서 고르기, 실제 원고와 대조하기, 파일 하나를 기본으로 두기, 사용자가 정하는 범위, 옮길 때의 순서, 반영 확인은 뜻을 그대로 옮겼다. 폴더로 둔 본문의 `README.md`와 `INDEX.<이름>.md` 규격은 쓰는 본문이 남지 않아 뺐다. 합친 문서의 문장은 AI가 썼고, 사용자가 문장마다 확인한 것은 아니다.

## 왜 네 지침을 열린 면과 닫힌 면으로 갈랐나

2026-12-30까지 `guides/`의 네 지침(`GUIDANCE-BOUNDARY`, `CONTEXT`, `BACKGROUND`, `THREADS`)은 파일 하나씩이었다. 경계 지침은 운영 문서를 고치는 절차에는 바깥이 따로 없다고 보고 하나로 두게 했다. 하네스를 고칠 일이 생기면 Main이 그 지침을 읽고 직접 고쳤기 때문이다.

같은 날 사용자가 이 지침들도 시스템을 관리하는 규칙이니 `.internal`로 갈라 경계를 두고, 앞으로 Main이 직접 하지 않게 관리하는 에이전트를 만들자고 했다. `@blog-system-maintainer`가 관리를 전담하면서 전제가 달라졌다. Main과 집필·평가 세션은 읽는 법과 금지선만 알고 제 일로 돌아가는 바깥이 됐고, 상세 규칙대로 일하는 쪽은 따로 생겼다. 그래서 네 지침을 바깥도 지킬 것(`*.md`)과 구성·개편·점검의 상세 규칙(`*.internal.md`)으로 나눴다. `guides/.ignore`는 `rg` 같은 검색에 닫힌 면이 우연히 걸려 이 경계가 새는 것을 막는다.

`BACKGROUND`의 "두는 곳과 두지 않는 곳"과 "결정 기록을 둘 곳"은 결정 기록들이 제목으로 링크하고 있고 이유를 찾는 쪽도 알아야 하므로 열린 면에 남겼다. `THREADS`에서는 이어 가는 순서와 `state.md` 갱신을 열린 면에 두었다. 일상 진행은 경과를 아는 작업 세션이 직접 적어야 하기 때문이다. 문장마다 어느 면에 둘지와 `.ignore`는 AI가 정했고 사용자가 하나씩 확인한 것은 아니다. 사용자 발화 원문과 에이전트를 둔 결정은 [2026-12-30 시스템 메인테이너 결정 기록](../../../context/decisions/2026-12-30-blog-system-maintainer.md)에 있다.

## Reference에서 가져온 것과 바꾼 것

가져온 것:
- 본문과 형성 자료의 구별
- 폴더 단위 구성(README·INDEX·INDEX.<이름>·`_background/`). 2026-12-30에 `INDEX.md`와 `NAME.md`만 남겼다
- 맥락·기록·근거의 책임 구별
- 찾지 못한 경위를 꾸미지 않는 원칙
- 옛 파일을 연결 안내로 남기지 않는 원칙
- Work 적용 보류(2026-12-28까지)
- 갱신 범위 표

바꾼 것:
- **적용 대상.** Reference는 Personal·Project·context 공통 문서다. blog에는 Personal 층이 없어 Project와 context 공통 문서만 대상이다.
- **skill·agent.** Reference는 별도 정책(SKILLS-CONTENT-POLICY)을 둔다. blog는 skill·agent를 이 정책의 대상에서 빼고, 형성 이유를 decisions에 남긴다. blog의 skill·agent 수가 적고, 그 형성 이유가 대개 여러 기준에 걸쳐 있기 때문이다.
- **decisions와의 관계.** Reference Project에는 이 관계를 정한 문장이 없다. blog는 이미 decisions에 기록이 쌓여 있었으므로, 한 기준에 속하는 기록은 그 기준의 `_background/records/`로, 여러 기준·skill·agent·context 구조에 걸친 기록은 decisions에 둔다고 정했다.
- **형성 원천.** blog에서 찾을 수 있는 원천(커밋 본문, `_archive/`, Codex·Claude Code 세션 기록)을 적고, 원천마다 남은 기간이 다르다는 점을 밝혔다.
- **짝 문서.** SYSTEM-GUIDANCE·WRITING-FORMAT은 들이지 않았다. 그 문서를 가리키던 문장은 뺐다.
- **예시.** 코드 기준 예시를 blog의 기준(reader-flow, reference-use와 페이지 리듬 패턴)으로 바꿨다.

## 적용 현황

2026-12-30 기준이다. 현재 폴더로 두고 그 안에 형성 자료를 둔 기준:

| 기준 | 형성 자료 | 남은 공백 |
| --- | --- | --- |
| [원고의 기준 (guidance)](../../../context/guidance/INDEX.md) (`voice`·`visuals`·`publish`) | [context](../../../context/guidance/_background/README.md). 2026-12-29 이전 경위·발화는 보관된 이전 형성 자료 연결 | 2026-08 이후 새 발행 글을 말투 참고본에 넣을 기준과, 새 기준으로 글을 끝까지 써 본 경험은 아직 없다 |

현재 본문은 파일 하나로 두고, 상위 폴더의 `_background/<문서 이름>/`에 형성 자료를 둔 기준과 지침:

| 기준 | 형성 자료 | 남은 공백 |
| --- | --- | --- |
| [블로그의 목적·독자·공개 원칙](../../../context/common/blog.md) | [context](../../../context/common/_background/blog/README.md). 발화는 다른 기준의 근거와 결정 기록 연결 | "AI와 함께 일하는 방식"을 다루는 영역에 넣은 이유, 절마다의 사용자 확인은 찾지 못했다 |
| [최상위 기준 (north-star)](../../../context/common/north-star.md) | [context](../../../context/common/_background/north-star/README.md). 발화 원문도 context에 있고, 함께 바꾼 구조는 [2026-12-30 결정 기록](../../../context/decisions/2026-12-30-blog-eval-and-design-advisor.md)에 있다 | 이 기준으로 새 글을 끝까지 써 본 경험은 아직 없다 |
| [public-boundary](../../../context/common/public-boundary.md) | [context·evidence](../../../context/common/_background/public-boundary/README.md). 2026-12-30에 폴더에서 파일 하나로 바꾸며 옮겼다 | 2026-11-17 이동의 원 세션 발화는 결정 기록 인용만 확인 |
| [CONTEXT](../../CONTEXT.md), [BACKGROUND](../../BACKGROUND.md) | 이 폴더 | 없음 |

**2026-12-29 개편으로 보관한 이전 guidance 형성 자료.** 2026-12-28까지 `context/project/guidance/` 아래에 두었던 12개 기준과 형성 자료는 `guidance/`를 영구 원고 기준 세 개로 줄이면서 [`_archive/guidance-2026-12-29/`](../../../_archive/guidance-2026-12-29/README.md)로 옮겼다. 당시 확인한 형성 자료와 공백은 그대로 보존된다.

폴더로 두었던 이전 기준:

| 기준 | 형성 자료 | 남은 공백 |
| --- | --- | --- |
| [writing-stages](../../../_archive/guidance-2026-12-29/writing-stages/README.md) | context·evidence. 기록은 decisions 연결 | 2026-11-17 회차 구조의 원 세션 발화는 결정 기록 인용만 확인 |
| [article-types](../../../_archive/guidance-2026-12-29/article-types/README.md) | context·records 3·evidence | 없음 |
| [reference-use](../../../_archive/guidance-2026-12-29/reference-use/README.md)(페이지 리듬 포함) | context·evidence. 기록은 decisions·reader-flow 연결 | 없음 |
| [reader-flow](../../../_archive/guidance-2026-12-29/lenses/reader-flow/README.md) | context·records 10·evidence | 없음 |
| [supporting-materials](../../../_archive/guidance-2026-12-29/lenses/supporting-materials/README.md) | context·records 1·evidence | 없음 |
| [developer](../../../_archive/guidance-2026-12-29/lenses/developer/README.md) | context·records 1·evidence | 없음 |
| [portfolio-signal](../../../_archive/guidance-2026-12-29/lenses/portfolio-signal/README.md) | context·evidence | 없음 |

파일 하나로 두고 상위 폴더의 `_background/<문서 이름>/`에 두었던 이전 기준:

| 기준 | 형성 자료 | 남은 공백 |
| --- | --- | --- |
| [output-contracts](../../../_archive/guidance-2026-12-29/output-contracts.md) | [context·evidence](../../../_archive/guidance-2026-12-29/_background/output-contracts/README.md). 기록은 decisions·reader-flow·supporting-materials 연결 | `sync` 모드가 빠진 이유, 처음 모드 네 개를 나눈 이유는 찾지 못했다 |
| [prepublish-check](../../../_archive/guidance-2026-12-29/prepublish-check.md) | [context·evidence](../../../_archive/guidance-2026-12-29/_background/prepublish-check/README.md) | 필드 누락을 경고와 오류 가운데 오류로 정한 이유는 찾지 못했다 |
| [guidance README](../../../_archive/guidance-2026-12-29/README.md) | [context·evidence](../../../_archive/guidance-2026-12-29/_background/guidance-readme/README.md) | 결과 계약 가운데 후보 슬롯만 "반드시 지킨다"에 든 이유는 찾지 못했다 |
| [voice](../../../_archive/guidance-2026-12-29/lenses/voice.md) | [context·evidence](../../../_archive/guidance-2026-12-29/lenses/_background/voice/README.md). 기록은 article-types·decisions 연결 | 2026-04-22에 화자 페르소나를 만든 대화가 남아 있지 않다. "오그라든 글"의 후보인 2026-01-28 메모는 찾았지만 같은 일인지는 확인하지 못했다. 회고·회사 글에서 유형별 톤을 평가한 기록도 찾지 못했다 |
| [edit-patterns](../../../_archive/guidance-2026-12-29/lenses/edit-patterns.md) | [context·evidence](../../../_archive/guidance-2026-12-29/lenses/_background/edit-patterns/README.md). 기록은 reader-flow·supporting-materials·decisions 연결 | 2026-04-22의 편집 대화가 없어 표현마다 몇 번 거부됐는지 모른다 |

**형성 자료를 따로 만들지 않은 문서.** 이유가 이미 다른 곳에 있고, 새 폴더를 만들면 같은 내용을 옮겨 적게 된다. 그 문서만의 경위가 생기면 그때 만든다.

| 문서 | 이유가 있는 곳 | 따로 만들지 않은 까닭 |
| --- | --- | --- |
| [THREADS](../../THREADS.md) | [2026-12-28 결정 기록](../../../context/decisions/2026-12-28-work-to-threads.md) | 들인 이유, 규격과 다르게 한 점, 기각한 안이 그 기록에 모두 있다 |
| [GUIDANCE-BOUNDARY](../../GUIDANCE-BOUNDARY.md) | [decisions](../../../context/decisions/README.md)와 [원고 기준 형성 자료](../../../context/guidance/_background/context.md) | 2026-12-29 하네스 개편과 함께 들인 경계 지침이라 개편 결정에 이유가 함께 있다. 에이전트의 대칭 쌍과 역방향 격리는 2026-12-30에 더했다. 운영 지침도 열린 면과 닫힌 면으로 가르게 한 이유는 [위 절](#왜-네-지침을-열린-면과-닫힌-면으로-갈랐나)에 있다 |
| [현재 발행 현황](../../../context/current/publishing.md) | 문서를 둔 이유는 [2026-11-16 적용 결정](../../../context/decisions/superseded/2026-11-16-ai-workspace-context-adoption.md)의 문제 절, 처음 판을 고친 까닭은 [독립 검토 기록](../../../_archive/work-2026-12-28/workspaces/001-ai-workspace-adoption/records/2026-11-16-03-independent-review.md), 도식 제약의 실측은 커밋 `d0ed6f5` | 기준이 아니라 지금의 사실을 적는 문서다. 사실이 바뀌면 본문을 고치면 되고, 지킬 만한 선택의 경위가 따로 없다 |
| [context README](../../../context/README.md) | Reference 원본(commit `eb27d21a`)에서 무엇을 옮기고 바꿨는지는 [적용 기록](../../../_archive/work-2026-12-28/workspaces/001-ai-workspace-adoption/records/2026-11-16-02-application.md)의 대응표, 구조를 택하고 바꾼 이유는 2026-11-16부터 2026-12-28까지의 결정 기록([decisions](../../../context/decisions/README.md)에서 찾는다) | 구조를 안내하는 문서라 이유도 구조 결정에 함께 있다. 함께 있던 `MAINTENANCE`·`REFERENCE`·`USAGE`는 2026-12-30에 [CONTEXT](../../CONTEXT.md)로 합쳤다 |

**적용하지 않는 영역.** `_threads/`의 작업 단위, skill·agent 정의, `site/`. 이유를 남기는 곳은 [BACKGROUND 지침](../../BACKGROUND.md#두는-곳과-두지-않는-곳)에 있다. `guides/`의 지침은 2026-12-28부터 곁에 둘 수 있다.

## 열린 판단

- 2026-12-28에 새로 채운 여섯 기준의 맥락은 세션 기록과 커밋을 보고 AI가 다시 구성한 것이다. 사용자가 읽고 확인하지는 않았다. 기억과 다르면 발췌한 원문부터 대조한다.
- 이전 `edit-patterns`의 등재 조건(같은 거부가 세 번 이상 쌓인 표현)과 실제로 올린 경로가 다르다. 사용자가 분명히 청한 사례를 한 번만으로도 올릴지는 [보관된 형성 자료](../../../_archive/guidance-2026-12-29/lenses/_background/edit-patterns/context.md)에 열린 판단으로 남겼다(2026-12-29 개편에서 `edit-patterns`는 보관됐고 말투 기준은 `voice`, 임시 문장 가드레일은 `blog-write`로 갈렸다).
- 2026-05 기록의 원천인 Codex 세션 기록은 저장소 밖, 사용자 로컬에 있다. 핵심 발췌를 각 evidence에 옮겼으므로 그 기록이 사라져도 판단의 근거는 남는다. 다만 맥락 전체를 다시 확인할 수는 없게 된다.
- 기준 하나를 고칠 때 `_background/context.md`까지 함께 갱신하는 습관이 생길지는 다음 하네스 변경에서 확인해야 한다. 날짜별 기록만 쌓이면 이번 문제가 다시 생긴다.
- 단일 파일 기준의 형성 자료는 본문과 한 단계 떨어진 폴더에 있다. 기준을 고칠 때 이 자리를 놓치는지, 본문 첫머리의 링크로 충분한지 본다. 자주 놓치면 폴더로 바꾸는 쪽을 다시 견준다.
