# Shard B-1: 구 글쓰기 기준과 현행 하네스의 1:1 대조

2026-12-30에 조사했다.

구 기준의 뼈대 질문은 절반 넘게 살아 있다. 잃은 것은 주로 **원고를 놓고 가려내는 질문**이다. 재료를 묻는 질문은 인터뷰와 설계로 옮겨 갔지만, 다 쓴 원고에서 다시 확인하는 자리가 없다. 그래서 유실 항목은 현행 기준 본문에 도로 넣기보다 평가지에 두는 편이 맞다. 첫 글을 끝까지 써 보기 전에는 기준 본문을 늘리지 않는다는 2026-12-29 결정과도 맞는다.

## 결과

| 분류 | 건수 | 뜻 |
| --- | ---: | --- |
| 1. 현행 유지됨 | 90 | 표현은 달라도 같은 판별이 현행에서 실제로 쓰인다 |
| 2. 압축 유실됨 | 43 | 판별이 없어졌거나, 뜻만 남고 적용하는 자리나 조건을 잃었다. 평가지나 기준에 복원해야 한다 |
| 3. 과잉 형식 | 17 | 이름표, 진단 양식, 절차 재서술이다. 계속 버린다 |
| 4. 현행 역효과 | 11 | 현행 문구가 옛 기준이 지키던 것을 깎거나, 현행의 다른 문구와 부딪힌다. 교정해야 한다 |
| 합계 | 161 | |

건수는 원문 줄 수가 아니라 판별 항목의 수다. 여러 문서가 되풀이한 항목은 한 행으로 묶고 출처를 모두 적었다.

### 가장 치명적인 일곱 가지

1. **이해가 다음 선택을 바꿨는지 묻지 않는다** (유실, `DV-06`). 편집에는 무엇을 보고 어떻게 이해했는지만 남았다. 그 이해가 선택, 실험 설계, 지표 해석, 다음 행동으로 이어졌는지는 묻지 않아, 생각이 장식으로 남은 글도 통과한다.
2. **10% 감량이 풀어 쓰라는 초고 규칙을 되돌린다** (역효과, `NEG-01`). 보호 조항과 중단 조항은 있다. 그래도 비율을 보고하게 하므로 숫자가 목표가 되기 쉽다.
3. **독자에게 남는 인상을 확인할 자리가 없다** (유실, `PS-09`, `PS-01`, `PS-11`). Negative Signal Guard 일곱 갈래가 설계 승인 때의 한 줄로 줄었다. 어떤 개발자로 기억되는지는 `common/blog.md`에만 있고 `blog-write`는 그 문서를 열게 하지 않는다.
4. **문단 단위의 읽힘에 주인이 없다** (유실과 역효과, `RF-13`, `RF-14`, `NEG-07`). 흐름 층은 문단의 역할과 순서를, 문장 층은 AI 티 목록만 본다. 문단 첫 문장, 한 문단에 섞인 두 생각은 어느 층도 보지 않는다.
5. **유형별 판별이 인터뷰 질문에만 남았다** (유실, `RM-02`, `AT-09`, `AT-11`, `AT-07`, `AT-03`). 인터뷰 없이 고치거나 검토하는 글에는 유형 기준이 닿지 않는다. 회고는 면제만 받고 대신 볼 기준이 없다.
6. **지켜야 할 말을 의심하게 한다** (역효과, `NEG-03`, `NEG-02`). 책임, 구조, 경계 같은 개발 용어가 추상어 목록에 올랐고, 생각이 바뀐 문장은 지킬 문장이면서 동시에 회고 투로 걸린다.
7. **산문만 이어지는 글로 되돌아갈 위험이 있다** (유실과 역효과, `RF-25`, `RF-16`, `NEG-04`). 볼 근거가 없는 글을 찾는 기준은 좁아졌고, 자료로 글을 끊지 말라는 방어는 세졌다. 2026년 5월에 저자가 지적한 실패와 같은 조건이다.

일곱 가지에는 들지 않았지만 판정문 착지(`RF-19`, `NEG-06`)와 결론의 근거(`PS-18`)도 평가지 첫 판에 넣을 만하다.

## 의뢰 전제에서 바로잡을 것

구 기준과 현행을 모두 확인해 보니, 조사 의뢰의 예시 가운데 다섯 가지는 사실과 조금 달랐다.

- **코드 3종, 캡션, 표 설명, 스크린샷 우선은 유실되지 않았다.** `visuals.md:7`, `visuals.md:26-28`에 있다.
- **제작 해명문 금지는 하네스에서 빠지지 않았다.** `draft.internal.md:26`과 `sentences.internal.md:51-53`에 있다. `visuals.md`에 없고, 걷어 낼 임시 파일에 기댄다는 점이 문제다(`NEG-05`).
- **10% 감량은 무조건 삭감이 아니다.** `edit.internal.md:108`이 저자 원문, 장면, 조건, 버린 이유를 지키고 덜 것이 없으면 멈추게 한다.
- **본문 cadence는 절 단위로 살아 있다.** 유실된 것은 문단 단위다.
- **"용어 희소성"은 구 기준에 없는 말이다.** 가장 가까운 원문은 판단 방식을 담은 단어를 지키라는 `lenses/developer/INDEX.md:78`이다(`DV-16`).

## 평가지에 둘 자리

| 배치 | 복원할 유실 | 교정할 역효과 |
| --- | ---: | ---: |
| 공통 코어 | 14 | 0 |
| 페르소나 거울 | 13 | 2 |
| 유형·자료 카트리지 | 14 | 0 |
| `blog-write` 핀셋 교정 | 2 | 9 |

아래 질문은 유실 항목을 묶은 재료다. 평가지의 문항으로 확정한 것은 아니다.

### 공통 코어

- 그 이해가 뒤의 선택이나 행동을 실제로 바꿨는가. (`DV-06`)
- 결론과 굵은 글씨가 본문에서 근거를 받았는가. (`PS-18`)
- 무거운 판정문 앞에서 독자가 이미 그 결론에 와 있는가. (`RF-19`)
- 문단의 첫 문장이 할 말을 열고, 한 문단에 한 생각만 있는가. (`RF-13`, `RF-14`)
- 판단이 기대는 근거를 독자가 직접 볼 수 있는가. 긴 설명에 다시 자리를 잡을 곳이 있는가. (`RF-25`, `RF-16`)
- 도입이 다룰 범위를 알리고, 도입 장면이 뒤에서 다시 쓰이는가. (`RF-03`, `RF-05`, `EP-10`, `RF-01`)
- 같은 깨달음을 떨어진 문단에서 되풀이하지 않는가. 소제목만 훑어도 내용이 보이는가. (`EP-11`, `RF-09`)
- 이 질문들은 점수를 매기는 틀이 아니라 비춰 보는 거울이다. (`RM-01`)

### 페르소나 거울

- 다 읽은 개발자가 글쓴이를 어떤 개발자로 기억하고, 무엇을 더 묻고 싶어질까. (`PS-01`, `PS-02`)
- 약한 신호가 확인하고 바꾼 일로 이어지는가. 먼저 나와서 첫인상이 되지는 않는가. (`PS-09`, `PS-11`, `PS-12`)
- 상태, 책임, 데이터 흐름을 보는 감각이 드러나는 글이라면 그 말이 남아 있는가. (`DV-10`, `DV-16`)
- 공감 서사로 해결을 대신하거나, 모든 문장을 같은 세기로 말하지 않는가. (`VO-07`, `RF-22`, `VO-11`)
- 읽는 법을 회수하는 문장이 교훈으로 몰려 깎이지 않았는가. (`EP-05`)
- 거울에 맞추려고 사례를 끼워 넣으라고 하지 않는다. 개인 장면은 허용하지만 요구하지 않는다. (`VO-03`, `VO-04`)

저자는 이 렌즈를 만들 때 너무 두텁고 방어적으로 쓰지 말라고도 했다. 질문 수를 늘리기보다 앞의 두 줄을 중심에 두는 편이 맞다.

### 유형·자료 카트리지

| 카트리지 | 원고에서 볼 것 | 항목 |
| --- | --- | --- |
| 구현·트러블슈팅 | 문제의 성격, 현상과 원인의 구분, 선택을 가른 잣대와 제약, 처음 접근이 합리적이었던 까닭 | `AT-03`, `DV-08`, `DV-05`, `DV-03`, `PS-15` |
| 회사 프로젝트 | 내부 정보를 가린 뒤에도 독자가 판단할 구조와 예시 | `AT-05` |
| 제품·설계 | 설계를 압박한 것과, 고른 구조가 사용자에게 가능하게 한 것 | `AT-07` |
| 학습·실험 | 가설, 조건, 측정, 오독, 재해석의 구분. 개념을 자기 말로 다시 잡은 흔적 | `AT-11`, `DV-11` |
| 회고 | 선언뿐인 변화, 사실 범위 없는 분위기, 행동 없는 다짐 | `AT-09` |
| AI와 일하는 방식 | 구 기준에 없던 유형이라 옮길 신호가 없다. 새로 채워야 한다 | `RM-02` |
| 자료 | 산문의 마지막 문장이 판단을 혼자 맡는가, 휴대폰에서 읽히는가, 화면을 쓰지 않은 이유가 있는가 | `RF-18`, `SM-03`, `SM-06` |

### `blog-write` 핀셋 교정

역효과 행마다 교정안을 붙였다. 확신이 높고 문구만 바꾸면 되는 것은 `NEG-01`, `NEG-03`, `NEG-05`, `NEG-06`, `NEG-07`이다. `NEG-09`와 `NEG-10`은 새 흐름으로 쓴 글에서 문제가 확인된 뒤에 고치는 편이 낫다. 유실 가운데 `PS-01`은 설계 문서의 「독자」 줄에서 `common/blog.md`를 가리키는 한 줄로도 줄일 수 있다. `WS-06`의 질문은 감량 비율을 대신할 문장이고, `PP-02`는 발행 확인에 한 줄을 더하면 끝난다. 뼈대 보기의 쏠림(`NEG-08`)은 다음 글의 설계 때 함께 확인하고, 말투 본보기의 공백(`NEG-11`)은 원고를 조사한 Shard의 결과를 본 뒤 정한다.

## 조사 방법

- **구 기준:** `_archive/guidance-2026-12-29/`의 본문 14개와 형성 자료, `_archive/editorial-2026-11-17/audits/2026-05-01-harness-posts-audit.md`를 읽었다.
- **현행:** `.agents/skills/blog-write/`, `context/guidance/`, `context/common/`의 블로그 정의와 공개 경계, 블로그 전용 agent 두 개의 기준을 읽었다.
- **판정:** 같은 뜻의 문장이 있는지에 더해, 그 문장을 **언제 누가 원고에 대는지**까지 보았다. 뜻이 있어도 대는 때가 없으면 유실로 보았다.
- **독립성:** 같은 폴더의 다른 Shard 기록과 열람이 금지된 자료는 읽지 않았다.

## 전수 대조표

구 원문 경로는 따로 적지 않으면 `_archive/guidance-2026-12-29/`가 기준이다. 현행 파일은 이름만 적었다. `*.internal.md`와 `SKILL.md`는 `blog-write`와 블로그 agent의 문서이고, `voice.md`, `visuals.md`, `publish.md`는 `context/guidance/`에 있다. 유지 항목의 배치는 평가지에서 다시 물을 경우의 자리이며, 그때는 기준을 옮겨 적지 말고 현행 위치를 가리킨다.

### 포트폴리오 신호 렌즈

주 원문: `lenses/portfolio-signal/INDEX.md`. 현행 유지됨 12건 · 압축 유실됨 7건 · 과잉 형식 1건

| ID | 구 판별 항목 | 구 원문 출처 | 현행 대응 위치 | 분류 | 근거와 배치 제안 |
| --- | --- | --- | --- | --- | --- |
| PS-01 | 다 읽은 개발자가 글쓴이를 어떤 개발자로 기억하는가. 글의 구성 자체가 문제를 쪼개고 판단하는 방식을 보여 주는가 | `lenses/portfolio-signal/INDEX.md:7,28,33,47,102,109,125`<br>`lenses/developer/INDEX.md:32`<br>`writing-stages/INDEX.md:31` | `common/blog.md:13` (뜻만) | 2. 압축 유실됨 | 뜻은 남았지만 적용하는 때가 없다. `blog-write`의 어느 문서도 `blog.md`를 열게 하지 않고, 초고 단계는 정해 둔 문서 말고는 읽지 말라고 한다(`draft.internal.md:14`). 저자는 글 구성도 역량을 보이는 자리라고 짚어 이 기준을 만들게 했다<br>**배치:** 페르소나 거울 |
| PS-02 | 관심: 독자가 더 물어보고 싶어질 중심 질문이 있는가 | `lenses/portfolio-signal/INDEX.md:17,42,104` | `design.internal.md:100` (절반) | 2. 압축 유실됨 | 현행은 질문이 나올 만한 곳에 답할 재료가 있는지만 묻는다. 물어볼 거리가 생기는 글인지는 묻지 않는다<br>**배치:** 페르소나 거울 |
| PS-03 | 준비: 그 질문을 받았을 때 버틸 디테일·대안·트레이드오프가 글 안에 있는가 | `lenses/portfolio-signal/INDEX.md:18` | `design.internal.md:100`<br>`edit.internal.md:61` | 1. 현행 유지됨 | 더 물어볼 만한 곳의 재료, 고른 것 옆의 버린 것으로 뜻이 이어진다<br>**배치:** 페르소나 거울 |
| PS-04 | 납득: 수치·코드·실험 조건이 자랑이 아니라 판단의 근거이고, 무엇을 재려던 값이며 어떻게 읽었는지 붙어 있는가 | `lenses/portfolio-signal/INDEX.md:19,30,133`<br>`lenses/developer/INDEX.md:28,86`<br>`lenses/voice.md:22,69`<br>`lenses/reader-flow/INDEX.md:22,50,148`<br>`lenses/edit-patterns.md:86`<br>`article-types/INDEX.md:55,140` | `draft.internal.md:25`<br>`edit.internal.md:63`<br>`common/blog.md:9` | 1. 현행 유지됨 | 초고와 편집 두 자리에 모두 있다. 구 기준에서 가장 많이 겹치던 항목이 두 줄로 잘 줄었다<br>**배치:** 공통 코어 |
| PS-05 | 결과나 만든 것보다 문제 상황이 먼저 보여 독자가 함께 들어가는가 | `lenses/portfolio-signal/INDEX.md:21,37`<br>`lenses/voice.md:59,60` | `design.internal.md:62`<br>`draft.internal.md:22` | 1. 현행 유지됨 | 처음 읽는 사람이 상황을 알아야 한다는 도입 기준과 장면을 먼저 보이는 초고 규칙이 맡는다<br>**배치:** 공통 코어 |
| PS-06 | 근거가 있으면 단정하고, 불확실하면 범위를 좁혀 말하는가 | `lenses/portfolio-signal/INDEX.md:22,38,39`<br>`lenses/voice.md:21` | `edit.internal.md:66`<br>`sentences.internal.md:61,66`<br>`common/blog.md:32` | 1. 현행 유지됨 | 뜻은 살아 있다. 다만 영구 기준인 `voice.md`에는 없어 `NEG-05`의 임시 파일 문제와 이어진다<br>**배치:** 공통 코어 |
| PS-07 | 자기소개서처럼 성과를 늘어놓거나 채용 맥락을 앞세우지 않는가 | `lenses/portfolio-signal/INDEX.md:9,32,123,132`<br>`lenses/developer/INDEX.md:43,44,45`<br>`lenses/voice.md:67`<br>`article-types/INDEX.md:76` | `design.internal.md:99`<br>`common/blog.md:13` | 1. 현행 유지됨 | 설계 승인 전 확인에 있다. 설계 없이 고치는 글에는 닿지 않으므로 평가지에서도 묻는 편이 낫다<br>**배치:** 페르소나 거울 |
| PS-08 | 역량을 보이려고 실제 근거보다 큰 단어를 쓰지 않는가 | `lenses/portfolio-signal/INDEX.md:131` | `blog-evidence-checker.internal.md:9`<br>`common/blog.md:32` | 1. 현행 유지됨 | 사실 대조가 단정의 세기를 본다<br>**배치:** 페르소나 거울 |
| PS-09 | Negative Signal Guard: 몰랐다·틀렸다·부족했다·힘들었다·배웠다·느꼈다·운 좋게 됐다가 무엇을 확인하고 바꿨는지로 이어지는가 | `lenses/portfolio-signal/INDEX.md:29,31,70,74-80,112,129` | `design.internal.md:99` (한 줄)<br>`interview.internal.md:56` | 2. 압축 유실됨 | 일곱 갈래가 "고백에서 멈추지 않는가" 한 줄이 됐다. "운 좋게 됐다"를 재현 조건과 믿을 범위로 바꾸는 갈래처럼 자리마다 무엇이 비었는지 알려 주던 판별력을 잃었다. 설계 때만 보므로 편집에서 새로 생긴 고백도 놓친다<br>**배치:** 페르소나 거울 |
| PS-10 | "틀렸다"가 글의 핵심이면 순화하지 않고 남긴다 | `lenses/portfolio-signal/INDEX.md:82` | `voice.md:19,30` | 1. 현행 유지됨 | 틀린 일을 말하는 문장을 지킬 문장으로 둔다<br>**배치:** 페르소나 거울 |
| PS-11 | 첫인상이 부족함이나 자기평가로 남지 않는가. 자기평가 문장이 문제 정의보다 앞서지 않는가 | `lenses/portfolio-signal/INDEX.md:108,118,130` | 없음 | 2. 압축 유실됨 | `design.internal.md:99`는 고백에서 멈추는지만 본다. 고백이 먼저 나오는 순서 문제는 묻지 않는다. 저자가 이 렌즈를 만들게 한 장면이 바로 도입의 "먼저 막힌 건" 문단이었다<br>**배치:** 페르소나 거울 |
| PS-12 | 이 자기 노출이 문제 정의에 필요한 장면인가, 문제 정의를 흐리는 장면인가 | `lenses/portfolio-signal/INDEX.md:103` | `texture-check.internal.md:5` (일부) | 2. 압축 유실됨 | 하지 않은 노출을 더하지 말라는 쪽만 남았다. 이미 있는 노출이 필요한지 가르는 질문은 없다<br>**배치:** 페르소나 거울 |
| PS-13 | 부정적 평가를 줄이다가 장면, 판단한 사람, 다음 행동까지 지우지 않았는가 | `lenses/portfolio-signal/INDEX.md:117,119` | `texture-check.internal.md:30`<br>`edit.internal.md:108` | 1. 현행 유지됨 | 망설임과 실패가 한 줄 요약이 된 곳을 찾게 한다<br>**배치:** 페르소나 거울 |
| PS-14 | 앞 절이 남긴 질문을 다음 절이 받는가 | `lenses/portfolio-signal/INDEX.md:62`<br>`lenses/reader-flow/INDEX.md:21,47,155,157`<br>`reference-use/INDEX.technical-blog-page-cadence.md:30,44` | `design.internal.md:37`<br>`edit.internal.md:98` | 1. 현행 유지됨 | 절 끝마다 정리 문장을 두던 방식이 「다 읽은 독자의 상태」로 바뀌었다. 정리 문장을 줄이면서 이어짐을 보므로 구 방식보다 낫다<br>**배치:** 공통 코어 |
| PS-15 | 처음 접근이 왜 합리적으로 보였고 어떤 조건에서 부족해졌는가 | `lenses/portfolio-signal/INDEX.md:53,54` | `interview.internal.md:35,55` (재료만) | 2. 압축 유실됨 | 묻기는 하지만 원고에서 확인하지 않는다. 빠지면 처음 생각이 무너뜨리려고 세운 허수아비로 읽힌다<br>**배치:** 유형·자료 카트리지 |
| PS-16 | 개념 설명이 뒤의 판단에 쓰이는 만큼만 있고 튜토리얼처럼 떠 있지 않은가 | `lenses/portfolio-signal/INDEX.md:55,64,110`<br>`lenses/developer/INDEX.md:70,88`<br>`article-types/INDEX.md:139` | `design.internal.md:54`<br>`edit.internal.md:64` | 1. 현행 유지됨 | "뒤에서 쓰이는가. 쓰이지 않으면 뺀다"로 더 분명해졌다<br>**배치:** 공통 코어 |
| PS-17 | 표나 코드 앞에 무엇을 확인하려는지, 뒤에 판단이 어떻게 바뀌었는지 있는가 | `lenses/portfolio-signal/INDEX.md:57,58,63,113`<br>`lenses/reader-flow/INDEX.md:149` | `visuals.md:22`<br>`draft.internal.md:25` | 1. 현행 유지됨 | 자료 앞뒤 문장 규칙이 맡는다<br>**배치:** 유형·자료 카트리지 |
| PS-18 | 결론과 굵은 글씨가 본문에서 구체 근거를 받는가. 결론이 본문에서 자랐는가, 끝에 붙었는가 | `lenses/portfolio-signal/INDEX.md:66`<br>`lenses/voice.md:23,136`<br>`lenses/edit-patterns.md:79`<br>`prepublish-check.md:36`<br>`writing-stages/INDEX.md:50` | 없음 | 2. 압축 유실됨 | 구 기준 다섯 문서가 되풀이하던 항목인데 현행 본문에서 bold·굵은·강조로 찾으면 해당 규칙이 없다. 결말을 앵커로 미리 정하는 구조라 본문과 이어지지 않은 채 붙을 위험은 오히려 커졌다<br>**배치:** 공통 코어 |
| PS-19 | 마지막이 "많이 배웠다"가 아니라 달라진 기준이나 행동을 남기는가 | `lenses/portfolio-signal/INDEX.md:43`<br>`lenses/developer/INDEX.md:22,71`<br>`article-types/INDEX.md:21,134,141`<br>`lenses/edit-patterns.md:24` | `interview.internal.md:36,37`<br>`edit.internal.md:101`<br>`sentences.internal.md:49` | 1. 현행 유지됨 | 저자가 인터뷰에서 말한 「끝에 남길 생각」으로 바뀌었다. 다음 실험을 억지로 예고하게 하던 압력도 함께 사라졌다<br>**배치:** 공통 코어 |
| PS-20 | 이력서·면접 기준을 옮긴 번역표와 바깥 자료 목록 | `lenses/portfolio-signal/INDEX.md:13,20,24,86-96` | 없음 | 3. 과잉 형식 | 뜻은 위 항목들이 맡는다. 바깥 자료를 가리키는 목록은 공개 저장소에 다시 두지 않는다 |

### 개발자 렌즈

주 원문: `lenses/developer/INDEX.md`. 현행 유지됨 8건 · 압축 유실됨 7건 · 과잉 형식 1건

| ID | 구 판별 항목 | 구 원문 출처 | 현행 대응 위치 | 분류 | 근거와 배치 제안 |
| --- | --- | --- | --- | --- | --- |
| DV-01 | 왜 이 문제가 글쓴이에게 걸렸고 무엇을 문제로 봤는가 | `lenses/developer/INDEX.md:7,15,55,56,85`<br>`article-types/INDEX.md:43,53`<br>`writing-stages/INDEX.md:25` | `interview.internal.md:31,32`<br>`design.internal.md:63`<br>`edit.internal.md:60` | 1. 현행 유지됨 | 인터뷰, 설계, 편집에 모두 이어진다<br>**배치:** 공통 코어 |
| DV-02 | 무엇은 문제로 보지 않았는가 | `lenses/developer/INDEX.md:16` | `interview.internal.md:45` | 1. 현행 유지됨 | 구현 글의 추가 질문에 그대로 있다<br>**배치:** 유형·자료 카트리지 |
| DV-03 | 어떤 제약이 있었는가: 사용자, 서비스, 팀, 시간, 데이터, 모델, 인프라, 도구 | `lenses/developer/INDEX.md:17`<br>`writing-stages/INDEX.md:30` | `interview.internal.md:46`<br>`edit.internal.md:60` ("사정") | 2. 압축 유실됨 | 회사 글만 팀·일정·서비스로 묻고 나머지는 "어떤 사정"이 됐다. 실험 글의 데이터·모델·인프라 제약처럼 선택을 실제로 가른 조건이 빠져도 걸리지 않는다<br>**배치:** 유형·자료 카트리지 |
| DV-04 | 고려한 선택지와 버린 대안이 있는가 | `lenses/developer/INDEX.md:18,89`<br>`article-types/INDEX.md:45,54` | `interview.internal.md:34,45`<br>`design.internal.md:23,98`<br>`edit.internal.md:61` | 1. 현행 유지됨 | 뼈대 유형 하나를 통째로 맡을 만큼 강해졌다<br>**배치:** 공통 코어 |
| DV-05 | 무슨 잣대로 골랐는가: 안정성, 비용, 속도, 유지보수성, 설명 가능성, 사용자 경험, 실험 해석 가능성 | `lenses/developer/INDEX.md:19,27`<br>`article-types/INDEX.md:18,46` | `edit.internal.md:61` ("이유") | 2. 압축 유실됨 | 이유가 적혀 있는 것과 어떤 잣대로 견줬는지 보이는 것은 다르다. 후보들을 같은 잣대로 견줬는지 확인할 수 없다<br>**배치:** 유형·자료 카트리지 |
| DV-06 | 이해→판단 연결: 사건과 결론 사이의 이해·가정·비교·선택 기준이 보이고, 그 이해가 실제 선택·실험 설계·지표 해석·다음 행동을 바꿨는가 | `lenses/developer/INDEX.md:20,30,58,69,79,87`<br>`lenses/portfolio-signal/INDEX.md:40,41,56,65,111`<br>`writing-stages/INDEX.md:29,48,64`<br>`article-types/INDEX.md:132` | `edit.internal.md:62` (절반) | 2. 압축 유실됨 | 앞쪽 절반인 "무엇을 보고 어떻게 이해했는지"만 남았다. 그 이해가 다음 선택을 바꿨는지 묻는 뒤쪽이 없어, 생각이 장식으로 남아도 통과한다. 세 렌즈와 단계 문서를 꿰던 중심 기준이었다<br>**배치:** 공통 코어 |
| DV-07 | 결과를 보고 처음 판단이 어떻게 바뀌었는가 | `lenses/developer/INDEX.md:21,57`<br>`article-types/INDEX.md:19,47,131`<br>`lenses/reader-flow/INDEX.md:23` | `interview.internal.md:35,101`<br>`voice.md:30` | 1. 현행 유지됨 | 인터뷰를 끝내는 조건이자 지킬 문장이다<br>**배치:** 공통 코어 |
| DV-08 | 겉으로 드러난 현상과 원인을 나눠 말하는가 | `lenses/developer/INDEX.md:26`<br>`lenses/voice.md:117` | 없음 | 2. 압축 유실됨 | 현행의 "원인"은 도식 고르기와 근거 확인에만 나온다. 트러블슈팅과 실험 글에서 증상을 고친 것과 원인을 찾은 것이 섞여도 걸리지 않는다<br>**배치:** 유형·자료 카트리지 |
| DV-09 | 실패나 오독이 지워져 처음부터 잘 판단한 글처럼 보이지 않는가 | `lenses/developer/INDEX.md:29,90` | `texture-check.internal.md:30`<br>`voice.md:30` | 1. 현행 유지됨 | 생각이 바뀌는 과정이 사라지고 결과만 남은 곳으로 찾는다<br>**배치:** 페르소나 거울 |
| DV-10 | 기존 개발자 감각(상태, 책임, 데이터 흐름, 사용자 흐름, 디버깅, 유지보수성)이 AI/ML 글에서도 이어져 보이는가 | `lenses/developer/INDEX.md:31,39,60,80`<br>`lenses/voice.md:120` | `voice.md:15` (방어만) | 2. 압축 유실됨 | 이전 경험을 줄여 쓰지 말라는 금지만 남았다. 이어져 보이는지 묻는 질문은 없다. 모든 글에 요구하면 자기 서사가 되므로 거울로만 쓴다<br>**배치:** 페르소나 거울 |
| DV-11 | 학습노트나 작업 메모에 개념을 자기 말로 다시 잡은 흔적이 있는가 | `lenses/developer/INDEX.md:59` | `scene-collect.internal.md:13-18` (목록에 없음) | 2. 압축 유실됨 | 장면 찾기는 어긋남, 되돌림, 비교를 찾는다. 이해가 생긴 흔적은 찾을 곳에 들어 있지 않다<br>**배치:** 유형·자료 카트리지 |
| DV-12 | 유형별 화살표 흐름과 문제 → 제약 → 선택지 → … 순서 | `lenses/developer/INDEX.md:36,37,38,66` | 없음 | 3. 과잉 형식 | 재료 확인으로는 쓸모 있지만 순서로 되살리면 모든 글이 같은 뼈대가 된다. 필요한 재료는 카트리지 질문으로 옮긴다 |
| DV-13 | 과장한 위기나 낚는 반전이 아니라 실제 불일치에서 끄는 힘이 나오는가 | `lenses/developer/INDEX.md:47`<br>`lenses/edit-patterns.md:93`<br>`lenses/voice.md:142` | `design.internal.md:64`<br>`blog-evidence-checker.internal.md:33` | 1. 현행 유지됨 | 도입 기준에 있고, 사실 대조가 꾸밈과 거짓을 가른다<br>**배치:** 공통 코어 |
| DV-14 | 결과 나열이 아니라 판단의 흐름으로 이어지는가 | `lenses/developer/INDEX.md:67`<br>`writing-stages/INDEX.md:44`<br>`article-types/INDEX.md:156` | `edit.internal.md:62,95`<br>`sentences.internal.md:47` | 1. 현행 유지됨 | 나열을 내용 문제로 되돌려 보낸다<br>**배치:** 공통 코어 |
| DV-15 | 거친 문장이라도 문제를 보는 방식이 담겼으면 역할부터 확인한다 | `lenses/developer/INDEX.md:77,81,91` | `voice.md:32`<br>`texture-check.internal.md:46` | 1. 현행 유지됨 | 투박하기만 한 문장과 상황이 보이는 문장을 가른다<br>**배치:** 페르소나 거울 |
| DV-16 | 판단 방식을 담은 단어(감각, 부채, 스냅샷, 관심사의 분리, 중단 기준)가 사라지지 않았는가 | `lenses/developer/INDEX.md:78`<br>`writing-stages/INDEX.md:63` | `voice.md:31` ("감각"만) | 2. 압축 유실됨 | 보호 대상이 "감각"과 개인 비유로 좁아졌다. 개발 개념어는 보호 목록에서 빠지고 오히려 의심 목록에 올랐다(`NEG-03`)<br>**배치:** 페르소나 거울 |

### 독자 흐름 렌즈

주 원문: `lenses/reader-flow/INDEX.md`. 현행 유지됨 16건 · 압축 유실됨 11건 · 과잉 형식 2건

| ID | 구 판별 항목 | 구 원문 출처 | 현행 대응 위치 | 분류 | 근거와 배치 제안 |
| --- | --- | --- | --- | --- | --- |
| RF-01 | 첫 화면이 읽고 싶게 열리는가. 밀도가 부담스럽지 않은가 | `lenses/reader-flow/INDEX.md:7,13` | `edit.internal.md:91` (일부)<br>`blog-first-reader.internal.md:30` (일부) | 2. 압축 유실됨 | 무슨 글인지 알 수 있는지만 본다. "좋은 글처럼 읽히는 감각"은 저자가 직접 설명한 이 렌즈의 출발점인데 현행에는 대응하는 말이 없다<br>**배치:** 공통 코어 |
| RF-02 | 초반 서너 문단 안에 무엇을 다루고 왜 문제였는지 나오는가 | `lenses/reader-flow/INDEX.md:14,41,58,59,167`<br>`reference-use/INDEX.technical-blog-page-cadence.md:11,27`<br>`reference-use/INDEX.md:19,30` | `design.internal.md:63`<br>`edit.internal.md:91` | 1. 현행 유지됨 | 설계와 편집에 모두 있다<br>**배치:** 공통 코어 |
| RF-03 | 도입이 다룰 범위와 다루지 않을 범위, 이후를 읽을 관점을 약속하는가 | `lenses/reader-flow/INDEX.md:60,61,63` | `design.internal.md:84` (원고 밖) | 2. 압축 유실됨 | 「뺄 것」은 설계 문서에만 적고 독자에게는 알리지 않는다. 범위를 모르는 독자는 빠진 내용을 결함으로 읽는다<br>**배치:** 공통 코어 |
| RF-04 | 문제를 한 번에 보여 주는 대표 장면이 초반에 있는가 | `lenses/reader-flow/INDEX.md:15,42,67,71`<br>`writing-stages/INDEX.md:28`<br>`article-types/INDEX.md:16` | `design.internal.md:45`<br>`draft.internal.md:22`<br>`interview.internal.md:100` | 1. 현행 유지됨 | 장면 찾기까지 더해져 구 기준보다 강하다<br>**배치:** 공통 코어 |
| RF-05 | 대표 장면이 예시로 끝나지 않고 뒤의 판단에서 다시 쓰이는가 | `lenses/reader-flow/INDEX.md:73` | 없음 | 2. 압축 유실됨 | 장면을 여는 규칙은 있고 돌아오는 규칙이 없다. 도입 장면이 장식이 되는 것을 가르는 간단한 질문이다<br>**배치:** 공통 코어 |
| RF-06 | 앞뒤 상태가 산문에 흩어지지 않고 나란히 보이는가 | `lenses/reader-flow/INDEX.md:16,72`<br>`reference-use/INDEX.technical-blog-page-cadence.md:16` | `edit.internal.md:97`<br>`visuals.md:3` | 1. 현행 유지됨 | 말로만 달라졌다고 한 곳에 전후 값과 화면을 보이게 한다<br>**배치:** 유형·자료 카트리지 |
| RF-07 | 공개할 수 없으면 의사 예시나 줄인 장면으로 대신하는가 | `lenses/reader-flow/INDEX.md:74` | `visuals.md:11`<br>`public-boundary/INDEX.md:41` | 1. 현행 유지됨 | 공개 경계의 변환 표가 맡는다<br>**배치:** 유형·자료 카트리지 |
| RF-08 | 제목 목록만 뽑아도 큰 단계와 세부가 층으로 갈리고 지금 위치를 알 수 있는가 | `lenses/reader-flow/INDEX.md:17,18,43,45,78,80,85,160,168,170`<br>`reference-use/INDEX.technical-blog-page-cadence.md:12`<br>`output-contracts.md:31` | `design.internal.md:56`<br>`edit.internal.md:87,92` | 1. 현행 유지됨 | 제목 목록을 먼저 뽑는 행동까지 남았다<br>**배치:** 공통 코어 |
| RF-09 | 소제목이 주제명만 되풀이해 판단·실험 레버·실패 위치·비교축이 안 보이지 않는가 | `lenses/reader-flow/INDEX.md:44,81,89,169`<br>`lenses/edit-patterns.md:83` | `design.internal.md:56` (절반)<br>`sentences.internal.md:43` (반대쪽) | 2. 압축 유실됨 | 문장형 제목이 줄지어 나오는 실패만 막는다. 저자의 예전 제목이 대상을 말하는 제목이었다는 설명까지 붙어, 모두 명사로 바꾼 뒤 훑어도 내용이 안 보이는 반대 실패는 걸리지 않는다<br>**배치:** 공통 코어 |
| RF-10 | 같은 어미의 제목이 이어지면 어미보다 절의 역할이 겹치는지 먼저 보는가 | `lenses/reader-flow/INDEX.md:87`<br>`lenses/edit-patterns.md:84` | `edit.internal.md:93`<br>`sentences.internal.md:43` | 1. 현행 유지됨 | 같은 순서로 살아 있다<br>**배치:** 공통 코어 |
| RF-11 | 같은 레벨의 제목이 같은 추상도와 리듬을 갖는가 | `lenses/reader-flow/INDEX.md:82` | 없음 | 3. 과잉 형식 | 이 문장을 제목 어미를 통일하라는 뜻으로 읽어 본문 문체까지 바꾼 사고가 기록에 있다. 층위 점검으로 충분하다 |
| RF-12 | 한 절이 배경·결과·결론을 다 떠안지 않는가 | `lenses/reader-flow/INDEX.md:83`<br>`writing-stages/INDEX.md:43` | `design.internal.md:41` | 1. 현행 유지됨 | 절마다 하는 일을 하나 정한다<br>**배치:** 공통 코어 |
| RF-13 | 절과 문단의 첫 문장이 무엇을 말할지 여는가 | `lenses/reader-flow/INDEX.md:19,46,48,97` | 없음 | 2. 압축 유실됨 | 문단 첫머리 규칙은 접속어를 빼라는 것(`sentences.internal.md:45`)뿐이다. 문단 단위 읽힘을 맡은 층이 없다<br>**배치:** 공통 코어 |
| RF-14 | 한 문단에 두 생각이 섞이거나 한 문장에 여러 단계가 겹치지 않는가. 반대로 잘게 쪼개 기록 양식처럼 끊기지 않는가 | `lenses/reader-flow/INDEX.md:93,98,150` | 없음 | 2. 압축 유실됨 | `edit.internal.md:100`은 문장을 짧게 끊는 것만 막는다. 문단이 뭉치거나 부서지는 문제는 양쪽 다 빠졌다<br>**배치:** 공통 코어 |
| RF-15 | 같은 밀도의 설명이 길게 이어지는 곳을 찾는가 | `lenses/reader-flow/INDEX.md:99,158` | `edit.internal.md:96`<br>`blog-first-reader.internal.md:30` | 1. 현행 유지됨 | 찾는 기준은 남았다. 찾은 뒤의 처방은 다음 행에서 다룬다<br>**배치:** 공통 코어 |
| RF-16 | 긴 설명 안에 위치와 기준을 되찾을 작은 손잡이(소제목, 짧은 목록, 캡션, 콜아웃)가 있는가 | `lenses/reader-flow/INDEX.md:51,100,159,171`<br>`reference-use/INDEX.technical-blog-page-cadence.md:13,17`<br>`reference-use/INDEX.md:20,33`<br>`lenses/supporting-materials/INDEX.md:83,90` | `edit.internal.md:96` (처방이 바뀜) | 2. 압축 유실됨 | 처방이 "보여 줄 것이 있는지 본다. 없으면 줄인다"가 됐다. 줄이면 안 되는 설명을 읽히게 나눌 방법이 사라졌고, 콜아웃은 깨지는 도식의 대용으로만 나온다(`visuals.md:18`)<br>**배치:** 공통 코어 |
| RF-17 | 본문 cadence: 여러 절이 "처음에는 → 하지만 → 그래서 → 중요한 것은"으로 닫히면 단락의 역할을 바꾸는가 | `lenses/reader-flow/INDEX.md:20,49,122,125-128,131,135-137,141`<br>`lenses/edit-patterns.md:85`<br>`reference-use/INDEX.technical-blog-page-cadence.md:18,43,49,50,54` | `design.internal.md:45-52`<br>`edit.internal.md:94`<br>`sentences.internal.md:32,45` | 1. 현행 유지됨 | 역할 일곱 가지가 여섯 가지로 정리됐고, 두세 절의 역할을 실제로 바꾸라는 처방도 남았다<br>**배치:** 공통 코어 |
| RF-18 | 판단을 보여 주는 일을 산문의 마지막 문장이 혼자 맡지 않는가. 표·캡션·전후 비교가 나눠 맡는가 | `lenses/reader-flow/INDEX.md:138,139`<br>`reference-use/INDEX.technical-blog-page-cadence.md:19,51,52`<br>`lenses/supporting-materials/INDEX.md:27,28,78,102` | `edit.internal.md:107` (일부) | 2. 압축 유실됨 | 표가 보여 준 것을 다시 읽어 주는 문장을 지우는 규칙만 있다. 같은 어미가 반복되는 까닭이 보여 줄 자료가 없어서일 수 있다는 진단이 빠졌다<br>**배치:** 유형·자료 카트리지 |
| RF-19 | 판정문 착지 강도: 앞 문단이 그 결론까지 독자를 데려왔는가. 아니면 완충 문장이나 장면을 두거나, 본문에서 낮춰 말하고 뒤에서 회수하는가 | `lenses/reader-flow/INDEX.md:101,109,113,115,116`<br>`lenses/edit-patterns.md:82` | `sentences.internal.md:18-21` (절반) | 2. 압축 유실됨 | 증상과 "무엇을 했는지로 바꾼다"는 남았지만 완충과 낮춰 말하기는 빠졌다. 좋은 판정문도 지우는 쪽으로만 고치게 된다. 저자는 "문제였습니다", "법이었습니다" 정도는 괜찮고 갑자기 나오는 표어가 문제라고 했다<br>**배치:** 공통 코어 |
| RF-20 | 무거운 판정 어미가 이어지지 않는가 | `lenses/reader-flow/INDEX.md:114` | `sentences.internal.md:41` | 1. 현행 유지됨 | 같은 어미가 모이는 까닭까지 설명한다. 다만 블라인드 시험에서 이 항목만 부분 놓침이었다<br>**배치:** 공통 코어 |
| RF-21 | 전환 문장이 반복돼 체크리스트처럼 보이지 않는가 | `lenses/reader-flow/INDEX.md:102` | `sentences.internal.md:45` | 1. 현행 유지됨 | 빼도 이어지면 뺀다는 간단한 시험이 생겼다<br>**배치:** 공통 코어 |
| RF-22 | 정의와 기준은 단정하게, 경험과 오해는 더 자연스럽게 말하는가 | `lenses/reader-flow/INDEX.md:103` | 없음 | 2. 압축 유실됨 | 문장 세기를 내용에 따라 나누는 기준이 없다. 군더더기 표는 확인한 것이면 모두 단정하라고 하므로 글 전체가 한 세기로 고르게 된다<br>**배치:** 페르소나 거울 |
| RF-23 | 어미를 고치기 전에 구조와 자료를 먼저 보고, 고칠 때는 그 자리만 고치는가 | `lenses/reader-flow/INDEX.md:105`<br>`writing-stages/INDEX.md:67` | `edit.internal.md:12,93,115` | 1. 현행 유지됨 | 층의 순서가 이 규칙을 대신한다<br>**배치:** 공통 코어 |
| RF-24 | 견줄 항목이 셋 이상이면 표나 목록을 검토하는가 | `lenses/reader-flow/INDEX.md:147` | `edit.internal.md:95`<br>`visuals.md:8` | 1. 현행 유지됨 | 하나는 장면으로 풀고 나머지를 표로 옮기라는 처방이 더해졌다<br>**배치:** 유형·자료 카트리지 |
| RF-25 | artifact gap: 핵심 판단이 trace·로그·화면·config·프롬프트·코드 구조에 기대는데 독자가 볼 것이 있는가. 편집하며 그 자료가 빠지지 않았는가 | `lenses/reader-flow/INDEX.md:24,35,52,145,151,172`<br>`lenses/supporting-materials/INDEX.md:25,26,29,101`<br>`output-contracts.md:41,91`<br>`article-types/INDEX.md:20,48,133`<br>`writing-stages/INDEX.md:47,66` | `design.internal.md:55`<br>`edit.internal.md:97` (범위가 좁음) | 2. 압축 유실됨 | 설계에서는 정하게 하지만, 편집에서는 "좋아졌다", "달라졌다"는 말이 있을 때만 걸린다. 그런 말 없이 산문으로만 설명한 글은 지나간다. 질감 대조도 말과 장면만 보고 자료가 빠진 것은 보지 않는다<br>**배치:** 공통 코어 |
| RF-26 | 고치기 전에 중심, 지킬 문장, 막힌 층을 먼저 정하는가 | `lenses/reader-flow/INDEX.md:30-32,34`<br>`lenses/supporting-materials/INDEX.md:14` | `edit.internal.md:7-10,29-31`<br>`voice.md:27` | 1. 현행 유지됨 | 층 표와 설계 없는 글의 세 줄이 맡는다<br>**배치:** 공통 코어 |
| RF-27 | 가독성을 이유로 모든 문장을 짧게 하거나 문체를 통째로 바꾸지 않는가 | `lenses/reader-flow/INDEX.md:37,165,166` | `edit.internal.md:100,115` | 1. 현행 유지됨 | 한 층에서 정한 것만 건드린다는 규칙이 함께 막는다<br>**배치:** 공통 코어 |
| RF-28 | `Page Cadence Map`, `Body Cadence Map`, `Heading hierarchy pass`, `Body cadence diagnosis` 같은 진단 산출물 | `lenses/reader-flow/INDEX.md:161`<br>`reference-use/INDEX.technical-blog-page-cadence.md:23,28,29,31,33,37,41,42,45`<br>`output-contracts.md:30,34,65` | 없음 | 3. 과잉 형식 | 진단표를 채우고 원고는 그대로 두는 실패의 자리였다. 현행은 문단마다 하는 일을 한 단어로 적는 것으로 같은 효과를 낸다 |
| RF-29 | 자료를 넣었다는 이유로 글감과 판단 변화 점검을 건너뛰지 않는가 | `lenses/reader-flow/INDEX.md:173`<br>`reference-use/INDEX.technical-blog-page-cadence.md:61`<br>`output-contracts.md:90` | `edit.internal.md:12,133` | 1. 현행 유지됨 | 내용 층이 앞에, 질감 층이 뒤에 따로 있다<br>**배치:** 공통 코어 |

### 자료 장치 렌즈

주 원문: `lenses/supporting-materials/INDEX.md`. 현행 유지됨 12건 · 압축 유실됨 2건 · 과잉 형식 1건

| ID | 구 판별 항목 | 구 원문 출처 | 현행 대응 위치 | 분류 | 근거와 배치 제안 |
| --- | --- | --- | --- | --- | --- |
| SM-01 | 자료가 장식이 아니라 독자의 판단을 돕는가 | `lenses/supporting-materials/INDEX.md:7,13,15,89,100`<br>`lenses/edit-patterns.md:90`<br>`article-types/INDEX.md:97` | `visuals.md:3` | 1. 현행 유지됨 | 꾸미려고 넣지 않는다는 말로 남았다<br>**배치:** 유형·자료 카트리지 |
| SM-02 | 자료나 다듬기가 장면, 실패, 판단 변화를 지워 글을 평평하게 하지 않았는가 | `lenses/supporting-materials/INDEX.md:19,106`<br>`writing-stages/INDEX.md:65`<br>`article-types/INDEX.md:162`<br>`lenses/edit-patterns.md:94` | `texture-check.internal.md:14,30,31,37`<br>`edit.internal.md:108` | 1. 현행 유지됨 | 새 세션이 인터뷰 원문부터 견주므로 구 기준보다 강하다<br>**배치:** 공통 코어 |
| SM-03 | 휴대폰과 발행 화면에서 깨질 만큼 넓거나 복잡하지 않은가 | `lenses/supporting-materials/INDEX.md:18` | `visuals.md:29` (도식만) | 2. 압축 유실됨 | 이미지 도식만 휴대폰 폭에서 보게 한다. 넓은 표와 긴 코드는 빠졌다<br>**배치:** 유형·자료 카트리지 |
| SM-04 | 넣을지보다 독자가 무엇을 보고 판단하는지부터 묻는가 | `lenses/supporting-materials/INDEX.md:23`<br>`output-contracts.md:47` | `visuals.md:5` | 1. 현행 유지됨 | 형식 고르기 표의 첫 칸이 "독자가 봐야 하는 것"이다<br>**배치:** 유형·자료 카트리지 |
| SM-05 | 화면으로 봐야 하는 재료를 표나 글로 줄이지 않는가 | `lenses/supporting-materials/INDEX.md:35,39,40,42,103`<br>`reference-use/INDEX.technical-blog-page-cadence.md:14`<br>`reference-use/INDEX.md:22,32` | `visuals.md:7` | 1. 현행 유지됨 | "스크린샷. 표로 줄이지 않는다"로 짧고 강하게 남았다<br>**배치:** 유형·자료 카트리지 |
| SM-06 | Visual Candidate의 갈래: 글 전체가 표와 텍스트뿐인지 보고, 공개 여부가 불확실하거나 화면이 맞지 않으면 그 까닭을 남기는가 | `lenses/supporting-materials/INDEX.md:41,46,50,51`<br>`output-contracts.md:43,49,50` | `visuals.md:7,33` (절반) | 2. 압축 유실됨 | 캡처가 필요한 경우만 남았다. 화면을 쓰지 않기로 한 판단을 남길 곳이 없어, 검토하지 않은 것과 검토하고 뺀 것을 구별할 수 없다<br>**배치:** 유형·자료 카트리지 |
| SM-07 | 바로 넣지 못한 자료를 원고의 그 자리에 적어 두는가 | `lenses/supporting-materials/INDEX.md:48,49,94,104`<br>`output-contracts.md:33,48,52,69` | `visuals.md:33`<br>`draft.internal.md:36` | 1. 현행 유지됨 | 어떤 화면을 어떤 상태로 찍고 무엇을 가릴지까지 적는다<br>**배치:** 유형·자료 카트리지 |
| SM-08 | 아홉 필드짜리 `supporting-material candidate` 슬롯 | `output-contracts.md:71-83` | 없음 | 3. 과잉 형식 | 한 줄 주석이 같은 일을 한다. 필요하면 "무엇을 판단하게 할 자료인가" 한 마디만 더 적으면 된다 |
| SM-09 | 자료 앞에서 무엇을 볼지 열고 뒤에서 판단을 짧게 받는가 | `lenses/supporting-materials/INDEX.md:55,57-59,71,73-76,105`<br>`reference-use/INDEX.technical-blog-page-cadence.md:15`<br>`reference-use/INDEX.md:21,31` | `visuals.md:22` | 1. 현행 유지됨 | 한두 문장이라는 길이까지 정했다<br>**배치:** 유형·자료 카트리지 |
| SM-10 | 캡션을 강조문이 아니라 `Caption:`이나 `그림 N.`으로 쓰는가 | `lenses/supporting-materials/INDEX.md:61`<br>`lenses/edit-patterns.md:91` | `visuals.md:26` | 1. 현행 유지됨 | 사이트 Markdown 계약과 맞는다<br>**배치:** 유형·자료 카트리지 |
| SM-11 | 캡션은 무엇인지만 적고 해석은 본문에, 꼭 필요한 내용은 alt에 두는가 | `lenses/supporting-materials/INDEX.md:63` | `visuals.md:26` | 1. 현행 유지됨 | 그대로 남았다<br>**배치:** 유형·자료 카트리지 |
| SM-12 | 축이 바로 안 보이는 표에 `표:` 설명을 붙이는가 | `lenses/supporting-materials/INDEX.md:65` | `visuals.md:27` | 1. 현행 유지됨 | 자명한 표에는 강제하지 않는 조건도 남았다<br>**배치:** 유형·자료 카트리지 |
| SM-13 | 직접 만든 도식의 칸, 여백, 화살표가 가지런한가 | `lenses/supporting-materials/INDEX.md:67`<br>`lenses/edit-patterns.md:92` | `visuals.md:29` | 1. 현행 유지됨 | 그대로 남았다<br>**배치:** 유형·자료 카트리지 |
| SM-14 | 코드 3종: 언어, 공개할 수 있는 파일 이름, 첫 줄 역할 주석이 있는가 | `lenses/supporting-materials/INDEX.md:69`<br>`lenses/edit-patterns.md:88` | `visuals.md:28` | 1. 현행 유지됨 | 세 가지가 모두 남았다. 해명문 금지는 따로 `NEG-05`에서 다룬다<br>**배치:** 유형·자료 카트리지 |
| SM-15 | 무엇을 보일지에 따라 표·번호 목록·코드·도식·그래프·스크린샷을 고르는가 | `lenses/supporting-materials/INDEX.md:82,84-88`<br>`article-types/INDEX.md:91` | `visuals.md:7-12` | 1. 현행 유지됨 | 독자가 봐야 하는 것에서 형식으로 가는 표가 됐다<br>**배치:** 유형·자료 카트리지 |

### 목소리 렌즈

주 원문: `lenses/voice.md`. 현행 유지됨 7건 · 압축 유실됨 4건 · 과잉 형식 2건

| ID | 구 판별 항목 | 구 원문 출처 | 현행 대응 위치 | 분류 | 근거와 배치 제안 |
| --- | --- | --- | --- | --- | --- |
| VO-01 | 한 페르소나를 모든 글에 씌우지 않고 유형에 맞는 말투를 고르는가 | `lenses/voice.md:9,11,15,134,135`<br>`article-types/INDEX.md:7,9` | `voice.md:9,10`<br>`common/blog.md:23` | 1. 현행 유지됨 | 유형별 표가 맡는다<br>**배치:** 페르소나 거울 |
| VO-02 | 담백함을 압축으로 만들지 않는가 | `lenses/voice.md:24,137`<br>`lenses/edit-patterns.md:15,20,26`<br>`prepublish-check.md:39` | `draft.internal.md:23` | 1. 현행 유지됨 | 초고에는 분명히 있다. 편집의 감량 목표가 이를 되돌리는 문제는 `NEG-01`에서 다룬다<br>**배치:** 페르소나 거울 |
| VO-03 | 페르소나에 맞추려고 사례를 억지로 끼워 넣지 않는가 | `lenses/voice.md:25` | 없음 | 2. 압축 유실됨 | 전에 페르소나에 맞춰 쓰다 오그라든 글이 나온 뒤 생긴 말이다. 페르소나 거울을 새로 만들면 바로 이 위험이 돌아오므로 평가지 머리에 둬야 한다<br>**배치:** 페르소나 거울 |
| VO-04 | 개인적 장면은 허용하되 요구하지 않는다. 판단이나 이해에 기여하는가로 가른다 | `lenses/voice.md:30,32,33,35,37,112`<br>`lenses/developer/INDEX.md:46,68`<br>`writing-stages/INDEX.md:46`<br>`article-types/INDEX.md:175` | `voice.md:14` (금지 쪽)<br>`texture-check.internal.md:5,48` (일부) | 2. 압축 유실됨 | "허용"과 "요구하지 않음"을 함께 두던 균형이 갈라졌다. `voice.md`에는 섞지 말라는 금지가, 편집 1층에는 저자가 빠졌다는 압력이 따로 있어 어느 쪽으로든 치우칠 수 있다<br>**배치:** 페르소나 거울 |
| VO-05 | 기술 글은 합니다체로 쓴다 | `lenses/voice.md:41,43-46,50`<br>`article-types/INDEX.md:31` | `voice.md:9` | 1. 현행 유지됨 | 그대로 남았다<br>**배치:** 페르소나 거울 |
| VO-06 | 문제·제약·대안·선택·구현·한계가 보이는가 | `lenses/voice.md:51,138,143`<br>`prepublish-check.md:44` | `edit.internal.md:60,61`<br>`design.internal.md:98` | 1. 현행 유지됨 | 묶음으로는 남았다. 제약과 잣대가 뭉개진 것은 DV 표에서 따로 다룬다<br>**배치:** 공통 코어 |
| VO-07 | 사용자 맥락을 보되 "유저의 마음에 닿는" 같은 공감 서사로 해결을 대신하지 않는가 | `lenses/voice.md:52,53,68` | 없음 | 2. 압축 유실됨 | 저자가 감정 과잉을 막는 선으로 직접 고른 기준이다. 회고 투를 막는 규칙은 자기 관찰만 다루고 사용자에 대한 감정 서사는 다루지 않는다<br>**배치:** 페르소나 거울 |
| VO-08 | 기술 결정에 감정을 덧칠하거나 자기 변화를 지켜보는 문장으로 쓰지 않는가 | `lenses/voice.md:54`<br>`lenses/edit-patterns.md:23` | `voice.md:14`<br>`edit.internal.md:54` | 1. 현행 유지됨 | 분명히 남았다. 너무 넓게 걸리는 문제는 `NEG-02`에서 다룬다<br>**배치:** 페르소나 거울 |
| VO-09 | 도입 비용과 남은 한계를 말하는가 | `lenses/voice.md:62`<br>`article-types/INDEX.md:49,90` | `interview.internal.md:36,45`<br>`design.internal.md:98` | 1. 현행 유지됨 | 인터뷰와 설계 양쪽에 있다<br>**배치:** 유형·자료 카트리지 |
| VO-10 | 회고는 했다체와 자기 관찰을 쓰고, 코드나 수치 없이도 설 수 있다 | `lenses/voice.md:73,75-78,82-85,96`<br>`article-types/INDEX.md:32,111` | `voice.md:10,14`<br>`edit.internal.md:56` | 1. 현행 유지됨 | 두 곳에서 예외로 둔다<br>**배치:** 유형·자료 카트리지 |
| VO-11 | `뭔가`, `그냥`, `좀`, `솔직히`가 의미를 흐리면 줄이는가 | `lenses/voice.md:98` | 없음 | 2. 압축 유실됨 | 작은 항목이다. 저자의 망설임을 지키는 규칙과 부딪히지 않게 "뜻을 흐릴 때만"이라는 조건을 함께 옮긴다<br>**배치:** 페르소나 거울 |
| VO-12 | PI Lab 글을 시리즈 틀로 다루지 말라는 방어 문구 | `lenses/voice.md:102,104-106,125-128`<br>`article-types/INDEX.md:143,145,146,173`<br>`lenses/edit-patterns.md:100` | `common/blog.md:23` (일반 원칙) | 3. 과잉 형식 | 막으려던 시리즈 메모가 이미 없다. 이름을 다시 적으면 오히려 그 틀을 떠올리게 한다 |
| VO-13 | 같은 내용을 다시 묻는 점검 질문 열 개 | `lenses/voice.md:132,140` | 없음 | 3. 과잉 형식 | 본문 규칙을 질문으로 한 번 더 적은 목록이다. 평가지는 질문만 두고 규칙 본문을 되풀이하지 않는다 |

### 편집 패턴 렌즈

주 원문: `lenses/edit-patterns.md`. 현행 유지됨 9건 · 압축 유실됨 3건 · 과잉 형식 2건

| ID | 구 판별 항목 | 구 원문 출처 | 현행 대응 위치 | 분류 | 근거와 배치 제안 |
| --- | --- | --- | --- | --- | --- |
| EP-01 | 분위기 은유나 관용구로 다음 문단에 넘어가지 않는가 | `lenses/edit-patterns.md:19` | `sentences.internal.md:35-37` | 1. 현행 유지됨 | 보기 문장까지 남았다<br>**배치:** 공통 코어 |
| EP-02 | 앞뒤와 끊긴 단독 문장으로 문단을 닫지 않는가 | `lenses/edit-patterns.md:21` | `sentences.internal.md:18`<br>`edit.internal.md:98` | 1. 현행 유지됨 | 표어와 이어짐 두 규칙이 나눠 맡는다<br>**배치:** 공통 코어 |
| EP-03 | "감각"이나 본인이 쓴 비유는 근거에 붙어 있으면 지킨다 | `lenses/edit-patterns.md:22,105` | `voice.md:31`<br>`sentences.internal.md:76` | 1. 현행 유지됨 | 어디서 온 말인지로 가르는 방법이 더해졌다<br>**배치:** 페르소나 거울 |
| EP-04 | 판단이 바뀐 지점을 가리키는 문장은 자동으로 덜지 않는다 | `lenses/edit-patterns.md:30,32`<br>`lenses/voice.md:141` | `voice.md:27,30` | 1. 현행 유지됨 | 지킬 문장에 있다<br>**배치:** 페르소나 거울 |
| EP-05 | 읽는 법·보는 법·다음 질문을 회수하는 마지막 문장, 왜 다르게 보게 됐는지 보여 주는 문장을 지키는가 | `lenses/edit-patterns.md:33,34,36` | 없음 | 2. 압축 유실됨 | 지킬 문장 네 가지에 들지 않는다. 이런 문장은 "다듬어진 교훈"(`sentences.internal.md:49`)이나 회고 투(`edit.internal.md:54`)로 걸리기 쉬워 보호가 가장 필요하다. 실제로 마지막 문장의 "감각"이 깎인 기록이 있다<br>**배치:** 페르소나 거울 |
| EP-06 | 대비를 살리려고 이전 경험이나 배운 범위를 줄이지 않는가 | `lenses/edit-patterns.md:42,46,47,50` | `voice.md:15`<br>`edit.internal.md:65` | 1. 현행 유지됨 | 보기까지 남았다<br>**배치:** 페르소나 거울 |
| EP-07 | 저자를 제3자처럼 세지 않는가 | `lenses/edit-patterns.md:48` | `voice.md:21` | 1. 현행 유지됨 | 그대로 남았다<br>**배치:** 페르소나 거울 |
| EP-08 | "내가 무엇을 했다/틀렸다"는 두고 "내가 어떻게 느꼈다/봤다"는 점검하는가 | `lenses/edit-patterns.md:56,60,61,63` | `voice.md:19` | 1. 현행 유지됨 | 뜻이 같다<br>**배치:** 페르소나 거울 |
| EP-09 | 함께 일한 사람의 말을 부드럽게 옮기는가 | `lenses/edit-patterns.md:69,73` | `voice.md:20` | 1. 현행 유지됨 | 그대로 남았다<br>**배치:** 페르소나 거울 |
| EP-10 | 도입이 결과를 선언한 뒤 과정으로 되돌아가 흐름이 끊기지 않는가 | `lenses/edit-patterns.md:80`<br>`prepublish-check.md:37` | 없음 | 2. 압축 유실됨 | 현행 본문에서 찾을 수 없다. 뼈대 후보인 실패 역추적형은 일부러 거꾸로 가므로, 금지가 아니라 "되돌아가는 것을 독자가 알아차리는가"로 바꿔 되살린다<br>**배치:** 공통 코어 |
| EP-11 | 같은 메타 반성이 두 문단 이상 되풀이되지 않는가 | `lenses/edit-patterns.md:81`<br>`prepublish-check.md:38` | `sentences.internal.md:64` (문장 단위) | 2. 압축 유실됨 | "즉", "다시 말해"로 잇는 문장만 본다. 떨어진 문단에서 같은 깨달음을 되풀이하는 것은 걸리지 않는다. 결말 앵커를 두 번 쓰기 쉬운 지금 더 필요하다<br>**배치:** 공통 코어 |
| EP-12 | 비슷한 실험 섹션의 리듬을 `처음 기대 → 관찰 → 해석 → 남은 기준`으로 맞춘다 | `lenses/edit-patterns.md:87` | `edit.internal.md:94` (반대 방향) | 3. 과잉 형식 | 구 기준 안에서도 산문 엔진 반복 금지와 부딪혔다. 반복 비교는 리듬이 아니라 표로 맞춘다 |
| EP-13 | 교과서 문체와 자료 전재 사이에서 본인 경험의 질감을 지키는가 | `lenses/edit-patterns.md:102-104` | `edit.internal.md:50,52`<br>`public-boundary/INDEX.md:45` | 1. 현행 유지됨 | 겪지 않은 사람도 쓸 수 있는 문단인지 묻는 질문이 더 날카롭다<br>**배치:** 공통 코어 |
| EP-14 | 사례가 세 번 쌓여야 올린다는 등재 조건 | `lenses/edit-patterns.md:7-9` | `sentences.internal.md:82,84` | 3. 과잉 형식 | 형성 자료에서 실제로 지켜졌는지 확인되지 않은 조건이다. 저자가 넣자고 할 때 넣는 방식이 낫다 |

### 글 유형

주 원문: `article-types/INDEX.md`. 현행 유지됨 7건 · 압축 유실됨 5건 · 과잉 형식 2건

| ID | 구 판별 항목 | 구 원문 출처 | 현행 대응 위치 | 분류 | 근거와 배치 제안 |
| --- | --- | --- | --- | --- | --- |
| AT-01 | 중심 질문과 예상·결과의 어긋남이 있는가 | `article-types/INDEX.md:15,17`<br>`writing-stages/INDEX.md:26,27` | `interview.internal.md:31,33`<br>`design.internal.md:71` | 1. 현행 유지됨 | 인터뷰 표와 설계의 하려는 말이 맡는다<br>**배치:** 공통 코어 |
| AT-02 | 유형마다 켤 렌즈를 적은 매핑표 | `article-types/INDEX.md:27,29,30,33` | 없음 | 3. 과잉 형식 | 렌즈가 없어졌으므로 역할도 없다. 카트리지를 고르는 데는 유형 이름만 있으면 된다 |
| AT-03 | 기술 구현: 그 문제가 단순 버그, 구조, 사용자 흐름, 운영 가운데 어디에 가까웠는가 | `article-types/INDEX.md:37,39,41,44` | 없음 | 2. 압축 유실됨 | 문제의 성격을 어떻게 진단했는지가 해법의 크기를 설명한다. 빠지면 작은 버그에 큰 구조를 들인 글로 읽힌다<br>**배치:** 유형·자료 카트리지 |
| AT-04 | 회사 프로젝트: 제약, 개선 전후, 확인할 수 있는 효과가 있는가 | `article-types/INDEX.md:59,61,66,67,69` | `interview.internal.md:46`<br>`edit.internal.md:97` | 1. 현행 유지됨 | 인터뷰의 회사 행이 세 가지를 묻는다<br>**배치:** 유형·자료 카트리지 |
| AT-05 | 회사 프로젝트: 협업은 역할과 결정 기준으로만 남기고, 내부 정보 없이도 독자가 판단할 구조와 예시가 있는가 | `article-types/INDEX.md:68,70` | `public-boundary/INDEX.md:51` (금지 쪽) | 2. 압축 유실됨 | 노출하지 말라는 규칙은 있지만 가린 뒤에도 읽히는지는 묻지 않는다. 일반화로 속이 빈 글을 가려내지 못한다<br>**배치:** 유형·자료 카트리지 |
| AT-06 | 제품·설계: 실제 불편에서 시작하고 설계 후보가 있는가 | `article-types/INDEX.md:80,82,86,88` | `interview.internal.md:47` | 1. 현행 유지됨 | 그대로 묻는다<br>**배치:** 유형·자료 카트리지 |
| AT-07 | 제품·설계: 설계를 압박한 것(상태, 책임, 데이터 흐름, 동기화, 권한)과, 고른 구조가 사용자나 운영에 가능하게 한 것이 보이는가 | `article-types/INDEX.md:87,89,95,96`<br>`lenses/voice.md:61`<br>`prepublish-check.md:46` | `common/blog.md:18` (뜻만) | 2. 압축 유실됨 | 불편과 후보 사이의 압력, 선택 뒤 사용자에게 돌아간 결과가 빠졌다. 구조 설명은 있는데 사용자가 왜 영향을 받는지 없는 글을 걸러 내지 못한다<br>**배치:** 유형·자료 카트리지 |
| AT-08 | 회고: 되풀이된 질문, 변화를 만든 장면, 그때와 지금의 차이가 있는가 | `article-types/INDEX.md:101,103,107-109` | `interview.internal.md:35,49` | 1. 현행 유지됨 | 인터뷰의 회고 행이 맡는다<br>**배치:** 유형·자료 카트리지 |
| AT-09 | 회고: 변화가 선언뿐이거나, 사실 범위 없이 분위기만 있거나, 행동 없는 다짐으로 닫히지 않는가 | `article-types/INDEX.md:110,115-117`<br>`lenses/voice.md:89-92,97,139`<br>`prepublish-check.md:47` | 없음(면제만) | 2. 압축 유실됨 | 현행은 회고에서 회고 투 규칙을 면제할 뿐 대신 볼 것을 주지 않는다. 구 기준은 자기 관찰을 허용하면서 과장과 근거 없는 전환을 막았다. 지금은 회고 글을 가릴 기준이 비어 있다<br>**배치:** 유형·자료 카트리지 |
| AT-10 | 학습·실험: 처음 예상, 실험 조건, 측정값, 어긋난 지점을 재료로 갖췄는가 | `article-types/INDEX.md:121,123,127-130`<br>`prepublish-check.md:48` | `interview.internal.md:48`<br>`edit.internal.md:63` | 1. 현행 유지됨 | 인터뷰와 숫자 규칙이 맡는다<br>**배치:** 유형·자료 카트리지 |
| AT-11 | 학습·실험: 원고에서 가설, 조건, 측정, 오독, 재해석이 서로 구별되어 읽히는가. 실험 기록만 있고 무엇을 잘못 봤는지 빠지지 않았는가 | `article-types/INDEX.md:138`<br>`lenses/voice.md:34,111,116,118,119,121` | `interview.internal.md:48` (재료만) | 2. 압축 유실됨 | 재료를 모을 때만 묻고 원고에서는 확인하지 않는다. 결과와 해석이 한 문장에 섞여도 어느 층에도 걸리지 않는다<br>**배치:** 유형·자료 카트리지 |
| AT-12 | AI와 일하는 방식의 글을 어느 유형으로 볼지 (구 기준에서 열린 판단) | `article-types/_background/context.md:34` | `interview.internal.md:50`<br>`voice.md:9` | 1. 현행 유지됨 | 현행이 여섯째 유형으로 채웠다. 다만 재료 질문만 있고 원고 판별은 없어 다른 유형과 함께 카트리지가 필요하다<br>**배치:** 유형·자료 카트리지 |
| AT-13 | 유형을 틀로 쓰지 않고, 회고에 기술 글의 증명을 요구하지 않으며, 주된 질문 하나를 정하는가 | `article-types/INDEX.md:23,171,172,174` | `interview.internal.md:104`<br>`edit.internal.md:56`<br>`design.internal.md:17` | 1. 현행 유지됨 | 한 문장이 안 나오면 글을 나누라는 규칙이 생겼다<br>**배치:** 유형·자료 카트리지 |
| AT-14 | 유형 문서 안의 Material·Shaping·Texture·Prepublish 재서술 | `article-types/INDEX.md:148,150,152,157,161,164,166,167` | 없음 | 3. 과잉 형식 | 렌즈와 유형마다 단계를 다시 나눈 것이 한 단계의 기준을 흩어 놓은 원인이었다 |

### 글쓰기 단계

주 원문: `writing-stages/INDEX.md`. 현행 유지됨 5건 · 압축 유실됨 1건 · 과잉 형식 3건

| ID | 구 판별 항목 | 구 원문 출처 | 현행 대응 위치 | 분류 | 근거와 배치 제안 |
| --- | --- | --- | --- | --- | --- |
| WS-01 | 모든 단계를 돌지 않고 지금 원고에 필요한 곳에서 시작하는가 | `writing-stages/INDEX.md:13,94,96-100,102`<br>`output-contracts.md:15,17,19` | `SKILL.md:45-57,74` | 1. 현행 유지됨 | 요청별 시작점 표가 맡는다<br>**배치:** `blog-write` 핀셋 교정 |
| WS-02 | 재료를 모을 때는 비판하거나 고치지 않는가 | `writing-stages/INDEX.md:19,21` | `interview.internal.md:3,21` | 1. 현행 유지됨 | 본문도 구조도 정하지 않는다고 못 박았다<br>**배치:** `blog-write` 핀셋 교정 |
| WS-03 | `material to surface`, `buried scene` 같은 영문 출력 라벨 | `writing-stages/INDEX.md:33` | 없음 | 3. 과잉 형식 | 장면 카드와 저자 원문이 같은 일을 더 구체적으로 한다 |
| WS-04 | 절의 순서가 찾은 순서가 아니라 독자가 이해하는 순서인가 | `writing-stages/INDEX.md:49` | `design.internal.md:53` | 1. 현행 유지됨 | 같은 문장으로 남았다<br>**배치:** 공통 코어 |
| WS-05 | 문제·제약·선택이 필요한 만큼 보이고, 질감은 말투만이 아니라 발견까지 보는가 | `writing-stages/INDEX.md:39,45,58` | `design.internal.md:98`<br>`texture-check.internal.md:5` | 1. 현행 유지됨 | 설계 확인과 질감 대조가 나눠 맡는다<br>**배치:** 공통 코어 |
| WS-06 | 이 문장을 없애면 글의 발견이나 판단 변화가 약해지는가 | `writing-stages/INDEX.md:62` | `edit.internal.md:108` (목록만) | 2. 압축 유실됨 | 깎지 말 것의 목록은 있지만, 문장마다 대는 질문은 없다. 감량을 비율이 아니라 문장의 쓸모로 정하게 하는 가장 짧은 도구였다<br>**배치:** `blog-write` 핀셋 교정 |
| WS-07 | 편집 의견과 질감이 부딪힐 때 적는 `Conflict` 세 줄 양식 | `writing-stages/INDEX.md:69,72-75` | `edit.internal.md:127,135` | 3. 과잉 형식 | 중요 대목의 세 버전과, 받아들이지 않은 지적의 이유를 남기는 규칙이 같은 일을 한다 |
| WS-08 | 발행 직전에만 엄격해지고 앞 단계의 창작을 막지 않는가 | `writing-stages/INDEX.md:80,82` | `publish.md:3`<br>`draft.internal.md:3` | 1. 현행 유지됨 | 발행에서는 다시 다듬지 않는다고 했다<br>**배치:** `blog-write` 핀셋 교정 |
| WS-09 | 회차 운용과 agent·렌즈·계약의 경계 설명 | `writing-stages/INDEX.md:104,106,110-113`<br>`output-contracts.md:93` | `SKILL.md:32-43` | 3. 과잉 형식 | 회차 구조는 2026-12-29 결정으로 없앴다 |

### 산출물 계약

주 원문: `output-contracts.md`. 현행 유지됨 4건 · 과잉 형식 1건

| ID | 구 판별 항목 | 구 원문 출처 | 현행 대응 위치 | 분류 | 근거와 배치 제안 |
| --- | --- | --- | --- | --- | --- |
| OC-01 | 검토가 추상 조언으로 끝나지 않고 가장 큰 막힘 1~3개와 옮길 수 있는 수정안을 주는가 | `output-contracts.md:9,16,22,35,37,89` | `SKILL.md:56` | 1. 현행 유지됨 | "가장 큰 문제를 세 개까지, 위치와 고친 예를 붙여"로 남았다. 평가지의 보고 형식도 이 한 줄이면 충분하다<br>**배치:** 공통 코어 |
| OC-02 | 모자란 재료를 그럴듯하게 채우지 않고 표시하는가 | `output-contracts.md:24` | `draft.internal.md:30-36`<br>`interview.internal.md:23` | 1. 현행 유지됨 | 질문과 자료 주석으로 남긴다<br>**배치:** `blog-write` 핀셋 교정 |
| OC-03 | 다듬기만 할 때 뜻을 바꾸지 않고 지킨 문장을 알리는가 | `output-contracts.md:18` | `edit.internal.md:37` | 1. 현행 유지됨 | 바꾼 문장과 그대로 둔 문장을 보인다<br>**배치:** `blog-write` 핀셋 교정 |
| OC-04 | 발동한 렌즈마다 원고 수정을 최소 하나 남긴다는 개수 요구 | `output-contracts.md:28,32` | 없음 | 3. 과잉 형식 | 개수를 채우려고 고치게 된다. 첫 독자와 질감 대조는 문제가 없으면 없다고 적게 해 이 압력을 없앴다 |
| OC-05 | 발행 검사 통과를 좋은 글이라는 뜻으로 읽지 않는가 | `output-contracts.md:20`<br>`prepublish-check.md:52-56` | `publish.md:9`<br>`SKILL.md:97` | 1. 현행 유지됨 | 네 가지 상태를 나눠 더 분명해졌다<br>**배치:** `blog-write` 핀셋 교정 |

### 발행 전 확인

주 원문: `prepublish-check.md`. 현행 유지됨 6건 · 압축 유실됨 1건

| ID | 구 판별 항목 | 구 원문 출처 | 현행 대응 위치 | 분류 | 근거와 배치 제안 |
| --- | --- | --- | --- | --- | --- |
| PP-01 | 파일 이름, 날짜, 공통 필드가 맞는가 | `prepublish-check.md:9-12,18-20`<br>`writing-stages/INDEX.md:88` | `publish.md:35,36` | 1. 현행 유지됨 | 검사 스크립트도 함께 본다<br>**배치:** `blog-write` 핀셋 교정 |
| PP-02 | 글에 맞는 `project`·`company`/`service`·`category` 필드가 있고 임시 상태값이나 내부 태그가 남지 않았는가 | `prepublish-check.md:21,22` | `publish.md:35,37` (일부) | 2. 압축 유실됨 | 공통 필드와 주석만 확인한다. 작은 항목이고 글 품질이 아니라 발행 확인의 일이다<br>**배치:** `blog-write` 핀셋 교정 |
| PP-03 | 편집용 주석이 발행 원고에 남지 않았는가 | `prepublish-check.md:13,31`<br>`output-contracts.md:85`<br>`writing-stages/INDEX.md:90`<br>`lenses/supporting-materials/INDEX.md:96` | `publish.md:37` | 1. 현행 유지됨 | 옛 표시까지 함께 찾는다<br>**배치:** `blog-write` 핀셋 교정 |
| PP-04 | 발행 여부, 날짜, 최종 톤을 저자가 정하는가 | `prepublish-check.md:14` | `SKILL.md:67`<br>`common/blog.md:38` | 1. 현행 유지됨 | 그대로 남았다<br>**배치:** `blog-write` 핀셋 교정 |
| PP-05 | 내부 경로, 비공개 코드, 회사 사정, 면접 평가, 개인 메모, AI 흔적이 드러나지 않는가 | `prepublish-check.md:26-30,45`<br>`lenses/voice.md:17-19,55`<br>`lenses/supporting-materials/INDEX.md:17,107`<br>`writing-stages/INDEX.md:86,89`<br>`lenses/portfolio-signal/INDEX.md:124`<br>`article-types/INDEX.md:65,74,75` | `publish.md:26-31`<br>`blog-evidence-checker.internal.md:13`<br>`public-boundary/INDEX.md:9-13` | 1. 현행 유지됨 | 발행 기준, 사실 대조, 공개 경계 세 곳이 맡는다<br>**배치:** `blog-write` 핀셋 교정 |
| PP-06 | 수치, 용어, 시점, 사람이 원천과 맞는가 | `prepublish-check.md:40`<br>`lenses/voice.md:20`<br>`writing-stages/INDEX.md:87` | `blog-evidence-checker.internal.md:7-12`<br>`publish.md:16` | 1. 현행 유지됨 | 새 세션이 원천에서 다시 확인하고, 뒤늦은 해석까지 본다<br>**배치:** `blog-write` 핀셋 교정 |
| PP-07 | 글 유형이 분명한가 | `prepublish-check.md:35` | `design.internal.md:73`<br>`voice.md:7` | 1. 현행 유지됨 | 설계에 유형 칸이 있다<br>**배치:** 유형·자료 카트리지 |

### 레퍼런스 사용

주 원문: `reference-use/INDEX.md`. 현행 유지됨 1건 · 과잉 형식 1건

| ID | 구 판별 항목 | 구 원문 출처 | 현행 대응 위치 | 분류 | 근거와 배치 제안 |
| --- | --- | --- | --- | --- | --- |
| RU-01 | 참고 글의 모양이 아니라 효과를 옮기는가. 글 이름을 지워도 뜻이 남는가 | `reference-use/INDEX.md:9,11,26,37-40,56,58-61,65,67,68`<br>`reference-use/INDEX.technical-blog-page-cadence.md:7,58-60`<br>`output-contracts.md:56,58,60-63,92`<br>`lenses/reader-flow/INDEX.md:33,118` | `design.internal.md:106` | 1. 현행 유지됨 | 네 단계와 하드코딩 시험이 한 문단으로 남았다. 압축이 잘된 대표 사례다<br>**배치:** `blog-write` 핀셋 교정 |
| RU-02 | Observe → Abstract → Adapt → Guard 절차와 글 종류별 예시 | `reference-use/INDEX.md:15,44,48-50,52,70` | 없음 | 3. 과잉 형식 | 뜻은 앞 행의 한 문단으로 충분하다 |

### 구 README와 2026-05-01 감사

주 원문: `README.md`. 현행 유지됨 3건 · 압축 유실됨 2건 · 과잉 형식 1건

| ID | 구 판별 항목 | 구 원문 출처 | 현행 대응 위치 | 분류 | 근거와 배치 제안 |
| --- | --- | --- | --- | --- | --- |
| RM-01 | 반드시 지킬 것과 비춰 볼 것을 가른다. 비춰 볼 것은 글을 끼우는 틀이 아니라 거울이다 | `README.md:49,50` | `sentences.internal.md:9` (목록 하나만) | 2. 압축 유실됨 | AI 티 목록에만 "금지 목록이 아니다"가 있다. 참고 기준이 규칙처럼 세게 작동할 때 글이 획일해졌다는 것이 구 기준의 가장 반복된 교훈이다. 평가지가 점수표가 되지 않게 하는 첫 문장이다<br>**배치:** 공통 코어 |
| RM-02 | 구조를 유형마다 다른 축으로 판정한다: 기술은 문제·원인·대안·결정·효과, 회고는 변화의 축과 방향의 정직함, 실험은 설계·측정·오독·재해석 | `2026-05-01-harness-posts-audit.md:199,203-205,190-195` | `interview.internal.md:45-50` (재료만)<br>`edit.internal.md:56` (회고 예외) | 2. 압축 유실됨 | 유형별 차이가 인터뷰 질문에만 남았다. 편집과 검토의 질문은 모든 유형에 같다. 인터뷰를 거치지 않고 고치거나 검토하는 글에는 유형 기준이 하나도 닿지 않는다<br>**배치:** 유형·자료 카트리지 |
| RM-03 | 상황별 읽을 문서 표, 렌즈 색인, "렌즈는 단계가 아니다" | `README.md:32-45,54,58-63`<br>`lenses/developer/INDEX.md:9`<br>`lenses/reader-flow/INDEX.md:9`<br>`lenses/supporting-materials/INDEX.md:9` | `SKILL.md:20-26`<br>`guidance/INDEX.md:5-9` | 3. 과잉 형식 | 예닐곱 문서에서 절을 골라 읽게 하던 입구다. 단계마다 한 문서를 여는 지금 방식이 낫다 |
| RM-04 | 시리즈 연결을 별도 틀 없이 필요한 만큼만 다루는가 | `README.md:50` | `edit.internal.md:101` | 1. 현행 유지됨 | 다음 글 예고로 억지로 잇지 않는다는 말로 남았다<br>**배치:** 공통 코어 |
| RM-05 | 저자 개인의 기준은 Personal 층을 만들면 옮길 후보다 | `README.md:65` | `common/blog.md:48` | 1. 현행 유지됨 | 그대로 남았다<br>**배치:** 페르소나 거울 |
| RM-06 | 발행 글에 없는 `description`을 요구하지 않는다 | `2026-05-01-harness-posts-audit.md:49-59,65-67` | `publish.md:35` | 1. 현행 유지됨 | 실제 발행 글에 맞춘 필드만 남았다<br>**배치:** `blog-write` 핀셋 교정 |

### 현행이 새로 만든 역효과

구 원문 열에는 지금 규칙과 부딪히는 옛 기준을 적었다. 현행 역효과 11건

| ID | 구 판별 항목 | 구 원문 출처 | 현행 대응 위치 | 분류 | 근거와 배치 제안 |
| --- | --- | --- | --- | --- | --- |
| NEG-01 | **일률 10% 감량.** 1층을 마친 원고보다 10%쯤 줄이고 비율을 보고한다 | `lenses/voice.md:24`<br>`lenses/edit-patterns.md:26`<br>`writing-stages/INDEX.md:62` | `edit.internal.md:105,108,141`<br>`SKILL.md:9` | 4. 현행 역효과 | `draft.internal.md:23`은 저자의 예전 글이 더 길고 사정을 말해 준다며 풀어 쓰라고 하는데, 바로 다음 단계가 비율로 줄인다. 덜 것이 없으면 멈추라는 안전장치는 있지만 보고할 숫자가 목표로 작동하기 쉽다. 출처도 저자의 요구가 아니라 Stephen King이 소개한 "2고 = 초고 - 10%" 공식이다. **확신 높음(문서 사이의 모순).** → 비율을 지우고 "이 문장을 없애면 발견이나 판단 변화가 약해지는가"로 바꾼다. 보고도 비율이 아니라 덜어 낸 문장의 종류로 한다<br>**배치:** `blog-write` 핀셋 교정 |
| NEG-02 | **회고 투 금지가 판단 변화까지 덮는다.** 기술·실험·AI 글에서 "내 시선의 변화"가 주어면 시스템·문제로 되돌린다 | `lenses/edit-patterns.md:26,34`<br>`lenses/voice.md:34,110`<br>`lenses/developer/INDEX.md:20` | `voice.md:14`<br>`edit.internal.md:54,56` | 4. 현행 역효과 | 같은 `voice.md`가 생각이 바뀐 순간을 지킬 문장으로 둔다(`voice.md:30`). 구 기준은 실험 글에 기술 회고체를 허용했고, "다시 보게 됐다"도 결과에 붙어 있으면 지켰다. 문면대로 하면 이해→판단의 다리가 끊긴다. 다만 블라인드 시험 2-2에서는 필요한 1인칭과 깨달음을 지켰다. **확신 중간(문면은 모순, 피해는 미확인).** → "그 변화가 가리키는 결과나 다음 행동이 옆에 있으면 둔다"를 조건으로 넣는다<br>**배치:** `blog-write` 핀셋 교정 |
| NEG-03 | **개발 용어를 추상어로 의심한다.** 책임·구조·경계·흐름·기준이 뭉뚱그림 신호이고, 인터뷰에 없는 낯선 표현은 AI가 지어낸 말로 본다 | `lenses/developer/INDEX.md:31,78`<br>`lenses/voice.md:61`<br>`article-types/INDEX.md:87` | `sentences.internal.md:28,77` | 4. 현행 역효과 | 상태·책임·데이터 흐름은 구 developer 렌즈가 지키려던 어휘다. 말투 참고본인 XState 글에도 "흐름"이 9번, "책임"이 4번 나온다. 출처를 저자 말과 AI 말 둘로만 나눠 업계에서 쓰는 말이 갈 곳이 없다. **확신 높음(분류의 빈칸).** → 출처에 "통용되는 개발 용어"를 더하고, 4번은 "가리키는 대상이 옆에 없을 때"로 좁힌다<br>**배치:** `blog-write` 핀셋 교정 |
| NEG-04 | **자료로 글을 끊지 말라.** "글을 끊거나 꾸미려고 넣지 않는다"와 "없으면 줄인다" | `lenses/supporting-materials/INDEX.md:16`<br>`lenses/reader-flow/INDEX.md:159`<br>`reference-use/INDEX.technical-blog-page-cadence.md:17` | `visuals.md:3`<br>`edit.internal.md:96` | 4. 현행 역효과 | 구 기준은 자료가 리듬을 나누는 손잡이가 될 수 있다고 하고 리듬만을 위한 장식만 막았다. "자료는 기본값이 아니다"가 세졌을 때 산문만 남아 저자가 자기 예전 글이 훨씬 풍부하다고 짚은 이력이 있다. 같은 방어가 더 센 말로 돌아왔다. **확신 중간(이력에 근거한 재발 위험).** → "판단에 쓰이는 자료면 쉬어 갈 자리를 겸해도 된다"로 고친다<br>**배치:** `blog-write` 핀셋 교정 |
| NEG-05 | **영구 기준이 임시 파일에만 있다.** 제작 해명문 금지와 근거 있으면 단정하기가 걷어 낼 예정인 `sentences.internal.md`에 기댄다 | `lenses/edit-patterns.md:89`<br>`lenses/supporting-materials/INDEX.md:69`<br>`lenses/voice.md:21` | `visuals.md:28` (해명문 금지 없음)<br>`voice.md:3` (단정 기준 없음)<br>`sentences.internal.md:3,51-53,61` | 4. 현행 역효과 | 해명문 금지가 하네스에서 사라진 것은 아니다. `sentences.internal.md:51`과 `draft.internal.md:26`에 있다. 그러나 코드 예시를 고르며 여는 `visuals.md`에는 없고, 임시 파일을 떼면 저자가 직접 거부한 취향까지 함께 사라진다. `voice.md`는 "선언하지 않는다"만 말해 확인한 사실도 흐리게 만들 수 있다. **확신 높음(위치 확인).** → 두 줄을 `visuals.md`와 `voice.md`로 옮기고, 목록의 `저자` 표시 항목도 옮길지 저자에게 묻는다<br>**배치:** `blog-write` 핀셋 교정 |
| NEG-06 | **횟수 한도.** 부정 뒤 바로잡기는 "한 글에 한두 번", 표어는 "글 전체에서 한 번" | `lenses/reader-flow/INDEX.md:115,116` | `sentences.internal.md:16,21` | 4. 현행 역효과 | 같은 문서 9행은 나온 횟수로 통과를 정하지 않는다고 한다. 한도가 있으면 독자가 이미 도착한 두 번째 판정문도 지우게 된다. **확신 높음(한 문서 안의 모순).** → 횟수를 빼고 "앞 문단이 그 결론까지 데려왔는가"만 남긴다<br>**배치:** `blog-write` 핀셋 교정 |
| NEG-07 | **3층은 AI 티 목록으로만 고친다** | `lenses/reader-flow/INDEX.md:97,98,103` | `edit.internal.md:112` | 4. 현행 역효과 | 목록에는 문단의 첫 문장, 두 생각이 섞인 문단, 세기의 분배가 없다. 2층도 문단의 역할만 본다. 문단 호흡이 어느 층에도 속하지 않아, AI 티를 다 지웠는데 읽기 불편한 글이 나올 수 있다. **확신 높음(소유자 없음).** → 2층에 문단 호흡 질문 하나를 둔다<br>**배치:** `blog-write` 핀셋 교정 |
| NEG-08 | **뼈대 보기 셋이 모두 갈등형이다.** 실패 역추적, 통념 격파, 결정 대조 | `lenses/reader-flow/INDEX.md:131`<br>`article-types/INDEX.md:171`<br>`lenses/voice.md:127` | `design.internal.md:21-23` | 4. 현행 역효과 | 통념 격파형은 "믿었다 → 아니었다"로 가므로 `design.internal.md:52`와 AI 티 1번이 막으려는 전개를 구조에서 만든다. 회고나 제품 글에 맞는 보기는 없다. 다른 접근도 쓸 수 있다는 문장과 허수아비 경고는 있다. **확신 중간(써 본 글이 없음).** → 보기에 사용 흐름이나 시간의 변화를 따라가는 길을 하나 더하고, 통념 격파형에 반복 경고를 붙인다<br>**배치:** `blog-write` 핀셋 교정 |
| NEG-09 | **앵커 원문 고정.** 단어·비유·세기를 그대로 두고, 문단에 안 붙으면 앞뒤 설명을 고친다 | `lenses/edit-patterns.md:103,104`<br>`lenses/reader-flow/INDEX.md:32` | `draft.internal.md:18,19`<br>`texture-check.internal.md:20-24` | 4. 현행 역효과 | 저자의 말을 지키는 힘은 크지만, 말로 한 답을 합니다체 글에 그대로 박아 이음매가 생길 수 있다. 구 기준은 원자료를 블로그 결에 맞게 다시 판단하게 했다. **확신 낮음(새 흐름으로 쓴 글이 없음).** → 지금은 고치지 않는다. 평가지에서 앵커 앞뒤가 이어 읽히는지 보고, 문제가 확인되면 고친다<br>**배치:** 페르소나 거울 |
| NEG-10 | **모든 문단에 저자를 요구한다.** 문단마다 "겪지 않은 개발자도 쓸 수 있는가"를 댄다 | `lenses/voice.md:25,30`<br>`lenses/developer/INDEX.md:46` | `edit.internal.md:43,50,52`<br>`texture-check.internal.md:37` | 4. 현행 역효과 | 질문 자체는 날카롭다. 그러나 문단마다 대면 필요한 설명 문단에도 일화를 넣게 된다. 개념 설명 예외는 있다. "요구하지 않는다"는 구 기준의 반쪽이 빠진 것과 겹친다. **확신 낮음(예외가 작동할 수 있음).** → 문단이 아니라 절 단위로 대게 바꾼다<br>**배치:** `blog-write` 핀셋 교정 |
| NEG-11 | **실험 글과 AI 글에는 말투 본보기가 없다.** 2026년 4~8월 글을 통째로 뺐다 | `lenses/reader-flow/_background/records/2026-05-03-reader-flow-sequencing.md:77` | `voice.md:36,47` | 4. 현행 역효과 | 구현·회사·제품 글의 말투를 실험 글에 옮기게 된다. 구 기록은 PI Lab 첫 글을 저자가 멈추고 판단한 지점이 살아 있는 목소리 기준선으로 들었다. **확신 중간(원고 대조가 필요).** → 원고 Shard 결과를 보고 2026-04-16 글을 부분 본보기로 허용할지 저자에게 묻는다<br>**배치:** 페르소나 거울 |

## 확인하지 못한 것

- **새 흐름으로 끝까지 쓴 글이 아직 없다.** 역효과 가운데 문서끼리의 모순은 확인했지만, 실제 원고가 얼마나 상하는지는 확인하지 못했다. 행마다 확신을 따로 적은 이유다.
- **블라인드 시험의 범위가 좁다.** 2026-12-29 회귀 시험 셋에서 금지 항목 위반은 없었다. `NEG-02`의 우려를 일부 약하게 하는 반증이다. 감량과 앵커는 그 시험의 대상이 아니었다.
- **말투 본보기의 공백은 원고 대조가 필요하다.** `NEG-11`은 규칙만 보고 세운 추정이다.
- **건수는 묶는 방식에 따라 달라진다.** 분류별 비율보다 개별 행의 근거를 우선해 읽는다.
