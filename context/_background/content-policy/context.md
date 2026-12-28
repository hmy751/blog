# 관리 정책을 들인 이유와 적용 현황

[CONTENT-POLICY](../../CONTENT-POLICY.md)와 거기서 떼어 낸 [BACKGROUND 지침](../../../guides/BACKGROUND.md)의 원칙을 blog에 왜 들였고, Reference에서 무엇을 바꿨으며, 지금 어디까지 적용했는지 설명한다. 근거 원문은 [evidence](evidence.md)에, 결정과 기각한 대안은 [2026-11-17 결정 기록](../../project/decisions/2026-11-17-content-policy-adoption.md)에 있다.

## 처음에 왜 빠졌고 왜 다시 들였나

2026-11-16에 ai-workspace를 적용할 때 Main은 이 정책을 뺐다. "blog는 선택 이유를 decision 기록과 Work records에 남긴다"는 이유였고, 사용자가 정한 제외는 아니었다. [근거](evidence.md#2026-11-16에-이-정책을-뺀-기록)

하지만 decision 기록은 결정을 하나씩 남길 뿐, 한 기준이 왜 지금 모습인지는 설명하지 않았다. reader-flow 렌즈 하나에 기록이 10개였다. 렌즈의 목적이 "판단 흐름 장치"에서 "좋은 글처럼 읽히는 감각"으로 바뀐 일, 너무 약한 적용과 너무 센 적용 사이를 오간 일은 기록을 다 읽고 직접 조립해야 보였다. 2026-05 기록 대부분은 사용자 피드백을 요약만 했다. 원문은 Codex 세션 기록에만 남아 있었다. [근거](evidence.md#적용-직전-blog의-형성-자료-상태)

2026-11-17 커밋 전에 사용자가 이 정책을 다시 보자고 했고, Main의 적용안을 승인했다. 정책이 채우는 빈자리는 결정 기록이 아니라 지금 이해를 설명하는 `context.md`와, 판단을 다시 볼 수 있게 하는 원문 발췌(`evidence.md`)다.

## 왜 형성 자료 지침을 떼어 냈나

처음에는 본문 구성 원칙과 형성 자료 원칙을 `CONTENT-POLICY.md` 한 문서에 두었다. 문서 이름에서 `_background/` 이야기가 드러나지 않았고, 본문 파일 구성, 옮기는 법, 형성 자료를 읽는 때가 섞여 있어 필요한 규칙을 찾기 어려웠다. 2026-12-28에 사용자가 이미 있는 규칙이더라도 명확히 보이게 나누자고 했다. [근거](evidence.md#형성-자료-지침을-나누자는-요청)

그래서 읽는 때가 다른 둘을 갈랐다. 기준의 뜻을 바꾸거나 이유를 남길 때는 `guides/BACKGROUND.md`를, 본문 파일을 만들거나 옮길 때는 `CONTENT-POLICY.md`를 읽는다. 원칙의 뜻과 `_background/` 안의 배치는 그대로다. 표현을 다듬고 "두는 곳과 두지 않는 곳" 표를 더하면서 dev-reference 저장소의 `background` 규격을 참고했다.

같은 날 Work가 `_threads/`로 바뀌면서, 논의를 미뤄 두었던 Work와 형성 자료의 관계도 정했다. 작업 단위는 `current/`와 `records/`가 지금 상태와 지난 경과를 이미 가르므로 `_background/`를 만들지 않는다.

## Reference에서 가져온 것과 바꾼 것

가져온 것:
- 본문과 형성 자료의 구별
- 폴더 단위 구성(README·INDEX·INDEX.<이름>·`_background/`)
- 맥락·기록·근거의 책임 구별
- 찾지 못한 경위를 꾸미지 않는 원칙
- 옛 파일을 연결 안내로 남기지 않는 원칙
- Work 적용 보류(2026-12-28까지)
- 갱신 범위 표

바꾼 것:
- **적용 대상.** Reference는 Personal·Project·context 공통 문서다. blog에는 Personal 층이 없어 Project와 context 공통 문서만 대상이다.
- **skill·agent.** Reference는 별도 정책(SKILLS-CONTENT-POLICY)을 둔다. blog는 skill·agent를 이 정책의 대상에서 빼고, 형성 이유를 decisions에 남긴다. blog의 skill·agent 수가 적고, 그 형성 이유가 대개 여러 기준에 걸쳐 있기 때문이다.
- **decisions와의 관계.** Reference Project에는 이 관계를 정한 문장이 없다. blog는 이미 decisions에 기록이 쌓여 있었으므로, 한 기준에 속하는 기록은 그 기준의 `_background/records/`로, 여러 기준·skill·agent·context 구조에 걸친 기록은 decisions에 둔다고 정했다.
- **형성 원천.** blog에서 찾을 수 있는 원천(커밋 본문, `_archive/`, Codex·Claude Code 세션 기록)을 적고, 원천마다 남은 기간이 다르다는 점을 밝혔다.
- **짝 문서.** SYSTEM-GUIDANCE·WRITING-FORMAT은 들이지 않았다. 그 문서를 가리키던 문장은 뺐다.
- **예시.** 코드 기준 예시를 blog의 기준(reader-flow, reference-use와 페이지 리듬 패턴)으로 바꿨다.

## 적용 현황

2026-11-17 기준이다. 2026-12-28에는 정책을 둘로 나눴을 뿐 적용한 기준은 늘지 않았다. 폴더로 바꾸고 형성 맥락을 구성한 기준:

| 기준 | 형성 자료 | 남은 공백 |
| --- | --- | --- |
| [writing-stages](../../project/guidance/writing-stages/README.md) | context·evidence. 기록은 decisions 연결 | 2026-11-17 회차 구조의 원 세션 발화는 결정 기록 인용만 확인 |
| [article-types](../../project/guidance/article-types/README.md) | context·records 3·evidence | 없음 |
| [reference-use](../../project/guidance/reference-use/README.md)(페이지 리듬 포함) | context·evidence. 기록은 decisions·reader-flow 연결 | 없음 |
| [reader-flow](../../project/guidance/lenses/reader-flow/README.md) | context·records 10·evidence | 없음 |
| [supporting-materials](../../project/guidance/lenses/supporting-materials/README.md) | context·records 1·evidence | 없음 |
| [developer](../../project/guidance/lenses/developer/README.md) | context·records 1·evidence | 없음 |
| [portfolio-signal](../../project/guidance/lenses/portfolio-signal/README.md) | context·evidence | 없음 |
| [public-boundary](../../project/common/public-boundary/README.md) | context·evidence | 2026-11-17 이동의 원 세션 발화는 결정 기록 인용만 확인 |
| CONTENT-POLICY 자체 | 이 폴더 | 없음 |

**아직 단일 파일로 두었고 형성 맥락을 구성하지 못한 기준(미완료).** 원천은 2026-11-17 조사에서 위치까지 확인했다. 다음에 그 기준을 고칠 때 이 표에서 시작한다.

| 기준 | 확인한 원천 | 미완료 이유 |
| --- | --- | --- |
| `guidance/lenses/voice.md` | 전신은 dev-hub의 화자 페르소나 메모(dev-hub 커밋 `7d9f82e`, 2026-04-22). blog 커밋 `75bb28b`·`b9e1301`(감사 §3, 4계층 재구조화)·`b2daacc`(개인 목소리 허용)·`44711ca`·`ee16818`. Codex 세션 2026-05-01(019de2d9, 019de317)과 2026-05-02(019de899) | 이번 승인안의 우선순위 밖. 원천이 dev-hub 저장소에 걸쳐 있어 그 이력을 함께 읽어야 한다 |
| `guidance/lenses/edit-patterns.md` | 전신은 dev-hub의 편집 패턴 메모(dev-hub 커밋 `a82fac6`, 2026-04-22). blog 커밋 `b9e1301`(감사 §4)·`b2daacc`·`ee16818`·`c019c6b`·`efb26cc`·`9e366e4`. Codex 세션 2026-05-08(019e0688, 019e0723) | 같은 이유. 이 문서는 Personal 층을 만들면 옮길 첫 후보라 그때 함께 구성하는 편이 낫다. 문서의 "3회 이상 쌓인 사례만 등재" 규칙과 달리 2026-05-08 추가분은 한 번의 요청으로 들어갔다는 차이도 확인했다 |
| `guidance/output-contracts.md` | [editorial 층위 재정리](../../project/decisions/2026-05-04-editorial-layer-restructure.md)에서 생김. reader-flow records의 발동 계약·heading 층위, supporting-materials의 artifact gap 기록 | 형성 기록은 이미 다른 기준 옆에 있다. 이 문서만의 맥락(작업 모드 여섯 개가 어디서 왔는지)은 찾지 않았다 |
| `guidance/prepublish-check.md` | 커밋 `75bb28b`·`b9e1301`(감사 §1, `description` 드리프트)·`43befc0`(platform: Blog, Codex 세션 2026-05-03 019dee24)·`198b55b`(후보 슬롯 가드)·`646be2c`(승격 기준 일원화) | 결정 기록이 하나도 없다. 위 원천에서 맥락을 구성하는 일이 남았다 |
| `guidance/README.md` | 옛 editorial README의 이력, 커밋 `7e82d65`(사이트 격리, Codex 세션 2026-05-04 019df291·019df2a2) | 색인이지만 "반드시 지킨다 / 비춰 본다", "렌즈는 단계가 아니다"라는 지속 기준을 담는다. 형성 맥락을 따로 두지 않았다 |
| `common/blog.md`, `current/publishing.md` | 2026-11-16 [적용 결정](../../project/decisions/2026-11-16-ai-workspace-context-adoption.md)과 001 Workspace records | 2026-11-16에 새로 쓴 문서다. 형성 이유는 그 결정과 Work records에 있고 가까이 옮기지 않았다 |
| Project README·MAINTENANCE·REFERENCE, context README·USAGE | Reference 원본(commit `eb27d21a`), 2026-11-16·11-17 결정 | 같은 이유. 관리 진입 문서의 재편은 Reference도 미뤄 두었다 |

**적용하지 않는 영역.** `_threads/`의 작업 단위, skill·agent 정의, `guides/`의 지침, `site/`. 이유를 남기는 곳은 [BACKGROUND 지침](../../../guides/BACKGROUND.md#두는-곳과-두지-않는-곳)에 있다.

## 열린 판단

- 미완료 기준을 언제 채울지는 정하지 않았다. 지금은 "다음에 그 기준을 고칠 때"를 기본으로 한다.
- 2026-05 기록의 원천인 Codex 세션 기록은 저장소 밖, 사용자 로컬에 있다. 이번에 핵심 발췌를 각 evidence에 옮겼으므로 그 기록이 사라져도 판단의 근거는 남는다. 다만 맥락 전체를 다시 확인할 수는 없게 된다.
- 기준 하나를 고칠 때 `_background/context.md`까지 함께 갱신하는 습관이 생길지는 다음 하네스 변경에서 확인해야 한다. 날짜별 기록만 쌓이면 이번 문제가 다시 생긴다.
