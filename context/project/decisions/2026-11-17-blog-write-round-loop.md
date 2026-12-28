---
date: 2026-11-17
status: accepted
scope: writing execution skill, writing agents, article Work Spec·Ticket
partially_supersedes: 2026-11-16-ai-workspace-context-adoption (blog-write 역할 구조와 "사용자 확인 전" 절)
partially_superseded_by: 2026-12-28-work-to-threads (글 Work의 Spec·Ticket에 합의와 회차를 두는 부분)
---

# blog-write를 Main이 쓰고 회차마다 새 눈으로 끌어올리는 구조로 바꾼다

## 배경

2026-11-16에 ai-workspace를 적용하며 `blog-write`를 `development` 스킬의 역할 구조(작성자 → 개선 검토자 → 검증자 → Main 회수)로 다시 썼다. 사용자는 이 결과가 글쓰기에 맞지 않는다고 정정했다.

> "아까 아쉬운게 너무 대놓고 developement스킬을 따른것 같더라고 검토자 두는건 좋은데 뭔가 워킆플로 가 좀 그랬어 글 단계 에 대한 우리 자료도 있고 또 에이전트도 많아서 이걸 어떻게 통합할지도 좀 생각해야한느데 좀 부족하다고 생각들고 editorial을 반영할거면 통합을 해야한다 생각하고 있어"

이어서 단계마다 agent가 필요한지 물었다.

> "근데 궁금한게 각단계에 에이전트가 잇는게 필요한거야?"

Main은 외부 자료를 조사했고, 사용자 요청으로 Main의 통합안을 다른 모델에게 독립 검토시켰다. 그 결과로 청사진을 두 번 그렸고, 사용자가 진행을 승인했다.

> "그래 editorial등 기존 에이전트나 이런건 삭제보단 잘 archive에 저장해서 놔줘 나중에 뭔지 볼수 있게 그리고 청사진대로 한 번 진행해봐"

## 문제

- 1판은 editorial의 글 단계(Material → Shaping → Texture → Prepublish)를 흐름에 쓰지 않았다. 단계는 기준 문서로만 링크되고, 실제 흐름은 개발 작업의 작성·검토·검증 순서였다.
- 기존 agent 7개는 "현재 합의 안의 편집 점검"이라는 한 칸에 몰려 있었다. structure-critic과 shaping-editor는 맡은 판단이 겹쳤다.
- 작성자를 별도 역할로 두면 글의 목소리와 저자와 맞춘 맥락이 매번 요약을 거쳐 넘어간다. 글쓰기는 한 주체가 이어 쓰는 일이다.
- Spec이 중심 질문과 대표 장면을 쓰기 전 목표(01·02)로 고정했다. 보관된 2026-08 작업에서는 중심을 고정하지 않고 회차마다 다시 열었고, 합의한 중심을 준 검토는 그 중심을 확인하는 데 그쳤다.
- 1판의 검토 절차와 결정권은 보관된 작업의 문서에서 거의 그대로 들어왔는데, 유지할지가 사용자 확인 전으로 남아 있었다.

## 결정

- **Main이 원고를 쓴다.** 별도 작성자 역할을 두지 않는다.
- **회차 구조로 끌어올린다.** 회차 하나는 Main이 쓰거나 고침 → 다른 눈이 새로 읽음 → Main이 글 단계로 회수 → 무게가 큰 변경만 저자에게 물음이다. 최대 세 번 돈다. 서로 다른 새 검토자가 연속 두 회차에서 막힘이 없다고 보고하고 저자가 자신의 글로 받아들이면 끝난다. 세 번을 돌고도 끝나지 않으면 Main이 남은 막힘을 보고하고 저자가 이어 갈지 정한다.
- **글 단계는 회수의 언어다.** Main은 보고를 Material → Shaping → Texture 순으로 읽고 가장 큰 막힘이 있는 층에 이름을 붙인다. 이름은 다음 할 일을 가리킬 뿐 관문이 아니다. Prepublish는 회차 밖에서 한 번 한다.
- **agent는 이유가 있을 때만 부른다.** 이유는 새 눈, 맥락 분리, 병렬 처리, 도구 제한이다. 회차의 기본은 새 `blog-improvement-reviewer` 한 명이다. 중심·흐름이 바뀐 회차에만 새 `blog-first-reader`를 더한다. `blog-evidence-checker`는 새 사실이 들어온 회차와 발행 전에, `blog-texture-keeper`는 크게 다듬은 뒤에, `blog-source-collector`·`blog-material-partner`는 원천이 흩어지거나 글감이 보이지 않을 때 부른다.
- **새 agent 둘을 둔다.** `blog-improvement-reviewer`(원고·원천·저자가 정한 합의만 받고 Material·Shaping·Texture를 함께 봄)와 `blog-first-reader`(원고 파일 하나만 읽음)다. 입력 경계를 agent 정의가 가진다. Claude·Codex 정의를 함께 둔다.
- **세 agent를 내린다.** `blog-structure-critic`, `blog-shaping-editor`, `blog-tone-critic`의 Claude·Codex 정의를 지우지 않고 `_archive/harness/2026-11-17-blog-write-round-loop/`로 옮긴다. 점검 질문은 `core/workflow.md`의 Shaping과 voice·edit-patterns·developer·reader-flow lens에 이미 있다. 1판 `blog-write`와 references 네 개도 같은 곳에 보관한다.
- **보관된 작업의 운영 규칙을 의도적으로 빌린다.** 2026-08의 AI self-check 글 작업에서 실제로 돌린 규칙이다. 1판에서 확인 없이 들어온 것을 이번에 사용자 승인으로 정리한다.
  1. 검토자에게 의도한 중심을 주지 않고, 보내기 전에 요청을 다시 읽는다.
  2. 원고에 없던 사실은 반영하기 전에 원천으로 확인한다.
  3. 검토자는 매 회차, 첫 독자는 매번 새로 부른다.
  4. 같은 지적이 반복되면 검토자를 늘리지 않고 원천 범위를 의심하거나, 저자에게 묻거나, 맥락을 받은 advisor에게 구한다.
  5. 저자의 판정 발화는 원문으로 남긴다.
  6. 글 유형과 목소리 기준 글은 저자가 정한 속성으로 검토자에게 넘긴다.
  원고 변경 결정권(중심·대표 장면·큰 구성·저자의 해석은 저자, 국소 수정은 Main)도 유지한다.
- **글 Work의 Spec을 나눈다.** 쓰기 전 합의(독자와 최소 결과, 글 유형과 목소리 기준 글, 목표 수준, 공개 경계, 끝낼 조건)는 01·04·05의 제약에 둔다. 중심 질문·대표 장면·절 순서는 05의 현재 구성안에 상태와 함께 둔다. 글 Work의 Spec은 한 파일로 시작할 수 있다. Ticket은 회차 하나이고, state는 회차 번호와 막힌 층을 종합한다.

## 범위

`.claude/skills/blog-write/`, `.claude/agents/`와 `.codex/agents/`의 writing agent, `context/work/workspaces/spec-and-tickets/`의 SPEC·TICKET·README·EXECUTION-CRITERIA, `context/work/CLAUDE.md`의 글 Work 읽기 예시, `work-discussion`의 글 Work 관점, root `CLAUDE.md`·`README.md`, `content/drafts/README.md`, `editorial/README.md`, `editorial/core/workflow.md`, `_archive/`. lens 가운데 `developer`, `portfolio-signal`, `reader-flow`는 내린 agent 이름으로 쓰인 주체 문장과 절 제목만 단계 이름(Material·Shaping·Texture)으로 바꿨다.

## 비목표

- editorial의 lens·guard·article-types의 기준 본문은 바꾸지 않는다. 위 세 lens에서 바꾼 것은 누가 그 질문을 쓰는지 안내하는 문장뿐이다. 내린 agent의 점검 질문을 lens로 옮겨 적지도 않았다. 이미 있는 질문으로 충분한지는 첫 글에서 본다.
- Project의 guidance·decisions 껍데기 정리, polish가 문장을 끌어올리는 일까지 포함하는지, Personal 층은 이번에 다루지 않는다.
- 회차 상한 세 번과 agent 호출 조건을 고정 규칙으로 보지 않는다. 첫 글에서 맞는지 확인한다.

## 근거

- 보관된 2026-08-03 계획(`_archive/workspaces/ai-native-topic-research-2026-07-20/process/2026-08-03-ai-self-check-dev-article-refinement-plan.md`): 회차마다 교체하는 fresh reviewer, 이전 원고·review·main의 가설을 주지 않는 입력, Material → Shaping → Texture 순 회수, 연속 두 reviewer의 blocker 없음과 사용자 수용이라는 종료 조건, 최대 3회, "fresh reviewer가 Texture까지 보므로 별도 tone-critic 호출은 기본에 없다". 일직선 단계를 loop로 바꾼 것은 사용자의 정정이었다("근데 pahse 는 뭐야? 루프 아니고?").
- 보관된 2026-08-01 논의: 중심을 미리 고정하지 않고, 회차의 판정을 층 이름으로 남겼다.
- 외부 조사의 결론: agent는 작업 단계가 아니라 분리할 이유(새 눈, 맥락 분리, 병렬, 도구 제한)로 나누고, 쓰기는 한 주체가 이어 가며, 검토자는 작성 맥락을 공유하지 않아야 한다. 모델이 자기 글을 더 좋게 평가하는 경향도 보고돼 있다. 조사 출처와 독립 검토의 원문은 [001 Workspace 기록](../../../_archive/work-2026-12-28/workspaces/001-ai-workspace-adoption/records/README.md)에 남긴다.
- 독립 검토는 Main의 통합안에도 관성이 있다고 짚었다. 중심을 미리 하나 고르는 것, 다른 눈을 세 지점에 한 번씩만 둔 것(실제 작업에서는 회차마다 새 눈이 들어왔고, 사실 대조도 회수로 문장이 바뀔 때마다 있었다), Spec 칸을 단계마다 채우는 것이다. 이번 결정은 세 가지를 모두 걷어 냈다.

## 이전 결정과의 관계

- [2026-11-16 ai-workspace 적용](2026-11-16-ai-workspace-context-adoption.md): `blog-write`를 `development`의 역할 구조로 둔 결정과, 보관본 규칙에 대한 "사용자 확인 전" 절을 이 결정이 대체한다. Project·Work 구조와 기록·생성·논의 스킬의 결정은 그대로다.

## 후속 점검

- 다음 글 한 편을 이 구조로 끝까지 진행하며 회차 상한, 첫 독자를 부르는 조건, 검토자 한 명이 Material·Shaping·Texture를 함께 보는 것이 충분한지 본다.
- 내린 agent의 점검 질문이 실제로 lens에서 다시 쓰이는지, 빠진 판단이 생기는지 본다.
- 작은 polish 요청에서 회차를 돌지 않고 끝나는지, 중간 크기 `edit`에 쓰기 전 합의·첫 완결 원고·회차의 틀이 무겁지 않은지 본다.
- tone-critic이 맡던 `edit-patterns`(저자가 반복해서 거부한 수정 방향)를 이제 Main이 회수할 때 대조한다. 검토자가 거부된 방향을 다시 제안하는지, 그것을 Main이 걸러 내는지 본다.
- 입력 경계는 두 곳에 있다. `blog-write`의 agent 표는 Main이 보내는 쪽의 규율이고, agent 정의는 받은 쪽이 처리하는 규칙이다. 둘이 어긋나지 않는지 본다.
