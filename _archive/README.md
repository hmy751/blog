# _archive

지금 구조에서 쓰지 않는 이전 작업 기록을 보관한다. 새 작업은 여기에 쓰지 않는다.

## workspaces/

2026-11-16에 `content/workspaces/`를 그대로 옮겼다. 여기 있는 작업 단위는 `active-state`·`core`·`process`·`src`로 나눈 이전 형식이다. ai-workspace를 기준으로 새로 세우는 Work 구조와 함께 두면 어느 쪽이 현재 형식인지 헷갈려서 통째로 보관했다.

| 폴더 | 무엇이었나 | 멈춘 지점 |
| --- | --- | --- |
| `ai-native-topic-research-2026-07-20/` | AI-native 주제 탐색과 그 주제의 글 작성 | 2026-08-03 이후 멈춤. 쓰다 만 원고 3편이 `src/`에 있다 |
| `ai-native-quality-core-research-2026-07-28/` | Current 글 작업에서 반복된 품질 실패를 조사한 하네스 연구 | 2026-07-29 사용자 판단 대기에서 멈춤 |

## harness/

현재 하네스에서 내린 skill·agent 파일을 바꾼 날짜별로 보관한다. 지우지 않고 나중에 무엇이었는지 볼 수 있게 둔다.

| 폴더 | 무엇이었나 |
| --- | --- |
| `2026-11-17-blog-write-round-loop/` | `blog-write` 1판과 상세 네 개, 내린 agent 셋(`blog-structure-critic`, `blog-shaping-editor`, `blog-tone-critic`)의 Claude·Codex 정의 |

## editorial-2026-11-17/

2026-11-17에 글쓰기 기준을 `editorial/`에서 `context/project/`로 옮기기 직전의 `editorial/` 폴더 전체다. 안내와 이전·지금 위치 대응표는 [README.archive.md](editorial-2026-11-17/README.archive.md)에 있다. 이 폴더 안의 `README.md`는 그때의 editorial 색인이다.

## 읽는 방법

- 지난 작업의 기록과 원천으로만 읽는다. 안에 적힌 기준·판단·상태는 그때의 것이며 지금 작업의 기준이 아니다.
- 새 Work가 이 안의 원고나 원천을 이어 쓰려면 그 Work의 source에서 이 경로를 가리킨다. 목표·독자·중심 같은 합의는 새 Work에서 다시 정한다.
- 두 작업 단위의 로컬 지침 파일 `AGENTS.md`(주제 탐색 쪽은 그 symlink인 `CLAUDE.md`까지)를 `AGENTS.archived.md`, `CLAUDE.archived.md`로 이름을 바꿨다. 이 폴더의 원고나 원천을 읽을 때 Claude Code나 Codex가 이전 형식의 지침을 자동으로 불러오지 않게 하려는 것이다. 내용은 고치지 않았다.
- 옮기면서 고친 것은 발행글을 가리키던 링크 12개의 경로와 위 이름 변경에 따른 링크 1개뿐이다. 옮기기 전부터 열리지 않던 링크(발행 뒤 사라진 `src/ai-self-check.md` 등)는 그대로 두었다.
