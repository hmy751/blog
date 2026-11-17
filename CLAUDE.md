# Blog Project Guide

이 repo는 직접 운영하는 공개 블로그의 콘텐츠 원고, 글쓰기 운영 기준, 격리된 커스텀 사이트 구현 루트의 본거지다. 외부 발행 플랫폼명을 frontmatter에 남기지 않고, 공개 원고의 기본 발행면은 `Blog`로 둔다.

## 역할 경계

| 영역 | 역할 |
| --- | --- |
| `content/posts/` | 직접 블로그에 올릴 공개 원고의 source. frontmatter `platform`은 `Blog`로 둔다. |
| `content/notes/` | 공개할 짧은 노트 source. 없으면 사이트 Note 화면은 빈 상태로 둔다. |
| `content/drafts/` | 공개 전 초안. 원천 자료에서 가져온 글도 먼저 여기에 둔다. |
| `content/backlog/` | 발행 계획, 시리즈 후보, 글감 목록. |
| `_archive/` | 지금 구조에서 쓰지 않는 이전 작업 기록 보관소. 기록과 원천으로만 읽고 새 작업을 쓰지 않는다. 보관 이유와 읽는 방법은 `_archive/README.md`를 따른다. |
| `context/project/` | 블로그 수준의 맥락. 목적·독자·공개 경계(`common/`), 발행 현황(`current/`), 글쓰기 기준(`guidance/`), 여러 기준·skill·agent·context 구조에 걸친 결정(`decisions/`). 한 기준에 속하는 형성 자료는 그 기준 폴더의 `_background/`에 있다. 진입은 `context/project/README.md`. |
| `context/work/` | 작업 단위별 현재 의미·기록·재개 안내. 진입은 `context/work/CLAUDE.md`. |
| `site/` | 커스텀 블로그 사이트 앱의 격리된 구현 루트. 앱 코드, 라우팅, Markdown renderer, RSS/sitemap, 사이트 검증을 둔다. |
| `site/docs/` | 사이트 구현 경계, content/design contract. |
| `site/decisions/` | 사이트 구현과 사이트 전용 하네스 변경의 decision record. |
| `.claude/skills/` | Claude Code용 skill 원천. 글쓰기 수행(`blog-write`)과 작업 기록·생성·논의(`record-work`, `create-context-workspace`, `work-discussion`). |
| `.agents/skills/` | Codex가 읽을 수 있는 skill 브릿지. 원천은 `.claude/skills/`. |
| `.claude/agents/` | Claude Code용 writing report-only agents. 재료를 찾는 agent(source-collector, material-partner), 회차마다 새로 읽는 눈(improvement-reviewer, first-reader), 확인용 agent(evidence-checker, texture-keeper), 하네스 observer로 나뉜다. |
| `.codex/agents/` | Codex용 writing report-only agents. Claude agent와 의미를 맞추되 포맷은 따로 둔다. |

같은 관심사를 전역 문서와 대상 경로의 로컬 `AGENTS.md`/`CLAUDE.md`가 모두 정의하고 충돌하면 대상 경로에 가장 가까운 로컬 guide를 우선한다. `_archive/` 아래에 남은 이전 지침은 여기서 말하는 로컬 guide가 아니다. 로컬 guide가 다루지 않은 관심사는 전역 owner 문서를 따른다.

## 작업 단위와 맥락

- 진행 중인 작업을 이어가거나 `context/work/`의 Workspace 문서를 읽고 고치기 전에 [context/work/CLAUDE.md](context/work/CLAUDE.md)를 끝까지 읽는다. Work 운영 규칙과 기록 담당 연결은 그 파일이 소유한다.
- 작업 단위의 종류는 고정하지 않는다. 글 한 편, 주제 탐색, 하네스 개선, 사이트 기능은 예시다. 같은 목표는 같은 Workspace에서 잇는다. 독립된 목표를 따로 관리하자는 요청이 있으면 새 Workspace를 연다([생성·전환 계약](context/work/workspaces/CREATE-AND-TRANSITION.md)). 맥락이 자명한 작은 수정은 Workspace 없이 처리한다.
- 새 독립 Workspace를 열거나 기존 작업을 후속 Workspace로 나눌 때는 [create-context-workspace](.claude/skills/create-context-workspace/SKILL.md)를 쓴다. 기존 Workspace의 재진입·수정에는 쓰지 않는다.
- 작업 기록 요청이나 작업·논의 정리에는 [record-work](.claude/skills/record-work/SKILL.md)를 쓴다. 같은 대화의 기록 담당자를 재사용하며 원문 판단과 Work 직접 갱신을 맡긴다.
- 사용자가 `/work-discussion`(Codex는 `$work-discussion`)으로 직접 부르면 [work-discussion](.claude/skills/work-discussion/SKILL.md)으로 쓰기 전에 원하는 결과와 지킬 경계를 맞춰 Spec에 잇는다. 일반 대화나 자연어 의도만으로는 시작하지 않는다.
- 블로그의 목적·독자·공개 원칙과 현재 발행 현실은 [context/project/README.md](context/project/README.md)에서 질문별로 고르고, 맥락의 선택·대조·재사용은 [context/USAGE.md](context/USAGE.md)를 따른다. 이미 확보한 맥락으로 충분하면 전체를 다시 읽지 않는다.
- Project 본문을 고칠 때는 [관리 계약](context/project/MAINTENANCE.md)을 직접 적용한다. record-work는 Project 본문을 고치지 않는다.
- `_archive/`는 이전 구조의 기록이다. 근거로 읽을 수 있지만 그 안의 기준·상태를 현재 기준으로 옮기지 않는다.

## 사이트 구현 경계

커스텀 블로그 사이트는 이 repo 안의 `site/`에 둔다. 같은 repo에 있어도 root `content/`·`context/`와 `site/`는 다른 레이어다.

- `site/`는 앱 코드, UI 컴포넌트, Markdown renderer, RSS/sitemap, metadata, 배포/검증 스크립트를 소유한다.
- `context/project/guidance/`는 글쓰기 기준에 집중하고, 사이트 디자인 토큰이나 구현 계약을 소유하지 않는다.
- 사이트 구현 문서는 [site/docs/platform-boundary.md](site/docs/platform-boundary.md), [site/docs/CONTENT_CONTRACT.md](site/docs/CONTENT_CONTRACT.md), [site/docs/DESIGN_CONTRACT.md](site/docs/DESIGN_CONTRACT.md)를 따른다.
- root `.claude/`, `.codex/`, `.agents/`는 글쓰기·발행 하네스와 작업 기록·생성·논의 스킬 전용이다.
- 사이트 전용 agent/skill이 필요하면 `site/.claude/`, `site/.codex/`, `site/.agents/` 아래에 둔다.
- 사이트는 `content/posts`를 source로 읽을 수 있지만 원고를 직접 rewrite하지 않는다. 원고 수정은 root `content/`에서 [공개 경계](context/project/common/public-boundary/INDEX.md)와 [발행 전 확인](context/project/guidance/prepublish-check.md)을 기준으로 처리한다.

## 원천 자료 정책

프로젝트 코드, 작업 기록, 기존 글, 공식 문서, 외부 프로젝트 자료는 글쓰기의 source/evidence로 읽을 수 있다. 단, 공개 글에는 해석된 문장만 남긴다.

- 내부 경로, 미션 코드 원문, 면접 피드백 원문, 개인 메모 문장을 그대로 옮기지 않는다.
- sprint 자료, 회고 메모, 작업 로그는 재료다. 문장을 그대로 붙이지 않고 블로그 문맥으로 다시 쓴다.
- 원천으로 읽은 다른 프로젝트의 파일은 사용자가 요청하지 않는 한 수정하지 않는다.

자세한 기준은 [원천을 공개 글로 바꾸는 경계](context/project/common/public-boundary/INDEX.md)를 따른다.

## 글쓰기 운영

- 글쓰기 기준은 [context/project/guidance/](context/project/guidance/README.md)가 소유한다. 그 README에서 지금 요청에 필요한 문서만 골라 읽는다. 모든 렌즈와 writing agent를 한 번에 적용하지 않는다.
- 글쓰기 단계, 현재 원고에 맞는 시작점, 단계 전환은 [writing-stages](context/project/guidance/writing-stages/INDEX.md), 작업 결과 형식은 [output-contracts.md](context/project/guidance/output-contracts.md), 글 유형별 material signature는 [article-types](context/project/guidance/article-types/INDEX.md)가 소유한다.
- 원고를 새로 쓰거나 고치거나 검토하거나 발행을 준비할 때는 [blog-write](.claude/skills/blog-write/SKILL.md)를 쓴다. Main이 원고를 쓰고 회차마다 새 검토자의 보고를 글 단계로 회수하며, 어떤 agent를 언제 부르는지와 끝낼 조건을 정한다. 발동 계약은 skill description이 소유하고, root guide는 단계·article type·lens 기준을 다시 정의하지 않는다.
- writing agent는 단계마다 두지 않고 새 눈, 맥락 분리, 병렬 처리, 도구 제한이 필요한 자리에만 부른다. agent 호출은 단계 자체가 아니며 자동 순차 호출하지 않는다.
- 발행 직전에는 `blog-evidence-checker`, 필요한 source 확인, `node scripts/blog-prepublish-check.mjs`, [prepublish-check.md](context/project/guidance/prepublish-check.md)를 기준으로 확인한다. 누가 어떤 확인을 맡는지는 [blog-write의 발행 전 점검](.claude/skills/blog-write/SKILL.md#발행-전-점검은-회차-밖에서-한-번-한다)을 따른다.

## 글쓰기 기준 소유권

- [guidance README](context/project/guidance/README.md)는 지금 요청에 필요한 기준 문서를 찾는 단일 색인이다.
- `guidance/`의 `writing-stages`, `output-contracts`, `article-types`, `reference-use`는 단계, 작업 결과, 글 유형, 레퍼런스 사용을 소유한다.
- `guidance/lenses/`는 voice, developer, portfolio signal, reader flow, supporting materials, edit patterns의 판단 기준을 소유한다. 렌즈는 단계가 아니다.
- 원천의 공개 경계는 `common/public-boundary/`, 발행 전 확인은 `guidance/prepublish-check.md`가 소유한다.
- 레퍼런스에서 추출한 재사용 가능한 패턴은 `guidance/reference-use/`의 나눈 본문(`INDEX.<패턴>.md`)으로 둔다.
- 폴더로 둔 기준(`README.md` + `INDEX.md` + `_background/`)에서 지금 적용할 내용은 `INDEX.md`에 있고, `_background/`는 그 기준을 만든 의도·선택·근거를 보존한다. 기준의 의미를 바꿀 때만 읽는다. 구성 원칙은 [CONTENT-POLICY](context/CONTENT-POLICY.md)를 따른다.
- 각 기준의 상세 내용은 해당 소유 문서에서 읽고 root guide, skill, agent에 반복하지 않는다.
- 2026-11-17 이전의 `editorial/` 판본은 `_archive/editorial-2026-11-17/`에 있다. 현재 기준으로 읽지 않는다.
- 참고 기준은 글을 템플릿에 끼우는 규칙이 아니라 현재 원고를 판단하는 점검 기준으로 사용한다.

## 공개 원고 기준

`content/posts/`에 들어가는 글은 다음을 만족해야 한다.

- `title`, `date`, `author`, `readTime`, `platform`, `tags` frontmatter가 있고, `platform` 값은 `Blog`다.
- 발행 예정 글의 `date`는 `TBD`가 아니라 실제 날짜다.
- 파일명은 `YYYY-MM-DD-slug.md` 형식이고, 앞의 날짜가 frontmatter `date`와 일치한다.
- 내부 로컬 경로와 private source 문장이 없다.
- Claude/Codex 생성 흔적이 없다.
- 편집 중 남긴 `supporting-material candidate` 주석이 없다.
- 글 안의 수치, 시점, 사람, 기술 용어가 원천 자료와 충돌하지 않는다.

발행 결정, 매체 선택, 최종 톤은 사용자 결정 영역이다.

## 커밋 메시지 규칙

- 이 repo의 커밋 메시지는 `prefix: 한글 요약` 형식으로 쓴다.
- 권장 prefix는 `post:`, `draft:`, `harness:`, `script:`, `meta:`다.
- 커밋 제목은 한 줄로, `무엇을 어떤 상태로 만들었는지`가 보이게 쓴다.
- 기술명, 제품명, 파일 포맷, 하이퍼파라미터 이름은 원문 표기를 유지한다. 예: `DistilBERT`, `frontmatter`, `lr`.
- 글 발행, 날짜 보정, 하네스 보강, 스크립트 수정처럼 한 커밋에는 한 주제만 담는다.
- 단순 발행일 보정처럼 맥락이 자명한 작업은 제목만으로 충분하다.
- `harness:`와 `meta:`처럼 이후 작업 방식에 영향을 주는 커밋은 본문에 배경과 의도를 1~3줄로 남긴다.
- 예: `post: DistilBERT 파인튜닝 실험 글 발행`, `harness: 포트폴리오 신호 글쓰기 하네스 보강`.

## 하네스 변경 기록

- 새 렌즈, 새 축, 새 단계, writing agent/skill 역할 변경처럼 이후 글쓰기 방식에 영향을 주는 하네스 변경은 decision record를 남긴다. 기준 폴더의 `_background/records/`와 [context/project/decisions](context/project/decisions/README.md) 가운데 어디에 둘지는 [CONTENT-POLICY의 결정 기록을 둘 곳](context/CONTENT-POLICY.md#결정-기록을-둘-곳)을 따른다. 기준의 의미를 바꾸면 그 폴더의 `_background/context.md`도 함께 맞춘다.
- `context/` 구조, Work 운영 기준, 작업 기록·생성·논의 skill의 역할을 바꾸는 변경은 `context/project/decisions/`에 남긴다.
- 사이트 구현과 사이트 전용 agent/skill 변경은 [site/decisions](site/decisions)에 decision record를 남긴다.
- 기록에는 배경, 기존 하네스가 놓친 문제, 결정, 적용 범위, 비목표, 근거, 후속 점검을 담는다.
- writing 하네스 관련 수정 뒤 구조 드리프트가 의심되면 `blog-harness-observer`를 report-only로 호출해 제3자 관찰을 받는다. 이 agent는 normal writing flow에 끼지 않고, 하네스 내용을 자기 안에 누적하지 않는다.
- 커밋 메시지는 변경 요약과 짧은 의도를 남기고, decision record는 나중에 왜 그 기준이 생겼는지 복원하는 자료로 쓴다.
- 오타, 링크, 이미 합의된 기준의 작은 polish는 decision record를 생략할 수 있다.
