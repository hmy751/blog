# 2026-11-17 blog-write 회차 구조 재설계

1차 적용 결과를 보고한 뒤, 사용자가 `blog-write`가 ai-workspace `development` 스킬의 흐름을 너무 그대로 따랐다고 정정했다. 그 뒤 외부 조사, 다른 모델의 독립 검토, 청사진 두 장을 거쳐 사용자가 진행을 지시했고, Main이 `blog-write`를 회차 구조로 다시 쓰고 agent를 정리했다. 이 기록은 그 과정에서 판단을 바꾼 사용자 발화, 외부 조사와 독립 검토의 핵심, Main의 해석과 실제 변경을 남긴다.

결론부터 적으면 이렇다. 글쓰기는 Main 하나가 쓰고, 회차마다 작성 맥락을 모르는 새 검토자가 읽으며, Main이 그 보고를 editorial의 글 단계(Material → Shaping → Texture)로 회수하고, 중심·장면·해석은 저자가 정한다. 회차는 최대 세 번이고, 새 검토자 둘이 연속으로 막힘을 찾지 못하고 저자가 자기 글로 받아들이면 끝난다. 현재 결정의 정본은 [결정 기록](../../../../../_archive/editorial-2026-11-17/decisions/2026-11-17-blog-write-round-loop.md)과 [`blog-write`](../../../../../.claude/skills/blog-write/SKILL.md)이고, 이 Workspace의 실행 단위는 [Ticket 05](../current/memory/tickets/05-blog-write-round-loop.md)다.

## 읽는 방법

- 근거는 Main 세션 원문의 L1972–L3262다([source](../source/index.md#이-대화의-원문)). `L2250`처럼 적은 것은 그 JSONL 파일의 줄 번호다. 이전 기록 담당자는 대화 압축으로 이어받을 수 없어, 새 기록 담당자가 L1960부터 원래 순서로 읽고 앞선 기록([분석·판단 기록](2026-11-16-01-analysis-and-decisions.md))과 대조해 반영 경계를 L1971로 확인했다.
- 이 구간에는 압축이 두 번 있다(L2223, L2845). 뒤따르는 압축 요약(L2224, L2849)은 원문 대신 쓰지 않았다.
- 외부 조사는 Main 세션 안의 검색·조회 결과(L2472–L2568)로, 독립 검토는 그 subagent의 반환(L2654)과 subagent 원문(agent `a62d4973`)으로 확인했다.
- 단계마다 **Main 제안**, **사용자 채택**, **Main 해석**을 나눈다. 사용자 발화는 판단을 바꾼 것만 원문 그대로 옮겼고 맞춤법은 고치지 않았다.

## 흐름 한눈에 보기

| 단계 | 사용자 | Main 답과 작업 | 결과 |
| --- | --- | --- | --- |
| 1. 1차 결과 보고 | — | L2067 | 결정 항목 다섯 개를 추천과 함께 올렸다. 사용자는 고르지 않고 구조를 물었다 |
| 2. 구조 설명과 도식 | L2077, L2091, L2136, L2177, L2195 | L2081–L2207 | editorial은 옮기지 않고 가리키게 했다는 설명, 한 장 도식 |
| 3. development 흐름 정정 | L2250 | L2440 | editorial 네 단계를 척추로 한 통합안 |
| 4. 외부 조사 | L2445 | L2589 | "쓰는 쪽은 하나, 다른 눈은 정해진 시점에만". agent는 단계가 아니라 분리할 이유로 둔다 |
| 5. 독립 검토 | L2594, L2606 | L2634, L2703 | 다른 모델(Fable, effort high)의 검토. 척추를 고르는 습관 자체가 관성이고, 실제 글 작업은 회차 반복이었다 |
| 6. 청사진 | L2708, L2735, L2751, L2766 | L2712–L2782 | 회차 구조 청사진. 상한 3회와 agent별 호출 조건을 더한 2판 |
| 7. Spec 번호 | L2787, L2808, L2824 | L2803, L2829 | 사용자의 오해가 풀렸다. Main의 이름 변경·한 파일 제안은 답을 받지 않았다 |
| 8. 진행 지시와 적용 | L2837 | L2884–L3249 | 회차 구조로 재작성, agent 정리, 보관, 결정 기록, 링크 검사, observer 실행 |

## 1. 1차 결과 보고

Main은 아카이브(`e5214e4`), Project·Work 구조와 스킬, 001 기록, 독립 검토 뒤 수정까지를 보고하고 결정 항목 다섯 개를 올렸다(L2067). 보관본에서 들어온 검토 절차와 결정권 표(추천: 유지), 개선 검토자에게 줄 맥락(추천: 지금처럼 Spec·state·기록을 주지 않음), 의미 있는 변경마다 독립 확인(추천: 첫 글에서 써 보고 줄임), `work-discussion`의 직접 호출 조건(추천: 유지), 로컬 경로(추천: 공개 repo라면 push 전에 줄임)다. L1277의 Write 거절 이유도 이 보고에서 한 번 물었다. 사용자는 이 항목들에 답하지 않았고, 거절 이유에도 답하지 않았다.

## 2. 구조 설명과 도식

사용자는 결정 대신 구조를 물었다.

> "그럼 editorial에 렌즈나 각종 레퍼런스 context같은것들도 가져온걸까? 작업은 하짐라고" (L2077)

Main은 editorial을 옮기거나 복사하지 않고 글쓰기 기준의 정본으로 둔 채 Project guidance·`blog-write`·Work 지침이 가리키게 했다고 답했다(L2081). editorial에서 실제로 바뀐 것은 README의 파트너 목록과 `core/workflow.md`의 한 문장, decision 기록뿐이라고 했다. editorial을 `context/project/guidance/` 아래로 옮기는 안은 얻는 것이 진입 위치 통일 정도라 하지 않았다고 했다.

이어 사용자는 "잘 이해가 안가네 그럼 바뀐 지금 구조들을 도식화해서"(L2091), "두번째 플로우를 더 자세히 보여줘봐 우리 에이전트도 있고 기존 자료들을 지우지 않아서 그게 어떻게 되어 있나 궁금해"(L2136), "시각자료가 난 한누에 담고싶은데"(L2177), "표말고 도식화를 한눈에 최대한"(L2195)이라고 했다. Main은 구조 개요, 글 한 편의 연결, Workspace 내부, 요청 모드별 갈래, 새 글의 단계별 카드, 한 장 표, 한 장 도식을 차례로 그렸다(L2107–L2207). 마지막 도식의 가운데 줄은 "요청 모드 판단 → 쓰기 전 합의 → 작성 → 검토 → 검증 → Main 회수"였고, editorial 자료와 agent는 양옆에 놓였다. 다음 정정은 이 도식을 보고 나왔다.

## 3. 사용자 정정: development 흐름을 그대로 따랐다

> "이걸 보면 또 어떻게 해야하겠다는 생각 들지 않아? 그리고 아까 아쉬운게 너무 대놓고 developement스킬을 따른것 같더라고 검토자 두는건 좋은데 뭔가 워킆플로 가 좀 그랬어 글 단계 에 대한 우리 자료도 있고 또 에이전트도 많아서 이걸 어떻게 통합할지도 좀 생각해야한느데 좀 부족하다고 생각들고 editorial을 반영할거면 통합을 해야한다 생각하고 있어 그래서 다시 어떻게 해야할지 좀 생각해봤으면 좋겠어" (L2250)

Main은 editorial 단계 문서, agent 정의, 당시 `blog-write`, Reference `development`를 다시 읽고 `correction-scope`를 적용했다(L2399). 진단(L2440)은 네 가지였다.

- **척추가 development였다.** 가운데 줄은 development의 순서에 이름만 바꿔 붙인 것이었고, editorial의 `Material → Shaping → Texture → Prepublish`는 '읽는 자료'로 밀려났으며 Texture는 자리가 없었다.
- **같은 일을 두 벌로 했다.** 새 개선 검토자는 shaping-editor·structure-critic과, 검증자는 evidence-checker·prepublish와, '쓰기 전 합의'는 Material과 겹쳤다.
- **작성자를 따로 둔 것도 개발식이다.** 글은 저자와 나눈 대화와 목소리가 핵심이라 Main이 쓰는 편이 맞다.
- **7/28 결정을 되돌렸다.** "단계는 workflow.md가 소유하고 blog-write는 연결만 한다"던 결정과 달리 `blog-write`가 자기 흐름을 다시 가져가, 그때 걷어 낸 "스킬 틀이 작업을 감싸는" 문제가 되살아났다.

**Main 제안(L2440)**: editorial 네 단계를 척추로 다시 세운다. structure-critic을 '열린 검토'로, shaping-editor를 합의 안의 편집으로 나누고, `blog-first-reader`를 새로 둔다. 기본 독립 확인은 첫 완성 원고 뒤와 발행 전 두 군데로 줄인다. 단계를 마칠 때 Spec 칸을 채우고 state는 지금 단계를 보여 준다. Main은 "editorial을 반영한다"를 흐름의 통합으로 읽었고, 폴더를 옮기자는 뜻이면 말해 달라고 했다. 사용자는 이 가정에 답하지 않았다. 이 안은 아래 4·5단계에서 상당 부분 철회됐다.

## 4. 외부 조사: 단계마다 agent가 필요한가

> "근데 궁금한게 각단계에 에이전트가 잇는게 필요한거야? 그러니까 좋은 방향인가 싶어서 외부 레퍼런스 조사해볼래? 유명인사나 이런 관련된걸로 ? 어떤 방법이 좋을지" (L2445)

Main이 직접 검색했다(L2472–L2568). 결론(L2589)은 "아니요, 단계마다 agent를 둘 필요는 없다"였고, 공통된 방향은 쓰는 쪽은 하나로 두고 다른 눈은 정해진 시점에만 들인다는 것이었다. 출처와 Main이 옮긴 핵심은 다음과 같다. 조회 방식은 출처마다 다르다. **본문 조회**는 WebFetch로 본문을 읽어 요약을 받은 것이고, **검색 결과**는 검색 결과 요약만 본 것이다.

| 출처 | Main이 옮긴 핵심 | 조회 |
| --- | --- | --- |
| [Claude Code best practices](https://code.claude.com/docs/en/best-practices) | subagent가 값을 하는 경우는 넷이다: 독립된 일의 병렬 처리, 긴 출력을 메인 대화 밖에 두기, 작성 과정을 보지 않은 검토자, 도구를 줄인 읽기 전용 검토. 같은 모델이라 새 눈은 얻어도 더 똑똑한 답은 아니다. 검토자에게 문제를 찾으라 하면 늘 뭔가를 찾으니 전부 고치면 나빠진다 | 본문 조회(L2526, 전체는 tool-results) |
| Walden Yan(Cognition), [Multi-Agents: What's Actually Working](https://cognition.com/blog/multi-agents-working)(2026-04-22), [Don't Build Multi-Agents](https://cognition.ai/blog/dont-build-multi-agents)(2025) | 되는 패턴은 "writes stay single-threaded". 검토 agent는 작성 agent와 맥락을 전혀 공유하지 않을 때 가장 잘 작동했다. 여러 agent가 나눠 쓰면 문체 같은 암묵적 선택이 어긋난다 | 2026 글은 본문 조회(L2541→L2543), 2025 글은 검색 결과 |
| [Anthropic, multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system)(2025-06-13) | 넓게 읽는 조사에 맞고, 같은 맥락을 공유해야 하거나 얽힌 일(코딩 등)에는 맞지 않는다. 최종 답은 lead agent 하나가 쓴다. 토큰은 채팅의 약 15배 | 본문 조회(L2537) |
| [Anthropic, Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) | 가장 단순한 구성에서 시작한다. 생성-평가 반복은 평가 기준이 분명하고 반복이 실제로 나아질 때 쓴다 | 검색 결과 |
| [Harrison Chase(LangChain)](https://blog.langchain.com/how-and-when-to-build-multi-agent-systems) | 읽는 일은 나눠도 되지만 쓰는 일을 나누면 충돌이 더 나쁘게 번진다 | 검색 결과 |
| Stephen King, 『On Writing』([요약](https://www.shortform.com/blog/stephen-kings-writing-process/)) | 초고는 문을 닫고 혼자 쓰고, 고쳐 쓸 때 문을 연다. 처음 읽는 사람은 Ideal Reader다 | 검색 결과 |
| 출판 편집 실무([ALLi](https://selfpublishingadvice.org/self-publishing-101-editorial/), [Clear Sight Books](https://clearsightbooks.com/for-book-quality-clean-you-need-more-than-one-editor/)) | 개발 편집·line edit·교열·교정을 따로, 흔히 다른 사람이 한다. 구조를 먼저 보고 마지막 교정은 새 사람에게 맡긴다 | 검색 결과 |
| [Simon Willison, Thomas Ptacek 글 소개](https://simonwillison.net/2026/Sep/17/how-to-write-with-an-llm/)(2026-09-17) | Willison은 블로그 글을 LLM에게 쓰게 하지 않고 사실 확인·맞춤법·가끔 유의어에만 쓴다. Ptacek은 LLM이 제안한 단어를 하나도 쓰지 않는다는 규칙을 둔다 | 본문 조회(L2538) |
| [Panickssery·Bowman·Feng, NeurIPS 2024](https://arxiv.org/abs/2404.13076v1) | LLM은 자기가 쓴 글을 알아보고 더 높게 평가한다 | 검색 결과 |
| [Stanford STORM](https://storm-project.stanford.edu/research/storm/) | 다관점 agent는 쓰기 전 조사와 개요에서 효과가 있었지만 결과물은 여전히 편집이 필요했다 | 검색 결과 |
| [DeepMind Agents' Room](https://arxiv.org/pdf/2410.02603)(ICLR 2025) | 반대 사례. 계획·구간별 작성 agent로 나눈 소설 생성이 더 좋은 평가를 받았다. 다만 사람 저자 없는 자동 생성이다 | 검색 결과 |
| [CHI 2024 writer-defined personas](https://arxiv.org/abs/2309.10433v2) | 저자가 정의한 독자 페르소나의 피드백은 막연할 때가 많았지만 실제 수정으로 이어졌다 | 검색 결과 |

**Main 제안(L2589)**: 단계는 그대로 일의 순서로 두고, agent는 다른 눈이 들어오는 세 시점(열린 검토, 첫 독자, 사실 대조)과 읽기 도우미(source-collector, material-partner)로만 둔다. shaping-editor와 tone-critic은 Main이 같은 lens로 직접 할 수 있어 평소 흐름에서 뺀다. 평소 흐름의 agent는 여덟에서 여섯이 된다. Main은 Willison·Ptacek처럼 저자가 직접 쓰는 방식이 이 블로그의 "Main이 초안을 쓴다"와 다르다는 질문도 남겼지만, 저자가 정할 문제라며 바꾸자고 하지 않았다. 이 질문에 대한 사용자 답은 이 구간에 없다.

## 5. 다른 모델의 독립 검토

> "좋아 그럼 내가 에이전트를 지적했는데 다른 부분도 나빠보이진 않아 하지만 니가 지금처럼 관성으로 그냥 통합한게 있을것 같아서 독립리뷰를 돌려봤으면 좋겠어 우리 통합 이랑 그런 자료를 주고 목표를 위해 좋은 퀄리티로 끌어올리려면 어떻게 해야하는지 좀 물어봐줘" (L2594)

> "fable high한테 물어보자 이 리뷰는" (L2606)

**검토 방식(L2613–L2648)**: Main은 리뷰 전 blog와 Reference의 상태 hash(`834f22e0e041fc72`, `aa4452ce0e549a8f`, HEAD `e5214e4`, 변경 28개)를 남기고, general-purpose subagent를 `model: fable`, `effort: high`로 띄웠다. subagent 원문의 assistant 응답 72개는 모두 `claude-fable-5-2`였다. 검토자에게는 사용자 원 발화(원문 JSONL 경로와 핵심 발화 다섯 개), blog repo·Reference·적용 절차, 4절의 외부 자료 요약을 먼저 주고 스스로 판단을 세운 뒤 마지막에 Main의 수정안을 대조하게 했다. 수정안은 결론이 아니라 검토 대상이며 그 안에도 관성이 있을 수 있다고 밝혔다. 검토자는 읽기 전용이었다. 반환 뒤 Main은 상태 hash가 그대로임을 확인했고, 검토가 인용한 보관 기록의 줄(2026-08-03 계획, 2026-08-01 논의, refinement README, agent 이름 검색 결과, 결정 기록 L29, Project 분량)을 직접 열어 맞는지 확인했다(L2666–L2689).

**검토의 결론(L2654)**: 버리지 않고 고쳐서 간다. 다시 짤 곳은 `blog-write`의 흐름과 agent 구성 두 곳이다. Main의 수정안은 방향은 맞지만 같은 관성이 형태만 바꿔 남아 있다. 표면 비교 → 이전 형식 → development → editorial 순으로 "무엇을 척추로 둘까"만 바꿔 왔다. 가장 가까운 근거인 7~8월 이 블로그의 실제 글 작업 기록(`_archive`의 shaping cycle)이 설계에서 빠져 있었다.

| 발견 | 내용과 근거 | 고치는 방향 |
| --- | --- | --- |
| P1-1 회차 반복으로 다시 세운다 | 1판은 "합의 → 작성 → 검토 → 검증 → 회수" 한 번 통과이고, Main 안은 단계를 관문처럼 쓴 일직선이다. 2026-08-03 계획에서 Main이 일직선 단계를 내자 사용자가 "근데 pahse 는 뭐야? 루프 아니고?"라고 정정했다. 실제 흐름은 완결본 → 회차마다 새 검토자 → Main 회수 → 저자 재독의 반복이었고, 종료는 새 검토자의 연속 무blocker와 "사용자가 아쉬움 없이 자신의 글로 수용"이었다. 네 단계는 진행 순서가 아니라 보고와 회수의 축이었다(1회차 판정 "Material Fail, Shaping Pass") | editorial 단계를 시작점 선택, 검토 회수의 순서, 막힌 층의 이름으로 쓴다. `blog-write`에는 workflow.md에 없는 회차 구성·다른 눈의 조건·회수와 저자 결정·종료 조건·Work 연결만 둔다. state는 회차와 막힌 층을 적는다 |
| P1-2 글 한 편 전에는 구조를 늘리지 않는다 | 글 Work는 한 번도 열리지 않았고 지금이 네 번째 재설계다 | 최소 수정 뒤 첫 글을 연다. Personal, 추가 스킬, Project 확장은 그 뒤 |
| P2-1 중심을 미리 고정한다 | `blog-write`와 Work `SPEC.md`가 중심과 대표 장면을 쓰기 전 목표(01·02)로 둔다. 2026-08-01 논의에서 사용자는 "너무 중심을 딱 잡은것 같아서 이정도에서 좀 멈추고"라고 했고, 그때의 Goal은 중심·도입 장면·절 순서를 미리 정하지 않았다 | 처음에는 독자, 최소 결과, 글 유형과 문체 기준 글, 공개 경계, 목표 수준을 맞춘다. 중심·장면·구성은 05 구성안에 상태와 함께 둔다. "다루지 않을 것"은 필수로 두지 않는다 |
| P2-2 회차를 낭비하게 만든 항목이 Spec에 없다 | 다섯 회차가 글 유형을 회고로 잘못 가정해 톤을 판정했고, "이건 회고 글은 아니야 개발 글이지"라는 정정 뒤에야 바로잡혔다. 목표를 '발행 가능'에서 '기준 글'로 올리자 회차가 더 붙었다 | 글 유형, 문체 기준 글, 목표 수준, 저자 수용이라는 종료 조건을 01·04에 넣고 검토자에게 "저자가 정한 속성"으로 준다 |
| P2-3 agent 이름을 재활용한다 | structure-critic은 지정된 구조 질문만 보는 lens 점검이라 열린 검토와 이름·입력·출력이 모두 다르다. 보관 기록에서 실제 호출이 기록된 agent는 evidence-checker 하나였고 structure-critic·tone-critic·source-collector는 0건이었다. 흐름 밖에 남긴 agent도 description으로 후보에 계속 오른다 | 개선 검토자와 첫 독자를 맞는 이름의 agent로 정의해 입력 경계를 고정한다. evidence-checker·source-collector·material-partner·texture-keeper는 유지한다. structure-critic·shaping-editor·tone-critic은 합치거나 은퇴시키며, 삭제나 보관은 사용자 결정이다 |
| P2-4 Project 층이 껍데기가 크고 "통합"의 뜻이 미확정이다 | 내용 문서 86줄에 관리·안내 문서가 약 세 배다. guidance·decisions README는 위치 안내뿐이다. 결정 기록 위치 규칙도 두 곳에 나뉜다. Main이 L2440에서 물은 "통합"의 범위에 사용자가 답하지 않았다 | (가) 그대로, (나) editorial을 guidance 본체로 인정하고 껍데기를 줄임, (다) editorial 이동 가운데 (나)를 추천. `blog-write` 뒤에 한다 |
| P2-5 같은 사실을 여러 파일에 다시 쓴다 | "보관본 규칙이 들어왔고 사용자 확인 전"이 001의 8개 파일과 결정 기록에 반복된다. 글 Work 하나가 원고 전에 최소 15개 파일을 요구한다 | 구조는 유지하되 글 Work는 다섯 관점을 한 파일로 시작해도 되게 완화한다. 다섯 파일 고정을 풀지는 사용자 확인이 필요하다 |
| P3-1 | 남은 원고 세 편은 한 시리즈인데 글 Work 정의는 한 편을 전제한다 | 첫 글 Work를 열 때 시리즈 단위를 정한다 |
| P3-2 | 사용자가 처음 예로 든 "polish 단계"가 얇다. Texture는 지키는 책임만 있다 | 문장을 끌어올리는 일을 Texture에 넣을지 사용자와 합의한다 |
| P3-3 | 빈 `editorial/context/`가 root `CLAUDE.md`·`editorial/README.md`에 남아 있다. `blog-write`를 고치면 root 문구와 workflow.md도 맞춰야 한다 | 함께 맞춘다 |

검토는 Main 수정안의 "세 지점에 한 번씩"도 실제와 다르다고 봤다. 다른 눈은 회차마다 새로 들어왔고, 발행을 막은 사실 오류 두 건이 모두 회차의 개선에서 생겼다. 줄일 때 남길 규칙 여섯 가지(보관 기록의 실제 사건에서 나옴)를 제시했다.

1. 검토자에게 의도한 중심을 주지 않고, 보내기 전에 요청문을 다시 읽는다.
2. 회수로 새 사실이 들어가면 반영 전에 원천으로 확인한다.
3. 회차마다 새 검토자를 쓰고, 첫 독자는 늘 새로 둔다.
4. 같은 불만이 반복되면 검토자를 늘리지 않고 원천 범위를 의심하거나 저자에게 묻거나 맥락을 다 준 자문으로 바꾼다.
5. 저자의 판정 발화는 원문으로 남긴다.
6. 글 유형과 문체 기준 글을 저자가 정한 속성으로 검토자에게 준다.

**유지할 것(검토의 판단)**: Work 층의 뼈대와 회차를 Ticket으로 본 번역, record-work·create-context-workspace·work-discussion, `current/publishing.md`, `common/blog.md`의 결정권 원칙, 보관 처리, `blog-write`의 대상 판본 확인·polish 보고·범위를 넓히지 않기.

**검토자가 밝힌 사실과 추정**: 인용한 파일과 행, 분량, agent 이름 검색, 반복 파일 목록, 세션 원문의 사용자 발화는 직접 확인했다. blog를 작업 폴더로 둔 검토 세션의 목록에 `blog-write`·`create-context-workspace`·`record-work`와 blog agent 8개가 올라와 있었고 `work-discussion`은 없었다(등록만 확인). 추정은 "통합"에 구조까지 포함될 수 있다는 해석, agent가 실제로 쓰이지 않았다는 판단(7~8월 기록의 이름 검색만 근거), 다섯 파일 Spec이 글에 무겁다는 판단, "저자가 자기 글로 받아들이는 원고에 헛도는 회차 없이 도달한다"는 목표 보강 문장이다. 외부 자료는 직접 확인하지 않았다.

**Main 판단(L2703)**: 지적을 대부분 받아들였다. 보관 기록으로 확인한 사실에 기대고 외부 조사와 같은 방향이기 때문이다. 앞서 structure-critic을 열린 검토로 쓰자고 한 답은 거뒀다. 결정 기록 위치가 두 곳인 것은 모순이 아니라 모호함이라 규칙 하나로 정리하면 된다고 봤다. 목표 보강 문장은 검토자의 추정이라 첫 글에서 확인할 기준으로 따로 합의하겠다고 했다. 그리고 먼저 정할 세 가지와 추천을 올렸다.

- **"통합"의 범위**: (나)를 추천하되 시점은 첫 글 뒤.
- **보관된 실제 작업의 운영 규칙(검토 입력 경계, 회차와 끝나는 조건, 결정권)**: 의도적으로 차용. 그러면 9개 파일에 걸린 "사용자 확인 전"도 닫힌다.
- **안 쓰는 agent 셋(structure-critic, shaping-editor, tone-critic)**: 은퇴. 삭제하지 않고 `.codex` 대응본과 함께 `_archive`로 옮긴다.

## 6. 청사진

> "그럼 니 제안을 청사진으로 방금 그래프 도식화 처럼 잘 설명해줘봐" (L2708)

Main은 회차 구조 청사진을 그렸다(L2712, 설명 L2724). 척추 대신 회차를 두고, 처음에 맞출 항목에 글 유형·문체 기준 글·목표 수준·끝나는 조건을 더했으며, 중심과 대표 장면은 05 구성안에 지위와 함께 둔다. 다른 눈은 회차마다 새로 들어오고 사실 확인은 문장이 바뀔 때마다 한다. Project 안내 줄이기, polish 정의, Personal은 첫 글 뒤로 미룬다.

사용자는 두 가지를 물었다.

> "근데 아까와 달리 에이전트가 많이 늘어났네? 리뷰에서 좀 생각이 바뀐건가? 그리고 회차 개념에서 끝날때 까지 반복은 main이 계속 루프를 돌린다는거야?" (L2735, L2729에서 한 번 중단된 뒤 다시 보냄)

Main(L2746)은 agent 종류는 그대로 여섯이고 늘어난 것은 호출 횟수이며 도식이 그 둘을 구별하지 못하게 그렸다고 답했다. 기본은 회차마다 개선 검토자 하나이고, 첫 독자는 중심·흐름이 바뀐 회차에만, evidence-checker는 새 사실이 들어갔을 때 바뀐 문장만, texture-keeper는 크게 다듬은 뒤에만 들어온다. 회차는 Main이 운전하지만 자동 루프가 아니다. 중심·장면·구성·해석이 바뀌는 제안은 저자가 정하고, 끝내는 쪽도 저자다. 보관 기록에는 상한 3회가 있었는데 청사진에서 빠졌다고 스스로 짚었다.

> "근데 궁금한게 아까 외부조사에서는 줄다가 리뷰에서는 왜 는ㄴ거야? 비교해서 나은 대안이라 생각해서 그런거야?" (L2751)

Main(L2755)은 외부 조사는 agent의 **종류**를 줄였고 리뷰는 다른 눈의 **빈도**를 늘렸다고 구별했다. 그리고 앞서 낸 "세 지점에 한 번씩"은 외부 자료가 아니라 출판 편집 단계에 빗대어 Main이 정한 추론이었고, 실제 출판에서도 개발 편집은 여러 번 돈다며 "일직선" 관성과 같은 실수였다고 인정했다. 리뷰를 따른 것은 근거(이 블로그의 실제 기록, 사용자 본인의 "루프" 정정, 외부 자료의 반복 구조와 자기 평가 편향)가 더 강해서라고 했다. 대가는 호출 증가이므로 기본을 회차당 검토자 하나로 두고 상한을 함께 둬야 한다고 했다. 매 회차 새 검토자가 정말 필요한지는 첫 글에서 확인할 일로 남겼다.

> "좋아 조건이랑 상한 넣어서 다시 그려줘" (L2766)

2판 청사진(L2770, 설명 L2782)은 회차 상한 3회, 끝나는 길 둘(조건 충족 → 발행 전, 3회 도달 → 저자에게 보고하고 저자가 계속 여부를 정함), 회차마다 기본은 개선 검토자 하나, agent별 호출 조건(evidence-checker는 새 사실, texture-keeper는 크게 다듬었을 때, source-collector는 원천이 많을 때, material-partner는 메모가 흩어졌을 때), 저자에게 묻는 범위(중심·대표 장면·구성·해석)를 담았다. 은퇴 상자에는 "structure-critic · shaping-editor · tone-critic → _archive로 (삭제 아님)", 첫 글 뒤에 정할 것에는 "Project 안내 문서 줄이기 (나안)", "polish에 '끌어올리기'를 넣을지", "상한·호출 조건이 맞았는지 점검"이 있었다. Main은 3회와 각 조건이 7~8월 기록에서 가져온 출발값이고 첫 글에서 확인해야 한다고 했다. 이 2판에 "Spec을 한 파일로 시작"은 들어 있지 않았다.

## 7. Spec 번호의 뜻

> "근데 여기서 spec 01, 04 이렇게 숫자가 잇는데 이건 무슨 의미야?" (L2787)

Main(L2803)은 01~05가 한 Spec을 다섯 관점으로 나눈 파일 번호라고 설명하고, 번호와 '요구 동작'·'입출력 계약' 같은 이름이 개발에서 옮겨 온 흔적이라며 글 Work에서는 번호 대신 글의 말로 부르고 한 파일로 시작해도 되게 하자고 제안했다. 이렇게 바꿀지는 사용자가 정해야 한다고 했다. 사용자는 "아냐 spec 그게 noline 어떻게 쓰는지 봐봐"(L2808)라고 했다가 Main이 noline을 찾는 중에 요청을 중단하고 다음과 같이 말했다.

> "아 spec 에 나눈 그 번호말한는거지? 난또 여러 spec으로 관리한다는 줄 알고" (L2824)

사용자의 질문은 Spec이 여러 개인지에 대한 오해였고, 그것이 풀렸다. Main은 다시 그릴 때 번호에 이름을 함께 적겠다고 했다(L2829). 번호를 이름으로 바꾸거나 한 파일로 시작하게 하자는 Main 제안에 사용자는 답하지 않았다.

## 8. 진행 지시와 적용

> "그래 editorial등 기존 에이전트나 이런건 삭제보단 잘 archive에 저장해서 놔줘 나중에 뭔지 볼수 있게 그리고 청사진대로 한 번 진행해봐" (L2837)

**Main 해석**: 바로 앞 Main의 물음은 "이 청사진과 세 가지 추천대로 blog-write부터 고칠까요?"(L2779, 버튼 "청사진대로 진행")였다. Main은 이 발화를 2판 청사진과 세 추천의 승인으로 읽었다. 앞 문장은 셋째 추천(은퇴할 agent를 삭제하지 않고 보관)을 확인한 것으로, 둘째 추천(보관된 작업의 운영 규칙을 의도적으로 빌림)도 이 승인에 포함된 것으로 봤다. 그래서 결정 기록에 "1판에서 확인 없이 들어온 것을 이번에 사용자 승인으로 정리한다"고 적었다. 기록 담당자가 보기에 이 해석은 원문과 맞는다. 청사진 설명(L2724)이 회차 안의 규칙이 지난 작업에서 나왔고 "이 규칙들을 의도적으로 가져올지가 앞서 말한 두 번째 결정"이라고 밝혔고, 사용자의 답이 그 물음에 대한 것이기 때문이다. 다만 사용자가 규칙 여섯 가지나 결정권 표를 하나씩 말한 것은 아니다. "editorial등 기존 에이전트나 이런건"이 agent 말고 무엇을 더 가리키는지도 원문만으로는 분명하지 않다. Main은 내린 agent 셋과 `blog-write` 1판을 보관했고, editorial 문서는 지우거나 옮기지 않았다.

**실제 적용(L2884–L3249)**: 모두 Main이 했다. 기록 담당자는 working tree에서 결과를 대조했다.

- **보관**: `blog-structure-critic`, `blog-shaping-editor`, `blog-tone-critic`의 Claude·Codex 정의를 `git mv`로, `blog-write` 1판 `SKILL.md`(사본)와 references 네 개(`writing`, `review`, `verification`, `execution`)를 `_archive/harness/2026-11-17-blog-write-round-loop/`로 옮겼다(L3024). 보관한 1판 `SKILL.md`는 자동으로 skill이 되지 않게 `SKILL.archived.md`로 바꾸고 references 안의 그 링크만 고쳤다(L3035). 보관 README와 `_archive/README.md`의 `harness/` 절을 새로 썼다.
- **`blog-write` 재작성(L3067)**: 한 파일로 줄였다. 요청이 시작점을 정하고, `edit`·`shape`·`new-draft`는 쓰기 전 합의 → 재료와 첫 완결 원고 → 회차(최대 3회)로 간다. 회차는 ① Main이 쓰거나 고침 ② 새 `blog-improvement-reviewer`(중심·흐름이 바뀐 회차에는 `blog-first-reader`도) ③ Material → Shaping → Texture 순 회수 ④ 무게가 큰 변경만 저자에게 묻기다. 발행 전 점검은 회차 밖에서 한 번 하고, agent 배치 표에 부를 때·넘길 것·넘기지 않을 것을 둔다. 검토자의 원 발화 요청 규칙, effort(`blog-improvement-reviewer`는 `high`), Work 기록 위치도 여기에 있다.
- **새 agent(L3082–L3085)**: `blog-improvement-reviewer`(Read·Grep·Glob, 원고·원천·저자가 정한 합의만 받음)와 `blog-first-reader`(Read만, 원고 파일 하나만 읽음)를 Claude·Codex 정의로 만들었다.
- **글 Work의 Spec·Ticket 기준(L3108–L3130)**: `SPEC.md`에서 중심 질문을 01에서, 대표 장면을 02에서 빼고 05의 현재 구성안에 상태(Main의 후보, 저자 확인, 원고에 반영, 검토가 다시 엶)와 함께 두게 했다. 01에 글 유형과 목소리 기준 글·목표 수준을, 04에 끝낼 조건을 더했고, "다루지 않을 것"은 필요할 때만 쓰게 했다. 글 Work는 다섯 관점을 `spec/index.md` 한 파일로 시작해도 되게 했다. `TICKET.md`는 회차 하나를 Ticket으로, state가 회차와 막힌 층을 종합하게 했다. `spec-and-tickets/README.md`와 `work-discussion`의 글 Work 관점 문장도 맞췄다.
- **연결 문서(L3148–L3234)**: root `CLAUDE.md`(agent 표, `blog-write` 설명, agent 호출 원칙, 발행 전 확인 링크), `README.md`, `editorial/README.md`(선택형 파트너 목록, 내린 agent의 위치), `editorial/core/workflow.md`(critic 문장 삭제, 회차와 막힌 층 문단 추가), `blog-harness-observer`(Claude·Codex)의 다른 agent 설명을 고쳤다. 빈 `editorial/context/`를 설명하던 줄은 root `CLAUDE.md`·`README.md`·`editorial/README.md`에서 뺐고, 빈 폴더 자체는 남아 있다(독립 검토 P3-3의 처리, Main 판단).
- **결정 기록(L3184–L3185)**: [`2026-11-17-blog-write-round-loop.md`](../../../../../_archive/editorial-2026-11-17/decisions/2026-11-17-blog-write-round-loop.md)를 새로 쓰고, [2026-11-16 결정](../../../../../_archive/editorial-2026-11-17/decisions/2026-11-16-ai-workspace-context-adoption.md)에 `partially_superseded_by`와 대체 표시, "사용자 확인 전" 절 앞의 2026-11-17 승인 메모를 넣었다.
- **검사(L3210–L3218)**: 바뀐 Markdown의 상대 링크 476개 가운데 31개가 열리지 않았다. Main은 31개가 모두 보관한 1판 references 안의, 원래 위치를 기준으로 한 링크라 보관 README에 적힌 대로라고 판단했다. 내린 agent 이름과 옛 역할 이름(작성자·검증자 등)을 현재 문서에서 검색해 남은 것은 `editorial/README.md`의 보관 안내 한 줄과 무관한 일반어 두 곳뿐이었다.
- **observer와 기록(L3248–L3249)**: `blog-harness-observer`를 등록된 agent로 background에서 띄웠다. 결과는 이 기록의 범위(L3262)에 없다. 같은 때 Main은 `record-work` 스킬을 Skill tool로 불렀다(blog의 `SKILL.md`가 로드됐다).

## 9. observer 점검과 그 처리

이 절은 두 번째 기록 호출에서 원문 L3263–L3391을 읽고 더했다.

**observer 결과(L3284)**: `blog-harness-observer`는 판정을 **adjust**로 냈다. 회차는 skill이, 단계의 뜻은 workflow가, 입력 경계는 agent 정의가 갖는 배치는 제자리를 잡았지만, 이번 변경 목록에 없던 활성 문서 몇 곳이 옛 구조를 말한다고 봤다. observer는 Bash가 없어 diff로 이번 변경과 이전 미커밋 변경을 가르지 못했고, 보관된 shaping-editor·tone-critic 본문과 링크 검사는 보지 않았다고 밝혔다.

| 발견 | 내용 | 처리 |
| --- | --- | --- |
| P1-1 | 결정 기록이 "조사 출처와 독립 검토의 원문은 001 기록에 남긴다"고 했지만 기록이 없고, 001 current가 닫힌 질문("사용자 확인 전")을 열린 것으로 말한다 | 이 기록과 첫 기록 호출의 001 갱신이 해소했다. observer가 본 시점에는 기록 담당자가 아직 반영 중이었다 |
| P2-1 | lens 세 곳(`reader-flow`, `developer`, `portfolio-signal`)이 내린 agent를 그 lens를 쓰는 주체나 "파트너별 사용" 절 제목으로 지목한다 | Main이 주체 문장과 절 제목만 단계 이름(Material·Shaping·Texture)으로 바꿨다(L3316). 기준 질문은 그대로다. 결정 기록의 범위와 비목표에 "lens는 안내 문장만 바꿨다"고 적었다(L3335) |
| P2-2 | `context/work/CLAUDE.md` 13·27행과 `EXECUTION-CRITERIA.md` 49행이 중심 질문을 Spec 01의 고정 합의로 다룬다 | Main이 "합의한 독자·범위와 저자가 확인한 현재 구성안", 글 Work 읽기 예시의 Spec 01(독자와 최소 결과)·05(현재 구성안), "합의한 독자·공개 경계와 저자가 정한 중심"으로 고치고 결정 기록 범위에 더했다 |
| P3-1 | observer 정의(Claude·Codex)가 없어진 `references/`를 가리킨다 | 지웠다 |
| P3-2 | `work-discussion`이 SPEC의 글 Work 관점 목록을 복제하고, "필수 파일 생략 금지"와 "개선 cycle" 표현이 남았다 | 목록을 SPEC 링크와 한 문장으로 줄이고, 한 파일 시작을 허용하는 문장과 "원고 회차 하나가 Ticket"으로 맞췄다 |
| P3-3 | skill의 agent 표와 agent 정의가 입력 경계 목록을 함께 갖는다 | 목록은 그대로 두고, 결정 기록 후속 점검에 "skill 표는 보내는 쪽의 규율, agent 정의는 받는 쪽의 규칙이며 둘이 어긋나지 않는지 본다"를 넣었다 |
| P3-4 | `blog-write`가 공개 경계의 Spec 위치를 SPEC과 다르게 적는다 | 공개 경계는 05의 제약이라고 고쳤다 |
| P3-5 | 2026-11-16 결정의 `blog-write` 세부 절에 대체 표시가 없다 | frontmatter 범위에 "blog-write 세부"를 더하고 그 절 머리에 2026-11-17 메모를 넣었다 |
| P3-6 | `editorial/README.md`의 "선택형 파트너" 제목, `edit` 모드의 무게와 `edit-patterns`를 누가 대조하는지가 후속 점검에 없다 | 제목을 "부르는 agent"로 바꾸고, 후속 점검에 중간 크기 `edit`의 무게와 "`edit-patterns`는 Main이 회수할 때 대조"를 더했다. `content/drafts/README.md`의 검토 문장도 회차와 발행 전 점검을 가리키게 했다 |

observer가 해석으로 남긴 것(Claude 쪽 effort는 Main이 호출할 때 지정하므로 빠질 수 있음, `blog-first-reader`의 읽기 제한은 지시 수준)은 처리하지 않았다.

Main은 기록 담당자가 짚은 결정 기록의 문장도 검토 원문대로 고쳤다(L3377). "저자 확인 지점을 고정 횟수로 둔 것"이 "다른 눈을 세 지점에 한 번씩만 둔 것(실제 작업에서는 회차마다 새 눈이 들어왔고, 사실 대조도 회수로 문장이 바뀔 때마다 있었다)"이 됐다.

**다시 검사**: Main이 바뀐 lens 세 파일(링크 31개)과 `_archive/`·001 밖의 바뀐 현재 Markdown(링크 313개)을 검사했고 모두 열렸다(L3336).

**agent 목록**: observer 반환과 함께 들어온 알림(L3285)에서 이 세션의 agent 목록에 `blog-first-reader`, `blog-improvement-reviewer`가 더해지고 `blog-shaping-editor`, `blog-structure-critic`, `blog-tone-critic`이 빠졌다. 등록 변화가 실제 세션에서 확인된 것이며, 새 agent를 불러 본 것은 아니다.

## 판단의 지위

| 판단 | 근거 위치 | 지위 |
| --- | --- | --- |
| `blog-write`가 development 흐름을 그대로 따랐고 editorial 단계·agent와 통합해야 한다 | L2250 | 사용자 정정 |
| 단계마다 agent를 두지 않고 분리할 이유(새 눈, 맥락 분리, 병렬, 도구 제한)로 둔다 | L2445, L2589 | 사용자 질문에 Main이 외부 조사로 답한 제안. 2판 청사진에 포함돼 L2837로 채택 |
| 다른 모델(Fable high)에게 독립 검토를 맡긴다 | L2594, L2606 | 사용자 지시 |
| Main이 원고를 쓰고 별도 작성자 역할을 두지 않는다 | L2440, L2654, L2724 | Main 제안, 검토 동의, L2837로 채택 |
| 회차 구조, 상한 3회, 끝나는 조건(새 검토자 연속 두 번 무막힘 + 저자 수용) | L2654, L2746, L2766, L2770 | 검토 제안을 Main이 청사진으로 구체화. 상한과 조건은 사용자가 넣으라고 했고(L2766) 진행을 지시했다(L2837). 3회와 호출 조건은 첫 글에서 확인할 출발값 |
| 중심 질문·대표 장면은 쓰기 전 목표가 아니라 05의 현재 구성안에 상태와 함께 둔다 | L2654, L2724 | 검토 제안, 청사진에 포함, L2837로 채택 |
| `blog-improvement-reviewer`와 `blog-first-reader`를 새 이름의 agent로 둔다 | L2654, L2703, L2724 | 검토 제안, 청사진에 포함, L2837로 채택 |
| structure-critic·shaping-editor·tone-critic을 삭제하지 않고 `_archive`로 보관 | L2703, L2837 | Main 추천에 사용자가 "삭제보단 잘 archive에 저장"으로 답함 |
| 보관된 작업의 운영 규칙 여섯 가지와 결정권을 의도적으로 빌린다(1차의 "사용자 확인 전" 정리) | L2703, L2724, L2779, L2837 | Main 해석: "청사진대로 진행"을 둘째 추천의 승인으로 봤다. 원문과 맞지만 사용자가 항목별로 말하지는 않았다 |
| "통합"의 범위는 (나) editorial을 guidance 본체로 인정하고 Project 껍데기를 줄이되 첫 글 뒤에 한다 | L2654, L2703, L2770 | Main 추천. 청사진은 "첫 글 뒤에 정할 것"으로 두었으므로, 승인된 것은 미루는 시점까지다. (나) 자체는 그때 정한다 |
| 글 Work의 Spec을 한 파일로 시작할 수 있게 한다 | L2654 P2-5, L2803, L3108 | Main 결정. L2803에서 사용자 결정으로 올렸으나 답을 받지 않았고, 2판 청사진에도 없었다. 검토는 "다섯 파일 고정을 풀지는 사용자 확인이 필요하다"고 했다 |
| 빈 `editorial/context/` 안내를 뺀다 | L2654 P3-3, L3148, L3161 | Main 처리 |
| Willison·Ptacek처럼 저자가 직접 쓰는 방식을 볼지 | L2589 | Main이 질문만 남김. 사용자 답 없음 |
| 회차마다 새 검토자가 정말 필요한지, 비용을 줄일 여지 | L2755 | 열린 판단. 첫 글에서 확인 |

## 남은 것과 확인하지 못한 것

- **observer 결과**: 9절에 있다. P2·P3는 Main이 처리했다.
- **실제 사용**: 새 `blog-write`와 두 agent는 실제 글로 돌려 보지 않았다. 회차 상한, 첫 독자의 호출 조건, 검토자 하나가 세 층을 함께 보는 것의 충분함, 내린 agent의 점검 질문이 lens에서 다시 쓰이는지, polish가 회차 없이 끝나는지는 첫 글에서 본다(결정 기록의 후속 점검).
- **스킬·agent 등록**: 이 세션이 blog로 작업 위치를 옮긴 뒤 압축 이후 목록에 blog의 `blog-write`·`record-work`·`create-context-workspace`와 blog agent 8개가 올라왔다(L2234–L2235, L2857–L2858). `work-discussion`은 목록에 없었다(직접 호출 전용 설정과 맞음). Main이 `record-work`를 Skill tool로 부른 것과 observer를 등록된 agent로 부른 것은 실제로 됐다. 새 agent 둘의 등록과 내린 셋의 제거는 L3285에서 확인됐다. 사용자의 말에 따라 스킬이 조건대로 저절로 불리는지는 관찰하지 않았다.
- **사용자가 답하지 않은 것**: Spec 번호를 글의 말로 바꿀지와 한 파일 시작(위 표), L2067의 `work-discussion` 발동 조건과 로컬 경로, L1277 Write 거절 이유, "통합"에 폴더 이동까지 포함되는지(L2440의 질문).
- **커밋**: 이 구간의 모든 변경은 `harness/ai-workspace-context`에 커밋하지 않은 채 있다. 독립 검토는 observer 뒤 주제별로 나눠 커밋하자고 했다.

## 출처와 확인 범위

- 첫 호출은 L1972–L3262, 두 번째 호출은 L3263–L3391을 읽었다. 두 번째 구간에는 사용자 발화가 없다.
- 이 구간의 실제 사용자 발화는 L2077, L2091, L2136, L2177, L2195, L2250, L2445, L2594, L2606, L2708, L2729, L2735, L2751, L2766, L2787, L2808, L2824, L2837이다. 모두 `origin.kind`가 `human`인 `user` entry다. L2729와 L2735는 같은 문장이며 사이에 요청 중단(L2732)이 있다. 요청 중단은 L2603, L2732, L2821에 있고, `/compact` 실행 기록은 L2226이다.
- Main의 주요 답은 L2067, L2081, L2131, L2167, L2207, L2440, L2589, L2648, L2703, L2724, L2746, L2755, L2782, L2803, L2829이고, 도식은 `mcp__visualize__show_widget` 호출(L2107–L2199, L2424, L2574, L2712, L2770)이다. 도식은 그림 안의 글자만 확인했다.
- 외부 조사의 검색·조회는 L2472–L2568, 독립 검토의 지시는 L2634, 반환은 L2654(대기열 원문 L2651), Main의 대조는 L2666–L2689다. 적용 작업은 L2884–L3249다.
- 주입 지침, skill 본문(L2401, L3252), 도구 결과, 압축 요약, subagent 보고는 사용자 발화로 세지 않았다. 세션 맥락 attachment에 있는 개인 정보는 옮기지 않았다.
- 실제 결과는 working tree의 `git status`, 결정 기록 두 건, 새 `blog-write`, 새 agent 정의의 앞부분, `SPEC.md`·`TICKET.md`·README 변경(L3108–L3130의 도구 입력과 현재 파일), `_archive/README.md`·`editorial/core/workflow.md`의 diff로 대조했다. `context/`는 아직 git에 추적되지 않아 diff 대신 도구 입력과 현재 파일로 확인했다. 링크 검사는 다시 돌리지 않았다.
