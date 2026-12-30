# 반영한 글쓰기 구조

2026-12-29에 저장소에 반영한 구조의 요약이다. 실제로 따를 내용은 아래 링크가 가리키는 문서가 갖고, 왜 이렇게 정했는지는 [결정 기록](../../../context/decisions/2026-12-29-writing-harness-overhaul.md)에 있다. 그 뒤 바뀐 것은 [004의 결과](../../004-blog-eval-rubric/output/index.md)에 있고, 아래 링크만 지금 위치에 맞췄다.

```text
인터뷰 → 설계 → 초고 + 저자 첫 읽기 → [세션을 새로 연다] → 편집(내용 → 흐름·감량 → 문장 → 질감) → 발행
```

## 무엇이 어디에 있나

| 맡는 것 | 실제 위치 |
| --- | --- |
| 저장소에 무엇이 있고 언제 쓰는지 | [CLAUDE.md](../../../CLAUDE.md)의 「여기서 쓰는 것」 표 |
| 글쓰기 흐름, 저자가 정하는 것, 상태 네 가지 | [blog-write](../../../.agents/skills/blog-write/SKILL.md). 단계별 방법과 AI 티 목록은 스킬 안의 닫힌 문서에 있다. `.claude/skills/blog-write`는 이 정본을 가리키는 symlink다 |
| 새 세션에 맡기는 일의 약속 | [장면 찾기](../../../.agents/skills/blog-write/references/scene-collect.md), [첫 독자로 읽기](../../../.agents/agents/write-first-reader.md), [깎인 질감 대조](../../../.agents/skills/blog-write/references/texture-check.md) |
| 어떤 흐름으로 쓰든 남는 기준 | [voice, visuals, publish](../../../context/guidance/INDEX.md) |
| 전용 agent | `blog-first-reader`, `blog-evidence-checker`. Claude(`.claude/agents/`)와 Codex(`.codex/agents/`)의 등록 파일이 `.agents/agents/`의 같은 문서를 읽는다 |
| 글을 두는 자리와 읽고 멈추는 경계 | [GUIDANCE-BOUNDARY](../../../guides/GUIDANCE-BOUNDARY.md), `.claude/hooks/guide-router.py`(Claude Code만) |
| 코드로 막는 것 | [발행 전 검사 스크립트](../../../scripts/blog-prepublish-check.mjs)의 `repo`, `draft`, `publish` 모드 |
| 이전 기준과 agent | [guidance 보관본](../../../_archive/guidance-2026-12-29/README.md), `_archive/harness/2026-12-29-writing-harness-overhaul/` |

## 지키려는 것

- **저자의 말을 앞에서 모아 끝까지 잇는다.** 인터뷰에서 붙인 `[앵커-N]`을 설계에 원문으로 넣고, 초고에 쓰고, 편집 끝에서 남아 있는지 본다.
- **전체 구조를 세 안으로 견준다.** 저자가 고르거나 섞는다.
- **쓰는 세션은 하나, 읽는 세션은 따로 둔다.** 다른 세션은 보고만 한다.
- **편집은 네 층을 한 번씩 돈다.** 통과할 때까지 되풀이하지 않는다. 도입, 전환, 결말, 저자가 짚은 구간은 세 버전을 내고 저자가 고른다.
- **오래 남을 기준과 지금 모델의 버릇을 막는 목록을 섞지 않는다.** 뒤의 것은 걷어 낼 수 있어야 한다.
- **예외가 없는 것만 코드로 막는다.** AI 티는 세지 않고 읽어서 판단한다.

## 초안에서 달라진 것

[초안 여덟 개](../records/2026-12-28-initial-proposal/blog-write.md)는 2026-12-28에 만든 초안이며 기록으로만 남겼다. 지금 따를 문서가 아니다.

| 초안 | 반영한 것 |
| --- | --- |
| 문서 여덟 개. `blog-write`만 스킬에, 일곱 개는 `guidance/`에 | 절차는 스킬 안으로, `guidance/`에는 영구 기준 세 개만 |
| `sentences` 하나에 말투와 AI 티 | 말투는 `voice`, AI 티는 스킬 안의 임시 목록 |
| agent 넷 | 전용 agent 둘. 장면 찾기와 질감 대조는 스킬 안에서 새 세션에 맡김 |
| 도입만 두세 안 | 전체 구조 세 안을 고른 뒤 도입 |
| 질감은 편집 앞뒤를 비교 | 인터뷰 원문까지 셋을 비교 |
| 내용 편집 뒤 늘 저자 확인 | 주제, 도입, 순서, 저자의 생각이 달라질 때만 확인 |
| 한글 도식 제약, 유형을 섞지 않는 선, 말투 참고본의 기간이 빠짐 | `visuals`와 `voice`에 되살림 |
