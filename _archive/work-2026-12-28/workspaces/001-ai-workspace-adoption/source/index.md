# Source

이 Workspace가 판단의 근거로 고른 원문과 출처다. 각 출처의 권위는 원래 위치에 있고, 이 파일은 무엇을 왜 골랐는지와 접근 경로만 안내한다. 현재 해석과 선택은 current와 records에 둔다.

## ai-workspace Reference

- 위치: ai-workspace 저장소의 `reference-project/` (사용자 로컬의 별도 저장소, 읽기 전용으로 사용)
- 판본: commit `eb27d21a3ff1c9cfcaf5a7eca0bf2350ec1248c4` (2026-11-16, 영어 README 추가). 적용 시점에 `reference-project/`는 clean이었다.
- 읽은 진입점: root `AGENTS.md`·`README.md`, `context/README.md`·`USAGE.md`·`SYSTEM-GUIDANCE.md`, `context/project/`의 README·MAINTENANCE·REFERENCE·각 층 README, `context/work/`의 지침·Workspace 계약·Spec·Ticket 기준, `.agents/skills/`의 색인과 각 스킬
- 고른 이유: blog에 적용할 Project·Work 책임 구조와 스킬의 현재 정본이다. 샘플 제품 내용(Request policy, default timeout)과 샘플 Workspace는 적용 대상이 아니다.

## 적용 절차

- 위치: ai-workspace 저장소의 `.agents/skills/apply-context-harness/` (`SKILL.md`, `references/application-contract.md`, `scripts/capture_target_state.py`)
- 고른 이유: 기존 Project에 Reference를 적용할 때 target 조사, 충돌 보호, 책임별 적응, 검증과 보고의 절차를 정한다. 이번 적용의 완료 조건과 보고 항목을 여기서 가져왔다.

## 이 대화의 원문

- 위치: 사용자 로컬의 Claude Code 세션 기록(세션 ID `a1802f6b`). 정확한 파일 경로는 Main이 기록 담당을 부를 때 직접 확인해 넘긴다([공통 원문 접근](../../../../harness/2026-12-28-work-to-threads/shared/conversation-source.md))
- 범위: 2026-11-16에 시작해 11-17까지 이어진 Claude Code 세션. 첫 요청("ai-workspace를 파악하고 blog 레포에 적용해볼 생각이야")부터 분석, 사용자 정정, 아카이브와 적용, 기록과 독립 검토(L1–L1971)를 거쳐, 결과 보고 뒤 `blog-write` 재설계의 정정·외부 조사·두 번째 독립 검토·청사진·적용과 observer 처리(L1972–L3391), editorial을 `context/project/`로 옮긴 구간(L3392–L3900)과 그 observer 처리(L3901–L3975, state에 반영), CONTENT-POLICY를 들인 구간과 그 observer 처리(L3976–L4982)까지 기록에 반영했다. 세션이 blog가 아닌 다른 폴더에서 시작돼 원문이 그 폴더 이름 아래에 있다.
- 다루는 방법: 원문은 복사하지 않는다. 판단의 근거가 되는 사용자 발화는 records에 최소 발췌로 남긴다. 원문에는 개인 정보가 있어 공개 원고의 원천으로 쓰지 않는다.
- 읽을 때: 같은 파일에 압축 요약이 여섯 번(L352, L733, L2224, L2849, L3427, L4097) 들어 있지만 압축 전 원문도 앞쪽에 그대로 남아 있으므로 원문을 읽는다. subagent의 대화는 세션 폴더의 `subagents/`, 크기 때문에 잘린 도구 출력의 전체는 `tool-results/`에 따로 있다. 판단을 바꾼 발화의 줄 위치는 [분석·판단 기록](../records/2026-11-16-01-analysis-and-decisions.md#출처와-확인-범위)과 [재설계 기록](../records/2026-11-17-04-blog-write-round-loop.md#출처와-확인-범위), [이관 기록](../records/2026-11-17-05-editorial-into-project.md#출처), [CONTENT-POLICY 기록](../records/2026-11-17-06-content-policy-adoption.md#출처)에 있다.

## 보관된 이전 작업

- 위치: [`_archive/workspaces/`](../../../../workspaces/) (`content/workspaces/`에서 2026-11-16에 옮김, 커밋 `e5214e4`)
- 고른 이유: AI self-check 글 작업에서 작성 worker·회차별 reviewer·Main 회수를 실제로 돌린 기록, 검토 입력 경계를 정하게 된 사건, 품질 조사의 문제 후보가 있다. 새 구조를 설계할 때 근거 사건으로 참고했다. 1판 `blog-write`에는 `core/review-workflow.md`의 입력·반환·회수 절과 `core/workflow.md`의 변경 권한 절이 거의 그대로 들어왔다([분석·판단 기록](../records/2026-11-16-01-analysis-and-decisions.md#10-계획과-다르게-들어온-보관본-규칙)). 2026-11-17 재설계에서는 이 작업에서 나온 운영 규칙과 결정권을 의도적으로 빌리는 쪽으로 정리했다([재설계 기록](../records/2026-11-17-04-blog-write-round-loop.md)). 그 밖의 문서와 형식은 들여오지 않았다.
- 재설계의 직접 근거로 쓴 파일: `ai-native-topic-research-2026-07-20/process/2026-08-03-ai-self-check-dev-article-refinement-plan.md`(일직선 단계를 사용자가 "루프"로 정정, 회차마다 교체하는 fresh reviewer, 종료 조건, 최대 3회, 별도 tone-critic 호출 없음, 회고 글 가정의 정정), `process/2026-08-01-material-shaping-loop-discussion.md`(중심을 미리 고정하지 않음, 회차 판정을 층 이름으로 남김), `process/shaping/2026-08-03-ai-self-check-dev-article-refinement/README.md`(목표를 '기준 글'로 올리자 회차가 붙음), `core/moments.md`(검토 요청문에 Main의 진단이 딸려 들어간 사건). 독립 검토가 인용했고 Main이 해당 줄을 직접 열어 확인했다.
- 다루는 방법: 기록과 원천으로만 읽고, 그 안의 기준·상태를 현재 기준으로 옮기지 않는다. 두 작업 단위의 로컬 지침 파일은 자동으로 지침이 되지 않도록 `*.archived.md`로 이름을 바꿨다. 실제 세션에서 주입되지 않는지는 확인하지 않았다.

## blog-write 재설계의 외부 조사 (2026-11-17)

- 위치: Main 세션 원문 L2472–L2568의 검색·조회 결과. 출처 목록, 각 출처에서 옮긴 핵심, 본문을 조회했는지 검색 결과만 봤는지는 [재설계 기록](../records/2026-11-17-04-blog-write-round-loop.md#4-외부-조사-단계마다-agent가-필요한가)에 있다.
- 고른 이유: 사용자가 "각단계에 에이전트가 잇는게 필요한거야?"라며 외부 레퍼런스 조사를 요청했다. AI agent 설계(Claude Code 문서, Cognition, Anthropic, LangChain), 글쓰기·편집 실무(Stephen King, 출판 편집 단계, Simon Willison·Thomas Ptacek), 연구(자기 평가 편향, STORM, Agents' Room, 독자 페르소나)를 비교했다.
- 다루는 방법: 판단의 근거는 원래 출처에 있다. 이 Workspace는 Main의 요약과 조회 범위를 남길 뿐이며, 검색 결과만 본 출처는 원문을 확인한 것으로 쓰지 않는다.

## 다른 모델의 독립 검토 (2026-11-17)

- 위치: 지시는 Main 세션 원문 L2634, 반환은 L2654. 검토 과정 전체는 그 subagent의 원문(agent `a62d4973`, assistant 응답의 모델 `claude-fable-5-2`).
- 고른 이유: 사용자가 Main의 통합에 관성이 남아 있을 수 있다며 독립 검토를 요청하고 Fable(effort high)을 지정했다. 발견과 그 처리는 [재설계 기록](../records/2026-11-17-04-blog-write-round-loop.md#5-다른-모델의-독립-검토)에 있다.
- 검토한 상태: blog HEAD `e5214e4`, 변경 28개, 상태 hash `834f22e0e041fc72`, Reference 상태 hash `aa4452ce0e549a8f`(HEAD `eb27d21a`). 반환 뒤 두 hash가 같음을 Main이 확인했다.

## 형성 자료의 원천 (2026-11-17)

- 위치: 사용자 로컬의 Codex 세션 기록(2026-05-01~05-09, blog 세션 50개와 cwd가 blog가 아니었던 05-01·05-04 세션, 그리고 dispatcher 결정의 근거인 2026-07-27 세션), blog의 editorial 관련 커밋 본문, `_archive/editorial-2026-11-17/audits/`의 2026-05-01 감사 기록. voice·edit-patterns의 전신은 dev-hub 저장소에 있다.
- 고른 이유: CONTENT-POLICY를 들이며 각 기준의 `_background/evidence.md`에 사용자 원문을 복원하는 데 썼다. 2026-05 결정 기록 대부분이 사용자 발화를 요약만 했기 때문이다.
- 다루는 방법: 핵심 발췌는 각 evidence에 옮겼으므로 이 Workspace는 위치만 남긴다. 저장소 밖 기록이라 사라질 수 있다. 원천별 확인 범위와 미완료는 [적용 현황](../../../../../context/_background/content-policy/context.md#적용-현황)에 있다.

## 함께 적용한 전역 기준

- `~/.claude/references/independent-review.md`: 개선 검토자·첫 독자 같은 다른 눈의 입력과 판단권
- `~/.claude/references/reasoning-allocation.md`: 작성·검토 위임과 모델 배치
- `~/.claude/references/ai-system_instruction-clarity.md`, `ai-system_human-readable-structure.md`: AI와 사람이 읽는 지침의 작성
