# 결과가 있는 곳

이 단위에서 나온 산출물의 실제 위치다. 2026-12-29에 반영했고 아직 커밋하지 않았다. 여기에는 사본을 두지 않는다.

| 산출물 | 위치 | 뜻 |
| --- | --- | --- |
| 글쓰기 흐름 | [blog-write](../../../.agents/skills/blog-write/SKILL.md) | 인터뷰부터 발행까지의 입구. 단계별 문서는 이 입구에서 찾는다. `.claude/skills/blog-write`는 이 정본의 symlink다 |
| 영구 기준 | [guidance](../../../context/guidance/INDEX.md) | `voice`, `visuals`, `publish` |
| 전용 agent | [첫 독자](../../../.claude/agents/blog-first-reader.md), [사실 대조](../../../.claude/agents/blog-evidence-checker.md) | Codex 포인터는 `.codex/agents/`에 있다. 둘이 함께 읽는 닫힌 면의 정본은 `.agents/agents/reference/`다 |
| 진입 지침과 경계 | [CLAUDE.md](../../../CLAUDE.md), [GUIDANCE-BOUNDARY](../../../guides/GUIDANCE-BOUNDARY.md) | 무엇이 있고 어디까지 읽는지. 훅은 `.claude/hooks/guide-router.py` |
| 검사 스크립트 | [blog-prepublish-check.mjs](../../../scripts/blog-prepublish-check.mjs) | 공개 경계, 링크, 글 정보, 한글 도식 |
| 맥락의 구조 | [context README](../../../context/README.md) | 중간 폴더 `project/`를 없애고 입구를 하나로 합쳤다 |
| 이유 | [결정 기록](../../../context/decisions/2026-12-29-writing-harness-overhaul.md), [기준의 형성 자료](../../../context/guidance/_background/README.md) | 견준 안, 사용자의 말, 다시 볼 신호 |
| 회귀 시험 세트 | [eval-fixtures](../current/eval-fixtures.md) | 과거 원고 세 편과 판정 기준. 단위가 열려 있는 동안 여기서 고친다 |
| 이전 판본 | [guidance 보관본](../../../_archive/guidance-2026-12-29/README.md) | 이전 스킬과 내린 agent는 `_archive/harness/2026-12-29-writing-harness-overhaul/`에 있다 |

다음에 읽을 것은 [recover.md](../recover.md)에서 고른다.
