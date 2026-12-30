# Blog

공개 블로그 원고, 글쓰기/발행 하네스, 격리된 커스텀 블로그 사이트 구현을 함께 관리하는 작업 공간이다.

원고는 root `content/`, 글쓰기 기준과 블로그 맥락은 `context/`, 진행 중인 일은 `_threads/`가 소유하고, 사이트 앱 구현은 `site/` 안에만 둔다.

## Structure

| Path | Role |
| --- | --- |
| `content/posts/` | 실제 발행 중인 글 소스와 앞으로 공개할 글 원고 |
| `content/drafts/` | 공개 전 초안 |
| `content/backlog/` | 발행 계획, 시리즈 후보, 글감 |
| `_archive/` | 지금 구조에서 쓰지 않는 이전 작업 기록 보관소. 읽기 전용 |
| `context/common/` | 글의 최상위 기준, 블로그의 목적·독자·다루는 영역, 원천을 공개 글로 바꾸는 경계 |
| `context/current/` | 지금의 발행 현황과 사이트가 원고에 거는 제약 |
| `context/guidance/` | 원고에 계속 적용되는 말투·시각 자료·발행 기준 |
| `context/decisions/` | 글쓰기 기준·skill·agent·context 구조를 바꾼 이유 |
| `_threads/` | 여러 세션에 걸치는 일의 작업 단위 |
| `guides/` | 저장소 운영 지침. `context/` 본문(`CONTEXT`), 작업 단위(`THREADS`), 형성 자료(`BACKGROUND`), 글의 자리와 여닫는 경계(`GUIDANCE-BOUNDARY`). 맡지 않은 쪽도 읽는 열린 면(`*.md`)과 맡은 쪽만 읽는 닫힌 면(`*.internal.md`)으로 나뉜다 |
| `site/` | 커스텀 블로그 사이트 앱의 격리된 구현 루트 |
| `site/docs/` | 사이트 구현 경계, content/design contract |
| `site/decisions/` | 사이트 구현과 사이트 전용 하네스 변경 기록 |
| `.claude/` | Claude Code용 agent 등록 파일과 훅, `.agents/skills/`를 가리키는 skill symlink |
| `.codex/` | Codex용 agent 등록 파일 |
| `.agents/` | 글쓰기 skill, writing agent, 하네스와 운영 지침을 관리하는 시스템 메인테이너(`@blog-system-maintainer`)의 정본 |
| `scripts/` | 글쓰기 운영 보조 스크립트 |

기존 Gatsby 프로젝트와 그 안의 과거 글은 `../blog-archive-2026-05-01-gatsby/`에 보존했다. Gatsby 프로젝트의 글은 새 blog로 가져오지 않고, 실제 발행 중인 글 소스만 `content/posts/`로 가져왔다.

## Naming

발행 글은 `content/posts/YYYY-MM-DD-slug.md` 형식으로 둔다. 디렉토리 기본 정렬이 곧 발행일 순서가 되도록 파일명 날짜와 frontmatter `date`를 맞춘다.

## Commit Messages

이 repo의 커밋 메시지는 `prefix: 한글 요약` 형식으로 쓴다. 공개 글, draft, 글쓰기 하네스처럼 글쓰기 맥락이 중요한 저장소이므로 커밋 기록도 같은 언어로 남긴다.

권장 prefix:

- `post:` — 발행 글 추가, 발행일/메타데이터 보정
- `draft:` — 공개 전 초안 작성과 수정
- `harness:` — 글쓰기 기준(`context/`), skill/agent, 글쓰기 운영 흐름 보강
- `script:` — 글쓰기 운영 스크립트 수정
- `meta:` — README, CLAUDE/AGENTS, repo 운영 규칙 수정

규칙:

- 제목은 한 줄로, `무엇을 어떤 상태로 만들었는지`가 보이게 쓴다.
- `DistilBERT`, `PI Lab`, `frontmatter`처럼 기술명과 고유명사는 원문 표기를 유지한다.
- 커밋 하나는 한 주제만 담는다: 글 발행, 발행일 보정, 하네스 보강, 스크립트 수정처럼 분리한다.
- 단순 발행일 보정처럼 맥락이 자명한 작업은 제목만으로 충분하다.
- `harness:`와 `meta:`처럼 이후 작업 방식에 영향을 주는 커밋은 본문에 배경과 의도를 1~3줄로 남긴다.
- writing 하네스 변경이 새 렌즈, 새 축, agent/skill 역할 변경처럼 이후 글쓰기 방식에 영향을 주면 `context/decisions/`에 별도 기록을 남긴다.
- 사이트 구현과 사이트 전용 하네스 변경은 `site/decisions/`에 기록한다.
- 예: `post: DistilBERT 파인튜닝 실험 글 발행`, `harness: 포트폴리오 신호 글쓰기 하네스 보강`.

## Current Boundary

- 이 repo의 root는 콘텐츠와 글쓰기 운영 기준의 본거지다.
- 사이트 앱 코드는 `site/` 아래에만 둔다.
- `context/`는 공식 Claude/Codex 폴더가 아니라, skill과 agent가 참조하는 블로그 맥락과 글쓰기 기준이다. 2026-11-17 이전의 `editorial/` 판본은 `_archive/editorial-2026-11-17/`에 있다.
- root `.claude/`, `.codex/`, `.agents/`는 글쓰기·발행 하네스와 그 하네스의 관리 전용이다.
- 사이트 전용 agent/skill이 필요하면 `site/.claude/`, `site/.codex/`, `site/.agents/` 아래에 둔다.
- `dev-hub`와 `pilab` 자료는 read-only source로 참조한다.
- 공개 글에는 내부 경로, 코드 원문, 면접 피드백 원문을 옮기지 않는다.
- 사이트는 `content/posts`를 읽을 수 있지만 원고를 직접 rewrite하지 않는다.
- 사이트 구현 경계는 `site/docs/platform-boundary.md`를 따른다.
