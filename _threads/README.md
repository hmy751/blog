# `_threads` — 작업 단위 목록

끝이 있고 여러 세션에 걸치는 일의 진행을 두는 곳이다. 이어 갈 때는 단위의 `recover.md`부터 읽는다. 여는 법, 단위 안의 구성, 결론을 보내고 닫는 법은 [THREADS 지침](../guides/THREADS.md)에 있다.

| 단위 | 상태 | 하려는 것 | 결과가 간 곳 |
| --- | --- | --- | --- |
| [`002-first-article-check`](002-first-article-check/README.md) | 보류 | 실제 글 한 편을 쓰며 `blog-write` 회차 구조와 작업 단위 구성이 맞는지 확인한다 | 아직 없음 |
| [`003-ai-writing-method`](003-ai-writing-method/README.md) | 진행 중 | AI와 글을 쓰는 방법을 다룬 외부 자료를 지금 글쓰기 skill·기준과 견주고, 무엇을 바꿀지 정한다 | [output/index.md](003-ai-writing-method/output/index.md) (`.agents/skills/blog-write/`, `context/guidance/`, 에이전트 2개, `guide-router.py`, `blog-prepublish-check.mjs`, 결정 기록 — 회귀 검증·파일럿 대기) |

`001`은 이전 Work 구조로 진행한 ai-workspace 적용 작업이다. [`_archive/work-2026-12-28/`](../_archive/work-2026-12-28/workspaces/001-ai-workspace-adoption/README.md)에 보관했고, 번호는 겹치지 않게 이어 쓴다.
