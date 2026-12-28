# 05 blog-write 회차 구조 재설계

## 맡은 결과와 범위

Ticket 02에서 `development`의 역할 구조로 다시 쓴 `blog-write`를 글쓰기에 맞는 흐름으로 바꾼다. 사용자는 그 결과가 "너무 대놓고 developement스킬을 따른것 같더라고"라며 editorial의 글 단계와 기존 agent를 통합해야 한다고 정정했다(원문과 과정은 [재설계 기록](../../../records/2026-11-17-04-blog-write-round-loop.md)).

바꾼 결과는 다음과 같다.

- **흐름**: Main이 원고를 쓰고, 회차마다 작성 맥락을 모르는 새 검토자가 읽으며, Main이 그 보고를 Material → Shaping → Texture 순으로 회수해 막힌 층에 이름을 붙이고, 중심·장면·구성·해석이 바뀌는 것만 저자에게 묻는다. 회차는 최대 세 번이다. 서로 다른 새 검토자가 연속 두 회차에서 막힘이 없다고 보고하고 저자가 자기 글로 받아들이면 끝난다. Prepublish는 회차 밖에서 한 번 한다.
- **agent**: 단계마다 두지 않고 분리할 이유(새 눈, 맥락 분리, 병렬, 도구 제한)가 있을 때만 부른다. 새 `blog-improvement-reviewer`(회차마다 기본 한 명)와 `blog-first-reader`(중심·흐름이 바뀐 회차에만)를 두고, `blog-structure-critic`·`blog-shaping-editor`·`blog-tone-critic`은 삭제하지 않고 보관했다.
- **글 Work의 Spec·Ticket 기준**: 쓰기 전 합의(독자와 최소 결과, 글 유형과 목소리 기준 글, 목표 수준, 공개 경계, 끝낼 조건)와 회차마다 다시 열 수 있는 현재 구성안(중심 질문, 대표 장면, 절 순서)을 나눴다. Ticket은 회차 하나다.

이번 범위가 아닌 것: 글쓰기 기준(lens·guard·article-types)의 본문, Project의 guidance·decisions 안내 문서 정리, polish에 문장을 끌어올리는 일을 넣을지, Personal 층. 이 가운데 Project 정리는 같은 날 사용자 정정으로 editorial 이관이 이뤄지며 사실상 수행됐다([이관 기록](../../../records/2026-11-17-05-editorial-into-project.md)). 나머지는 첫 글 뒤에 정한다.

## 실행 맥락과 접근

- 사용자는 2판 청사진을 보고 "그래 editorial등 기존 에이전트나 이런건 삭제보단 잘 archive에 저장해서 놔줘 나중에 뭔지 볼수 있게 그리고 청사진대로 한 번 진행해봐"라고 지시했다. Main은 이를 청사진과 세 추천(통합 범위는 첫 글 뒤로, 보관된 작업의 운영 규칙을 의도적으로 빌림, 안 쓰는 agent 셋을 보관)의 승인으로 읽었다. 운영 규칙의 차용은 이 해석에 기대며, 사용자가 항목별로 말하지는 않았다.
- 설계 근거는 셋이다. 하나는 외부 조사로 얻은 "쓰는 쪽은 하나, 검토자는 작성 맥락을 공유하지 않는다"는 방향이다. 다른 하나는 다른 모델(Fable, effort high)의 독립 검토로, 7~8월 이 블로그의 실제 글 작업이 회차 반복이었다는 기록을 근거로 들었다. 마지막은 그 보관 기록 자체(2026-08-03 계획, 2026-08-01 논의)다. 출처와 핵심 발견은 재설계 기록에 있다.
- 실제 변경은 모두 Main이 했다. 정본은 [`blog-write`](../../../../../../../.claude/skills/blog-write/SKILL.md), [결정 기록](../../../../../../../context/project/decisions/2026-11-17-blog-write-round-loop.md), [Spec 작성](../../../../spec-and-tickets/SPEC.md)·[Ticket 작성](../../../../spec-and-tickets/TICKET.md)이다.

## 완료 조건과 확인 방법

- `blog-write`, 새 agent의 Claude·Codex 정의, Spec·Ticket 기준, 연결 문서가 같은 흐름을 말하고, 내린 agent와 옛 역할 이름이 현재 문서에 남지 않는다.
- 내린 파일이 삭제되지 않고 `_archive/harness/2026-11-17-blog-write-round-loop/`에 있으며, 보관본이 자동으로 skill이나 agent가 되지 않는다.
- 바꾼 Markdown의 상대 링크가 열린다.
- `blog-harness-observer`의 점검 결과를 Main이 처리했다.
- 사용자가 결과를 보고 커밋을 승인했다.
- 실제 효과는 [Ticket 04](04-first-article-application.md)의 첫 글에서 확인한다. 이 Ticket의 완료가 그 확인을 대신하지 않는다.

## 현재 상태와 실제 결과

작성과 observer 처리 끝, 커밋 전.

- 보관: 내린 agent 셋의 Claude·Codex 정의와 `blog-write` 1판(`SKILL.archived.md`, references 네 개)이 보관 위치에 있고, `_archive/README.md`에 `harness/` 절이 생겼다.
- 재작성: `blog-write`는 references 없이 한 파일이다. 새 agent 둘의 Claude·Codex 정의가 생겼다.
- 연결(당시 경로 기준): root `CLAUDE.md`, `README.md`, `editorial/README.md`, `editorial/core/workflow.md`, `work-discussion`, `blog-harness-observer`, `content/drafts/README.md`, `context/work/CLAUDE.md`, `EXECUTION-CRITERIA.md`, 2026-11-16 결정 기록의 대체 표시를 맞췄다. lens 세 곳(`developer`, `portfolio-signal`, `reader-flow`)은 내린 agent 이름으로 된 주체 문장과 절 제목만 단계 이름으로 바꿨다. 빈 `editorial/context/`를 설명하던 줄도 뺐다(폴더는 남음).
- observer: 판정 adjust. P1(001 기록)은 기록 담당자의 반영으로, P2 두 건과 P3는 Main의 수정으로 처리했다. 처리 내역은 [재설계 기록 9절](../../../records/2026-11-17-04-blog-write-round-loop.md#9-observer-점검과-그-처리)에 있다. 결정 기록의 범위·비목표·후속 점검도 그에 맞췄고, 독립 검토를 인용한 문장도 원문대로 고쳤다.
- 링크 검사: 재작성 직후 476개 가운데 열리지 않은 31개는 모두 보관한 1판 references 안의 원래 위치 기준 링크였다. observer 처리 뒤 `_archive/`·001 밖의 바뀐 현재 Markdown 링크 313개가 모두 열렸다.
- 등록: 이 세션의 agent 목록에 새 agent 둘이 오르고 내린 셋이 빠졌다. 새 agent를 실제로 불러 보지는 않았다.
- 글 Work의 Spec을 한 파일로 시작할 수 있게 한 것은 Main의 결정이다. Main이 사용자에게 물었지만 답을 받지 않았고, 2판 청사진에도 없었다.
- 이 Ticket 뒤 editorial 문서가 `context/project/`로 옮겨졌다. 위에 적은 `editorial/...` 경로는 당시 위치이고, 지금은 `guidance/writing-stages/INDEX.md`·`guidance/lenses/` 등이다(같은 날 [Ticket 06](06-content-policy-adoption.md)에서 일부 기준이 폴더로 한 번 더 옮겨졌다). 대응표는 `_archive/editorial-2026-11-17/README.archive.md`에 있다.
- 남은 것: 사용자의 결과 확인과 커밋 승인, 첫 글에서의 실제 사용.
