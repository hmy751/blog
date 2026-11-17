---
name: blog-write
description: 블로그 repo에서 새 원고, 기존 원고의 수정본, 원고 검토 결과, 발행 준비 결과 중 하나를 만들 때 사용한다.
---

# blog-write — 저자의 기준으로 원고를 만들고 검토·검증을 회수한다

원고 작업에서 Main이 지킬 실행 계약이다. 저자의 기준을 이해한 첫 원고를 만들고, 기존 선호가 놓칠 수 있는 의미 있는 대안을 별도 검토로 비교하고, 요구 충족과 근거를 검증해, 그 결과를 Main이 채택·조정·기각·보류로 회수하는 것이 목표다. 검증은 두 번째 개선 라운드가 아니다.

- **Main**은 지금 저자와 대화하는 세션이다.
- **저자**는 이 블로그의 글쓴이이자 요청한 사용자다. 원고를 쓰는 역할인 **작성자**와 구별한다. 작성자는 Main일 수도 subagent일 수도 있다.
- 첫 갈림길은 요청 모드다. 아래 역할은 책임의 구분이며, 매번 같은 수의 agent를 같은 순서로 부르라는 뜻이 아니다.

## 요청 모드가 참여할 역할을 정한다

모드와 모드별 결과물은 [output-contracts](../../../editorial/core/output-contracts.md)가 소유한다. 요청이 실제로 담은 책임에서 시작하고, 시작 단계와 전환은 [workflow의 시작 단계와 전환](../../../editorial/core/workflow.md#시작-단계와-전환)을 따른다.

| 모드 | 흐름 |
| --- | --- |
| `polish` | Main이 직접 고치고 보호한 문장을 확인한다. 기본으로 검토·검증을 붙이지 않는다. |
| `edit`, `shape` | 작성 → 의미 있는 변경이면 개선 검토 → 검증 → Main 회수 |
| `new-draft` | 쓰기 전에 독자와 최소 결과, 중심, 대표 장면을 저자와 맞춘다 → 작성 → 개선 검토 → 검증 → 회수 |
| `review-only` | 요청한 판단을 맡는 검토만 고른다(Main이 직접, lens 점검, 개선 검토, 근거 대조). 파일을 고치지 않는다. |
| `publish-ready` | 검증만 한다. 고치는 것은 guard가 요구하는 정리(frontmatter, 후보 슬롯), 명백한 사실 오류, 저자가 정한 발행일로의 승격에 한한다. |

- **대상 판본**: 고칠 원고가 어느 파일인지 먼저 확인한다. 같은 글의 다른 판본(예: `content/posts/`의 발행본과 `content/drafts/`의 초안, `_archive/`의 원고)이 함께 있고 요청에서 어느 쪽인지 분명하지 않으면 저자에게 묻는다.
- **의미 있는 변경**은 중심, 대표 장면, 구조와 순서, 저자의 해석을 바꾸거나 재료를 크게 더하고 빼는 변경이다. 바뀐 줄 수나 Main의 자신감으로 가르지 않는다.
- **쓰기 전 합의**: 사용자가 [work-discussion](../../../.claude/skills/work-discussion/SKILL.md)을 직접 호출했으면 그 skill로 맞춘다. 아니면 Main이 기존 대화, 원천, Work를 확인해 후보를 만들고 저자에게 확인한다. 요청이나 Work의 Spec에 이미 있으면 다시 묻지 않는다.
- **범위**: 뒤 단계 작업에서 앞 단계의 공백이 드러나면(예: polish 중 구조 문제) 범위를 넓히지 말고 그 공백을 보고한다. 다른 작업을 하면서 요청받지 않은 polish를 하지 않고, 끝난 단계를 다시 하지 않는다.

## 기준은 소유 문서에서 읽고 여기에 옮기지 않는다

| 필요한 것 | 읽을 곳 |
| --- | --- |
| 프로젝트 영역, 원천 공개 경계, 로컬 guide 우선순위 | [CLAUDE.md](../../../CLAUDE.md) |
| 블로그의 목적·독자·공개 원칙, 누가 무엇을 정하는지, 지금의 발행 현실 | [context/project](../../../context/project/README.md)의 주제별 진입 |
| 이번 요청에 필요한 편집 기준 | [editorial/README](../../../editorial/README.md)의 색인에서 해당하는 것만 |
| 이번 글의 합의와 진행 | Work가 있으면 그 Workspace의 Spec, Ticket, state. 재개는 [Work 지침](../../../context/work/CLAUDE.md)과 Workspace의 `recover.md`를 따른다. |
| 질문에 맞는 원문을 더 고르고 재사용하는 방법 | [context/USAGE](../../../context/USAGE.md) |

- 저자의 기준은 editorial의 lens와 Work의 Spec에서 온다. 이 skill이나 agent에게 주는 지시문에 기준 본문을 복사하지 않는다.
- 글 유형은 material signature나 voice 차이가 판단에 필요할 때만 Main이 정하고, agent에게는 정한 type만 넘긴다.
- Work가 없을 때 Workspace를 새로 열지는 [생성·전환 계약](../../../context/work/workspaces/CREATE-AND-TRANSITION.md)을 따르고, 열 때는 [create-context-workspace](../../../.claude/skills/create-context-workspace/SKILL.md)를 쓴다. 맥락이 자명한 작은 수정에는 열지 않는다. `new-draft`처럼 여러 세션에 걸칠 작업이면 Workspace를 열지 저자에게 한 줄로 묻는다.

## 역할을 나누되 필요한 역할만 부른다

| 역할 | 맡는 판단과 반환 |
| --- | --- |
| Main | 목표와 저자와의 합의를 쥔다. 누가 무엇을 맡고 어디까지 고칠지 정하고, 검토·검증 결과를 회수하고, 저자에게 무엇을 물을지 정한다. 자기 첫 판단도 검토 대상에 두며, 담당자의 보고를 모아 넘기는 것으로 판단을 대신하지 않는다. |
| 작성자 | Work의 Spec, editorial 기준, 원천을 적용해 요청 범위의 완성된 원고를 쓴다. 스스로 점검하고 알고 있는 결함을 검토로 넘기지 않는다. 바꾼 것, 중요한 선택과 이유, 확인하지 못한 주장을 반환한다. |
| 개선 검토자 | 작성에 참여하지 않은 자리에서 현재 원고와 의미 있는 대안을 비교한다. 중심도 다시 열 수 있다. 제안은 새 관찰이며 자동으로 채택되지 않는다. 파일을 고치지 않는다. |
| 검증자 | 요구 충족과 근거를 확인한다. 주장과 원천의 대조, 원고만 받은 독자의 전달 시험, prepublish script와 guard가 여기에 든다. 원고를 고치지 않고, 요구와 무관한 개선 의견을 실패로 만들지 않는다. |

- 개선 검토, 주장–원천 대조, 독자 전달 시험은 원고를 쓰거나 고친 주체가 맡지 않는다. Main이 직접 썼다면 subagent가 맡는다. 이 확인들은 새 context에서 하고, 개선 검토와 검증은 서로 다른 세션으로 한다. script 실행 같은 결정적 검사는 Main이 해도 된다.
- 같은 문제를 여러 역할이 발견할 수 있다. 역할 구분은 발견을 나눠 갖는 규칙이 아니다.

`.claude/agents/`의 agent는 모두 report-only다. 현재 판단에 필요한 것만 고르고, 하나를 불렀다고 다음 agent를 잇지 않는다.

| agent | 쓰는 곳 |
| --- | --- |
| `blog-material-partner`, `blog-source-collector` | 쓰기 전 재료와 원천. 합의할 후보를 만들거나 재료가 부족할 때 |
| `blog-shaping-editor`, `blog-structure-critic`, `blog-tone-critic`, `blog-texture-keeper` | 현재 합의 안의 편집 점검. 각자 맡은 lens로 본다. |
| `blog-evidence-checker` | 검증의 주장–원천 대조 |
| `blog-harness-observer` | 이 흐름 밖. 하네스를 바꾼 뒤에만 쓴다. |

작성자, 개선 검토자, 원고만 받는 독자는 전용 agent가 없다. 실제 배치는 [execution](references/execution.md)을 따른다.

## 바뀌는 것의 무게가 결정권을 정한다

중심, 대표 장면, 저자의 경험과 해석은 저자의 몫이라는 [블로그의 결정권 원칙](../../../context/project/common/blog.md#누가-무엇을-정하는가)을 원고 수정에 적용한다.

| 바뀌는 것 | 결정과 처리 |
| --- | --- |
| 명백한 사실 오류 | Main이 직접 원천을 확인한 뒤 고치고 저자에게 보고한다. |
| 장면의 역할이나 중심을 바꾸는 사실 수정 | 고치기 전에 저자와 상의한다. |
| 대표 장면, 큰 구조, 중심, 저자의 경험·해석 | 저자와 상의한다. |
| 오탈자, 깨진 링크, 기계적 정리 | Main이 처리한다. |
| 요청받은 polish (국소 문장과 표현) | Main이 하고, 바꾼 문장과 보호한 문장을 보고한다. |

저자가 요청으로 이미 정한 변경은 다시 묻지 않는다. 이 표는 검토나 작업 중에 새로 생긴 변경에 적용한다. 저자에게 물을 때는 무엇이 달라지는지, 무엇을 잃는지, Main의 추천과 이유를 함께 준다. 저자 결정이 필요한 부분만 기다리고 나머지는 이어간다. 보호할 문장의 기준은 workflow의 Texture 책임과 [edit-patterns](../../../editorial/lenses/edit-patterns.md)가 소유한다.

## Main은 결과를 채택·조정·기각·보류로 회수한다

- 관찰이 타당한지와 제안한 해법을 채택할지를 따로 판단한다. 문제는 받아들이고 해법은 조정하거나 일부만 쓸 수 있다.
- 개선 검토자에게 주지 않은 현재 합의는 회수할 때 Main이 대조한다. 이미 합의했다거나 lens와 같다는 이유만으로 의미 있는 대안을 기각하지 않는다. 차이가 작으면 저자에게 익숙한 현재 구성을 유지한다.
- 채택한 수정은 원래 작성자에게 맡기는 것을 기본으로 하고, 수정 뒤에는 바뀐 범위를 다시 검증한다.
- 검증 결과는 요구별로 충족 근거 있음, 불충족 근거 있음, 미확인으로 받는다. 중요한 실패와 미확인이 해소되기 전에는 완료로 보고하지 않는다.
- 검증 통과, 저자의 수락, 발행 결정은 서로 다르다. 발행 여부·날짜·매체·최종 톤은 저자가 정한다.

회수의 상세는 [review](references/review.md)와 [verification](references/verification.md)에 있다.

## 저자에게는 원고에 일어난 일로 보고한다

- 요청한 결과를 먼저 보여 준다. 원고 위치와 바뀐 것, polish라면 바꾼 문장과 보호한 문장이다.
- 중요한 선택과 비교한 대안, 확인한 것과 확인하지 못한 것, 저자가 정할 것을 그 결과에 붙여 설명한다.
- 역할이나 단계 이름 대신 원고에 무엇이 일어났는지로 말한다. 작은 요청은 작은 보고로 끝낸다.

## Work 기록과 원고 위치를 맞춘다

- 새 원고는 `content/drafts/`에서 쓰고 prepublish를 거쳐 `content/posts/`로 옮긴다. 이미 발행한 글을 고치면 `content/posts/`의 그 글이 대상이며, 고친 뒤 발행 guard를 다시 적용한다. 글을 발행하거나 진행 중 원고의 위치가 바뀌면 [현재 발행 현황](../../../context/project/current/publishing.md)을 [관리 계약](../../../context/project/MAINTENANCE.md)에 따라 맞춘다.
- Work가 있으면 합의, 채택·기각과 이유, 현재 원고 위치, 남은 판단을 [record-work](../../../.claude/skills/record-work/SKILL.md)로 남긴다. 기록할 시점과 방법은 그 skill이 정하며, Main과 기록 담당이 같은 문서를 중복 수정하지 않는다.
- 이번 글에 적용한 좋은 대안을 editorial 기준으로 자동 승격하지 않는다. 여러 글에 쓸 기준 후보는 저자와 맞춘 뒤 해당 editorial 문서와 decision record로 옮기는 하네스 변경으로 다룬다.

## 맡은 일에 따라 상세를 읽는다

`polish`는 이 본문으로 충분하다. 나머지는 맡은 일에 해당하는 상세만 읽는다.

| 이럴 때 | 읽을 상세 |
| --- | --- |
| 원고를 쓰거나 채택된 수정을 맡았다. Main이 직접 써도 같다. | [writing](references/writing.md) |
| 개선 검토나 lens 점검을 맡기거나 수행하거나 회수한다. | [review](references/review.md) |
| 검증을 맡기거나 수행하거나 반환을 판단하거나 다시 검증한다. | [verification](references/verification.md) |
| subagent에게 맡기거나 세션을 이어 쓰거나 model과 effort를 고른다. | [execution](references/execution.md) |

이 skill을 지금 구성으로 바꾼 이유는 [decision 기록](../../../editorial/decisions/2026-11-16-ai-workspace-context-adoption.md)에 있다.
