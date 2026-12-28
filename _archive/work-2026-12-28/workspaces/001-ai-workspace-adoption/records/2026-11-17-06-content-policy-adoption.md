# 2026-11-17 CONTENT-POLICY와 형성 자료를 들임

editorial 이관을 보고받은 사용자가 커밋 전에 ai-workspace의 `_background` 구조와 CONTENT-POLICY를 보고 context에 반영하자고 했다. Main은 분석과 적용안을 보고했고, 사용자가 그 안을 승인했다. Main은 정책을 blog에 맞게 들이고, 기준 여덟 개를 본문과 형성 자료로 나눈 폴더로 바꾸고, 결정 기록 15개를 각 기준 옆으로 옮기고, 2026-05의 Codex 세션 기록에서 사용자 원문을 찾아 형성 자료를 다시 구성했다. 이 기록은 요청과 승인의 원문, 적용안과 실제 결과의 차이, 판단의 지위, 확인 범위를 남긴다.

현재 결정의 정본은 [결정 기록](../../../../../context/project/decisions/2026-11-17-content-policy-adoption.md), 정책 본문은 [`context/CONTENT-POLICY.md`](../../../../../context/CONTENT-POLICY.md), 왜 들였고 어디까지 적용했는지는 [정책의 형성 자료](../../../../../context/_background/content-policy/README.md)(특히 [적용 현황](../../../../../context/_background/content-policy/context.md#적용-현황))에 있다. 여기서는 그 내용을 되풀이하지 않고 이 Work의 흐름에서 필요한 부분만 적는다.

## 읽는 방법

- 근거는 Main 세션 원문의 L3976–L4982다(L4886 이후는 observer 반환과 Main의 처리로, 후속 호출에서 6절에 더했다). 이 구간의 사용자 발화는 L3976, L4073, L4121 셋이다. 압축이 한 번 있다(경계 L4096, 요약 L4097, `/compact` 실행 기록 L4099). 압축 요약은 원문 대신 쓰지 않았다.
- 이 앞의 L3901–L3975(이관에 대한 observer 반환과 Main의 처리·보고)는 [이관 기록](2026-11-17-05-editorial-into-project.md)에는 없지만 [state](../current/state/index.md)의 "observer(이관)" 항목에 이미 반영돼 있다. 이 기록에서는 다시 쓰지 않았다.
- 실제 결과는 working tree에서 대조했다. `context/CONTENT-POLICY.md`, `context/_background/content-policy/`의 세 파일, 새 결정 기록과 `decisions/README.md`, `git status`의 이동 목록, 각 기준의 `_background/evidence.md`에서 "기록과 다른 점"을 확인했다. Codex 세션의 원문 발췌가 원본과 같은지는 이 기록 담당자가 다시 대조하지 않았다. 발췌는 Main이 근거 조사 subagent 둘의 반환(L4622, L4686)을 받아 옮긴 것이다.

## 1. 요청: 커밋 전에 형성 자료 정책을 보자

이관 결과를 보고받은 사용자는 커밋 대신 이렇게 요청했다(L3976, 08:30).

> "좋아 커밋하기전에 ai-workapce _background 구조랑 배경 목적 보고 CONTENT-POLICY에 관련되있는거로 아는데 잘 확인해서이것도 context쪽에 반영하자 일단 분석부터 해봐"

"반영하자"는 방향이고 "일단 분석부터"는 이번 응답의 범위다. Main은 파일을 고치지 않고 Reference의 정책·`_background` 실례, blog의 결정 기록, 원천 위치를 읽은 뒤 보고했다(L3985–L4063).

## 2. 분석 보고와 언어 정정

Main의 첫 보고(L4063)는 영어였다. 사용자는 이렇게 정정했다(L4073).

> "한글로 무조건 대답해라"

Main은 사과하고 같은 내용을 한국어로 다시 보고했다(L4080). 이 정정은 응답 언어에 관한 것이고 분석 내용은 바뀌지 않았다. 이후 응답은 한국어다.

보고의 요지는 다음과 같다.

- **이 정책이 빠진 경위.** 2026-11-16 1차 적용 때 Main이 "blog는 선택 이유를 decision 기록에 남긴다"는 이유로 직접 뺐고, 사용자가 정한 제외가 아니다. 적용 기록 L33의 제외 행과 Spec 05의 "들이지 않았다" 문장이 그 근거이고, 사용자가 이 제외를 정한 발화는 없다.
- **Reference에서 하는 일.** 지금 적용할 본문과, 그 본문이 왜 이렇게 쓰였는지 알려 주는 형성 자료를 두 층으로 나눠 가까이 둔다. 평소에는 본문만 읽는다. context·records·evidence는 서로 다른 질문에 답한다. ADR처럼 결정 하나씩 기록하는 방식으로 본문 전체의 형성 맥락을 대신하지 않는다. Work 적용은 보류돼 있다.
- **blog의 빈자리.** 기록이 문서 단위가 아니라 사건 단위로 쪼개져 있어, 한 렌즈가 왜 지금 모습인지 알려면 여러 기록을 직접 조립해야 한다.
- **적용안(다섯 단계).** 정책을 blog에 맞게 들인다(Project와 context 공통 문서, Work는 보류). 형성 자료가 있는 본문부터 폴더 단위로 바꾼다(순서: reader-flow 묶음 → article-types → writing-stages와 developer 렌즈 → public-boundary). 문서별 결정 기록은 해당 본문의 `_background/records/`로 옮기고, 여러 본문에 걸친 기록은 `decisions/`에 남긴다. `context.md`와 `evidence.md`를 원천에서 복원한다. 옛 경로의 파일은 남기지 않는다.
- **대안.** `decisions/`를 기록 보관소로 두고 각 `_background`에는 `context.md`·`evidence.md`만 두는 안. 파일 이동이 적지만 정책 구성과 다르고 사건 단위 분절이 남는다며 Main은 옮기는 쪽을 권했다.
- **뺀 것.** SYSTEM-GUIDANCE와 WRITING-FORMAT은 꼭 필요하지 않아 뺐고, 원하면 말해 달라고 했다.

보고의 수치 두 개는 실제 결과와 다르다.

- "22개 가운데 사용자 발화 원문이 남은 기록은 3개뿐"은 인용 블록 기준의 수였다. 2026-07-28 dispatcher 기록과 2026-05 기록 몇 개는 발화 일부를 따옴표로 문장 안에 넣었다. Main이 정책의 [근거 문서](../../../../../context/_background/content-policy/evidence.md#적용-직전-blog의-형성-자료-상태)에서 이를 바로잡았다.
- "22개 가운데 9개가 reader-flow"였지만, 실제로 reader-flow `_background/records/`로 옮긴 기록은 10개다. 결정 기록과 정책 근거도 10개로 적는다. 원문에는 이 차이의 설명이 없다. 기록 후속 요청에서 Main은 분석 때의 9는 대략 센 수였고, 실제로 옮길 때 리듬 편집 기록(`rhythm-editing-protocol`)과 레퍼런스 독립 기록(`reference-independent-reader-flow`)까지 reader-flow의 형성 기록으로 분류해 10개가 됐다고 전했다.

## 3. 승인

한국어 보고를 마치며 Main은 "이 방안대로 진행할까요? (문서별 결정 기록은 각 _background로 옮깁니다)"를 묻고 "제안대로 진행"과 "결정 기록은 그대로"를 선택지로 냈다(L4077). 그 직후 대화가 압축됐고, 사용자는 압축 뒤에 이렇게 답했다(L4121).

> "그래 제안대로 진행하자"

이 승인은 L4080의 다섯 단계 적용안, 그 가운데 결정 기록을 옮기는 원안에 대한 것이다. 대안이 아닌 원안을 골랐다. SYSTEM-GUIDANCE·WRITING-FORMAT 도입이나 Work 적용까지 승인한 것으로 넓히지 않는다. 정책 근거 문서도 같은 범위로 적는다.

## 4. Main이 한 일

Main은 Reference와 blog의 현재 구조를 다시 읽고(L4144–L4185), 결정 기록 22개를 본문별로 나눈 뒤(L4192–L4243) 다음을 했다(L4295–L4868). 판단과 수정은 모두 Main의 것이다.

- **정책 본문.** `context/CONTENT-POLICY.md`를 Reference(commit `eb27d21a`)에서 blog에 맞게 옮겨 썼다(L4333). 대상은 Project 본문과 context 공통 설명이고, Work는 보류, skill·agent 정의와 사이트 계약은 대상 밖이다. 한 기준에 속하는 결정 기록은 그 기준의 `_background/records/`, 여러 기준이나 skill·agent·context 구조에 걸친 결정은 `decisions/`라는 배치 규칙을 정책에 넣었다. Reference에서 바꾼 것(Personal 층 없음, skill·agent는 별도 정책 대신 decisions, 짝 문서 미도입, 예시를 blog 기준으로)은 정책의 형성 맥락에 있다.
- **폴더 단위로 바꾼 기준 여덟 개**(L4347). `guidance/writing-stages/`, `guidance/article-types/`, `guidance/reference-use/`, `guidance/lenses/reader-flow/`, `guidance/lenses/supporting-materials/`, `guidance/lenses/developer/`, `guidance/lenses/portfolio-signal/`, `common/public-boundary/`. 각 폴더에 `README.md`(두 층의 역할과 읽기 안내)와 `INDEX.md`(옮긴 본문)를 두었다. 본문 내용은 바꾸지 않고 위치와 머리 문단의 연결만 고쳤다.
- **페이지 리듬 패턴.** `guidance/reference-patterns/technical-blog-page-cadence.md`를 `guidance/reference-use/INDEX.technical-blog-page-cadence.md`로 옮기고 `reference-patterns/` 폴더를 없앴다. 레퍼런스 사용 원칙을 적용해 뽑은 결과이고 형성 자료도 같다는 이유다.
- **결정 기록 15개 이동.** reader-flow 10개, supporting-materials 1개, article-types 3개, developer 1개를 각 `_background/records/`로 옮겼다. 파일 이름과 본문은 그대로이고 링크만 고쳤다. `decisions/`에는 여러 기준·구조에 걸친 8개(editorial 층위 재정리, harness observer, blog-write dispatcher, 작업 단위 context, 2026-11-16 적용, 2026-11-17 회차 구조, editorial 이관, 이번 결정)가 남았다. `decisions/README.md`에 옮긴 기록의 대응표와 기록 위치를 가르는 기준을 넣었다.
- **근거 조사.** 2026-05-02~05-09의 blog 관련 Codex 세션 50개에서 사용자 발화를 뽑은 뒤, 읽기 전용 subagent 둘에게 기준별 형성 근거를 찾게 했다(L4295, L4296). 하나는 reader-flow 묶음, 하나는 글 유형·단계·렌즈·공개 경계다. 반환(L4622, L4686)은 cwd가 blog가 아니어서 처음 추출에서 빠진 2026-05-01·05-04 세션과, 2026-07-28 dispatcher 결정의 근거가 된 07-27 세션까지 찾았다. voice·edit-patterns의 전신이 dev-hub 저장소에 있다는 것과, Main이 넘긴 public-boundary 관련 커밋 목록 일부가 실제로는 다른 파일을 바꾼 커밋이라는 것도 짚었다.
- **형성 자료 작성**(L4633–L4819). 여덟 기준마다 `_background/README.md`·`context.md`·`evidence.md`를 썼다. 결정 기록이 있는 기준에는 `records/`가 있고, writing-stages·reference-use는 decisions나 다른 기준의 기록을 연결하고, portfolio-signal·public-boundary는 이 기준만 다룬 결정 기록이 없어 커밋과 발화로 구성했다. evidence에는 사용자 원문을 발췌하고, 결정 기록의 요약과 원문이 다른 곳을 "기록과 다른 점"으로 적었다. 예를 들어 reader-flow의 첫 기록은 가독성을 "판단 흐름을 놓치지 않게 하는 구조 장치"로 정의했지만 이는 AI가 붙인 정의였고, 사용자는 다음 날 출발점을 "좋은 글처럼 읽히려고 한 것"이라고 설명했다. 층위 재정리 기록이 든 근거 진단은 AI의 첫 답이었고, 층위를 새로 나누자는 안은 사용자가 먼저 냈다. 결정 기록 본문은 고치지 않았다.
- **정책 자체의 형성 자료.** `context/_background/content-policy/`에 README·context·evidence를 썼다. `context.md`의 "적용 현황"에 폴더로 바꾼 기준과 남은 공백, 단일 파일로 남기고 형성 맥락을 구성하지 못한 미완료 기준(voice, edit-patterns, output-contracts, prepublish-check, guidance README, `common/blog.md`·`current/publishing.md`, Project·context 관리 진입 문서)과 각각 확인한 원천·미완료 이유, 적용하지 않은 영역(Work, skill·agent, site)을 적었다. evidence에 이번 요청·승인 원문, 11-16 제외 기록, 분석 보고 수치의 정정을 남겼다.
- **결정 기록.** [`2026-11-17-content-policy-adoption.md`](../../../../../context/project/decisions/2026-11-17-content-policy-adoption.md)에 배경(L3976·L4121 원문), 문제, 결정, 기각한 대안 넷, 범위, 비목표, 후속 점검을 남기고, 2026-11-16 결정에 이 정책을 들이지 않은 선택이 대체됐다고 표시했다.
- **참조와 진입점.** 옮긴 본문을 가리키던 root `CLAUDE.md`, guidance·common·Project README, `context/README.md`, Project REFERENCE, `blog-write`, Claude·Codex agent 정의, Work 지침, site 문서, `content/backlog/`의 경로를 새 위치로 고쳤다. `context/README.md`의 "이 블로그는 선택 이유를 별도 형성 자료 폴더가 아니라 decision 기록과 Work records에 남긴다"는 문장도 새 방식으로 바꿨다. `_archive/editorial-2026-11-17/README.archive.md`의 대응표는 이 이동 뒤의 위치로 고쳤다.

## 5. 적용안과 실제 결과의 차이

| 적용안(L4080) | 실제 결과 | 지위 |
| --- | --- | --- |
| 폴더로 바꿀 순서: reader-flow 묶음, article-types, writing-stages·developer, public-boundary | 모두 바꿨고 portfolio-signal도 더했다 | portfolio-signal은 적용안의 목록 밖이다. "형성 자료가 있는 본문부터"라는 원칙 안에서 Main이 더했다 |
| reader-flow 묶음에 페이지 리듬 패턴 포함 | reference-use의 나눈 본문(`INDEX.technical-blog-page-cadence.md`)으로 합치고 `reference-patterns/` 폴더를 없앴다 | 배치는 적용 중 Main이 정했다 |
| 여러 본문에 걸친 기록은 decisions에(context 구조, blog-write, observer, editorial 층위 재정리) | 같다. 작업 단위 context와 blog-write dispatcher(둘 다 07-28)도 이 묶음에 들어 decisions에 남았다 | 적용안대로 |
| supporting-materials는 reader-flow 묶음 | 각자 단위로 두고 겹치는 기록은 reader-flow 쪽에 두어 연결 | Main 결정. 결정 기록의 기각한 대안에 이유가 있다 |
| 자료를 찾지 못한 본문은 미완료로 보고 | 적용 현황에 미완료 표와 원천을 남겼다 | 적용안대로 |

## 6. observer 점검과 처리

Main이 맡긴 `blog-harness-observer`의 반환(L4889)은 adjust였다. 형성 자료 구성 자체는 정책을 지켰다고 봤고, 원고 작업에 `_background`가 끌려 들어갈 위험은 낮다고 했다. Main의 처리는 L4897–L4950이다.

- **P1-1 decisions와 records를 가르는 문장.** "여러 기준이나 skill·agent에 걸치면 decisions"라는 문장이 여섯 곳(root `CLAUDE.md`, decisions README, guidance README, CONTENT-POLICY, REFERENCE/composition, MAINTENANCE)에 반복됐는데, records로 옮긴 15개 가운데 9개가 skill·agent도 함께 고친 기록이었다. 실제 이관 기준은 "주로 한 기준의 의미를 형성했는가"였다. Main은 이 기준을 CONTENT-POLICY의 새 절 [결정 기록을 둘 곳](../../../../../guides/BACKGROUND.md#결정-기록을-둘-곳) 한 곳에 적고(파일 수가 아니라 기록이 주로 무엇의 의미를 형성했는가로 가른다), 나머지 문서와 Project README는 문장을 다시 쓰지 않고 그 절로 연결하게 고쳤다. 결정 기록의 해당 결정 문장도 이 기준으로 고쳤다.
- **P2-4 단일 파일 기준의 기록 위치.** 같은 절에 "아직 단일 파일인 기준은 그 기준만 바꾸는 기록이 처음 생기면 그때 폴더로 바꾸고 `records/`에 둔다"를 넣었다.
- **P1-2·P2-3 001 current의 옛 문장과 경로.** observer는 이 기록 담당자의 첫 반영 전 상태를 봤다. Spec 05의 "들이지 않았다", state의 "이관 observer 점검 진행 중"과 `common/public-boundary.md`, project-context와 Spec 03의 옛 경로는 첫 반영에서 이미 고쳐져 있음을 현재 파일과 대조해 확인했다.
- **P2 observer 정의.** Claude·Codex 양쪽의 읽을 자료에 decision record의 두 위치(decisions 또는 해당 기준의 `_background/records/`)와 "기준 폴더·`_background` 구성을 바꿨다면 CONTENT-POLICY"를 더했다. observer는 이 지적이 자기 정의에 관한 것이라 판단이 완전히 독립적이지 않다고 밝혔다.
- **P3.** 옮긴 과거 기록의 첫머리에 대상 본문 링크가 없는 것은 정책에 예외로 적었다(본문을 고치지 않았으므로 대상은 각 `_background/README.md`가 안내). 그 밖에 context README 문장, reference-use 맥락의 Claude·Codex 표기, pilab 계획의 링크 이름, guidance README의 단일 파일 표시, Project README의 적용 현황 연결, writing-stages 맥락의 근거 한계 표시, article-types 맥락의 근거 문장을 고쳤다. 결정 기록의 후속 점검에 둘을 더했다. "주로 무엇의 의미를 형성했는가"가 실제로 가르기 쉬운지, `blog-source-collector`가 하네스 주제 글에서 evidence의 사용자 원문을 공개 원천으로 가져오지 않는지다.
- **P3-10 공개 여부.** 각 evidence에 사용자 원문 발화와 로컬 세션 경로와 Claude 세션 파일 이름가 들어 있고, 공개 경계 기준은 이 저장소를 공개 표면으로 본다. Main은 원격이 GitHub `hmy751/blog`인 것만 확인했고 `gh`로 공개 여부를 조회했지만 응답이 없었다(L4919). 그래서 커밋 전에 사용자 확인이 필요한 일로 남았다. 이 질문은 1차 보고의 "repo가 공개라면 로컬 경로를 줄일지"와 같은 문제다. 사용자는 공개라고 답했고("공개라서 어떻게 하면 좋을까?"), Main은 경로만 세션 식별자로 바꾸고 발화 원문은 유지하자고 권했다. 사용자의 답은 "그렇게 진행"이었다. 이미 커밋된 `_archive/workspaces/`와 발행 계획 문서의 절대 경로는 git 이력에 남아 있어 손대지 않았다.
- **재검사.** Main의 검사에서 현재 Markdown 링크 1016개 가운데 깨진 41개는 이전부터 있던 것이고 anchor 오류는 0개였다(L4936).

## 판단의 지위

| 판단 | 근거 위치 | 지위 |
| --- | --- | --- |
| 커밋 전에 `_background`·CONTENT-POLICY를 보고 context에 반영한다 | L3976 | 사용자 요청. 이번 응답은 분석까지 |
| 응답은 한국어로 한다 | L4073 | 사용자 정정 |
| 11-16에 이 정책을 뺀 것은 Main의 판단이었다 | L4080, 적용 기록 L33 | Main이 기록으로 확인해 보고했다. 사용자의 제외 발화는 원문에 없다 |
| 다섯 단계 적용안, 결정 기록을 옮기는 원안 | L4077, L4080, L4121 | 사용자 승인 |
| SYSTEM-GUIDANCE·WRITING-FORMAT은 들이지 않는다 | L4080 | Main이 범위 밖으로 둠. 사용자가 따로 원하면 다룬다 |
| Work 적용 보류 | L4080, 정책 본문 | Reference를 따른 적용안의 일부. 승인 범위 안 |
| portfolio-signal 추가, 페이지 리듬 패턴의 reference-use 합류, supporting-materials 단위 유지, writing-stages의 기록을 decisions 연결로 둔 것 | 결정 기록, 적용 현황 | Main 결정. 사용자의 항목별 확인은 없다 |
| 미완료 기준은 "다음에 그 기준을 고칠 때" 채운다. 단일 파일 기준에 그 기준만 바꾸는 기록이 생기면 그때 폴더로 바꾼다 | 적용 현황의 열린 판단, CONTENT-POLICY의 결정 기록을 둘 곳 | Main의 잠정 기본값. 뒤쪽 규칙은 observer 지적을 받아 Main이 넣었다. 사용자가 정하지 않았다 |
| 결정 기록은 "주로 무엇의 의미를 형성했는가"로 decisions와 records를 가른다 | L4889, L4905, CONTENT-POLICY | observer 지적(P1-1)을 받아 Main이 정했다. 이관 때 실제로 쓴 기준을 문장으로 옮긴 것이다 |
| 공개 저장소라면 evidence의 원문 발화와 로컬 경로를 어떻게 할지 | L4889, L4919 | 미정. 커밋 전에 사용자가 정한다 |
| 분석 보고의 "3개" 수치 정정 | 정책 근거 문서 | Main이 스스로 바로잡았다 |

## 확인 범위와 남은 것

- **링크.** Main의 검사(L4834–L4835)에서 현재 Markdown 링크 962개 가운데 41개가 열리지 않았고, 이전부터 있던 사이트 이미지 절대 경로 등이었다. anchor 오류는 0개였다. 그 뒤 옛 경로의 평문 언급을 grep으로 찾아 고쳤다(L4841–L4857). 001 안의 링크는 이 기록을 쓰며 기록 담당자가 다시 검사했다.
- **observer.** 판정 adjust, Main이 처리했다(6절). observer는 Bash가 없어 diff를 보지 못하고 working tree로 판단했다.
- **원문 발췌의 정확성.** Codex 세션 원본과의 대조는 근거 조사 subagent와 Main이 했다. 이 기록 담당자는 다시 대조하지 않았다.
- **사용자 보고.** 적용 결과를 사용자에게 아직 보고하지 않았다. 이 구간의 마지막 Main 발화(L4975)는 기록 후속 반영을 기다린다는 진행 알림이다.
- **실제 사용.** 원고 작업자가 `INDEX.md`만으로 기준을 적용하는지, `_background`를 기본 입력처럼 읽게 되는지는 첫 글에서 본다(결정 기록의 후속 점검).
- **커밋.** 없다. 보관 커밋 `e5214e4` 위의 모든 변경이 커밋 전이다.

## 출처

- 사용자 발화: L3976, L4073, L4121(`origin.kind`가 `human`).
- Main의 분석 L3985–L4063(영어 보고 L4063), 한국어 재보고 L4080과 선택지 L4077, 압축 L4096–L4100, 적용 계획 L4144, 대조와 분류 L4146–L4243, Codex 세션 추출 L4251–L4286, 근거 조사 위임 L4295–L4296과 반환 L4622·L4686, 정책 작성 L4333, 이동과 경로 수정 L4347–L4519, 정책 근거 L4534–L4552, 결정 기록 L4569, 기준별 형성 자료 L4633–L4804, 정책 형성 맥락 L4818–L4819, 링크 검사 L4834–L4857, observer·기록 위임 L4871–L4872, observer 반환 L4889, Main의 처리 L4897–L4950(공개 여부 조회 L4919, 재검사 L4936), 기록 후속 요청 L4971, 진행 알림 L4975.
- 주입 지침, 압축 요약, 도구 결과, subagent 반환, 세션 맥락의 개인 정보는 사용자 발화로 세지 않았고 옮기지 않았다.
