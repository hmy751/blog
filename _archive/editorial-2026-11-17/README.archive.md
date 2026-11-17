# editorial 보관본 (2026-11-17)

2026-11-17에 `editorial/`의 글쓰기 기준을 `context/project/`로 옮기며, 옮기기 직전의 `editorial/` 폴더를 그대로 복사해 둔 것이다. 지금 기준이 아니다. 나중에 무엇이 어떻게 바뀌었는지 볼 때 읽는다.

- 이 폴더의 `README.md`는 그때의 `editorial/README.md`다. 이 안내문만 새로 썼다.
- 안의 파일은 고치지 않았다. 폴더 밖을 가리키는 상대 링크(`../CLAUDE.md`, `../.claude/...` 등)는 원래 위치 기준이라 열리지 않는다.
- 이 판본에는 같은 날 앞서 한 회차 구조 변경(`blog-write` 재설계)으로 고친 `core/workflow.md`, 세 렌즈, `README.md`가 반영돼 있다. 그 변경 전 판본은 git 커밋 `e5214e4`에 있다.
- 왜 옮겼는지는 [결정 기록](../../context/project/decisions/2026-11-17-editorial-into-project-context.md)에 있다.

## 어디로 옮겼나

같은 날 [CONTENT-POLICY](../../context/CONTENT-POLICY.md)를 들이면서 일부 기준을 폴더(`README.md`·`INDEX.md`·`_background/`)로 한 번 더 옮겼다. 아래 표는 그 뒤의 위치다.

| 이전 위치 | 지금 위치 |
| --- | --- |
| `README.md`(색인) | `context/project/guidance/README.md`로 다시 씀 |
| `core/workflow.md` | `context/project/guidance/writing-stages/INDEX.md` |
| `core/output-contracts.md` | `context/project/guidance/output-contracts.md` |
| `core/article-types.md` | `context/project/guidance/article-types/INDEX.md` |
| `core/reference-use.md` | `context/project/guidance/reference-use/INDEX.md` |
| `reference-profiles/technical-blog-page-cadence.md` | `context/project/guidance/reference-use/INDEX.technical-blog-page-cadence.md` |
| `lenses/*.md` (여섯 개) | `context/project/guidance/lenses/` 아래. reader-flow·supporting-materials·developer·portfolio-signal은 `<렌즈>/INDEX.md`, voice·edit-patterns는 `<렌즈>.md` |
| `guards/source-policy.md` | `context/project/common/public-boundary/INDEX.md` |
| `guards/prepublish-check.md` | `context/project/guidance/prepublish-check.md` |
| `decisions/*.md` | 한 기준에 속하는 15개는 그 기준 폴더의 `_background/records/`, 나머지는 `context/project/decisions/` (파일 이름 그대로, 링크만 고침). 목록은 [decisions 안내](../../context/project/decisions/README.md)에 있다 |
| `decisions/README.md` | `context/project/decisions/README.md`에 합침 |
| `audits/2026-05-01-harness-posts-audit.md` | 옮기지 않음. 이 보관본에만 있다 |

옮긴 문서는 머리말(작성일·목적·사용 방식·관련 링크의 YAML)을 본문 첫 문단으로 바꾸고, 제목과 자기 위치를 가리키는 문장, `editorial/`을 가리키던 문장을 새 위치에 맞게 고쳤다. 기준의 본문은 바꾸지 않았다.
