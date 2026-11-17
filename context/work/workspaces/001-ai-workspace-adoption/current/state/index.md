# Workspace current state

## 현재 문제와 판단

ai-workspace 1차 적용(Project·Work 구조, 기록·생성·논의 스킬, root routing, 이 Workspace의 기록, 독립 검토와 그 뒤의 수정)을 마친 뒤, 글쓰기 수행 스킬 `blog-write`를 회차 구조로 다시 썼고(`blog-harness-observer` 지적까지 처리), 이어 `editorial/`의 글쓰기 기준을 `context/project/`로 옮겼고(observer 지적까지 처리), 커밋 전에 사용자 요청으로 Reference의 형성 자료 정책(CONTENT-POLICY)을 들여 기준 여덟 개를 본문과 형성 자료로 나눴다. 이 마지막 변경의 observer 지적까지 처리했지만 결과는 아직 사용자에게 보고하지 않았다. 남은 것은 사용자의 결과 확인, 저장소 공개 여부 확인, 주제별 커밋 승인, 그리고 첫 글로 이 구조를 실제로 확인하는 일이다.

`blog-write`를 다시 쓴 이유는 사용자의 세 번째 정정이다. 1차 결과를 도식으로 본 사용자는 "너무 대놓고 developement스킬을 따른것 같더라고"라며 editorial(지금의 Project guidance)의 글 단계와 기존 agent를 통합해야 한다고 했다. 이어 단계마다 agent가 필요한지 외부 조사를, Main의 통합에 관성이 남았는지 다른 모델(Fable, effort high)의 독립 검토를 요청했다. 외부 조사는 쓰는 쪽은 하나로 두고 작성 맥락을 모르는 검토자를 들이라는 방향을 줬다. 독립 검토는 7~8월 이 블로그의 실제 글 작업이 회차 반복이었다는 기록을 근거로, 척추를 바꿔 끼우는 대신 회차로 다시 세우라고 했다. Main은 이를 청사진 두 장으로 그렸고, 사용자는 "삭제보단 잘 archive에 저장"하라는 조건을 붙여 "청사진대로 한 번 진행해봐"라고 지시했다.

지금 `blog-write`는 이렇다. Main이 원고를 쓰고, 회차마다 새 `blog-improvement-reviewer`가 읽고(중심·흐름이 바뀐 회차에는 `blog-first-reader`도), Main이 보고를 Material → Shaping → Texture 순으로 회수하고, 중심·장면·구성·해석이 바뀌는 것만 저자에게 묻는다. 회차는 최대 세 번이고, 새 검토자 둘이 연속으로 막힘을 찾지 못하고 저자가 자기 글로 받아들이면 끝난다. 내린 agent 셋과 1판은 `_archive/harness/`에 보관했다. 구조의 상세는 [Spec 03](../memory/spec/03-concepts-and-contracts.md), 실행 결과는 [Ticket 05](../memory/tickets/05-blog-write-round-loop.md), 과정과 원문은 [재설계 기록](../../records/2026-11-17-04-blog-write-round-loop.md)에 있다.

재설계를 보고받은 사용자는 "editotiral폴더도 그대로이고 context에 이관했을줄 알았거든 내용들 기존 판본은 아카이빙하고"라고 정정했다. Main이 "editorial등"을 agent 정리로만 좁게 읽고 editorial 문서를 남긴 것이 오독이었고, 앞서 열어 둔 "통합에 editorial 이동까지 포함되는가"에 대한 사용자의 답도 "포함한다"였다. 그래서 글쓰기 기준은 이제 Project가 소유한다. 단계·결과 계약·글 유형·렌즈·발행 전 확인은 `guidance/`, 원천을 공개 글로 바꾸는 경계는 `common/public-boundary/`, 여러 기준에 걸친 결정 기록은 `decisions/`에 있고, 옮기기 직전 판본과 대응표는 `_archive/editorial-2026-11-17/`에 있다. 기준 본문은 다시 쓰지 않았다. 상세는 [이관 결정 기록](../../../../../project/decisions/2026-11-17-editorial-into-project-context.md)과 [이관 기록](../../records/2026-11-17-05-editorial-into-project.md)에 있다.

이관을 보고받은 사용자는 커밋 전에 "ai-workapce _background 구조랑 배경 목적 보고 CONTENT-POLICY에 관련되있는거로 아는데 잘 확인해서이것도 context쪽에 반영하자 일단 분석부터 해봐"라고 했다. 이 정책은 1차 적용 때 Main이 "blog는 선택 이유를 decision 기록에 남긴다"며 스스로 뺐던 것이다. 그런데 결정 기록은 결정을 하나씩 남길 뿐이라, 예를 들어 reader-flow 렌즈 하나가 왜 지금 모습인지 알려면 기록 10개를 직접 조립해야 했고 2026-05 기록 대부분은 사용자 발화를 요약만 했다. Main의 다섯 단계 적용안을 사용자가 "그래 제안대로 진행하자"로 승인했다. 그래서 지금은 [`context/CONTENT-POLICY.md`](../../../../../CONTENT-POLICY.md)가 본문과 형성 자료의 관리 원칙을 소유하고, writing-stages·article-types·reference-use·reader-flow·supporting-materials·developer·portfolio-signal·public-boundary는 `README.md`·`INDEX.md`(본문)·`_background/`(형성 맥락, 기록, 원문 근거)를 가진 폴더다. 한 기준에 속하는 결정 기록 15개는 그 기준 옆으로 옮겼다. 각 evidence에는 Codex 세션에서 찾은 사용자 원문과 결정 기록의 요약이 원문과 다른 곳을 적었다. 나머지 기준(voice, edit-patterns, output-contracts, prepublish-check 등)은 미완료로 [적용 현황](../../../../../_background/content-policy/context.md#적용-현황)에 남겼다. Work 적용은 보류했고 SYSTEM-GUIDANCE·WRITING-FORMAT은 들이지 않았다. 상세는 [Ticket 06](../memory/tickets/06-content-policy-adoption.md), [CONTENT-POLICY 결정 기록](../../../../../project/decisions/2026-11-17-content-policy-adoption.md), [도입 기록](../../records/2026-11-17-06-content-policy-adoption.md)에 있다.

1차에서 "사용자 확인 전"으로 남았던 보관본 규칙(검토 입력 경계, 결정권)은 이번에 의도적 차용으로 정리됐다. 사용자가 이 차용을 담은 청사진과 세 추천의 진행을 지시한 것을 Main이 승인으로 읽은 결과이며, 사용자가 규칙을 항목별로 말하지는 않았다. 1차 보고의 결정 항목 가운데 개선 검토자의 입력과 변경마다 독립 확인도 이 재설계로 대체됐다.

이전 방향 변화(Work 층만 얇게 붙이자는 첫 분석 → 이전 실험 결과를 끌어올리는 안 → ai-workspace 형식을 그대로 기준으로)는 [분석·판단 기록](../../records/2026-11-16-01-analysis-and-decisions.md)에 있다.

## 확인 근거와 한계

- **커밋 경계**: 보관만 `e5214e4`로 커밋했다. 그 위의 1차 적용, `blog-write` 재설계, editorial 이관, CONTENT-POLICY 도입은 모두 `harness/ai-workspace-context`에 커밋하지 않은 채 있다. `context/`는 아직 git에 추적되지 않는다.
- **링크(CONTENT-POLICY 뒤)**: Main의 검사에서 현재 Markdown 링크 962개 가운데 깨진 41개는 이전부터 있던 사이트 이미지 절대 경로 등이었고 anchor 오류는 0개였다. 001 안의 링크와 anchor는 기록 담당자가 다시 검사했고 모두 열렸다.
- **observer(CONTENT-POLICY)**: 판정 adjust. 핵심 지적은 "여러 기준이나 skill·agent에 걸치면 decisions"라는 문장이 여섯 곳에 반복됐는데 records로 옮긴 15개 가운데 9개가 skill·agent도 함께 고친 기록이었다는 것이다. Main은 실제 이관 기준(기록이 주로 무엇의 의미를 형성했는가)을 CONTENT-POLICY의 [결정 기록을 둘 곳](../../../../../CONTENT-POLICY.md#결정-기록을-둘-곳) 한 곳에 적고 다른 문서는 그 절로 연결했다. 단일 파일 기준의 기록 위치, observer 정의의 records 위치, P3 대부분도 고쳤다. 001 current에 대한 지적은 기록 반영으로 이미 처리돼 있었다. 고친 뒤 현재 Markdown 링크 1016개 가운데 깨진 41개는 이전부터 있던 것이고 anchor 오류는 0개였다. 상세는 [도입 기록 6절](../../records/2026-11-17-06-content-policy-adoption.md#6-observer-점검과-처리).
- **공개 여부(결정)**: 저장소는 공개다(사용자, 2026-11-17 "공개라서 어떻게 하면 좋을까?"). Main의 추천에 사용자가 "그렇게 진행"이라고 답해, 이번에 새로 쓴 형성 자료와 001 문서에서 로컬 경로·세션 파일 이름·사용자 이름이 든 경로를 세션 식별자(날짜·시각·ID 앞부분)로 바꾸고 사용자 발화 원문은 유지했다. 이미 커밋된 `_archive/workspaces/`(28개 파일)와 `content/backlog/pilab-publishing-plan.md`의 절대 경로는 git 이력에 남아 있어 이번 범위에서 손대지 않았다.
- **형성 근거의 원문**: 각 evidence의 Codex 세션 발췌는 읽기 전용 subagent 둘이 찾고 Main이 옮겼다. 기록 담당자는 원본과 다시 대조하지 않았다. Main이 분석 보고에서 "원문이 남은 기록 3개"라고 한 것은 인용 블록 기준이었고, 정책 근거 문서에서 바로잡았다.
- **링크(이관 뒤)**: Main의 검사에서 현재 문서의 링크 646개 가운데 41개가 열리지 않았고, Main은 모두 원래부터 있던 사이트 절대 경로 이미지와 로컬 절대 경로라 이번 이동으로 깨진 것은 없다고 판단했다. 001의 records 안 editorial 링크는 보관본을, current의 링크는 새 위치를 가리키게 스크립트로 돌렸다. 001 안의 링크는 기록 담당자가 다시 검사했다.
- **링크(이관 전)**: 1차 후속 기록 뒤 Main의 검사에서 바뀐 Markdown 69개의 링크 446개가 anchor까지 열렸다(원문 L2043). 재설계와 observer 처리 뒤 Main의 검사에서는 `_archive/`·001 밖의 바뀐 현재 Markdown 링크 313개가 모두 열렸다(L3336). 보관한 1판 references 안의 링크는 원래 위치 기준이라 열리지 않는다. 001 안의 링크 172개는 기록 담당자가 검사했고 모두 열렸다.
- **독립 검토**: 1차 검토(P1 두 건 수정, [기록](../../records/2026-11-16-03-independent-review.md))와 재설계 전 다른 모델의 검토가 있었다. 두 번째 검토는 읽기 전용이었고 전후 상태 hash가 같았으며, 인용한 보관 기록의 줄은 Main이 직접 확인했다.
- **observer(이관)**: `editorial` 이관 뒤 `blog-harness-observer`의 판정은 keep이었다. 경쟁 정본은 남지 않았고 Claude·Codex agent 쌍도 같은 경로를 가리켰다. P2 두 건(옛 문서 이름 `workflow.md`·`source-policy`가 남은 곳, common/guidance 구분 문장이 공개 경계 배치와 어긋난 것)과 P3 대부분(guard 뜻 한 줄, 옛 링크 이름, edit-patterns 중복 문장, observer 읽을 자료, 결정 기록의 기각 대안, site 문서 단어, `context/README.md` 링크)을 Main이 고쳤다. 고친 뒤 현재 Markdown 링크 664개 가운데 깨진 41개는 모두 이관 전부터 있던 사이트 절대 경로 이미지와 로컬 절대 경로다. evidence-checker 정의가 공개 경계 항목을 직접 적는 것과 `blog.md` 등 네 곳에 반복된 Personal 후보 문장은 그대로 두었다.
- **observer(재설계)**: 재설계 뒤 `blog-harness-observer`를 등록된 agent로 불렀다. 판정은 adjust였고, P1(001 기록)은 기록 반영으로, P2 두 건(lens의 내린 agent 이름, Work 지침의 중심 질문 배치)과 P3 여섯 건은 Main의 수정으로 처리했다([재설계 기록 9절](../../records/2026-11-17-04-blog-write-round-loop.md#9-observer-점검과-그-처리)). observer는 Bash가 없어 diff를 보지 못했고 working tree의 현재 내용으로 판단했다.
- **스킬·agent 등록과 호출**: 이 세션이 blog로 작업 위치를 옮긴 뒤 목록에 blog의 `blog-write`·`record-work`·`create-context-workspace`와 blog agent가 올라왔다. `work-discussion`은 직접 호출 전용 설정대로 목록에 없었다. Main이 `record-work`를 Skill tool로, observer를 agent로 부른 것은 실제로 됐다. observer 반환 뒤에는 새 agent 둘이 목록에 오르고 내린 셋이 빠졌다(L3285). 사용자의 말에 따라 조건대로 저절로 불리는지, 새 agent가 실제 호출에서 정의대로 동작하는지, 보관 지침이 주입되지 않는지는 확인하지 못했다.
- **record-work**: 네 번 썼다. 첫 기록과 같은 담당자의 후속 기록(SendMessage 재사용)은 1차에 확인했다. 재설계 구간과 CONTENT-POLICY 구간은 대화 압축으로 이전 담당자를 이어받지 못해 새 담당자가 앞선 기록과 원문을 대조해 맡았다.
- **새 `blog-write`의 실제 사용**: 실제 글로 돌려 보지 않았다. 회차 상한과 호출 조건은 7~8월 기록에서 가져온 출발값이다.

## 다음 행동

1. 사용자에게 결과를 보고한다. editorial 이관 뒤의 변경(CONTENT-POLICY 도입, 기준 여덟 개의 폴더화, 결정 기록 15개 이동, 결정 기록을 둘 곳의 기준, 미완료 기준)과 observer 처리가 포함돼야 한다. 사용자는 이 적용 결과를 아직 보지 않았다.
2. 커밋 전에 저장소가 공개인지 사용자에게 확인한다. 공개라면 evidence의 사용자 원문 발화와 로컬 세션 경로, 그리고 1차부터 열려 있던 로컬 경로 문제를 어떻게 할지 사용자가 정한다.
3. 주제별 커밋 승인을 받는다. 독립 검토는 observer 뒤 주제별로 나눠 커밋하자고 했다.
4. 첫 글 Work를 연다([Ticket 04](../memory/tickets/04-first-article-application.md)). 어떤 글로 할지(후보: 보관 원고가 가장 많이 준비된 Independent review 글)와, 남은 원고 세 편을 한 시리즈 Work로 볼지 편마다 열지는 사용자가 정한다.
5. 첫 글 뒤에 정한다: polish에 문장을 끌어올리는 일을 넣을지, Personal 층(옮길 첫 후보는 저자 개인에게 붙은 `edit-patterns` 렌즈). Project guidance·decisions 정리는 이관으로 사실상 끝났고, REFERENCE·MAINTENANCE 축소는 하지 않았다. 이관 결정 기록의 후속 점검(Project README → guidance로 기준을 찾을 수 있는지, 공개 원칙이 세 곳에서 반복되는 것, guidance 본문에 남은 영어 제목과 editorial 시절 서술)도 첫 글에서 본다. 회차 상한과 호출 조건, 중간 크기 `edit`의 무게, `edit-patterns`를 Main이 회수 때 대조하는 것이 맞았는지는 결정 기록의 후속 점검으로 본다. CONTENT-POLICY 결정의 후속 점검(원고 작업이 `INDEX.md`만으로 기준을 적용하는지, `_background`를 기본 입력처럼 읽게 되는지, 기준을 고칠 때 `context.md`도 함께 갱신되는지, "주로 무엇의 의미를 형성했는가"로 기록 위치를 가르기 쉬운지, `blog-source-collector`가 evidence의 원문을 공개 원천으로 가져오지 않는지)도 첫 글과 다음 기준 변경에서 본다. 미완료 기준의 형성 자료는 그 기준을 고칠 때 채우는 것이 Main의 잠정 기본값이다.

사용자가 아직 답하지 않은 것이 있다. 서두를 일은 아니지만 커밋 보고나 첫 글 논의에서 함께 다룰 수 있다.

- 글 Work의 Spec을 한 파일로 시작하게 한 Main의 결정과, Spec 번호를 글의 말로 바꾸자는 제안(적용하지 않음).
- 1차 보고의 `work-discussion` 직접 호출 조건(추천: 유지)과, repo가 공개라면 로컬 경로를 줄일지.
- Willison·Ptacek처럼 회고·의견 글은 저자 문장을 기본으로 둘지. Main이 질문만 남겼다.
- SYSTEM-GUIDANCE·WRITING-FORMAT을 들일지. Main이 분석 보고에서 범위 밖으로 두고 원하면 말해 달라고 했다.
- 1차의 나머지 미확인(dry-run 없이 쓴 판단, 스킬 원본 방향, 보관 지침 이름 변경, Workspace를 여는 조건)은 [미확인 목록](../../records/2026-11-16-01-analysis-and-decisions.md#사용자가-아직-확인하지-않은-것)에 있다. L1277 Write 거절 이유는 1차 보고에서 한 번 물었고 답이 없었다.

전체 상황과 다음 판단은 이 문서가, 실행 단위의 정의와 진행은 해당 Ticket이 소유한다. 기록 담당자는 실제 대화와 결과로 이 문서를 갱신한다.
