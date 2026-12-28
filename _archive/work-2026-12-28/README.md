# Work context

Work는 blog에서 진행하는 작업마다 목표·현재 상태·입력·선택한 산출물·과정 기록을 Workspace로 묶고, 그것을 읽고 관리하는 관계를 소유한다. 작업은 대개 블로그 글을 쓰는 일이고, 하네스 개선이나 사이트 기능일 때도 있다. 원고 본문·사이트 코드와 Project의 공통 의미·글쓰기 기준은 이 층에 복제하지 않고 원래 위치를 가리킨다.

## 어디서 시작하나

- 작업을 이어 가려면 [Workspace 목록](workspaces/README.md)에서 대상을 고르고, 그 Workspace README가 가리키는 `recover.md`를 읽는다. 사용자가 지정한 Workspace가 목록의 기본 선택보다 우선한다.
- 재개 범위와 기록의 공통 기준은 [Work 지침](CLAUDE.archived.md)이 소유한다. `context/work/`의 문서를 읽거나 고치기 전에 끝까지 읽는다.
- 새 독립 목표를 Workspace로 만들거나 다른 Work로 넘어갈 때는 [생성·전환 계약](workspaces/CREATE-AND-TRANSITION.md)을 따른다.

## 구성과 책임

| 구성 | 책임 |
| --- | --- |
| [Workspace collection](workspaces/README.md) | 작업 목록·기본 선택과 Workspace 안의 current·source·output·records 경계 |
| [Work 지침](CLAUDE.archived.md) | 요청에 맞는 재개, `recover.md`의 구성·갱신, Main과 기록 담당자의 연결 |
| [Spec·Ticket](workspaces/spec-and-tickets/README.md) | 작업 정의·개별 실행·전체 상황과 그 작성·갱신 기준. 글 Work의 Spec 관점과 원고 회차 Ticket을 포함한다 |
| [문서 작성 기준](workspaces/DOCUMENT-WRITING.md) | Workspace 문서의 내용·구성·갱신 기준. 공개 원고에는 적용하지 않는다 |
| [생성·전환](workspaces/CREATE-AND-TRANSITION.md) | 독립 목표의 초기 구성, 새 진입의 인수 확인, 작업 대상 전환 |

위 문서가 Work의 계약을 소유하고, 아래 skill은 그 계약을 적용하는 수행 수단이다. skill을 바꾸거나 쓰지 않아도 계약과 Workspace 구성은 남는다.

- [record-work](../harness/2026-12-28-work-to-threads/record-work/SKILL.archived.md): 기록 요청이나 작업 정리 때 같은 기록 담당자를 다시 불러, 담당자가 대화 원문을 판단하고 Work 문서를 직접 갱신하게 한다.
- [create-context-workspace](../harness/2026-12-28-work-to-threads/create-context-workspace/SKILL.archived.md): 생성·전환 계약에 따라 새 Workspace를 구성하고 인수를 확인한다.
- [work-discussion](../harness/2026-12-28-work-to-threads/work-discussion/SKILL.archived.md): 사용자가 직접 호출했을 때, 글을 쓰거나 구현하기 전에 결과·경계·선택을 맞추고 Spec으로 잇는다.

Main은 작업을 조율하고 기록 담당자는 지정된 Work의 문서를 갱신한다. 원고 작업의 수행은 [blog-write](../../.claude/skills/blog-write/SKILL.md)가 연결하고, 확인은 각 작업의 직접 검사로 한다. 원고라면 [발행 전 점검](../../context/project/guidance/prepublish-check.md)이 그 예다.

## Root 관계

- Project root: `../..` — 원고·사이트·Project 맥락(글쓰기 기준 포함)과 검사 실행의 기준.
- Work root: 이 디렉터리 — Workspace 목록·재개 안내·current·source·output·records의 기준.

상위 관계는 [context](../../context/README.md)에서 시작한다. 이 구조 이전에 `content/workspaces/`에 있던 작업 단위는 형식이 달라 [`_archive/`](../README.md)로 옮겼다. 그 안의 기준·상태는 당시 것이며 Workspace 목록의 대상이 아니다.
