# 02 Project·Work 구조와 스킬 적용

## 맡은 결과와 범위

다음 작업이 블로그 수준의 맥락과 작업 단위의 형식을 같은 자리에서 찾고, 글쓰기·기록·생성·논의를 정해진 역할로 수행할 수 있게 한다. 범위는 [Spec 01](../spec/01-problem-goal-scope.md)의 1차 항목 가운데 보관을 뺀 전부다.

- Project 층: `context/project/` (README, MAINTENANCE, REFERENCE, common·current 본문, guidance·decisions 안내)
- context 진입과 공통 읽기: `context/README.md`, `context/USAGE.md`
- Work 층: `context/work/` (Work 지침, Workspace 구성, 생성·전환, 문서 작성, Spec·Ticket 기준)
- 스킬: `blog-write` 재작성, `record-work`·`create-context-workspace`·`work-discussion`·`shared` 추가, `.agents/skills/` 연결
- root `CLAUDE.md`·`README.md` routing, 결정 기록과 대체된 결정의 상태 표시

## 실행 맥락과 접근

- Reference는 ai-workspace commit `eb27d21a`의 `reference-project/`이고, 절차는 `apply-context-harness`다([source](../../../source/index.md)).
- Project 층·context 진입·routing·결정 기록은 Main이 직접 썼다. Work 층과 세 스킬은 subagent 하나, `blog-write`는 다른 subagent 하나가 Reference와 blog 원자료를 읽고 적응했다. 두 subagent에게 준 지시에는 사용자의 결정과 경로 계획 말고도 Main이 정한 설계가 함께 들어 있었다. Work 쪽에는 스킬 원본 위치와 router 관례를, `blog-write` 쪽에는 모드별 참여 역할·원고 변경 결정권·검토 입력을 줬다. 지시에서는 이것들도 "사용자와 정한 결정"이라는 제목 아래 묶었지만, 사용자가 항목별로 확인한 것은 아니다([분석·판단 기록](../../../records/2026-11-16-01-analysis-and-decisions.md)).
- 책임별로 그대로 둔 것·적응한 것·뺀 것은 [적용 기록](../../../records/2026-11-16-02-application.md)이 소유한다.

## 완료 조건과 확인 방법

- 바꾼 Markdown의 상대 링크가 모두 열리고, `.agents/skills/` symlink가 같은 원본으로 이어진다.
- 스킬 frontmatter가 유효하고 root `CLAUDE.md`에서 각 스킬과 Work 지침을 찾을 수 있다.
- Reference 샘플의 흔적(Request policy, default timeout 등)이 적용 결과에 남지 않았다.
- 독립 검토의 P1이 해결됐다([Ticket 03](03-session-record-and-review.md)).

## 현재 상태와 실제 결과

작성 끝, 커밋 전. 두 subagent의 반환을 받아 Main이 남은 판단을 맞췄다(work-discussion의 호출 조건, Workspace를 여는 조건, editorial 색인·drafts 안내·observer의 읽을 자료). 바뀐 Markdown 60개의 상대 링크 380개 가운데 열리지 않던 3개는 기록 담당이 분석 기록을 만든 뒤 모두 열렸다. `.agents/skills/` symlink 5개와 router symlink 2개, 스킬 frontmatter는 정상이다. Reference 샘플의 흔적은 이 Workspace의 기록 문서에만 남아 있고, 이는 제외 내역을 설명하는 provenance다. 독립 검토는 [Ticket 03](03-session-record-and-review.md)에서 한다.

2026-11-17: 사용자가 `blog-write`가 `development` 흐름을 그대로 따랐다고 정정했고, 그 역할 구조(작성자·개선 검토자·검증자, 모드별 역할 흐름 표, references 네 개)는 [Ticket 05](05-blog-write-round-loop.md)의 회차 구조로 대체됐다. 1판은 `_archive/harness/2026-11-17-blog-write-round-loop/`에 보관했다. Project·Work 층과 기록·생성·논의 스킬은 이 Ticket의 결과 그대로다. 다만 같은 날 `editorial/`의 글쓰기 기준이 Project 층으로 옮겨져, 이 Ticket이 안내 껍데기로 만든 Project의 `guidance/`·`decisions/`가 지금은 정본이다([이관 기록](../../../records/2026-11-17-05-editorial-into-project.md)). 위의 "editorial 색인"은 당시 위치다.
