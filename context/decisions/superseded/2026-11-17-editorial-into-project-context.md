---
date: 2026-11-17
status: accepted
scope: 글쓰기 기준의 위치와 Owner, Project 층 구성, editorial 판본 보관
partially_supersedes: 2026-11-16-ai-workspace-context-adoption (guidance·decisions의 정본 위치, "editorial을 옮기지 않는다"는 비목표)
---

# editorial을 context/project로 옮긴다

## 배경

2026-11-16에 ai-workspace의 Project·Work 구조를 들이면서 `context/project/`를 만들었지만, 글쓰기 기준의 정본은 `editorial/`에 그대로 두고 Project의 `guidance/`와 `decisions/`는 그 위치를 안내하는 껍데기로만 두었다. 2026-11-17에 `blog-write`를 회차 구조로 바꿀 때도 사용자의 "editorial등"을 agent 정리로만 읽고 editorial의 기준 문서는 옮기지 않았다. 사용자는 이 결과를 정정했다.

> "너무 아쉬운데 editotiral폴더도 그대로이고 context에 이관했을줄 알았거든 내용들 기존 판본은 아카이빙하고 그리고 project나 내부 층위가 안 맞으면 blog 고려해서 다듬든지 아무튼 너무 아쉬운데 여전히 그대로 대부분 있고"

## 문제

- 글쓰기 기준이 `editorial/`과 `context/project/` 두 곳에 걸쳐 있었다. Project README는 "Owner를 옮기지 않았다"며 `editorial/`을 가리켰고, `guidance/`·`decisions/`는 빈 안내였다. 새 구조를 들였다는데 실제로 읽는 기준은 예전 자리에 있었다.
- `common/blog.md`가 공개 원칙을 요약하면서 상세 정본은 `editorial/guards/`라고 했다. 블로그 전체의 제약이 글쓰기 단계 폴더 아래 있었다.
- skill·agent·Work 지침이 `editorial/...` 경로를 직접 적어, 진입점이 둘이었다.

## 결정

- **글쓰기 기준의 Owner를 Project로 옮긴다.** `editorial/`의 문서를 Project 층에 나눠 둔다.
  - `guidance/`: 글쓰기 단계(`writing-stages.md`, 이전 `core/workflow.md`), 결과 계약, 글 유형, 레퍼런스 사용, 레퍼런스 패턴(`reference-patterns/`), 렌즈 여섯 개(`lenses/`), 발행 전 확인(`prepublish-check.md`).
  - `common/public-boundary.md`: 원천을 공개 글로 바꾸는 경계(이전 `guards/source-policy.md`). 무엇을 공개하지 않는지는 한 단계의 기준이 아니라 블로그 전체의 제약이라 common에 둔다. `blog.md`는 요약, 이 문서는 상세 정본이다.
  - `decisions/`: 이전 `editorial/decisions/`의 기록 전부. 파일 이름과 본문을 그대로 두고 링크만 고친다. 기록 조건과 형식은 `decisions/README.md`에 합친다.
- **editorial 판본은 보관한다.** 옮기기 직전의 `editorial/` 전체를 `_archive/editorial-2026-11-17/`에 복사해 두고 `editorial/` 폴더는 없앤다. 옮기지 않은 2026-05-01 감사 기록은 보관본에만 있다.
- **층의 이름과 구성은 blog에 맞춘다.** Reference의 guidance가 개발 계약을 담는 것과 달리, blog의 guidance는 글쓰기 기준이다. guidance README가 editorial README의 "언제 무엇을 읽는가" 표와 "반드시 지키는 것 / 비춰 보는 것"의 구분, "렌즈는 단계가 아니다"를 이어받는다. 렌즈 묶음은 하위 폴더(`lenses/`)로 유지한다. 단계와 렌즈를 구별하는 것이 이 기준의 핵심이어서 평면에 섞지 않았다.
- **본문은 바꾸지 않고 머리말과 자기 위치만 고친다.** YAML 머리말(작성일·목적·사용 방식·관련)은 본문 첫 문단으로 바꾸고, 제목과 `editorial/`을 가리키던 문장을 새 위치에 맞췄다. 기준의 내용은 이번에 다시 쓰지 않았다.
- **사이트 계약은 옮기지 않는다.** `site/docs/`와 `site/decisions/`는 사이트가 계속 소유한다. 사이트 문서에서 `editorial/` 경로를 가리키던 문장만 새 위치로 바꿨다.
- **진입점을 하나로 맞춘다.** root `CLAUDE.md`·`README.md`, `blog-write`·`record-work`·`create-context-workspace`, writing agent의 Claude·Codex 정의, Work 지침과 Spec·Ticket 작성 기준, `content/` 안내가 새 경로를 가리킨다.

## 기각한 대안

- **editorial을 guidance의 본체로 인정하고 Project의 안내 문서만 줄인다.** Main이 앞서 추천한 방향이었다. 글쓰기 기준이 `editorial/`과 `context/` 두 곳에 진입점을 두는 상태가 그대로 남고, 사용자가 기대한 통합이 아니어서 택하지 않았다.
- **공개 경계를 guidance에 둔다.** 내용에 변환 방법과 멈춤 신호가 있어 작업 기준처럼 보이지만, 원천 수집·Work 기록·사이트 문서에서도 읽힌다. 원고 작업의 기준 묶음 안에 두면 그 독자들이 글쓰기 폴더를 거쳐야 해서 common에 두었다.
- **렌즈를 guidance 평면에 섞는다.** 단계와 렌즈를 구별하는 것이 이 기준의 핵심이라 `lenses/` 하위 폴더를 유지했다.

## 범위

`context/project/` 전체(README, MAINTENANCE, REFERENCE, common, guidance, decisions), `context/README.md`·`USAGE.md`, `context/work/`의 지침과 운영 문서, root `CLAUDE.md`·`README.md`, `.claude/skills/`, `.claude/agents/`, `.codex/agents/`, `content/drafts/README.md`, `content/backlog/pilab-publishing-plan.md`, `site/`의 CLAUDE·README·docs·agent·skill 안내 가운데 `editorial/` 경로 문장, `_archive/`.

진행 중인 [001 Workspace](../../../_archive/work-2026-12-28/workspaces/001-ai-workspace-adoption/README.md)의 current 문서는 새 경로에 맞추고, 날짜별 records 안의 `editorial/` 링크는 그때 가리킨 판본인 보관본으로 돌렸다.

## 비목표

- 기준 본문(단계의 책임, 결과 계약, 글 유형, 렌즈, 공개 경계, 발행 전 확인의 내용)을 다시 쓰지 않는다. 옮긴 뒤 첫 글에서 맞지 않는 부분이 드러나면 그때 고친다.
- Personal 층을 지금 만들지 않는다. 저자 개인에게 붙은 `edit-patterns`는 guidance의 렌즈로 두고, Personal 층을 만들 때 옮길 첫 후보로 적어 둔다.
- 지난 결정 기록과 Work records의 본문을 새 구조에 맞춰 고쳐 쓰지 않는다. 기록 안의 `editorial/...` 경로 문장은 그때의 위치로 둔다.
- `site/decisions/`의 지난 기록은 고치지 않는다.

## 근거

- 사용자의 정정(위 원문).
- [Project 관리 계약](../../../_archive/context-meta-2026-12-30/MAINTENANCE.md)의 "승인된 주제별 Owner 이동" 절차: 옮길 의미와 소비자 확인 → 주 책임에 맞는 층에 온전한 본문 → 이전 문서는 남은 역할로 좁히거나 이동 → 진입점과 진행 중 Workspace 맞춤. 경쟁하는 현재 정본을 남기지 않는다.
- ai-workspace Reference의 Project README: guidance는 관련 작업에서 지킬 계약·이유·적용·검증을 소유하고, 승인된 이동을 마친 범위는 Project 본문이 현재 의미를 소유하며 이전 문서는 근거·역사로만 남는다.

## 후속 점검

- 다음 글 Work에서 Project README → guidance README → 필요한 문서로 기준을 찾아 쓸 수 있는지, 예전처럼 여러 경로를 조립해야 하는지 본다.
- `common/blog.md`와 `public-boundary.md`, `voice` 렌즈의 "모든 글 공통"이 같은 공개 원칙을 세 번 말한다. 첫 글에서 어긋남이 생기면 어느 쪽을 줄일지 정한다.
- guidance 문서들의 본문에는 아직 영어 제목(`Output Contracts`, `Article Types`, `Reader Flow` 등)과 editorial 시절의 서술이 남아 있다. 고칠 필요가 확인되면 문서별로 다룬다.
- Personal 층을 만들지, `edit-patterns`를 옮길지는 첫 글 뒤에 본다.
