# Output

이번 적용으로 만든 결과의 실제 위치다. 각 파일이 정본이며 이 지도는 그 위치와 의미만 안내한다.

| 결과 | 위치 | 의미 |
| --- | --- | --- |
| 이전 작업 단위와 내린 하네스 파일 보관 | [`_archive/`](../../../../README.md) | `workspaces/`는 이전 `content/workspaces/`. 안의 로컬 지침 파일은 `*.archived.md`로 바꿔 자동으로 지침이 되지 않게 했다. `harness/2026-11-17-blog-write-round-loop/`는 `blog-write` 1판(`SKILL.archived.md`와 references 네 개)과 내린 agent 셋의 Claude·Codex 정의. `editorial-2026-11-17/`은 옮기기 직전의 `editorial/` 전체와 옛·새 위치 대응표(`README.archive.md`). 모두 읽기 전용 기록이다 |
| context 진입 | [`context/README.md`](../../../../../context/README.md), [`context/USAGE.md`](../../../../../context/USAGE.md) | Project·Work의 경계와 공통 읽기 방법 |
| Project 층 | [`context/project/`](../../../../../context/project/README.md) | 블로그의 목적·독자·공개 원칙과 공개 경계(common), 발행 현실(current), 글쓰기 기준(guidance: 단계, 결과 계약, 글 유형, 렌즈, 발행 전 확인), 결정 기록(decisions). 2026-11-17에 `editorial/`에서 옮겨 와 글쓰기 기준의 정본이다. 같은 날 기준 여덟 개(writing-stages, article-types, reference-use, reader-flow, supporting-materials, developer, portfolio-signal, public-boundary)를 `README.md`·`INDEX.md`·`_background/` 폴더로 바꾸고 한 기준에 속하는 결정 기록 15개를 그 `_background/records/`로 옮겼다 |
| 본문·형성 자료 관리 원칙 | [`context/CONTENT-POLICY.md`](../../../../../context/CONTENT-POLICY.md), [`context/_background/content-policy/`](../../../../../context/_background/content-policy/README.md) | 기준 본문과 형성 자료(의도·배경·선택·근거)를 나누는 원칙과, 그 정책을 들인 이유·Reference와 다른 점·적용 현황(미완료 기준 목록) |
| Work 층 | [`context/work/`](../../../README.md) | Work 지침, Workspace 구성, 생성·전환 계약, Spec·Ticket 기준 |
| 글쓰기 수행 스킬 | [`.claude/skills/blog-write/`](../../../../../.claude/skills/blog-write/SKILL.md) | Main이 원고를 쓰고 회차마다 새 검토자의 보고를 글 단계로 회수하는 실행 계약. 2026-11-17에 회차 구조로 다시 썼다 |
| writing agent | [`.claude/agents/`](../../../../../.claude/agents/), Codex 대응본은 `.codex/agents/` | 새로 둔 `blog-improvement-reviewer`·`blog-first-reader`와 유지한 source-collector·material-partner·evidence-checker·texture-keeper. 하네스 점검용 `blog-harness-observer` |
| 작업 기록·생성·논의 스킬 | [`record-work`](../../../../harness/2026-12-28-work-to-threads/record-work/SKILL.archived.md), [`create-context-workspace`](../../../../harness/2026-12-28-work-to-threads/create-context-workspace/SKILL.archived.md), [`work-discussion`](../../../../harness/2026-12-28-work-to-threads/work-discussion/SKILL.archived.md) | 기록 담당, 새 Workspace 생성, 사용자가 직접 부른 작업 논의 |
| 스킬 공통 기준 | [`.claude/skills/shared/conversation-source.md`](../../../../harness/2026-12-28-work-to-threads/shared/conversation-source.md), [`explanation-and-evidence-criteria.md`](../../../../harness/2026-12-28-work-to-threads/shared/explanation-and-evidence-criteria.md) | 세션 원문 접근(record-work가 씀), 설명과 근거의 기준(work-discussion이 씀) |
| root routing | [`CLAUDE.md`](../../../../../CLAUDE.md) (`AGENTS.md`는 symlink), [`README.md`](../../../../../README.md) | 위 구조와 스킬을 찾는 진입 |
| 결정 기록 | [`context/project/decisions/2026-11-16-ai-workspace-context-adoption.md`](../../../../../context/project/decisions/2026-11-16-ai-workspace-context-adoption.md) | 이 구조를 택한 이유, 대체한 이전 결정. `blog-write` 역할 구조와 "사용자 확인 전" 절은 아래 기록이 대체했다 |
| 결정 기록 | [`context/project/decisions/2026-11-17-blog-write-round-loop.md`](../../../../../context/project/decisions/2026-11-17-blog-write-round-loop.md) | `blog-write`를 회차 구조로 바꾸고 agent를 정리한 이유, 빌린 운영 규칙, 후속 점검 |
| 결정 기록 | [`context/project/decisions/2026-11-17-editorial-into-project-context.md`](../../../../../context/project/decisions/2026-11-17-editorial-into-project-context.md) | `editorial/`의 글쓰기 기준을 Project 층으로 옮기고 판본을 보관한 이유, 층 배치, 비목표, 후속 점검 |
| 결정 기록 | [`context/project/decisions/2026-11-17-content-policy-adoption.md`](../../../../../context/project/decisions/2026-11-17-content-policy-adoption.md) | CONTENT-POLICY를 들이고 기준을 폴더로 바꾸고 결정 기록을 기준 옆으로 옮긴 이유, 기각한 대안, 범위, 후속 점검 |
| 글 Work의 Spec·Ticket 기준 | [`context/work/workspaces/spec-and-tickets/`](../../spec-and-tickets/README.md) | 쓰기 전 합의와 현재 구성안을 나누고 Ticket을 회차 하나로 둔 글 Work 부분(2026-11-17) |

Codex용 스킬 연결은 `.agents/skills/` 아래 같은 이름의 symlink다.
