---
date: 2026-11-16
status: accepted
scope: repo-level context structure, Work units, writing execution skill
supersedes: 2026-07-28-work-unit-context-layer, 2026-07-28-blog-write-dispatcher-boundary
partially_superseded_by: 2026-11-17-blog-write-round-loop (blog-write 역할 구조, "사용자 확인 전" 절, blog-write 세부); 2026-11-17-editorial-into-project-context (guidance·decisions의 정본 위치와 "editorial을 옮기지 않는다"는 비목표); 2026-11-17-content-policy-adoption (CONTENT-POLICY·_background를 들이지 않은 선택); 2026-12-28-work-to-threads (Work 층, Spec·Ticket, record-work·create-context-workspace·work-discussion)
---

# ai-workspace 구조를 기준으로 Project·Work 맥락과 글쓰기 수행 스킬을 둔다

## 배경

`editorial/`에는 글쓰기 단계, 결과 계약, 글 유형, lens, guard가 충실하게 쌓여 있었다. 그런데 글 한 편을 끝까지 쓰는 작업은 매번 다른 방식으로 운영됐다. 2026-07에 `content/workspaces/`에 두 작업 단위를 만들었지만 구성이 서로 달랐고, 한 문서가 목표·기준·상태를 함께 담았다. AI self-check 글(2026-08-01~03)에서는 작성 worker가 완결본을 쓰고 회차마다 새 reviewer가 보고하고 Main이 회수하는 흐름을 실제로 돌렸지만, 그 절차는 한 workspace의 계획 문서와 `core/`에만 있었다.

같은 시기에 별도 저장소 ai-workspace가 같은 문제를 다루며 Project·Work·Workspace 구조와 기록·생성·논의·개발 수행 스킬을 다듬었다. 이번 작업은 그 Reference(commit `eb27d21a`)를 blog에 적용한 것이다. 분석과 사용자 판단의 과정은 [001 Workspace 기록](../../../_archive/work-2026-12-28/workspaces/001-ai-workspace-adoption/records/README.md)에 있다.

## 문제

- 블로그 수준의 목적·독자·공개 원칙이 한 문서에 없고 voice·portfolio-signal·source-policy·CLAUDE.md에 조각으로 흩어져 있었다. 지금 발행 현실(진행 중 원고, 사이트가 도식에 거는 제약)은 한 workspace의 상태 문서에만 있었다.
- 작업 단위의 형식이 표준화되지 않아, 오래 유지할 목표·합의와 자주 바뀌는 상태가 한 문서에 섞였다. 다음 작업이 어디서부터 읽어야 하는지가 작업마다 달랐다.
- `blog-write`는 기준 문서를 연결하는 dispatcher라서, 누가 쓰고 누가 검토·검증하며 Main이 무엇을 회수하는지가 repo 수준에 없었다.
- 기록은 Main이 직접 요약해 남겼다. 사용자 판정이나 전환점 발화가 요약으로 바뀌는 문제가 반복됐다.

## 결정

- `content/workspaces/`를 `_archive/workspaces/`로 통째 옮긴다. 이전 형식을 새 구조에 합치지 않고, 그 안의 기록은 근거로만 읽는다.
- `context/project/`에 ai-workspace의 Project 물리 구조(README, MAINTENANCE, REFERENCE, common, current, guidance, decisions)를 둔다. common은 블로그의 목적·독자·영역·공개 원칙과 결정권을, current는 발행 현황과 사이트 제약을 다시 서술한다. guidance와 decisions의 정본은 옮기지 않고 `editorial/`, `site/docs/`, 각 `decisions/`에 둔다.
- `context/work/`에 ai-workspace의 Work 지침, Workspace 구성, 생성·전환 계약, Spec·Ticket 기준을 글쓰기에 맞게 둔다. Workspace는 README, `recover.md`, `current/memory`(Spec 5개, Ticket, Project 선택), `current/state`, source, output, records로 구성한다. 글 Work에서 Spec 다섯 관점은 독자와 최소 결과, 대표 장면, 근거가 허락하는 주장의 범위, 원천 대조와 독자 전달 시험, 공개 경계로 읽는다.
- 작업 단위의 종류는 고정하지 않는다. 같은 목표는 같은 Workspace에서 잇고, 이전 Workspace를 차례로 읽어야 이해되는 사슬은 만들지 않는다.
- `blog-write`를 ai-workspace `development`의 역할 구조를 따른 글쓰기 수행 스킬로 다시 쓴다. 작성자·개선 검토자·검증자와 Main의 회수를 두고, output-contracts의 모드로 참여 역할의 크기를 정한다. 원고 변경 가운데 저자에게 물어야 하는 것을 구분한다. (2026-11-17에 [회차 구조](2026-11-17-blog-write-round-loop.md)로 대체됐다.)
- `record-work`, `create-context-workspace`, `work-discussion`을 들인다. 스킬 원본은 `.claude/skills/`, Codex 연결은 `.agents/skills/` symlink로 둔다.
- 첫 Workspace `001-ai-workspace-adoption`이 이번 적용과 그 대화를 기록한다.

### `blog-write`에 들어온 이전 작업의 규칙 (사용자 확인 전)

> 2026-11-17: 사용자가 이 규칙들을 의도적으로 빌리는 쪽을 승인했다. 정리한 내용은 [회차 구조 결정](2026-11-17-blog-write-round-loop.md)에 있다. 아래는 2026-11-16 당시의 기록이다.

`blog-write`의 검토 절차와 원고 변경 결정권은 보관된 이전 작업의 문서에서 거의 그대로 가져왔다. 사용자에게는 "그때의 사건은 근거로 참고하되 문서는 들여오지 않는다"고 말했으므로, 이 부분은 그 말과 다르다. 유지할지는 사용자가 정한다.

- 검토 절차: 넘길 것과 넘기지 않을 것, 보내기 전 packet 다시 읽기, 반환 항목, 회수 순서, 원고에 없던 사실의 별도 확인, 입력 경계가 다른 검토가 같은 지점에 닿을 때의 처리. 출처는 `_archive/workspaces/ai-native-topic-research-2026-07-20/core/review-workflow.md`이고, `references/review.md`가 용어만 바꿔 옮겼다.
- 원고 변경 결정권: 사실 오류 / 장면의 역할을 바꾸는 사실 수정 / 대표 장면·큰 구조·중심·저자의 경험과 해석 / 기계적 정리 / 요청받은 polish. 출처는 같은 폴더 `core/workflow.md`의 변경 권한 절이며, `SKILL.md`의 결정권 표가 옮겼다. 그 원칙은 [블로그의 결정권](../../common/blog.md#누가-무엇을-정하는가)에도 블로그 공통 원칙으로 올라갔다.
- 개선 검토자의 입력: ai-workspace `development`는 관련 본문과 선택 이유를 "검증할 주장"으로 주고 맥락을 일부러 숨기지 않는다. `blog-write`는 반대로 Spec 파일·state·records·작성자의 선택 이유를 주지 않는다. 보관된 작업에서 합의한 중심을 준 review가 그 중심을 확인하는 데 그친 사건이 근거다. 검토자가 필요하다고 판단하면 저자의 원 발화를 위치로 지정해 요청할 수 있고, Main은 해설 없이 원문만 넘긴다(전역 `independent-review.md`).

### `blog-write`를 쓰며 정한 세부

> 2026-11-17: 작성자·검증자 역할과 effort 배치를 전제로 한 세부다. 회차 구조에서 유지되는 것(의미 있는 변경의 정의, 판본 확인, publish-ready의 범위)은 새 `blog-write` 본문에 다시 썼다. 아래는 2026-11-16 당시의 기록이다.

- "의미 있는 변경"은 중심, 대표 장면, 구조와 순서, 저자의 해석을 바꾸거나 재료를 크게 더하고 빼는 변경이다.
- 요청 범위, 보호할 문장, 합의한 장면이 지켜졌는지는 검증자가 아니라 Main이 회수할 때 대조한다.
- Agent tool은 지침에 적힌 경우에만 effort를 지정하므로 시작값을 적었다. 개선 검토자와 new-draft·shape 작성자는 `high` 이상, 합의 안의 국소 수정과 범위가 정해진 원천 수집은 `medium`이다.
- `publish-ready`에서 고칠 수 있는 것은 guard가 요구하는 정리, 명백한 사실 오류, 저자가 정한 발행일로의 승격이다. 독자 전달 시험은 Spec이 요구하는데 아직 안 했거나 마지막 시험 뒤 중심·흐름이 바뀐 경우에만 한다.
- 고칠 원고의 판본을 먼저 확인한다. 이미 발행한 글은 `content/posts/`에서 고치고 guard를 다시 적용한다.

## 범위

`context/`, `_archive/`, `.claude/skills/`의 `blog-write`·`record-work`·`create-context-workspace`·`work-discussion`·`shared`, 그 `.agents/skills/` 연결, root `CLAUDE.md`·`README.md`의 routing, source-collector agent의 검색 영역.

## 비목표

- `editorial/`의 기준 본문을 Project로 옮기거나 다시 쓰지 않는다. (2026-11-17에 사용자 요청으로 옮겼다. [editorial을 context/project로 옮긴 결정](2026-11-17-editorial-into-project-context.md)이 이 비목표를 대체한다.)
- 개인 판단 기준과 협업 경험을 담는 Personal 층, `reconsider-work`·`improvement-loop`·`context-update`·`explain`은 이번에 들이지 않는다.
- ai-workspace Reference에 blog의 방식을 역반영하지 않는다.
- 모든 글에 Workspace를 의무로 만들지 않는다. 맥락이 자명한 작은 수정은 Workspace 없이 처리한다.
- `_archive/`의 기준·상태를 현재 기준으로 되살리지 않는다.

## 근거

- 사용자는 표면 구조가 아니라 각 요소의 근본 역할과 배경으로 보자고 했고, 글쓰기 작업의 단위와 `development` 같은 글쓰기 스킬을 예로 들었다.
- 이전 workspace를 아카이브하자는 판단은 "형태가 어쨋든 다르잖아 괜히 헤깔리고"라는 사용자의 판단에서 나왔다. 필요한 것을 차용하거나 다르게 하는 것은 좋지만 이전 것을 합치려다 애매해졌다는 정정을 따랐다.
- 개선 검토자에게 Main의 예상 결론이나 합의한 중심을 통과 조건으로 주지 않는 배치는 전역 `independent-review.md` 기준을 따랐다. 아카이브된 작업에서 합의한 중심을 준 review가 그 중심을 확인하는 데 그쳤던 사건도 근거로 삼았다. 다만 그 작업의 검토 절차 문서 자체도 거의 그대로 들어왔다는 점은 위 "사용자 확인 전" 절에 적었다.

## 이전 결정과의 관계

- [2026-07-28 장기 작업 단위에 context 층위를 둔다](2026-07-28-work-unit-context-layer.md): 작업 단위를 `content/workspaces/`에 두던 결정은 이 결정으로 대체된다. 원천과 과정을 다른 read path로 분리한다는 취지는 Workspace의 source·records 경계가 이어받는다.
- [2026-07-28 blog-write dispatcher 경계](2026-07-28-blog-write-dispatcher-boundary.md): `blog-write`의 역할은 dispatcher에서 수행 계약으로 바뀐다. 기준 본문을 스킬에 복사하지 않고, 주제·source 이름으로 발동하지 않으며, agent를 자동 순차 호출하지 않는다는 경계는 이어받는다.

## 후속 점검

- 다음 실제 글 한 편을 새 Workspace로 끝까지 진행하며 사용자가 다시 설명한 횟수, 중심을 다시 잡아 준 횟수, 기록 부담, 검토 입력의 질을 이전 글 작업과 비교하는 방법을 제안했다. 할지와 어떤 글로 할지는 사용자가 정한다.
- 작은 polish 요청에서 스킬의 틀이 무겁게 느껴지지 않는지 본다.
- record-work가 Claude Code에서 원문 접근, 같은 담당자 재사용, Work 직접 반영을 실제로 해내는지 본다.
- Personal 층을 들일 시점과, edit-patterns·voice의 개인 취향 부분을 옮길지 판단한다.
