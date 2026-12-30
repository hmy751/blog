# Shard A-2: 대표 기술 글 3편과 회고 2편 격리 채굴

- 조사일: 2026-12-30
- 조사 방식: 원고 다섯 편을 처음부터 끝까지 읽고, 본문에 들어간 이미지와 GIF도 열어 산문과 대조했다. 저장소의 가이던스, 렌즈, 페르소나, 기존 분석은 열지 않았다.
- 원고 버전: 커밋 `4245273` 위의 작업 트리. Noline 글에는 아직 커밋하지 않은 수정이 있어, 줄 번호는 수정된 현재 파일 기준이다. 이때 추가된 [2026-01-29-noline-offline-first-architecture.md:100](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L100)과 [2026-01-29-noline-offline-first-architecture.md:148](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L148)은 발행 당시의 문장이 아니므로 저자다움의 근거에서 뺐다.
- 읽는 법: "독자에게 작동한 기능"은 원문을 읽고 내린 해석이다. 실제 독자 반응을 측정한 값이 아니다.

아래에서는 다섯 편을 다음 이름으로 부른다.

| 이름 | 원고 | 장르 |
| --- | --- | --- |
| SWR 글 | [프론트엔드 상태 관리 아키텍처 개선기](../../../content/posts/2025-06-18-frontend-state-management-architecture.md) | 기술 |
| XState 글 | [XState 상태 머신 도입 후기](../../../content/posts/2025-09-19-xstate-state-machine.md) | 기술 |
| Noline 글 | [Noline Offline-First 아키텍처 구축기](../../../content/posts/2026-01-29-noline-offline-first-architecture.md) | 기술 |
| 중간 회고 | [2025년 중간 개발 회고](../../../content/posts/2025-06-03-2025-mid-year-retrospective.md) | 회고 |
| 1년 회고 | [개발 블로그 1년 회고](../../../content/posts/2026-02-03-blog-1year-retrospective.md) | 회고 |

## 1. 먼저 볼 결론

**세 기술 글을 하나의 "성숙기 문체"로 묶으면 안 된다.** 읽는 매력이 나오는 자리가 글마다 다르다.

- **Noline 글**은 설계가 뒤집히는 과정을 따라가게 한다. 자문, 짧은 단정, 사용자 불안에 대한 시선이 모두 이 글에 몰려 있다.
- **XState 글**은 대안을 하나씩 지우며, 낯선 개념을 코드로 비교해 이해시킨다.
- **SWR 글**은 코드의 전후 비교와, 자기 성과 주장을 다시 확인해 정정한 대목이 강하다. 서사와 호흡은 셋 중 가장 평평하다.

저자의 구분도 이와 맞는다. 1년 회고에서 저자는 SWR 도입 글을 "중기: 과거 작업을 꺼내서 다시 정리"에, XState와 Offline-First 글을 "최근: 문제 설정을 더 의식하게 된"에 넣었다([2026-02-03-blog-1year-retrospective.md:39](../../../content/posts/2026-02-03-blog-1year-retrospective.md#L39), [2026-02-03-blog-1year-retrospective.md:41](../../../content/posts/2026-02-03-blog-1year-retrospective.md#L41), [2026-02-03-blog-1year-retrospective.md:43](../../../content/posts/2026-02-03-blog-1year-retrospective.md#L43), [2026-02-03-blog-1year-retrospective.md:45](../../../content/posts/2026-02-03-blog-1year-retrospective.md#L45)).

**기술 글과 회고를 가르는 것은 문장 길이나 솔직함이 아니다.** 고백과 감정이 그 뒤에 무엇으로 이어지는지가 가른다. 기술 글에서는 원인, 확인, 설계 변경으로 이어진다. 회고에서는 풀리지 않은 채 남아도 글이 성립한다.

### 문체 수치

제목, 목록, 인용, 코드, 표, 캡션을 뺀 산문을 문장 단위로 센 값이다. 글자 수는 공백을 포함한다. 문장 나누기를 스크립트로 처리했으므로 한두 문장의 오차가 있을 수 있다.

| 글 | 문장 수 | 평균 길이 | 20자 이하 | 80자 이상 | 물음표가 있는 줄 |
| --- | --- | --- | --- | --- | --- |
| SWR 글 (2025-06) | 47 | 71자 | 0 | 11 | 0 |
| XState 글 (2025-09) | 69 | 67자 | 1 | 20 | 2 |
| Noline 글 (2026-01) | 99 | 36자 | 18 | 0 | 23 (제목과 목록 포함) |
| 중간 회고 (2025-06) | 32 | 64자 | 0 | 7 | 3 (제목 포함) |
| 1년 회고 (2026-02) | 83 | 33자 | 22 | 1 | 3 |

2025년에 쓴 세 편은 장르와 상관없이 평균 64~71자이고, 2026년에 쓴 두 편은 33~36자다. 짧은 호흡은 장르보다 **쓴 시기**를 따라간다. 그러므로 짧은 문장의 비율로 기술 글과 회고를 구분하거나, 다섯 편의 평균을 저자의 기준 호흡으로 삼으면 안 된다.

## 2. 관찰 카드: 단일 문제 세계와 서사

### [카드 1] 기술 이름보다 앱이 멈추는 순간이 먼저 온다

> 해외여행 중에 네트워크가 끊기면 앱이 무력해집니다. [2026-01-29-noline-offline-first-architecture.md:27](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L27)

> 그리고 바로 그 순간 길을 찾아야 할 때, 일정을 확인해야 할 때, 지출을 기록해야 할 때 앱이 멈춥니다. [2026-01-29-noline-offline-first-architecture.md:29](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L29)

- **독자에게 작동한 기능:** 독자는 Offline-First라는 말을 배우기 전에 무엇이 곤란한지 안다. 여기 나온 일정과 지출은 뒤에서 코드의 `schedules`, `expenses`와 "지출 3건"([2026-01-29-noline-offline-first-architecture.md:353](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L353))으로 다시 나온다. 도입의 장면이 곧 본문의 데이터 모델이라서, 도입이 장식으로 끝나지 않는다.
- **대조:** XState 글은 "상태 관리는 언제나 마주하게 되는 고민거리입니다"([2025-09-19-xstate-state-machine.md:25](../../../content/posts/2025-09-19-xstate-state-machine.md#L25))라는 일반론으로 연다. 녹음 기능이라는 실제 문제는 [2025-09-19-xstate-state-machine.md:29](../../../content/posts/2025-09-19-xstate-state-machine.md#L29)에 와서야 나온다.
- **평가지 축 후보:** 도입의 구체 장면이 본문의 제약과 데이터로 다시 쓰이는가.

### [카드 2] 새 제약 하나가 이미 끝난 설계를 뒤집는다

> 여기에 오프라인 지도를 얹으려니 문제가 보였습니다. 오프라인 지도는 무겁습니다. [2026-01-29-noline-offline-first-architecture.md:108](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L108)

> 여행 10개를 저장하면 최대 2GB입니다. [2026-01-29-noline-offline-first-architecture.md:114](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L114)

> "모든 여행을 로컬에 저장하는 게 맞을까?" [2026-01-29-noline-offline-first-architecture.md:118](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L118)

- **독자에게 작동한 기능:** 1장에서 독자는 "모든 것을 로컬에" 두는 설계에 설득된 상태다. 도시별 용량([2026-01-29-noline-offline-first-architecture.md:110](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L110)~[2026-01-29-noline-offline-first-architecture.md:112](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L112))을 보고 2GB라는 합계에 이르면, 저자가 의문을 말하기 직전에 독자도 같은 의문을 갖는다. 수치가 자랑이 아니라 **판단이 바뀌는 원인**으로 쓰였다.
- **평가지 축 후보:** 설계 번복의 원인이 독자가 직접 확인할 수 있는 제약으로 제시되는가.

### [카드 3] 대안을 버리는 이유가 다음 설계의 조건이 된다

> 하지만 핵심 문제인 저장 공간이 해결되지 않습니다. [2026-01-29-noline-offline-first-architecture.md:132](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L132)

> 활성화 기능을 만드는 건데 비활성 여행에 투자하는 시간이 더 많았습니다. 방향이 틀린 것 같았습니다. [2026-01-29-noline-offline-first-architecture.md:140](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L140)

> 임의적인 제한(왜 20개?)도 설명하기 어렵고, 사용자가 제어할 수 없다는 점이 마음에 걸렸습니다. [2026-01-29-noline-offline-first-architecture.md:146](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L146)

- **독자에게 작동한 기능:** 세 대안이 서로 다른 이유로 탈락한다. A는 문제를 못 풀고, B는 노력이 엉뚱한 곳에 들어가고, C는 사용자의 통제권을 빼앗는다. 독자는 탈락 이유만 모아도 "저장 공간을 줄이고, 비활성 여행은 단순하게 두고, 사용자가 고르게 한다"는 최종안을 짐작할 수 있다.
- **특히 저자다운 자리:** B안을 기술적으로 불가능해서 버린 것이 아니다. 자기 시간이 어디에 쓰이는지를 보고 방향이 틀렸음을 알아차렸다.
- **평가지 축 후보:** 탈락 이유가 대안마다 다르고, 최종안이 그 이유들에 답하는가.

### [카드 4] 앞 대안의 한계가 다음 대안을 부른다

> 복잡한 로직이 컴포넌트에서 훅으로 '이사'했을 뿐, 본질적인 문제는 그대로였기 때문입니다. [2025-09-19-xstate-state-machine.md:99](../../../content/posts/2025-09-19-xstate-state-machine.md#L99)

> `useReducer`는 동기적인 상태 관리에 초점이 맞춰져 있어 비동기 사이드 이펙트를 다루려면 결국 `useEffect`의 도움이 필요했습니다. [2025-09-19-xstate-state-machine.md:125](../../../content/posts/2025-09-19-xstate-state-machine.md#L125)

> XState는 `useReducer`처럼 상태 로직을 중앙에서 관리하면서도, Redux-Saga처럼 비동기 사이드 이펙트까지 상태 머신 안에서 선언적으로 함께 다룰 수 있었습니다. [2025-09-19-xstate-state-machine.md:138](../../../content/posts/2025-09-19-xstate-state-machine.md#L138)

- **독자에게 작동한 기능:** 커스텀 훅은 위치만 옮기고, `useReducer`는 상태만 모으고, Redux-Saga는 비동기를 다루지만 비용이 든다. 최종 선택 문장이 앞 후보들의 장점을 이름으로 다시 불러 합치므로, XState가 갑자기 등장한 정답으로 보이지 않는다. "이사"라는 일상어 하나가 훅 분리의 한계를 바로 이해시킨다.
- **평가지 축 후보:** 최종 선택 문장이 앞서 검토한 대안의 장단점을 실제로 이어받는가.

### [카드 5] 해결책이 새 모순을 만들고, 그 모순이 개념을 낳는다

> "오프라인 대비"를 위해 활성화했는데, 오히려 온라인에서 기능이 제한되는 모순이 생겼습니다. [2026-01-29-noline-offline-first-architecture.md:257](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L257)

> 문제는 데이터와 서비스를 구분하지 않고 동일한 정책을 적용했다는 점이었습니다. [2026-01-29-noline-offline-first-architecture.md:261](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L261)

> 외부 API에 의존하기 때문에 "어디에 저장할까?"가 아니라 "지금 쓸 수 있을까?"가 중요합니다. [2026-01-29-noline-offline-first-architecture.md:270](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L270)

- **독자에게 작동한 기능:** Data와 Service의 구분이 용어 정의로 먼저 나오지 않고, 막힌 상황을 풀기 위한 도구로 나온다. 추상 개념은 두 개의 질문으로 바뀌고, 이 질문은 Router와 Policy의 역할 구분([2026-01-29-noline-offline-first-architecture.md:329](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L329), [2026-01-29-noline-offline-first-architecture.md:330](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L330))으로 다시 쓰인다.
- **평가지 축 후보:** 새 개념이 필요해진 상황이 개념 이름보다 먼저 나오는가.

### [카드 6] 중간 질문 목록이 다음 장들의 약속이 된다

> Selective Activation으로 "언제 로컬, 언제 서버"는 해결됐습니다. 그런데 실제로 만들다 보니 새로운 질문들이 생겼습니다. [2026-01-29-noline-offline-first-architecture.md:233](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L233)

- **독자에게 작동한 기능:** 바로 아래 질문 세 개([2026-01-29-noline-offline-first-architecture.md:235](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L235), [2026-01-29-noline-offline-first-architecture.md:236](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L236), [2026-01-29-noline-offline-first-architecture.md:237](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L237))가 5장, 6장, 7장의 제목([2026-01-29-noline-offline-first-architecture.md:239](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L239), [2026-01-29-noline-offline-first-architecture.md:332](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L332), [2026-01-29-noline-offline-first-architecture.md:393](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L393))과 하나씩 맞는다. 큰 설계가 끝나 긴장이 풀리는 지점에서, 무엇이 풀렸고 무엇이 남았는지 알려 주어 같은 문제 안에 머물게 한다.
- **평가지 축 후보:** 전환부가 해결된 것과 남은 것을 구분하고, 남은 질문을 뒤에서 모두 회수하는가.

## 3. 관찰 카드: 화자 페르소나

### [카드 7] 기술의 실패를 사용자가 잃는 것으로 옮긴다

> 3건의 지출 기록 영구 손실 [2026-01-29-noline-offline-first-architecture.md:357](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L357)

> "저장됐습니다"라고 떴는데 데이터가 사라지면, 저라도 그 앱을 다시 열기가 망설여질 것 같습니다. 그래서 이 부분을 신경 썼습니다. [2026-01-29-noline-offline-first-architecture.md:359](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L359)

> 온라인인지 오프라인인지, 이 여행이 오프라인에서 쓸 수 있는지. 사용자가 모르면 불안할 것 같습니다. [2026-01-29-noline-offline-first-architecture.md:395](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L395)

- **독자에게 작동한 기능:** 동기화 순서 문제가 앱이 한 약속을 어기는 문제로 바뀐다. 저자가 "저라도"라고 자신을 사용자 자리에 놓기 때문에, 뒤따르는 삭제 보류 로직이 과한 안전장치가 아니라 당연한 대응으로 읽힌다. "불안할 것 같습니다"는 추정임을 드러내므로 사용자 조사 결과처럼 들리지도 않는다.
- **평가지 축 후보:** 기술적 실패가 누구의 어떤 손실인지로 번역되는가. 추정한 사용자 감정을 사실로 단정하지 않는가.

### [카드 8] 팀 생산성을 "무엇을 알아야 하는가"로 본다

> // 기능 하나를 위해 여러 스토어의 존재와 관계를 모두 알아야 함 [2025-06-18-frontend-state-management-architecture.md:179](../../../content/posts/2025-06-18-frontend-state-management-architecture.md#L179)

> 기존에는 `CelebProductTab.tsx`, `CelebProductTabStore.ts`, `CelebProductSidebarStore.ts` 파일을 넘나들며 각 파일들의 상호 작용들을 모두 파악했다면 [2025-06-18-frontend-state-management-architecture.md:263](../../../content/posts/2025-06-18-frontend-state-management-architecture.md#L263)

- **독자에게 작동한 기능:** 생산성이라는 막연한 말이, 기능 하나를 고칠 때 열어야 하는 파일과 알아야 하는 관계로 내려온다. 개선 전 코드의 스토어 세 개를 독자가 직접 세어 볼 수 있다.
- **한계:** 같은 절의 불릿([2025-06-18-frontend-state-management-architecture.md:267](../../../content/posts/2025-06-18-frontend-state-management-architecture.md#L267), [2025-06-18-frontend-state-management-architecture.md:268](../../../content/posts/2025-06-18-frontend-state-management-architecture.md#L268))은 "쉬워졌습니다", "크게 줄었습니다"로 끝나고 근거가 없다. 설득하는 것은 불릿이 아니라 파일 이름을 댄 문장이다.
- **평가지 축 후보:** 생산성 주장이 작업자가 실제로 겪는 행동이나 부담으로 환원되는가.

### [카드 9] 복잡도를 "누가 규칙을 알아야 하는가"로 다룬다

> UI는 이 복잡한 규칙을 알 필요 없이, 그저 '지금 `SHIFT` 할 수 있어?'(`snapshot.can()`)라고 묻기만 하면 됩니다. [2025-09-19-xstate-state-machine.md:208](../../../content/posts/2025-09-19-xstate-state-machine.md#L208)

> 이제 `RecordButton` 컴포넌트는 '어떻게' 동작할지를 고민하지 않습니다. [2025-09-19-xstate-state-machine.md:358](../../../content/posts/2025-09-19-xstate-state-machine.md#L358)

- **독자에게 작동한 기능:** API 호출이 컴포넌트와 상태 머신의 대화로 바뀌어 책임의 경계가 귀에 들린다.
- **세 글을 잇는 시선:** SWR 글의 "컴포넌트는 더 이상 '어떻게' 데이터를 가져올지 고민하지 않음"([2025-06-18-frontend-state-management-architecture.md:237](../../../content/posts/2025-06-18-frontend-state-management-architecture.md#L237))과 Noline 글의 "컴포넌트는 `allowed`와 `mode`만 확인하면 됩니다"([2026-01-29-noline-offline-first-architecture.md:327](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L327))도 같은 판단이다. 컴포넌트가 몰라도 되는 것을 늘리는 설계 감각이 **세 편 모두에서 확인되는 드문 공통점**이다.
- **평가지 축 후보:** 개선 결과가 "어느 쪽이 무엇을 몰라도 되게 되었는가"로 설명되는가.

### [카드 10] 착각 고백이 재확인과 해결 사이에 놓인다

> 현재 시점에서 SWR 작업 이후 다시 확인해보니 일부 API만 제어되고 있었습니다. [2025-06-18-frontend-state-management-architecture.md:278](../../../content/posts/2025-06-18-frontend-state-management-architecture.md#L278)

> 부끄럽지만 `revalidate` 옵션만 믿고 지정하고 있었기 때문에 캐싱제어가 되고 있었다고 착각했습니다. [2025-06-18-frontend-state-management-architecture.md:280](../../../content/posts/2025-06-18-frontend-state-management-architecture.md#L280)

> 다시 캐싱 제어를 확인하기 위해 `dedupingInterval` 옵션을 추가로 설정하여 캐싱 문제를 해결했습니다. [2025-06-18-frontend-state-management-architecture.md:282](../../../content/posts/2025-06-18-frontend-state-management-architecture.md#L282)

- **독자에게 작동한 기능:** 고백이 신뢰로 바뀌는 것은 "부끄럽지만"이라는 말 때문이 아니라 앞뒤 순서 때문이다.
  1. 한계의 범위를 먼저 밝힌다("일부 API만").
  2. 어떻게 확인했는지 말한다(Network 탭, 탭 전환).
  3. 감정은 한 마디로 끝내고, 같은 문장에서 착각의 원인을 댄다.
  4. 조치를 적고 전후 GIF로 보여 준다([2025-06-18-frontend-state-management-architecture.md:284](../../../content/posts/2025-06-18-frontend-state-management-architecture.md#L284), [2025-06-18-frontend-state-management-architecture.md:288](../../../content/posts/2025-06-18-frontend-state-management-architecture.md#L288)).
- **증거의 힘:** GIF를 열어 보면 적용 전에는 탭을 오갈 때마다 `product?` 요청이 쌓여 9건까지 늘고, 적용 후에는 3건에 머문다. 산문에는 이 수치가 없다.
- **빈도:** 이렇게 드러난 착각 고백은 기술 글 세 편 가운데 이 한 곳뿐이다. 모든 글에 고백을 요구할 근거는 되지 않는다.
- **평가지 축 후보:** 실수를 적었다면 범위, 확인 방법, 원인, 조치가 함께 있는가. 고백이 없다는 이유로 감점하지 않는다.

### [카드 11] 확인하지 못한 것을 마지막에 남겨 둔다

> 배포는 했는데, 아직 실제 여행에서 써보진 못했습니다. 분명히 예상 못한 문제도 나오겠지만 또 고치면서 개선해보려고 합니다. [2026-01-29-noline-offline-first-architecture.md:440](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L440)

- **독자에게 작동한 기능:** 여행의 불편에서 출발한 글이 "실제 여행에서는 아직"이라고 말한다. 도입에서 세운 기준으로 자기 결과의 빈 곳을 짚은 셈이라, 앞의 설계 주장까지 정직하게 읽힌다.
- **대조:** SWR 글과 XState 글은 거의 같은 교훈으로 끝난다(6절의 6번).
- **평가지 축 후보:** 결말이 도입의 문제로 돌아가 확인된 것과 확인하지 못한 것을 구분하는가.

## 4. 관찰 카드: 호흡과 문체

### [카드 12] 사정을 설명한 뒤 짧은 단정이 내려앉는다

> temp_cache와 서버 데이터를 병합할 때 버전 충돌 처리, TTL 관리, Cleanup Job까지. 복잡도가 계속 늘어났습니다. [2026-01-29-noline-offline-first-architecture.md:138](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L138)

> 활성화 기능을 만드는 건데 비활성 여행에 투자하는 시간이 더 많았습니다. 방향이 틀린 것 같았습니다. [2026-01-29-noline-offline-first-architecture.md:140](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L140)

- **독자에게 작동한 기능:** 할 일이 쌓이는 과정을 먼저 겪게 한 뒤에 판단을 내린다. 단정이 차갑게 들리지 않는 것은 앞 문장이 이유를 이미 주었고, "틀렸다"가 아니라 "틀린 것 같았습니다"로 당시의 감각을 남겼기 때문이다.
- **다른 방향의 완충:** "오프라인 지도는 무겁습니다"([2026-01-29-noline-offline-first-architecture.md:108](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L108))는 단정이 먼저 나오고 용량 목록이 곧바로 받친다. 단정의 근거는 앞에 있어도 되고 바로 뒤에 있어도 된다. 어느 쪽에도 없으면 구호가 된다.
- **평가지 축 후보:** 짧은 단정 바로 앞이나 뒤에 그것을 받치는 사정이나 수치가 있는가. 짧은 문장의 개수는 세지 않는다.

### [카드 13] 자문이 판단의 방향을 바꾼다

> 비활성 여행까지 오프라인에서 편집 가능하게 만들 필요가 있을까? [2026-01-29-noline-offline-first-architecture.md:154](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L154)

> 비활성 여행은 "지금 당장 오프라인이 필요한" 여행이 아닙니다. 그냥 온라인에서만 쓰게 하면 됩니다. [2026-01-29-noline-offline-first-architecture.md:156](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L156)

> temp_cache, Merge 로직, 버전 충돌 처리가 전부 필요 없어졌습니다. [2026-01-29-noline-offline-first-architecture.md:176](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L176)

- **독자에게 작동한 기능:** 질문이 "어떻게 병합할까"를 "병합할 필요가 있을까"로 바꾼다. 바로 다음 문단이 답하고, 코드 뒤에서 그 답으로 무엇이 사라졌는지까지 보여 준다. 분위기를 띄우는 물음이 아니라 풀 문제 자체를 바꾸는 물음이다.
- **글마다 다른 쓰임:** Noline 글에는 물음표가 있는 줄이 23개다. SWR 글에는 하나도 없고, XState 글의 두 개([2025-09-19-xstate-state-machine.md:150](../../../content/posts/2025-09-19-xstate-state-machine.md#L150), [2025-09-19-xstate-state-machine.md:208](../../../content/posts/2025-09-19-xstate-state-machine.md#L208))는 저자의 고민이 아니라 개념 설명을 위한 가상 질문이다.
- **평가지 축 후보:** 자문이 실제 판단을 바꾸고 본문에서 답을 얻는가.

### [카드 14] 1인칭은 동기와 판단에 나오고, 동작 설명에서는 빠진다

| 자리 | 원문 | 주어의 역할 |
| --- | --- | --- |
| 동기 | "저는 여행 관리 앱 Noline을 개발하면서 이 문제를 직접 해결해보고 싶었습니다." [2026-01-29-noline-offline-first-architecture.md:31](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L31) | 왜 이 사람이 이 문제를 푸는지 밝힌다 |
| 사용자 자리에 서기 | "저라도 그 앱을 다시 열기가 망설여질 것 같습니다" [2026-01-29-noline-offline-first-architecture.md:359](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L359) | 추정한 감정의 출처를 자신으로 한정한다 |
| 초기 선택의 책임 | "저는 React의 `useState`와 `useEffect`를 사용하는 일반적인 접근 방식을 택했습니다." [2025-09-19-xstate-state-machine.md:33](../../../content/posts/2025-09-19-xstate-state-machine.md#L33) | 문제가 된 선택이 자기 것임을 밝힌다 |
| 팀의 판단 | "저희 팀은 두 라이브러리를 비교하고 검토한 후" [2025-06-18-frontend-state-management-architecture.md:148](../../../content/posts/2025-06-18-frontend-state-management-architecture.md#L148) | 팀의 결정을 개인 성과로 바꾸지 않는다 |
| 동작 설명 | "사용자가 무언가를 입력하면 그 즉시 로컬에 저장됩니다." [2026-01-29-noline-offline-first-architecture.md:58](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L58) | 저자가 빠지고 사용자와 시스템이 움직인다 |
| 맥락이 분명한 결정 | "서버는 이를 그대로 수용하는 방식을 택했습니다." [2026-01-29-noline-offline-first-architecture.md:76](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L76) | 주어를 생략해도 결정한 사람을 오해하지 않는다 |

- **독자에게 작동한 기능:** 저자는 책임과 관점이 필요한 곳에만 나타난다. Noline 글에서 저자를 가리키는 "저"는 [2026-01-29-noline-offline-first-architecture.md:31](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L31)과 [2026-01-29-noline-offline-first-architecture.md:359](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L359) 두 줄뿐인데도 화자가 또렷하다. 1인칭의 빈도와 화자의 존재감은 비례하지 않는다.
- **놓치기 쉬운 자리:** SWR 글의 착각 고백([2025-06-18-frontend-state-management-architecture.md:280](../../../content/posts/2025-06-18-frontend-state-management-architecture.md#L280))에는 주어가 없다. 개인의 착각인지 팀의 착각인지는 문맥으로만 짐작할 수 있다.
- **평가지 축 후보:** 동기, 책임, 추정의 주체가 헷갈리지 않는가. "저는"의 횟수로 채점하지 않는다.

## 5. 관찰 카드: 실물 증거

### [카드 15] 위험한 코드와 고친 코드 사이에 사고 순서를 놓는다

> // 단순한 접근 [2026-01-29-noline-offline-first-architecture.md:343](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L343)

> 네트워크 복구 → 동기화 시도 → 데이터 없음 [2026-01-29-noline-offline-first-architecture.md:356](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L356)

> const hasPending = await hasPendingTasksForTrip(tripId); [2026-01-29-noline-offline-first-architecture.md:369](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L369)

- **독자에게 작동한 기능:** 독자는 그럴듯한 삭제 코드를 먼저 보고, 지출 3건이 사라지는 순서를 따라간 다음, 고친 코드에서 무엇이 추가되었는지 찾는다. `hasPending`이라는 변수의 존재 이유를 설명 없이도 안다.
- **평가지 축 후보:** 코드 비교 사이에 "왜 앞 코드로는 안 되는가"를 보여 주는 구체 사건이 있는가.

### [카드 16] 코드 주석이 독자의 시선을 문제에 맞춘다

> this._ground.followingYn = 'N'; // 상태를 직접 변경 [2025-06-18-frontend-state-management-architecture.md:97](../../../content/posts/2025-06-18-frontend-state-management-architecture.md#L97)

> // 1. 스트림 가져오기 (try-catch) [2025-09-19-xstate-state-machine.md:231](../../../content/posts/2025-09-19-xstate-state-machine.md#L231)

> // ... 모든 책임이 이 함수 안에 혼재 [2025-09-19-xstate-state-machine.md:236](../../../content/posts/2025-09-19-xstate-state-machine.md#L236)

- **독자에게 작동한 기능:** 회사 코드의 배경을 몰라도 번호 붙은 주석만 따라가면 한 클래스나 함수에 책임이 몇 개 들어 있는지 셀 수 있다. XState 글은 "전체 코드를 다 보여드리기보다, 그 구조가 가진 문제점에 집중해 보겠습니다"([2025-09-19-xstate-state-machine.md:218](../../../content/posts/2025-09-19-xstate-state-machine.md#L218))라고 생략한 이유도 밝힌다.
- **평가지 축 후보:** 코드 발췌가 주장에 필요한 만큼만 남았고, 어디를 봐야 하는지 알 수 있는가.

### [카드 17] 같은 문제를 두 방식의 코드로 풀어 개념을 비교한다

> // useState: '데이터의 조합'으로 상황을 추론 [2025-09-19-xstate-state-machine.md:157](../../../content/posts/2025-09-19-xstate-state-machine.md#L157)

> // XState: '명시적인 상태'를 기준으로 상황을 판단 [2025-09-19-xstate-state-machine.md:180](../../../content/posts/2025-09-19-xstate-state-machine.md#L180)

- **독자에게 작동한 기능:** 신호등([2025-09-19-xstate-state-machine.md:146](../../../content/posts/2025-09-19-xstate-state-machine.md#L146))으로 "동시에 둘일 수 없는 상태"를 먼저 이해시키고, 자동차 기어라는 같은 문제를 두 방식으로 푼다. 독자는 녹음 기능의 복잡함 없이 차이만 볼 수 있다.
- **주의:** 비유와 예시가 신호등, 자동차, 설계도 세 가지라 녹음이라는 원래 문제를 70줄 가까이 떠난다. 예시 코드의 정확성 문제는 6절의 3번에 적었다.
- **평가지 축 후보:** 비교 예시가 차이 하나만 드러내고, 원래 문제로 돌아오는가.

### [카드 18] 화면이 산문의 약속을 이행한 증거가 된다

> 무엇이 안 되는지, 왜 안 되는지, 어떻게 하면 되는지. 이 세 가지를 알면 기다릴 수 있지 않을까요? [2026-01-29-noline-offline-first-architecture.md:432](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L432)

- **독자에게 작동한 기능:** 바로 위 [오프라인 안내 화면](../../../site/public/images/posts/2026-01-29-noline-offline-first-architecture/13-phone-offline-guide-message.png)에는 "장소 검색을 사용할 수 없어요. 직접 입력해주세요."와 온라인으로 복구된 뒤의 방법이 실제로 적혀 있다. 독자는 산문의 세 조건을 화면에서 확인할 수 있다.
- **실물의 역할 분담:** Noline 글은 구조에는 다이어그램, 네 가지 조합에는 매트릭스, 구현에는 코드, 사용자가 보는 상태에는 화면 캡처를 쓴다.
- **표가 틀린 것은 아니다:** SWR 글은 라이브러리 비교에 실제로 표를 썼다([2025-06-18-frontend-state-management-architecture.md:137](../../../content/posts/2025-06-18-frontend-state-management-architecture.md#L137)~[2025-06-18-frontend-state-management-architecture.md:142](../../../content/posts/2025-06-18-frontend-state-management-architecture.md#L142)). 문제는 표라는 형식보다, 표의 네 항목이 선택 이유로 이어지지 않는 데 있다. 실제 이유인 간결한 API와 낮은 학습 곡선([2025-06-18-frontend-state-management-architecture.md:148](../../../content/posts/2025-06-18-frontend-state-management-architecture.md#L148))은 표에 없다.
- **평가지 축 후보:** 시각 자료를 빼면 확인할 수 없게 되는 주장이 있는가. 산문이 자료에서 볼 것을 짚어 주는가.

## 6. 정답으로 삼으면 안 되는 대목

매력적인 글이라는 이유로 아래 대목까지 모범으로 삼으면, 평가지가 결함을 저자다움으로 보호하게 된다.

1. **Noline 글: 데이터 유실을 막는 코드와 다이어그램이 서로 어긋난다.** 단순한 삭제 코드에는 `tripId` 조건이 있는데([2026-01-29-noline-offline-first-architecture.md:346](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L346), [2026-01-29-noline-offline-first-architecture.md:347](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L347)), 안전한 코드의 `schedules`와 `expenses` 갱신에는 조건이 없다([2026-01-29-noline-offline-first-architecture.md:378](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L378), [2026-01-29-noline-offline-first-architecture.md:379](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L379)). 실린 그대로 읽으면 다른 여행의 데이터까지 삭제 표시된다. 또 코드 주석은 동기화 뒤에 Soft Delete를 하고 "7일 후 실제 삭제"라고 적었지만([2026-01-29-noline-offline-first-architecture.md:383](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L383), [2026-01-29-noline-offline-first-architecture.md:384](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L384)), [비활성화 다이어그램](../../../site/public/images/posts/2026-01-29-noline-offline-first-architecture/08-safe-deactivation-flow.png)에는 "7일 후 Soft Delete"라고 되어 있다. 실제 앱의 코드는 확인하지 않았다.
2. **SWR 글: 코드가 맞물리지 않고 성과가 증거보다 앞선다.** 훅은 `isLoading`을 반환하는데([2025-06-18-frontend-state-management-architecture.md:228](../../../content/posts/2025-06-18-frontend-state-management-architecture.md#L228)) 컴포넌트는 `loading`을 꺼내 쓴다([2025-06-18-frontend-state-management-architecture.md:238](../../../content/posts/2025-06-18-frontend-state-management-architecture.md#L238)). [2025-06-18-frontend-state-management-architecture.md:274](../../../content/posts/2025-06-18-frontend-state-management-architecture.md#L274)은 캐싱이 되었다고 단정하지만 [2025-06-18-frontend-state-management-architecture.md:278](../../../content/posts/2025-06-18-frontend-state-management-architecture.md#L278)이 곧바로 일부만 되었다고 정정한다. 정정 자체는 강점이지만, 처음부터 범위를 좁혀 쓰는 편이 낫다. "긍정적인 선순환"([2025-06-18-frontend-state-management-architecture.md:257](../../../content/posts/2025-06-18-frontend-state-management-architecture.md#L257))에도 근거가 없다.
3. **XState 글: 예시 코드의 버전이 섞인 것으로 보인다.** 자동차 예시는 `cond`를 쓰는데([2025-09-19-xstate-state-machine.md:187](../../../content/posts/2025-09-19-xstate-state-machine.md#L187)), 같은 글의 `setup`, `fromPromise`는 XState v5 방식이고 v5에서는 이 속성 이름이 `guard`다. 전환 대상인 `driving` 상태([2025-09-19-xstate-state-machine.md:186](../../../content/posts/2025-09-19-xstate-state-machine.md#L186))도 예시 안에 정의되어 있지 않다. 버전 판단은 조사자의 배경지식이며 공식 문서와 대조하지 않았다.
4. **XState 글: 장점 목록이 본문보다 넓다.** "테스트 용이성"([2025-09-19-xstate-state-machine.md:393](../../../content/posts/2025-09-19-xstate-state-machine.md#L393))과 "경쟁 상태(Race Condition) 방지"([2025-09-19-xstate-state-machine.md:395](../../../content/posts/2025-09-19-xstate-state-machine.md#L395))는 목록에만 나오고, 본문에 테스트나 경쟁 상태 사례가 없다. "상태 전환이 다이어그램처럼 명시적으로 정의"([2025-09-19-xstate-state-machine.md:391](../../../content/posts/2025-09-19-xstate-state-machine.md#L391))된다고 하면서 녹음 상태의 다이어그램도 없다.
5. **XState 글: 문제 진단과 코드가 어긋난다.** 산문은 명시적인 상태를 기준으로 설계하지 않았다고 하지만([2025-09-19-xstate-state-machine.md:33](../../../content/posts/2025-09-19-xstate-state-machine.md#L33)), 바로 아래 수정 전 코드에는 `recordingStatus`가 `'idle'` 같은 값을 갖는 명시적 상태로 있다([2025-09-19-xstate-state-machine.md:39](../../../content/posts/2025-09-19-xstate-state-machine.md#L39)).
6. **SWR 글과 XState 글: 결말의 교훈이 서로 바꿔 끼워도 될 만큼 비슷하다.** "문제의 본질을 파악하고 그에 맞는 적절한 해결책을 선택하는 것이 더 중요함"([2025-06-18-frontend-state-management-architecture.md:312](../../../content/posts/2025-06-18-frontend-state-management-architecture.md#L312))과 "복잡성을 정확히 진단하고 그에 맞는 적절한 도구를 선택하는 능력"([2025-09-19-xstate-state-machine.md:410](../../../content/posts/2025-09-19-xstate-state-machine.md#L410))은 어느 글에 넣어도 통한다. 저자다움이 아니라 반복된 마무리 공식으로 보는 편이 안전하다.
7. **Noline 글: 스스로 세운 비판에 답하지 않는다.** Option C를 "임의적인 제한(왜 20개?)"이라며 버렸지만([2026-01-29-noline-offline-first-architecture.md:146](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L146)), 최종안에도 "동시 1개 제한"이 있다([2026-01-29-noline-offline-first-architecture.md:200](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L200)). 저장 공간이라는 이유는 적었지만 왜 두 개가 아니라 하나인지는 설명하지 않는다.
8. **Noline 글: 뒤로 갈수록 정리 목록이 서사를 대신한다.** 활성 여행과 비활성 여행의 차이가 불릿([2026-01-29-noline-offline-first-architecture.md:186](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L186)~[2026-01-29-noline-offline-first-architecture.md:194](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L194)), "정리하면"([2026-01-29-noline-offline-first-architecture.md:196](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L196)~[2026-01-29-noline-offline-first-architecture.md:200](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L200)), 변화 요약([2026-01-29-noline-offline-first-architecture.md:215](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L215)~[2026-01-29-noline-offline-first-architecture.md:229](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L229))에서 거듭 나온다. 짧은 불릿과 AS-IS/TO-BE 표기를 저자의 문체로 삼으면 안 된다.
9. **회고 두 편도 정답은 아니다.** 중간 회고는 '구체화'나 '상태의 인지'가 부족했다고 하면서([2025-06-03-2025-mid-year-retrospective.md:45](../../../content/posts/2025-06-03-2025-mid-year-retrospective.md#L45)) 그것을 깨달은 업무 장면을 보여 주지 않는다. 32문장 안에 "깨달음" 계열의 말이 여섯 번 나온다. 1년 회고의 "그 감각은 알 것 같다"([2026-02-03-blog-1year-retrospective.md:89](../../../content/posts/2026-02-03-blog-1year-retrospective.md#L89))도 무엇이 늘었는지는 보여 주지 않는다.

## 7. 기술 글과 회고의 실제 경계

### 같은 경험을 두 장르로 쓴 대목

Noline의 설계 번복은 닷새 차이로 두 글에 모두 실렸다. 소재가 같으므로 장르 차이만 볼 수 있는 가장 좋은 비교 자료다.

| 비교할 것 | Noline 글 | 1년 회고 |
| --- | --- | --- |
| 문제 | "길을 찾아야 할 때, 일정을 확인해야 할 때, 지출을 기록해야 할 때 앱이 멈춥니다." [2026-01-29-noline-offline-first-architecture.md:29](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L29) | "바로 그 순간 길을 찾아야 할 때 앱이 멈추는 경험. 이걸 직접 해결해보고 싶었다." [2026-02-03-blog-1year-retrospective.md:55](../../../content/posts/2026-02-03-blog-1year-retrospective.md#L55) |
| 저장 공간 | 도시별 용량을 대고 "최대 2GB"를 계산한다 [2026-01-29-noline-offline-first-architecture.md:114](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L114) | "저장 공간 문제가 우려됐다" [2026-02-03-blog-1year-retrospective.md:57](../../../content/posts/2026-02-03-blog-1year-retrospective.md#L57) |
| 복잡도 | 버전 충돌 처리, TTL 관리, Cleanup Job을 하나씩 댄다 [2026-01-29-noline-offline-first-architecture.md:138](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L138) | "복잡도가 폭발해서 다시 단순화했다" [2026-02-03-blog-1year-retrospective.md:57](../../../content/posts/2026-02-03-blog-1year-retrospective.md#L57) |
| 도착점 | 데이터 흐름, 코드, 화면 | "결국 사람들이 반응하는 건 기술이 아니라 “이거 나도 불편했는데”라는 공감이구나." [2026-02-03-blog-1year-retrospective.md:59](../../../content/posts/2026-02-03-blog-1year-retrospective.md#L59) |

기술 글은 독자가 판단을 **다시 따져 볼 수 있을 만큼** 과정을 남긴다. 회고는 과정을 줄이고, 그 일이 **저자에게 무엇을 바꾸었는지**를 남긴다. 회고의 "복잡도가 폭발해서"는 충분하지만, 같은 문장이 기술 글에 있었다면 근거가 빠진 것이다.

### 부끄러움을 다루는 두 방식

- SWR 글: "부끄럽지만 … 착각했습니다"([2025-06-18-frontend-state-management-architecture.md:280](../../../content/posts/2025-06-18-frontend-state-management-architecture.md#L280)) 뒤에 조치와 GIF가 온다.
- 중간 회고: "같이 일하는 동료들에게 내용을 전달하는 과정이 부족했을 수 있겠다는 생각에 민망하기도 했다."([2025-06-03-2025-mid-year-retrospective.md:45](../../../content/posts/2025-06-03-2025-mid-year-retrospective.md#L45)) 뒤에 해결책은 없다.

두 글은 보름 차이로 발행되었다. 회고의 문장은 해결되지 않아서 약한 것이 아니다. 뒤늦게 자신을 다시 본 순간을 적는 것이 그 문장의 일이다.

### 경계표

| 기준 | 기술 글에서 관찰된 것 | 회고에서 관찰된 것 | 평가할 때 |
| --- | --- | --- | --- |
| 말투 | 세 편 모두 합니다체 | 두 편 모두 했다체 | 이 다섯 편에서 예외가 없다. 가장 분명한 표면 신호다. |
| 1인칭 | "저", "저희" | "나", "내" | 회고에서는 "나"가 관찰의 대상이고, 기술 글에서는 판단의 책임자다. |
| 감정 | 한 마디로 짧게, 문제나 확인으로 이어진다 | 번아웃, 불안, 과시욕까지 드러내고 머문다 | 기술 글에서는 감정 뒤에 무엇이 오는지 본다. |
| 불확실성 | 확인하지 못한 범위를 밝힌다 [2026-01-29-noline-offline-first-architecture.md:440](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L440) | 모순된 마음을 그대로 둔다 [2026-02-03-blog-1year-retrospective.md:69](../../../content/posts/2026-02-03-blog-1year-retrospective.md#L69) | 회고의 "것 같다"를 확신 부족으로 감점하지 않는다. |
| 결말 | 결과, 한계, 적용 조건 | 앞으로의 마음가짐과 계획 | 회고에 기술적 해결을 요구하지 않는다. |

### 저자가 회고에서 짚은 자기 글쓰기

> 다른 글 참고해서 말투 다듬고, 흐름 정리도 하고. 이게 내 목소리가 맞나 싶을 때도 있었다. [2026-02-03-blog-1year-retrospective.md:27](../../../content/posts/2026-02-03-blog-1year-retrospective.md#L27)

> 고치다 보면 원래 하고 싶었던 말이랑 멀어진 것 같기도 하다. 이게 맞나 싶다가도, 어쨌든 전달이 되는 게 먼저 아닌가 싶기도 하고. [2026-02-03-blog-1year-retrospective.md:69](../../../content/posts/2026-02-03-blog-1year-retrospective.md#L69)

> 잘 쓰는 척하려고 다른 사람 글 보고, 구조 따라하고, 표현 다듬고. [2026-02-03-blog-1year-retrospective.md:71](../../../content/posts/2026-02-03-blog-1year-retrospective.md#L71)

> 다만 이 회고에서는 그 “준비된 나” 말고, 좀 더 날것의 생각을 적어보고 싶었다. [2026-02-03-blog-1year-retrospective.md:95](../../../content/posts/2026-02-03-blog-1year-retrospective.md#L95)

- **평가지에 주는 뜻:** 저자는 다듬기의 비용을 "원래 하고 싶었던 말과 멀어지는 것"으로 본다. 매끄러움이 늘었는지만 묻는 평가지는 저자가 걱정한 바로 그 방향으로 글을 민다. 고친 뒤에도 원래의 판단과 주저함이 남았는지를 함께 물어야 한다.
- **과하게 읽지 않을 것:** 저자는 다듬기를 거부하지 않았다. 전달이 먼저일 수 있다고도 했고, "척"이 "생각의 확장"이라고도 했다([2026-02-03-blog-1year-retrospective.md:93](../../../content/posts/2026-02-03-blog-1year-retrospective.md#L93)). "날것"은 이 회고에 붙인 말이므로 기술 글의 기준으로 옮기면 안 된다.

### 기술 글에서 피할 서술과 회고에서 보호할 서술

**기술 글에서 피할 서술**

- 근거 없이 끝나는 성장 소감. 예: "체감한 의미 있는 경험이었습니다"([2025-06-18-frontend-state-management-architecture.md:312](../../../content/posts/2025-06-18-frontend-state-management-architecture.md#L312)).
- 과정을 감정으로 압축한 문장. 예: 회고의 "복잡도가 폭발해서"([2026-02-03-blog-1year-retrospective.md:57](../../../content/posts/2026-02-03-blog-1year-retrospective.md#L57))를 설명 없이 가져오는 것.
- 문제와 무관한 경력 이야기나 글을 쓴 사정. XState 글의 "마침 적용할 기회가 생겨"([2025-09-19-xstate-state-machine.md:404](../../../content/posts/2025-09-19-xstate-state-machine.md#L404))는 본문이 세운 문제 중심의 동기를 결말에서 약하게 만든다.

개인적인 문장을 모두 금지하자는 뜻은 아니다. Noline 글의 마지막([2026-01-29-noline-offline-first-architecture.md:436](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L436), [2026-01-29-noline-offline-first-architecture.md:438](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L438))은 했다체로 바꾸면 회고에 가깝지만, 도입의 불편으로 돌아가고 미검증 한계([2026-01-29-noline-offline-first-architecture.md:440](../../../content/posts/2026-01-29-noline-offline-first-architecture.md#L440))로 이어지므로 글 안에서 제 역할을 한다.

**회고에서 허용하고 보호할 서술**

- 멋있지 않은 동기: "처음에는 멋져 보이고 싶었던 것 같다."([2026-02-03-blog-1year-retrospective.md:21](../../../content/posts/2026-02-03-blog-1year-retrospective.md#L21))
- 결론 없이 흔들리는 문장: [2026-02-03-blog-1year-retrospective.md:69](../../../content/posts/2026-02-03-blog-1year-retrospective.md#L69)의 "싶다가도", "싶기도 하고".
- 주제에서 잠깐 벗어난 일화와 괄호 속 농담: 흑백요리사([2026-02-03-blog-1year-retrospective.md:79](../../../content/posts/2026-02-03-blog-1year-retrospective.md#L79)~[2026-02-03-blog-1year-retrospective.md:91](../../../content/posts/2026-02-03-blog-1year-retrospective.md#L91)), 여행([2025-06-03-2025-mid-year-retrospective.md:35](../../../content/posts/2025-06-03-2025-mid-year-retrospective.md#L35)).
- 정리되지 않은 말의 결: "일에서 자기실현?을 해보고 싶다는 마음"([2025-06-03-2025-mid-year-retrospective.md:21](../../../content/posts/2025-06-03-2025-mid-year-retrospective.md#L21)), "아 그리고 블로그는 계속 쓰려고 한다."([2026-02-03-blog-1year-retrospective.md:109](../../../content/posts/2026-02-03-blog-1year-retrospective.md#L109))
- 끝나지 않은 상태: "둘 다 아직 잘 모른다."([2026-02-03-blog-1year-retrospective.md:107](../../../content/posts/2026-02-03-blog-1year-retrospective.md#L107))

보호한다는 것은 무조건 통과시킨다는 뜻이 아니다. 회고에는 "그 깨달음이 나온 장면이 있는가"를 묻는다. 1년 회고는 최강록 셰프의 말을 자기 글쓰기와 면접 연습에 이어 붙여 이 질문에 답하지만, 중간 회고의 [2025-06-03-2025-mid-year-retrospective.md:45](../../../content/posts/2025-06-03-2025-mid-year-retrospective.md#L45)은 답하지 못한다.

## 8. 평가지로 옮길 때의 제안

| 축 후보 | 묻는 것 | 근거 카드 | 근거의 폭 |
| --- | --- | --- | --- |
| 문제 세계의 지속 | 도입의 장면과 제약이 끝까지 다시 쓰이는가 | 1, 6, 11 | 주로 Noline 글 |
| 판단이 바뀐 이유 | 번복과 대안 탈락의 이유를 독자가 따져 볼 수 있는가 | 2, 3, 4, 5 | Noline 글, XState 글 |
| 부담의 이동 | 누가 무엇을 몰라도 되게 되었는가, 누가 무엇을 잃지 않게 되었는가 | 7, 8, 9 | 세 편 모두 |
| 고백의 뒷일 | 실수와 한계가 범위, 원인, 확인으로 이어지는가 | 10, 11 | SWR 글, Noline 글 각 한 곳 |
| 단정의 받침 | 짧은 단정과 자문이 실제 근거와 판단에 붙어 있는가 | 12, 13 | Noline 글 |
| 화자의 책임 | 동기, 결정, 추정의 주체가 분명한가 | 14 | 세 편 모두 |
| 실물의 증명력 | 코드, 그림, 화면이 주장을 확인하게 하며 서로 일치하는가 | 15, 16, 17, 18 | 세 편 모두 |

- **장르를 먼저 가른다.** 위의 축은 기술 글용이다. 회고에 그대로 적용하면 보호해야 할 주저함과 미해결 상태를 결함으로 잡는다.
- **형식의 개수를 세지 않는다.** 자문, 짧은 문장, 고백, "저는"은 Noline 글이나 SWR 글의 특정 자리에서 제 일을 했기 때문에 좋았다. 횟수를 점수로 만들면 흉내 내기를 부추긴다.
- **매력과 정확성을 따로 채점한다.** Noline 글의 6장은 서사가 강하면서 실린 코드에는 결함이 있다. 한 점수로 합치면 둘 중 하나가 가려진다.
- **근거가 한 편뿐인 축은 필수 조건으로 올리지 않는다.** 이 조사는 다섯 편만 보았으므로, 다른 글에서도 나타나는지 확인한 뒤에 무게를 정하는 편이 안전하다.
