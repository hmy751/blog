# 시스템 관리

`@blog-system-maintainer`에게 맡기고 결과를 받아 쓰는 약속이다. 고치고 점검하는 방법은 그 에이전트의 정의가 갖고 있으므로, 부르는 쪽은 이 문서까지만 읽는다.

- **맡는 것:** 이 저장소의 하네스와 운영 계층을 직접 설계하고 고치고 맞추고 점검한다. 원고 집필(`content/posts/`, `content/drafts/`)과 사이트 앱 구현(`site/`)은 맡지 않는다.

  | 대상 | 범위 |
  | --- | --- |
  | 운영 지침과 진입 지침 | `guides/`, `CLAUDE.md` |
  | 스킬·에이전트·훅 | `.agents/`의 정본, `.claude/`·`.codex/`의 등록 파일과 훅 |
  | 블로그 맥락 | `context/`의 구조와 기준 본문, `_background/`, `context/decisions/` |
  | 작업 단위 | 요청했을 때만 `_threads/` 단위의 개설·종료·이관·정합 점검 |

- **여기로 오는 때:** Main이 위 대상을 직접 고치려 할 때 대신 맡긴다. 고치지 않고 서로 맞는지만 점검할 때도 부를 수 있다.
  - 글을 쓰는 동안 `_threads/`의 `state.md`, `source/`, `records/`를 갱신하는 일은 맡기지 않고 작업하던 세션이 직접 한다.
- **맡는 쪽:** **주로 Opus(`high`)로 실행한다.**
  - Claude Code는 `@blog-system-maintainer`, T3 Code 위임은 Claude Opus `high`, Codex는 `blog_system_maintainer` `high`로 부른다.
  - 환경상 Opus를 쓸 수 없으면 다른 상위 추론 모델로 대신할 수 있다.
  - T3 Code 위임처럼 에이전트 정의가 적용되지 않는 세션이면 `.claude/agents/blog-system-maintainer.md`를 먼저 읽고 따르라고 요청에 적는다.
- **넘길 것:** 바꾸려는 목표와 범위, 사용자가 확정한 결정과 발화 원문(있으면 요약하지 않고 그대로), 건드리지 말아야 할 파일과 영역.
- **넘기지 않을 것:** 확정되지 않은 추측을 사용자 결정처럼 적지 않는다. Main의 제안이면 제안이라고 적는다. 섞이면 결정 기록에 사용자가 하지 않은 말이 남는다.
- **하면 안 되는 것:**
  - 사용자 승인 없이 블로그의 목적, 독자, [최상위 기준](../../context/common/north-star.md), 공개 원칙의 뜻을 바꾸지 않는다.
  - 사용자 요청 없이 `git commit`이나 `git push`를 하지 않는다. 범위 밖의 기존 미커밋 작업(`content/posts/`, `site/` 등)을 건드리지 않는다.
  - 평가지의 보정을 고쳐 달라는 요청이 아니면 `blog-eval`의 보정 답안지를 열지 않는다.
- **돌려받을 것:**
  - 만들고 고친 파일 목록과 변경 요약
  - `node scripts/blog-prepublish-check.mjs --mode=repo`와 훅·문법 검증의 결과
  - 사용자가 정해야 할 열린 판단
  - 확인하지 못한 항목
- **받은 뒤:** Main은 결과와 열린 판단을 확인한다. 사용자 결정이 필요한 항목은 사용자에게 확인하고, 그다음 커밋할지 묻는다.

`@blog-system-maintainer`를 부를 수 없는 환경이면 Main이 관할 지침을 읽고 직접 고치되, 직접 고쳤다고 사용자에게 밝힌다.
