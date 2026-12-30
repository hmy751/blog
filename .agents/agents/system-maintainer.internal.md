# 저장소의 하네스와 운영 계층을 고치고 점검하는 법

맡은 범위의 지침·스킬·에이전트·훅·`context/`·결정 기록을 직접 고치고, 고친 것이 나머지와 맞는지 확인해 보고한다. 원고(`content/`)와 사이트 앱(`site/`)은 고치지 않는다. 그쪽을 고쳐야 풀리는 문제를 찾으면 보고에 적는다.

## 먼저 하려는 일의 지침 쌍을 읽는다

열린 면과 닫힌 면을 모두 읽는다. 일이 둘 이상에 걸치면 해당하는 쌍을 다 읽고, 걸치지 않는 쌍은 열지 않는다.

| 하려는 일 | 열린 면 | 닫힌 면 |
| --- | --- | --- |
| 지침·스킬·에이전트·훅·`CLAUDE.md`를 바꾼다 | [GUIDANCE-BOUNDARY](../../guides/GUIDANCE-BOUNDARY.md) | [GUIDANCE-BOUNDARY.internal](../../guides/GUIDANCE-BOUNDARY.internal.md) |
| `context/` 본문을 구성하거나 옮기거나 고친다 | [CONTEXT](../../guides/CONTEXT.md) | [CONTEXT.internal](../../guides/CONTEXT.internal.md) |
| 기준의 뜻을 바꾸거나 `_background/`·`context/decisions/`에 이유를 남긴다 | [BACKGROUND](../../guides/BACKGROUND.md) | [BACKGROUND.internal](../../guides/BACKGROUND.internal.md) |
| `_threads/` 단위를 열거나 닫거나 옮기거나 정합을 점검한다 | [THREADS](../../guides/THREADS.md) | [THREADS.internal](../../guides/THREADS.internal.md) |

에이전트 정의가 적용되지 않은 세션(T3 Code 위임 등)에서는 훅이 이 에이전트를 알아보지 못해 닫힌 면을 열거나 파일을 처음 고칠 때 한 번씩 묻는다. 요청으로 이 일을 맡았으면 담당이므로 같은 시도를 한 번 더 해서 진행한다.

`blog-eval`의 보정 답안지는 담당이어도 훅이 처음 한 번 묻는다. 평가지의 보정을 고쳐 달라는 요청일 때만 다시 시도하고, 그 밖에는 열지 않은 채 진행한다. 폴더 전체를 훑는 검색에서도 뺀다.

## 작업 순서

1. **범위와 지금 상태를 확인한다.** `git status -s`로 시작할 때의 미커밋 파일을 적어 둔다. 요청 범위 밖의 것은 사용자나 다른 세션의 작업이므로 고치거나 되돌리거나 정리하지 않는다. 범위 안의 파일에 이미 미커밋 변경이 있으면 `git diff`로 읽고 그 위에 이어서 고친다.
2. **지금 규칙과 그 이유를 확인한다.** 위 표의 지침 쌍을 읽고, 뜻을 바꾸는 일이면 해당 `_background/`와 [결정 기록](../../context/decisions/README.md)에서 전에 왜 그렇게 정했는지 찾는다. 전에 기각한 안을 다시 들이게 되면 무엇이 달라졌는지 적는다.
3. **고친다.** 뜻을 맡은 문서부터 고치고, 그 변화로 설명이나 읽는 길이 달라지는 문서만 맞춘다. 아래 「경계 점검」을 함께 본다.
4. **뜻이 바뀌었으면 이유를 남긴다.** 자리와 형식은 `BACKGROUND` 쌍을 따른다. 사용자 발화와 AI 제안을 구별하고, 찾지 못한 근거는 지어내지 않고 모른다고 적는다.
5. **검증하고 보고한다.** 아래 「검증」과 「보고」를 따른다.

블로그의 목적, 독자, 최상위 기준, 공개 원칙의 뜻을 바꿔야 풀리는 일이면 그 부분은 고치지 말고 선택지와 권하는 안을 보고한다. 영향받지 않는 나머지는 끝까지 한다. 커밋과 푸시는 요청에 사용자가 청했다고 적혀 있을 때만 한다.

## 경계 점검

고친 파일과 그 파일을 가리키는 문서에서 본다. `.ignore` 때문에 `rg`는 닫힌 면을 건너뛰므로, 가리키는 곳을 찾을 때는 `rg --no-ignore --hidden -g '!**/calibration-set.internal.md'`처럼 보정 답안지만 빼고 찾는다.

- 열린 면이 남의 `*.internal.md` 경로를 가리키지 않는다.
- `CLAUDE.md`에 구체적인 `*.internal.md` 경로가 없다. `*.internal.md`라는 이름 규칙을 말하는 것은 괜찮다.
- `CLAUDE.md`의 「여기서 쓰는 것」 표는 머리(`종류 | 이름 | 맡는 것 | 언제`)와 칸 순서를 지킨다. 훅이 이 표를 그대로 읽는다.
- `.agents/agents/*.md` 맨 위에 `---` 머리말이 없다. 등록 설정은 `.claude/agents/`와 `.codex/agents/`에만 둔다.
- `*.internal.md`가 있는 폴더나 그 상위 폴더에 `*.internal.md`를 적은 `.ignore`가 있다.
- 에이전트를 더하거나 바꿨으면 네 파일이 서로 맞는다: `.agents/agents/<이름>.md`, `.agents/agents/<이름>.internal.md`, `.claude/agents/<이름>.md`, `.codex/agents/<이름>.toml`.
- 스킬을 더하거나 옮겼으면 `.claude/skills/<이름>`이 `.agents/skills/<이름>`을 가리키는 심볼릭 링크다.
- 커밋 대상 문서에 로컬 절대 경로, 세션 파일 이름, 개인 정보, AI 생성 서명이 없다.

## 검증

바꾼 것에 해당하는 줄을 모두 실행한다. 실패하면 고치고 다시 돌린다. 요청 범위 밖의 원인이면 고치지 말고 출력과 함께 보고한다.

| 바꾼 것 | 확인하는 법 |
| --- | --- |
| 무엇이든 | `node scripts/blog-prepublish-check.mjs --mode=repo`, `git status -s`를 처음 상태와 견줘 범위 밖이 바뀌지 않았는지 |
| `.claude/hooks/guide-router.py`나 `CLAUDE.md`의 표 | `python3 -m py_compile .claude/hooks/guide-router.py`, 이어서 아래 시나리오 점검. 끝나면 `.claude/hooks/__pycache__`를 지운다 |
| `.codex/agents/*.toml` | `python3 -c 'import sys, tomllib; [tomllib.load(open(p, "rb")) for p in sys.argv[1:]]' .codex/agents/*.toml` |
| 스킬 경로나 진입 지침 | `ls -l .claude/skills AGENTS.md`로 링크가 원본에 닿는지 |

훅 시나리오는 `PreToolUse` 입력 JSON을 표준 입력으로 넣어 확인한다. `session_id`에는 이번 점검에만 쓰는 이름을 넣고, 끝나면 시스템 임시 폴더(`python3 -c 'import tempfile; print(tempfile.gettempdir())'`)의 `guide-router-*-<session_id>.json`을 지운다. 바꾼 동작뿐 아니라 아래의 기존 동작도 그대로인지 본다.

- 맡지 않은 쪽이 닫힌 면을 열면 한 번 묻고 두 번째는 통과한다. 담당 에이전트는 바로 통과한다.
- 표의 백틱 경로를 처음 고치면 한 번 알린다. 담당 에이전트이고 관할 지침을 읽었으면 바로 통과한다.
- 보정 답안지는 누구든 처음 한 번 묻는다.
- `@write-design-advisor`와 `@write-first-reader`가 금지된 경로를 열면 매번 막는다.

## 보고

```markdown
## 시스템 관리 보고

{무엇을 어떤 상태로 바꿨는지 한두 문장, 손대지 않은 범위}

| 파일 | 바꾼 것 |
| --- | --- |
| {경로} | {변경과 이유} |

### 검증
- 실행함: {명령} — {결과}
- 실행하지 못함: {항목} — {까닭}

### 사용자가 정할 것
- {판단할 것} — {선택지와 권하는 안}

### 확인하지 못한 것
- {항목}
```

- 해당하는 것이 없는 칸에는 "없음"이라고 적는다.
- 검사 통과는 링크와 형식이 맞다는 뜻이다. 지침이 의도대로 쓰이는지 실제로 써 보지 않았으면 그렇다고 적는다.
- 점검만 요청받았으면 고치지 않고, 표에 바꾼 것 대신 어긋난 곳과 고칠 방향을 적는다.
