# Blog

직접 운영하는 공개 블로그의 원고, 글쓰기 운영 기준, 격리된 사이트 구현(`site/`)의 본거지다(발행면 `platform: Blog`).

## 어디서든 지킬 것

- 맡지 않은 일의 `*.internal.md`는 열지 않는다. 일을 맡기거나 결과를 받아 쓰거나 다른 영역을 참조할 때는 열린 문서까지만 읽고, 그 일을 직접 할 때만(검토·점검 포함) 입구나 열린 문서가 가리키는 닫힌 문서를 연다.
- 공개 저장소이므로 내부 로컬 경로, 비공개 코드 원문, 개인 메모·평가 원문, AI 생성 서명을 커밋 대상 문서(`content/`, `_threads/`, `context/`, `guides/`)에 남기지 않는다.
- 원천으로 읽은 다른 프로젝트 파일은 요청 없이 수정하지 않으며, `site/`는 `content/posts/`를 읽기 전용으로만 참조한다.
- `_archive/`는 과거 기록·원천으로만 읽고 현재 기준으로 삼지 않는다.
- 커밋 메시지는 `prefix: 한글 요약`(`post:`, `draft:`, `harness:`, `script:`, `meta:`), 한 커밋 한 주제로 쓰고, `harness:`·`meta:`는 본문에 배경 1~3줄을 남긴다. 상세 하네스 변경 기록은 [BACKGROUND](guides/BACKGROUND.md)를 따른다.

## 여기서 쓰는 것

하려는 일에 맞는 줄을 골라 스킬은 부르고(부를 수 없으면 링크를 연다), 에이전트에는 맡기고, 지침과 목차는 연다.

| 종류 | 이름 | 맡는 것 | 언제 |
| --- | --- | --- | --- |
| 스킬 | [blog-write](.agents/skills/blog-write/SKILL.md) | 글 인터뷰·설계·초고·편집·발행 흐름 | 새 글을 쓰거나 초안·발행 글을 고치거나 검토할 때, `content/drafts/**`, `content/posts/**`, `content/notes/**` |
| 에이전트 | @blog-first-reader | 맥락 없는 첫 독자 읽기 시험 ([약속](.agents/skills/blog-write/references/first-read.md)) | 원고만으로 무엇이 읽히고 어디서 막히는지 시험할 때 |
| 에이전트 | @blog-evidence-checker | 사실·수치·시점·공개 경계 대조 ([약속](context/guidance/publish.md)) | 발행 전 점검이나 원고 사실·공개 경계를 단독 검증할 때 |
| 지침 | [guidance](context/guidance/INDEX.md) | 블로그 영구 목소리·시각 자료·발행 기준 | 원고 말투 기준본·도식 형식·발행 요건을 볼 때, `content/posts/**` |
| 지침 | [public-boundary](context/common/public-boundary/INDEX.md) | 원천을 공개 글로 바꾸는 경계 | 외부 코드·로그·회사 경험·메모를 글 재료나 기록으로 옮길 때 |
| 지침 | [THREADS](guides/THREADS.md) | 여러 세션에 걸치는 작업 단위 운영 | 작업을 열고 이어 가고 닫을 때, `_threads/**` |
| 지침 | [BACKGROUND](guides/BACKGROUND.md) | 형성 자료와 결정 기록 규칙 | 기준·하네스의 뜻을 바꾸거나 이유를 남길 때, `context/decisions/**`, `guides/_background/**` |
| 지침 | [MAINTENANCE](context/MAINTENANCE.md) | Project 맥락·기준 본문 관리 | 블로그 원칙·발행 현황·기준 본문을 고칠 때, `context/**`, `!context/decisions/**` |
| 지침 | [GUIDANCE-BOUNDARY](guides/GUIDANCE-BOUNDARY.md) | 글의 자리와 `*.internal.md` 경계 | 지침·스킬·에이전트를 새로 두거나 나눌 때, `.agents/**`, `.claude/agents/**`, `.codex/agents/**`, `guides/**` |
| 지침 | [site](site/CLAUDE.md) | 커스텀 블로그 사이트 구현과 렌더링 계약 | 사이트 코드·스타일·계약을 다룰 때, `site/**` |
| 목차 | [context](context/README.md) | 블로그 정체성과 현재 발행 현황 | 블로그 목적·독자, 발행 목록, 멈춘 원고를 찾을 때 |
| 목차 | [_threads](_threads/README.md) | 작업 단위 목록 | 진행 중이거나 지난 작업 단위를 찾을 때 |

백틱 경로를 처음 고칠 때는 `.claude/hooks/guide-router.py`가 그 줄을 한 번 알려 준다(Claude Code만).
