# 결과가 있는 곳

이 단위에서 나온 산출물의 실제 위치다. 2026-12-30에 반영하고 커밋했다. 여기에는 사본을 두지 않는다.

| 산출물 | 위치 | 뜻 |
| --- | --- | --- |
| 최상위 기준·바닥선 | [north-star](../../../context/common/north-star.md) | 바닥선, 관심·납득·인상의 최상위 기준, 규칙이 부딪칠 때의 우선순위. `blog.md`와 `blog-eval`에 나뉘어 있던 것을 독립한 정본으로 세웠다 |
| 조립식 평가지 스킬 | [blog-eval](../../../.agents/skills/blog-eval/SKILL.md) | 원고를 고치지 않고 층별로 진단한다. `.claude/skills/blog-eval`은 이 정본의 symlink다 |
| Tier 0 정량 계기판 | [blog-eval-telemetry.mjs](../../../scripts/blog-eval-telemetry.mjs) | 합불 판정 없이 산문 호흡·구조·실물 비중·주석을 출력하는 참고 계기판 |
| 일급 에이전트 셋 | [@blog-design-advisor](../../../.agents/agents/write-design-advisor.md), [@blog-first-reader](../../../.agents/agents/write-first-reader.md), [@blog-evidence-checker](../../../.agents/agents/write-evidence-checker.md) | 부르는 약속과 맡은 쪽의 방법을 `.agents/agents/`에 나란히 두었다. 설계 조언자는 규칙 문서 없이 재료만으로 제안과 반론을 낸다 |
| 영구 기준·흐름 교정 | [voice](../../../context/guidance/voice.md), [visuals](../../../context/guidance/visuals.md), [blog-write](../../../.agents/skills/blog-write/SKILL.md) | 10% 감량·횟수 제한 폐기, 개발 용어 오탐 방지, `Allowed, Not Required`, 제작 해명문 금지, 단일 세계 연쇄 심화형 |
| 운영 지침 | [CONTEXT](../../../guides/CONTEXT.md), [GUIDANCE-BOUNDARY](../../../guides/GUIDANCE-BOUNDARY.md), [CLAUDE.md](../../../CLAUDE.md) | `context/` 본문을 다루는 다섯 문서를 하나로 합쳤고, 독립된 에이전트로 둘 기준과 격리 경계를 적었다. 진입표는 15행이다 |
| 훅 | `.claude/hooks/guide-router.py` | 에이전트 닫힌 면 인식, 설계 조언자·첫 독자의 금지 열람 차단, 보정 답안지는 늘 한 번 묻기 |
| 검사 스크립트 | [blog-prepublish-check.mjs](../../../scripts/blog-prepublish-check.mjs) | 코드 펜스 뒤 주석의 미리보기 위치 수정, 검사 범위에 `.agents/`·루트 입구·사이트 입구 문서 추가 |
| 보관한 것 | [_archive](../../../_archive/README.md), [대체된 결정](../../../context/decisions/README.md) | 합치기 전 `context/` 관리 문서, 발행을 마친 PI Lab 초안, `context/decisions/superseded/`의 결정 여덟 개 |
| 결정·형성·검증 기록 | [결정 기록](../../../context/decisions/2026-12-30-blog-eval-and-design-advisor.md), [캘리브레이션·스모크 기록](../records/2026-12-30-calibration-and-smoke.md), [최상위 기준의 형성 자료](../../../context/common/_background/north-star/README.md), [guidance 형성 자료](../../../context/guidance/_background/context.md) | 채점 결과, 사용자 결정과 AI 안의 구분 |

다음에 읽을 것은 [recover.md](../recover.md)에서 고른다.
