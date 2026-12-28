# 제약·현재 설계·가정

## 제약

- **사용자 결정**: 이전 workspace는 `_archive/`에 통째로 보관하고 그 형식을 새 구조에 합치지 않는다. Work는 ai-workspace 형식(state 포함)을 따른다. 작업 단위의 종류는 자유롭게 둔다. 스킬은 적합하게 바꿔도 된다. 필요한 것을 차용하거나 다르게 하는 것은 좋지만 이전 것을 합치지 않는다. 기존 agent 등 내리는 하네스 파일은 삭제하지 않고 나중에 무엇이었는지 볼 수 있게 `_archive`에 보관한다(2026-11-17).
- **전역 규칙**: 커밋 메시지에 AI 작성자·도구명·모델명을 남기지 않는다. auto memory에 쓰지 않는다. 독립 검토자의 입력과 판단권은 `independent-review.md`, 작업 배치는 `reasoning-allocation.md`를 따른다.
- **blog 규칙**: 커밋 형식은 `prefix: 한글 요약`이고, 하네스 변경은 decision 기록을 남긴다. 원천으로 읽은 다른 프로젝트(ai-workspace)의 파일은 고치지 않는다.
- **적용 절차**: 사용자의 범위 승인 뒤에 쓰고, 커밋과 수락은 자동으로 하지 않는다.
- **응답 언어**: 사용자에게는 한국어로 답한다. 2026-11-17 Main이 분석 보고를 영어로 쓰자 사용자가 "한글로 무조건 대답해라"라고 정정했다.

## 현재 설계

- 스킬 원본은 `.claude/skills/`, Codex 연결은 `.agents/skills/` symlink다. blog의 기존 관례를 따랐다. Reference는 `.agents/skills/`를 원본으로 둔다. 첫 분석에서 어느 쪽으로 맞출지 정할 문제로 올렸고, 구축 때 Main이 blog 관례로 정했다.
- router는 `CLAUDE.md`가 원본이고 `AGENTS.md`가 symlink다. Work 지침도 `context/work/CLAUDE.md`를 원본으로 둔다.
- 1차에서는 guidance와 decisions의 정본을 옮기지 않고 common과 current만 Project 본문으로 다시 서술했다. 2026-11-17 사용자 정정으로 `editorial/`의 글쓰기 기준을 Project의 `guidance/`·`common/`(공개 경계)·`decisions/`로 옮겼고, 이전 판본은 `_archive/editorial-2026-11-17/`에 보관했다. 층 배치와 렌즈 하위 폴더 유지, 기준 본문은 다시 쓰지 않는다는 것은 사용자가 "blog 고려해서 다듬든지"로 맡긴 범위에서 Main이 정했다([이관 기록](../../../records/2026-11-17-05-editorial-into-project.md)).
- 이 구조의 결정 기록은 `context/project/decisions/`에 둔다. 사이트 결정은 계속 `site/decisions/`다.
- Reference의 형성 자료 정책은 1차에서 Main이 뺐다가, 2026-11-17 사용자 요청과 승인으로 `context/CONTENT-POLICY.md`로 들였다([Ticket 06](../tickets/06-content-policy-adoption.md)). 형성 자료를 찾은 기준 여덟 개를 `README.md`·`INDEX.md`·`_background/` 폴더로 바꿨고, 한 기준의 의미를 주로 형성한 결정 기록 15개를 그 기준의 `_background/records/`로 옮겼다(skill·agent를 함께 고쳤어도 그 기준을 적용하기 위한 연결이면 records). 여러 기준 사이의 책임 배치, skill·agent의 역할, context 구조를 바꾼 결정은 decisions에 남는다. 이 가르는 기준은 observer 지적을 받아 CONTENT-POLICY의 "결정 기록을 둘 곳" 한 곳에 적었다. skill·agent의 형성 이유도 Reference의 별도 정책 대신 decisions에 둔다. 승인한 것은 Main의 다섯 단계 적용안이고, portfolio-signal 추가와 페이지 리듬 패턴을 reference-use의 나눈 본문으로 합친 배치는 적용 중 Main이 정했다. Work 적용은 보류하고, SYSTEM-GUIDANCE·WRITING-FORMAT은 들이지 않았다(Main이 범위 밖으로 두었고 사용자가 원하면 다룬다). 형성 맥락을 구성하지 못한 기준은 [적용 현황](../../../../../../../context/_background/content-policy/context.md#적용-현황)에 미완료로 남겼다.
- `blog-write`는 Main이 원고를 쓰고 회차마다 새 검토자의 보고를 글 단계로 회수하는 구조다(상세는 [Spec 03](03-concepts-and-contracts.md)과 [Ticket 05](../tickets/05-blog-write-round-loop.md)). 회차 상한 세 번과 agent별 호출 조건은 2026-08 실제 작업에서 가져온 출발값이며 첫 글에서 확인한다.
- 개선 검토자(`blog-improvement-reviewer`)에게는 원고·원천·저자가 정한 합의(독자와 최소 결과, 글 유형, 목소리 기준 글, 공개 경계, 목표 수준)만 주고, Main이 의도한 중심·장면, 예상 판정, 원하는 수정, 이전 원고와 검토, Work의 state·records는 주지 않는다. 관련 본문과 선택 이유를 검증할 주장으로 주는 Reference `development`와 반대 방향이다. 합의한 중심을 준 검토가 그 중심을 확인하는 데 그쳤던 2026-08 사건이 근거다. 검토자가 저자의 원 발화를 위치로 지정해 요청하면 Main은 해설 없이 원문만 넘긴다. 이 입력 경계는 agent 정의가 가진다.
- 회차 안의 운영 규칙 여섯 가지와 원고 변경 결정권은 보관된 2026-08 작업에서 의도적으로 빌렸다. 1판에서 확인 없이 들어왔던 것을, 사용자가 이 차용을 담은 청사진의 진행을 지시한 것으로 정리했다. 그 지시를 차용의 승인으로 본 것은 Main의 해석이다([Spec 01](01-problem-goal-scope.md), [재설계 기록](../../../records/2026-11-17-04-blog-write-round-loop.md#판단의-지위)).
- 글 Work의 Spec은 다섯 관점을 한 파일로 시작할 수 있다. 독립 검토의 제안을 Main이 반영한 것이며, Main이 사용자에게 물었으나 답을 받지 않았다. Spec 번호를 글의 말로 바꾸자는 Main 제안도 답을 받지 않아 적용하지 않았다.
- 보관된 작업의 로컬 지침 파일은 `*.archived.md`로 이름을 바꿔 자동으로 지침이 되지 않게 했고, root `CLAUDE.md`의 로컬 guide 우선 규칙에 `_archive/` 예외를 뒀다.
- `blog-write`의 큰 구조(Main이 씀, 회차, 상한, 새 agent 둘, 은퇴 agent 보관)는 사용자가 2판 청사진을 보고 진행을 지시한 범위다. 그 밖의 세부(effort 지정, 각 agent에 넘길 것의 세목, `review-only`의 갈래 등)는 Main이 재작성하며 정했고 사용자가 항목별로 확인하지 않았다. 1차의 다른 스킬 세부(Workspace를 여는 조건, `work-discussion`의 직접 호출 전용 설정 등)의 지위는 [판단의 지위](../../../records/2026-11-16-01-analysis-and-decisions.md#판단의-지위)에 있다.

## 가정

- 사용자가 "좋아 니말대로"와 "계속 진행해줘"라고 한 것을, 바로 앞 답에서 제시한 1차 구성에 대한 승인으로 봤다. 그래서 별도 dry-run manifest 승인 없이 썼고, 적용한 내용은 [적용 기록](../../../records/2026-11-16-02-application.md)에 남긴다. 바로 앞 Main의 질문은 manifest 준비에 들어갈지였고, 그 전 답에서는 합의가 필요한 항목을 manifest에서 하나씩 정하겠다고 했다. 사용자의 답은 manifest를 말하지 않고 실행 순서를 정했다.
- 사용자가 말한 "틀"에 글쓰기 수행 스킬(`blog-write` 재작성)까지 포함된다고 봤다.
- 사용자가 말한 "001 워크스페이스"를 새 blog 구조의 첫 Workspace로 봤다.
- Claude Code에서 기록 담당자가 Main이 넘긴 세션 원문을 직접 읽고 이 Workspace를 고칠 수 있다는 것은 첫 기록 호출에서 실제로 됐고 Main이 반영을 확인했다. 같은 담당자의 재사용도 후속 호출에서 됐다. SendMessage로 받은 담당자가 첫 호출의 읽기와 판단을 가진 채 이어서 반영했다. 이 세션은 blog 밖 폴더에서 시작해 Main이 스킬 문서를 따라 담당자를 직접 띄웠다. 2026-11-17에는 세션이 blog로 작업 위치를 옮긴 뒤 목록에 blog의 스킬과 agent가 올라왔고, Main이 `record-work`를 Skill tool로 불렀으며, 압축으로 이전 담당자를 이어받지 못해 새 담당자가 기록을 맡았다. 사용자의 말에 따라 스킬이 조건대로 저절로 불리는지는 여전히 가정이다.
- 사용자가 "그래 editorial등 기존 에이전트나 이런건 삭제보단 잘 archive에 저장해서 놔줘 나중에 뭔지 볼수 있게 그리고 청사진대로 한 번 진행해봐"라고 한 것을, 2판 청사진과 그 직전에 Main이 올린 세 추천(통합 범위는 첫 글 뒤로, 보관된 작업의 운영 규칙을 의도적으로 빌림, 안 쓰는 agent 셋을 삭제 없이 보관)의 승인으로 봤다. 바로 앞 Main의 물음이 "이 청사진과 세 가지 추천대로 blog-write부터 고칠까요?"였다. "editorial등"을 agent 정리로만 읽어 editorial 문서는 그대로 두었는데, 사용자가 editorial의 내용도 옮기고 판본은 보관하라는 뜻이었다고 정정했다(L3453). 이 부분은 Main의 오독이었다.
