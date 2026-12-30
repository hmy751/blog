# 003-ai-writing-method

- 상태: 완료. 2026-12-29에 구현하고 회귀 시험을 거쳐 2026-12-30에 커밋했다(`4245273`). 뒤에 드러난 부족은 [004](../004-blog-eval-rubric/README.md)가 이어받았다.
- 하려는 것: Felix Rieseberg의 글 「The slop machine is a great editor」와 이를 다룬 영상을 분석하고, 이 블로그가 지금 AI와 글을 쓰는 방식(글쓰기 skill·agent와 `context/`의 기준)에 비춰 본다. 그 위에서 무엇을 바꾸고 무엇을 그대로 둘지 사용자와 정한다.
- 다루지 않는 것: 사용자와 정하기 전에 skill이나 기준을 고치는 일. 형성 자료(`_background/`)를 채우는 일은 별개로 진행한다.
- 결과가 간 곳: [output/index.md](output/index.md) (`.agents/skills/blog-write/`, `context/guidance/`, 독립 에이전트 2개, `CLAUDE.md`, `guide-router.py`, `blog-prepublish-check.mjs`, `decisions/2026-12-29-writing-harness-overhaul.md`)
- 다시 볼 때: [recover.md](recover.md)
