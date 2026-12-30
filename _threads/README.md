# `_threads` — 작업 단위 목록

끝이 있고 여러 세션에 걸치는 일의 진행을 두는 곳이다. 이어 갈 때는 단위의 `recover.md`부터 읽는다. 여는 법, 단위 안의 구성, 결론을 보내고 닫는 법은 [THREADS 지침](../guides/THREADS.md)에 있다.

| 단위 | 상태 | 하려는 것 | 결과가 간 곳 |
| --- | --- | --- | --- |
| [`002-first-article-check`](002-first-article-check/README.md) | 완료(12/29 개편으로 대체) | 실제 글 한 편을 쓰며 `blog-write` 회차 구조와 작업 단위 구성이 맞는지 확인한다 | 산출물 없음. 회차 구조는 [2026-12-29 결정](../context/decisions/2026-12-29-writing-harness-overhaul.md)이 대체했고, 새 글로 확인하는 일은 003과 004로 넘어갔다 |
| [`003-ai-writing-method`](003-ai-writing-method/README.md) | 완료 | AI와 글을 쓰는 방법을 다룬 외부 자료를 지금 글쓰기 skill·기준과 견주고, 무엇을 바꿀지 정한다 | [output/index.md](003-ai-writing-method/output/index.md) (`blog-write`, `context/guidance/`, 에이전트 2개, 훅, 검사 스크립트, 결정 기록) |
| [`004-blog-eval-rubric`](004-blog-eval-rubric/README.md) | 완료 | 예전 발행 글·AI 협업 글·파일럿 원고와 현재·이전 가이던스·저자 발화를 격리 대조 조사해 최상위 기준·설계 조언자·조립식 평가지를 설계·검증한다 | [output/index.md](004-blog-eval-rubric/output/index.md) (`context/common/north-star.md`, `blog-eval`, `@write-design-advisor`, `guides/CONTEXT.md`, 훅·검사 스크립트 보강, 결정 기록) |

지금 열린 단위는 없다. 새 흐름으로 첫 글을 쓸 때는 그 글의 단위를 새로 열고, [004가 넘긴 항목](004-blog-eval-rubric/current/state.md#새-글의-단위로-넘긴-것)을 함께 본다.

`001`은 이전 Work 구조로 진행한 ai-workspace 적용 작업이다. [`_archive/work-2026-12-28/`](../_archive/work-2026-12-28/workspaces/001-ai-workspace-adoption/README.md)에 보관했고, 번호는 겹치지 않게 이어 쓴다.
