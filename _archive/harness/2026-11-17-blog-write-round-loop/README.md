# blog-write를 회차 구조로 바꾸며 내린 하네스 파일

2026-11-17에 `blog-write`를 회차(round) 구조로 다시 쓰면서 현재 하네스에서 내린 파일이다. 지운 것이 아니라 나중에 무엇이었는지 볼 수 있게 여기에 모았다. 바꾼 이유는 [결정 기록](../../../context/project/decisions/2026-11-17-blog-write-round-loop.md)에 있다.

| 경로 | 무엇이었나 | 왜 내렸나 |
| --- | --- | --- |
| `blog-write-v1/SKILL.archived.md` | 2026-11-16에 쓴 `blog-write` 1판. 작성자·개선 검토자·검증자 역할표, 요청 모드별 역할 흐름표 | ai-workspace `development` 스킬의 흐름(작성 → 개선 검토 → 검증 → 회수)을 거의 그대로 옮겨, editorial의 글 단계와 기존 agent를 흐름에 녹이지 못했다 |
| `blog-write-v1/references/` | 1판의 상세 네 개(writing, review, verification, execution) | 회차 구조에서는 Main이 직접 쓰고 다른 눈의 입력 경계를 agent 정의가 가진다. 남길 규칙은 새 `blog-write` 본문과 두 agent로 옮겼다 |
| `agents/claude/`, `agents/codex/`의 `blog-structure-critic` | 구조·논리 순서·근거 배치를 보고 재작성과 부분 수정을 가르는 critic | 회차마다 새로 부르는 개선 검토자가 Material·Shaping·Texture를 함께 본다. 점검 질문은 `editorial/core/workflow.md`의 Shaping과 `lenses/developer.md`에 남아 있다 |
| 같은 폴더의 `blog-shaping-editor` | 중심 질문, 흐름, 단락 기능, 보강·삭제·이동을 제안하는 editor | structure-critic과 맡은 판단이 겹쳤고, 개선 검토자가 같은 판단을 맡는다. 점검 질문은 workflow의 Shaping, `lenses/reader-flow.md`, `core/output-contracts.md`에 남아 있다 |
| 같은 폴더의 `blog-tone-critic` | 목소리를 voice·edit-patterns 기준으로 점검하는 critic | 2026-08-03 작업에서도 이미 "fresh reviewer가 Texture까지 보므로 별도 tone-critic 호출은 기본에 없다"고 정했다. 점검 질문은 `lenses/voice.md`, `lenses/edit-patterns.md`에 남아 있다 |

## 읽는 방법

- 지금 기준이 아니다. 현재 원고 작업은 [blog-write](../../../.claude/skills/blog-write/SKILL.md)를 따른다.
- 1판의 `SKILL.md`는 스킬로 발견되지 않도록 `SKILL.archived.md`로 이름을 바꿨고, references가 그 파일을 가리키는 링크만 고쳤다. 나머지 상대 링크는 원래 위치(`.claude/skills/blog-write/references/`) 기준이라 여기서는 열리지 않는다. 내용은 고치지 않았다.
- agent 정의는 `git mv`로 옮겨서 이전 변경 이력을 따라갈 수 있다. 1판 `blog-write`와 references는 커밋 전에 대체돼 이 폴더가 첫 커밋이다.
