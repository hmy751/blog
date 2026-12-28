# 문제·목표·범위

blog에는 글쓰기 기준(당시 `editorial/`, 지금은 `context/project/guidance/`)이 충실했지만, 글 한 편을 끝까지 쓰는 작업을 다음 세션이 이어받게 하는 세 가지 책임이 repo 수준에 없었다.

1. **글쓰기 수행 절차**: 누가 쓰고, 누가 어떤 입력으로 검토·검증하며, Main이 무엇을 회수하고 저자에게 무엇을 묻는가. `blog-write`는 기준 문서를 잇는 dispatcher였다. 작성 worker·회차별 reviewer·Main 회수 흐름을 AI self-check 글에서 한 번 실제로 돌렸지만, 그 절차는 보관된 이전 작업의 계획 문서에만 있었다.
2. **표준화된 작업 단위**: 오래 유지할 목표·합의와 자주 바뀌는 상태를 나누고, 다음 작업이 어디서 읽기 시작할지 정하는 형식. 이전의 두 작업 단위는 구성이 서로 달랐다.
3. **기록 담당**: 사용자의 판정과 전환점 발화를 Main의 요약 대신 원문 근거로 남기는 역할.

이 Work의 목표는 ai-workspace의 Project·Work 구조와 스킬을 기준으로 세우고, 글쓰기라서 달라야 하는 곳만 바꿔 다음 글 작업이 목표·기준·상태를 다시 추론하지 않고 이어지게 하는 것이다. 이전 형식을 새 구조에 합치지 않는다. 필요한 것은 새 구조 안에서 다시 설계해 차용한다.

## 이번 범위 (1차)

- 이전 `content/workspaces/`를 `_archive/workspaces/`로 보관
- Project 층(`context/project/`): 블로그의 목적·독자·공개 원칙, 현재 발행 현실, guidance·decisions 정본의 위치
- Work 층(`context/work/`): Work 지침, Workspace 구성, 생성·전환 계약, Spec·Ticket 기준
- `editorial/`의 글쓰기 기준을 Project 층(`guidance/`, `common/`의 공개 경계, `decisions/`)으로 옮기고 이전 판본은 `_archive/editorial-2026-11-17/`에 보관(2026-11-17 사용자 정정으로 추가, [이관 기록](../../../records/2026-11-17-05-editorial-into-project.md))
- Reference의 형성 자료 정책을 `context/CONTENT-POLICY.md`로 들이고, 형성 자료를 찾을 수 있는 기준 여덟 개를 본문(`INDEX.md`)과 형성 자료(`_background/`)로 나눈 폴더로 바꾸고, 한 기준에 속하는 결정 기록을 그 기준 옆으로 옮김(2026-11-17 사용자 요청과 승인으로 추가, [Ticket 06](../tickets/06-content-policy-adoption.md)). 1차에서는 Main이 이 정책을 뺐었다. Work 적용은 Reference처럼 보류한다.
- 스킬: `blog-write`(글쓰기 수행), `record-work`, `create-context-workspace`, `work-discussion`. `blog-write`는 2026-11-17에 회차 구조로 다시 썼고 writing agent를 그에 맞게 정리했다([Ticket 05](../tickets/05-blog-write-round-loop.md))
- root routing과 결정 기록
- 이 Workspace에 이번 적용과 그 대화를 기록하고 record-work를 실제로 써 본다
- 다음 실제 글 한 편을 새 Workspace로 진행해 1차 적용을 확인한다. Main이 첫 분석부터 제안해 온 확인 방법이고 사용자가 따로 확정하지는 않았다. 할지와 어떤 글로 할지는 사용자가 다음 작업 논의에서 정한다.

## 제외

2차 이후로 미룬 것:

- Personal 층: edit-patterns·voice의 개인 취향 부분, AI와 일한 경험
- polish에 문장을 끌어올리는 일을 넣을지. 2026-11-17 청사진에서 첫 글 뒤에 정하기로 했다. 함께 미뤘던 Project guidance·decisions 정리는 같은 날 editorial 이관으로 사실상 수행됐다([이관 기록](../../../records/2026-11-17-05-editorial-into-project.md))
- `reconsider-work`, `improvement-loop`, `context-update`, `explain`
- `site/`에 development 적용

이번 방향에서 뺀 것:

- 이전 workspace의 상태 지도와 cursor 형식(active-state), `core/`의 criteria와 moments, 품질조사 산출물을 새 구조나 blog 기본으로 올리는 일. 그 안의 사건은 설계 근거로만 참고한다.
- ai-workspace Reference로의 역반영과, 적용 기록을 ai-workspace 쪽 새 Workspace에 남기는 일. 2차로 미룬 것이 아니라 뺐다. 적용 기록은 이 Workspace가 맡는다.

보관본에서 빌린 운영 규칙: 계획에서는 `core/`의 검토 절차와 변경 권한도 들여오지 않기로 했지만, 1판 `blog-write`에는 보관본 `core/review-workflow.md`의 입력·반환·회수 절과 `core/workflow.md`의 변경 권한 절이 거의 그대로 들어왔고 결정권 원칙은 `context/project/common/blog.md`에도 올라갔다([분석·판단 기록](../../../records/2026-11-16-01-analysis-and-decisions.md#10-계획과-다르게-들어온-보관본-규칙)). 2026-11-17 재설계에서는 2026-08 실제 글 작업에서 나온 규칙 여섯 가지(검토자에게 의도한 중심을 주지 않기, 새 사실은 원천으로 확인, 회차마다 새 검토자, 반복되는 지적에는 원천 범위부터 의심, 저자 판정 발화를 원문으로, 글 유형과 목소리 기준 글을 저자가 정한 속성으로)와 결정권을 의도적으로 빌리는 쪽으로 정리했다. 사용자가 이 차용을 담은 청사진의 진행을 지시한 것("청사진대로 한 번 진행해봐")을 Main이 승인으로 읽은 결과이며, 사용자가 규칙을 항목별로 말하지는 않았다([재설계 기록](../../../records/2026-11-17-04-blog-write-round-loop.md#8-진행-지시와-적용)). 이전 문서를 그대로 옮기는 대신 사건에서 나온 규칙을 새 흐름 안에 다시 쓴 것이다.

사용자가 원한 것은 표면 구조의 비교가 아니라 각 요소의 근본 역할과 배경으로 본 적용이었다. 또 필요한 것을 차용하거나 다르게 하는 것은 좋지만 이전 것을 합치지는 말라고 정정했다. 두 정정의 원문과 그 사이 Main의 제안은 [분석·판단 기록](../../../records/2026-11-16-01-analysis-and-decisions.md)에 있다. 2026-11-17에는 세 번째로, 글쓰기 수행이 Reference `development`의 흐름을 그대로 따랐으니 editorial의 글 단계와 기존 agent를 통합하라고 정정했다. 이 정정과 그 뒤의 외부 조사·독립 검토·청사진은 [재설계 기록](../../../records/2026-11-17-04-blog-write-round-loop.md)에 있다. 이어 네 번째로, editorial 폴더가 그대로인 것을 보고 내용을 context로 이관하고 기존 판본은 보관하라고 정정했다. 사용자가 말한 "통합"에는 editorial의 이동까지 포함돼 있었다([이관 기록](../../../records/2026-11-17-05-editorial-into-project.md)). 그 직후 커밋 전에 사용자는 1차에서 빠진 Reference의 `_background`·CONTENT-POLICY를 보고 context에 반영하자고 했고, Main의 적용안을 승인했다([CONTENT-POLICY 기록](../../../records/2026-11-17-06-content-policy-adoption.md)).
