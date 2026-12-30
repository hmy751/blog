# 에이전틱 엔지니어링 관점 수집 및 글쓰기 개편안 대조

2026-12-29에 조사해 정리한 기록이다. 현재 [개편안](../current/design.md)과 [초안 8개](2026-12-28-initial-proposal/blog-write.md)를 "글쓰기 문서 정리" 차원을 넘어 **에이전틱 시스템 아키텍처** 관점으로 다시 점검하기 위해, 외부 최신 1차 자료와 `dev-reference`의 원리·실측을 함께 모았다.

## 확인 범위와 한계

- **외부 1차 자료:** 2026-12-29 웹 검색 요약으로 제목, 게시일, URL, 핵심 개념을 확인했다. 원문 전문을 직접 열람한 것은 아니므로, 아래 요지는 검색 요약에서 확인된 범위로 한정한다.
- **`dev-reference`:** `src/fundamentals/`, `src/thinking/`, `src/blueprints/`, `src/observations/`, `_threads/005-guidance-split-by-consumer/`의 외부 조사·자체 실측 기록을 직접 읽었다. `dev-reference` 자체에 미확인 2차 인용으로 표시된 항목은 그대로 표시했다.

---

## 1. 수집한 외부 최신 1차 자료

| 출처 | 제목 | 게시일 | 핵심 논지 | URL |
| --- | --- | --- | --- | --- |
| Anthropic Engineering | Effective context engineering for AI agents | 2025-09-29 | 컨텍스트가 쌓이면 성능이 떨어지는 context rot을 막기 위해 Write·Select·Compress·Isolate와 접두사 캐시 친화 배치를 쓴다. | https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents |
| Anthropic Engineering | Demystifying evals for AI agents | 2026-01-09 | 단일 응답과 달리 멀티스텝 에이전트는 transcript와 최종 outcome을 구분해 평가한다. 코드·모델·사람 3종 grader를 조합하고, 능력 평가와 회귀 평가를 나눈다. | https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents |
| Anthropic Engineering | Harness design for long-running application development | 2026-03-24 | Planner-Generator-Evaluator 분리로 자기평가 편향을 줄인다. 긴 작업은 요약 압축보다 구조화된 산출물 기반 **Context Reset**이 낫다. 주관적 취향은 구체적 판별 기준으로 바꾼다. 모델이 강해지면 과잉 중간 절차를 걷어내는 **unhobbling**을 한다. | https://www.anthropic.com/engineering/harness-design-long-running-apps |
| OpenAI | Harness engineering: leveraging Codex in an agent-first world | 2026-02-11 | `AGENTS.md`는 백과사전이 아니라 약 100줄의 목차(Progressive Disclosure)로 둔다. 규칙은 문서가 아니라 **교정 안내를 담은 custom linter**로 강제한다. AI가 기존 저품질 패턴을 복제해 생기는 entropy(AI slop 누적)를 주기적 정리 루프로 막는다. | https://openai.com/index/harness-engineering/ |
| Martin Fowler (Birgitta Böckeler) | Context Engineering for Coding Agents / Harness Engineering for Coding Agent Users | 2026-02 / 2026-04 | `Agent = Model + Harness`. 외부 하네스를 방향(**Guides 사전 유도 / Sensors 사후 감지**)과 방식(**Computational 결정론적 / Inferential 추론적**)의 2×2로 나눈다. 결정론적 센서의 에러 메시지에 교정 지침을 넣어 자가 수정 루프를 만든다. | https://martinfowler.com/articles/exploring-gen-ai/context-engineering-coding-agents.html / https://martinfowler.com/articles/harness-engineering.html |
| Cognition AI (Walden Yan) | Don't Build Multi-Agents (및 2026-04 후속) | 2025-06-12 | 병렬 쓰기 멀티에이전트는 암묵적 결정이 충돌하고 전언 오류(translation error)를 만든다. 쓰기·합성은 단일 스레드로 유지하고, 서브에이전트는 읽기·탐색처럼 격리 가능한 역할로 제한한다. | https://www.cognition.ai/blog/dont-build-multi-agents |
| Simon Willison | Agentic Engineering Patterns | 2026-02-23~ | 감으로 수용하는 vibe coding과 달리, 실행 가능한 검증 루프와 git·서브에이전트·엄격한 컨텍스트 관리를 결합하는 실무 패턴 모음. | https://simonwillison.net/guides/agentic-engineering-patterns/ |
| Shreya Shankar & Hamel Husain | Who Validates the Validators? / Evals for AI Engineers | 2025~2026 | **Criteria Drift:** 사람도 실제 출력물을 보기 전에는 좋은 결과의 기준을 다 모른다. 출력물을 보며 open coding → axial coding으로 오류 분류를 만들고, LLM judge는 이진 분류(Pass/Fail)로 사람 기준과 캘리브레이션한다. 결정론적 체크를 바닥에 두고 그 위에 LLM judge를 얹는다(Swiss Cheese). | https://www.sh-reya.com / https://hamel.dev |

---

## 2. `dev-reference`에서 합류하는 핵심 원리와 실측

- **수명이 다른 세 성분 (`src/fundamentals/README.md`):** 하네스 요소를 ① 내 쪽(목적·좋은 결과 기준·검증된 규격), ② AI의 성질(주지 않은 사정 모름·책임 주체 아님), ③ AI의 현재 약점(판올림으로 변함)으로 나눈다.
- **확인 지점 선택 (`src/fundamentals/verification-and-truth.md`):** 전부를 검사하지 않고 "틀리면 결정이 무너지는가 × AI가 잘 틀리는 종류인가 × 싸게 확인 가능한가"가 겹치는 곳에 집중한다.
- **덧대기 경계 (`src/thinking/concepts/patching.md`):** 사고마다 지시문이나 대리 검사(표면 매칭, 해시 비율 등)를 덧대면 다음 구멍과 정비 비용이 연쇄로 생긴다. "이 값이 틀리면 뒤에서 누가 다시 여는가"를 묻고, 가능한 것은 공식 경계로 교체한다.
- **지침 관할 경계와 열린/닫힌 면 (`src/blueprints/guidance-boundary/`):** 읽는 쪽의 수나 현재 위임 주체로 위치를 정하지 않고, 그 단위를 맡지 않은 쪽이 알아야 할 입출력 계약·금지선만 열어 두고(`*.md`) 실제 수행·검토 세칙은 닫는다(`*.internal.md`).
- **Pull 한계와 과잉 위임 실측 (`src/observations/tooling/guidance-hook-routing-and-pull-limits.md` 및 `_threads/005` 조사):**
  - Vercel(2026-01-27): 스킬만 두면 56% 미호출. 압축 색인을 상시 제공해 결정 지점을 없애자 통과율 53% → 100%.
  - MS-Eval(arXiv:2610.22869): 자율 미위임률(UDR) 52.8%, 반대로 위임을 강제하면 과잉 위임률(ODR) 61.0~93.5%로 성능 하락.
  - Thoughtworks(*The Orchestrator's Tax*, 2026-07-16): 서브에이전트는 부모의 활성 스킬을 자동 상속하지 않으며, 과잉 승인 게이트는 사람이 습관적으로 넘기는 의식(ritual)이 된다.
  - IFScale(arXiv:2507.11538), ETH Zurich(arXiv:2602.11988, 보고 인용), Catastrophic Remembering(arXiv:2608.11095, 보고 인용): 지시 과밀과 불필요 컨텍스트는 정확도를 떨어뜨리고 추론 비용을 20% 이상 늘리며, 방치된 프롬프트는 수명 동안 226% 팽창한다.
- **모델 등급 대 지시문 길이 10칸 A/B 실측 (`src/observations/tooling/subagent-model-vs-brief-ab.md`):** 오류 22개 탐지 실험에서 유의미한 차이를 만든 유일한 변수는 **모델 등급**(상위 모델 14~15개 vs 하위 모델 10개)이었다. 짧은 지시문(2,743자)은 긴 지시문(5,133자)보다 오히려 2~2.5개 낮았다. 짧게 깎는 것 자체가 능사가 아니라 **불필요한 구체성(형식 선입견)**만 빼고 **필요한 구체성(판정 기준)**은 지켜야 한다(`src/thinking/concepts/unneeded-concreteness.md`).
- **경로 격리와 `nested_memory` (`src/observations/tooling/claude-code-isolation-mechanisms.md`):** 하위 에이전트가 하위 폴더 파일을 `Read`할 때 그 경로의 `CLAUDE.md`가 자동 주입될 수 있다.
- **선입견 없는 독립 검토 (`src/thinking/judgment/bias-free-independent-review.md`):** `main`의 요약·가설 대신 사용자 원문과 원자료 접근점을 넘기고, 보고를 축약하지 않는다.
- **진단력과 복합 저울 (`src/thinking/concepts/diagnosticity.md`, `src/thinking/judgment/reweighting-vs-fabrication.md`):** 표면 금지어 건수가 아니라 "그 주장이 거짓인 사람도 이 문단을 그대로 쓸 수 있는가" 같은 진단력 있는 질문으로 판별한다. 사실 안의 무게 이동(꾸밈)과 없는 일 창작(거짓)을 갈라 다룬다.
- **기록·지침 7대 불변 조건 (`src/blueprints/record-and-guidance-system-design.md`):** 검사 통과, 문서 반영, 사람 수락, 완료를 한 상태로 뭉개지 않는다. 실행 장치(스킬·에이전트·훅)를 떼어 내도 규칙 정본은 남아야 한다.

---

## 3. 외부 자료 + `dev-reference`를 합쳐 추린 7대 에이전틱 관점

1. **Guides와 Sensors의 2×2 배치 (단, 대리 검사 덧대기 금지)**
   - 예외가 0개인 불변식은 **결정론적 센서(코드)**로 막고, 실패 메시지에 바로 고칠 안내를 담는다(OpenAI, Böckeler).
   - 문체·논리·AI 티처럼 맥락에 따라 예외가 있는 판단은 표면 단어 카운트 같은 대리 검사로 굳히지 않고(`patching.md`), **진단력 있는 질문**을 쓰는 **추론 센서(Inferential Sensor)**에 둔다(`diagnosticity.md`).
2. **쓰기는 단일 스레드, 읽기·평가는 독립 격리, 긴 경계는 Context Reset**
   - 쓰기·수정을 병렬 멀티에이전트로 쪼개면 결정 충돌과 전언 오류가 생긴다(Cognition).
   - 반대로 평가자는 자기평가 편향을 끊기 위해 격리하되, `main`의 요약 대신 원문과 원자료 접근점을 넘긴다(Anthropic, `bias-free-independent-review.md`).
   - 한 세션이 인터뷰부터 편집 끝까지 계속 이어져 컨텍스트가 탁해지면, 요약 압축 대신 **구조화된 산출물을 남기고 세션을 새로 여는 Context Reset**이 작동해야 한다(Anthropic).
3. **Pull 실패를 전제한 진입 설계와 열린·닫힌 면 분리**
   - "필요할 때 문서를 골라 읽으라"는 Pull 지시는 실제로 절반 가까이 건너뛰어진다(Vercel 56%, MS-Eval 52.8%).
   - 상위 입구는 약 100줄 수준의 명확한 지도와 입출력 계약·금지선(열린 면)만 두고, 단계 안쪽 세칙(닫힌 면)은 그 단계에 들어갈 때 확실히 열리게 설계한다(OpenAI, `guidance-boundary`).
4. **Criteria Drift를 전제한 사람 개입과 의식화(Ritual) 방지**
   - 저자도 초고를 읽어 보기 전까지는 빠진 생각과 어색한 톤을 다 알지 못한다(Shankar & Husain). 사전 스펙 고정보다 "빠른 초고 → 저자 반응 → 기준 갱신" 구조가 현실적이다.
   - 동시에 사람 승인 게이트가 너무 잦으면 기계적 승인 의식으로 무너진다(Thoughtworks). 꼭 필요한 전환점만 고정 게이트로 두고 나머지는 조건부 에스컬레이션으로 줄인다.
5. **수명 분해와 Unhobbling (떼어낼 수 있는 하네스)**
   - 하네스의 모든 규칙이 같은 수명을 갖지 않는다. **내 쪽(블로그의 영구 결·독자·공개 경계)**, **AI의 성질(독립 검토·원천 대조)**, **AI의 현재 약점(AI 티 목록·4단계 분리)**을 구분해야 모델이 발전할 때 과잉 가드레일을 걷어낼 수 있다(Anthropic, `dev-reference/fundamentals`).
6. **줄이는 기준은 "길이"가 아니라 "불필요한 구체성", 판정 품질의 핵심은 "모델 등급"**
   - 지시문을 짧게 줄이는 것만으로 정확도가 오르지 않는다. 형식 선입견만 걷어내고 판정이 갈리는 구체적 기준은 유지하며, 독립 평가자(`first-reader`, `texture-keeper`)에는 상위 모델을 배치한다(`subagent-model-vs-brief-ab.md`, `unneeded-concreteness.md`).
7. **엔트로피(AI slop 누적) 차단과 작은 회귀 검증 세트**
   - 기존 발행 글에 남은 AI 티 문장을 다음 글이 말투 참고본으로 복제하면 슬롭이 누적된다(OpenAI).
   - 지침을 고칠 때마다 "읽기 좋아졌다"로 끝내지 않고, 과거 실패 원고 몇 편을 회귀 검증 세트로 돌려 실제 탐지와 보호 문장 유지를 확인한다(Anthropic `Demystifying evals`, Shankar & Husain).

---

## 4. 현재 개편안(`current/design.md`, `proposal/`) 대조 결과

### 이미 최신 에이전틱 관점과 잘 맞아서 지킬 강점 3가지

1. **쓰기는 단일 스레드(메인), 4개 agent는 report-only 격리:** Cognition(`Don't Build Multi-Agents`)과 Anthropic(`Harness design`)의 합의에 정확히 부합한다. 원고 수정까지 멀티에이전트로 쪼개지 않은 결정은 유지하는 편이 맞다.
2. **Criteria Drift를 구조 안에 수용한 흐름:** "저자가 초고를 먼저 읽는다", "초고 뒤 설계를 다시 연다", "저자가 짚은 문장으로 AI 티 목록을 15개 한도 안에서 갱신한다"는 Shankar & Husain의 오류 분석 루프와 정확히 맞닿아 있다.
3. **불필요한 형식 선입견 제거:** 9칸 진단표, page cadence map, 연속 2회 통과 같은 과잉 절차를 덜어 낸 것은 `unneeded-concreteness.md`와 Anthropic의 `unhobbling` 방향에 맞다.

### 에이전틱 관점으로 다시 손볼 6가지 쟁점

1. **결정론적 센서의 범위가 너무 좁다 (공개 경계 구멍 + 사본/주석 검사):**
   - 현재 `scripts/blog-prepublish-check.mjs`는 `content/posts/`와 `content/drafts/`만 검사한다. 공개 저장소인 이 repo에서 `_threads/` 아래 `source/interview.md`와 `records/`에 로컬 경로·비공개 패턴·미삭제 주석(`<!-- 질문: -->`, `<!-- 자료: -->`)이 들어가도 기계적 방어가 없다.
   - 반면 AI 티 문장 전체를 정규식 강제 검사로 묶는 것은 대리 검사 덧대기 위험(`patching.md`)이 있다. **예외 0개 항목(공개 금지 패턴, 주석 잔존, frontmatter, 링크, 편집 전 사본 존재, 보호 문장 원문 누락 알림)**만 교정 안내가 담긴 결정론적 센서로 올리고, 문체·AI 티 판단은 추론 센서에 남기는 분리가 맞다.
2. **단계 문서 Pull 실패와 `nested_memory` 누출 점검이 빠져 있다:**
   - 개편안은 "단계에 들어갈 때 그 문서 하나만 읽는다"고 적었지만, LLM의 Pull 실패율(Vercel 56%)을 고려하면 루트 `CLAUDE.md`와 `blog-write` 입구에 **단계별 입출력 계약과 읽을 파일 1개를 한눈에 보는 얇은 지도(열린 면)**를 두고, 필요하면 `PreToolUse` 1회 확인 게이트 같은 가벼운 리마인더를 검토할 수 있다.
   - 또한 `blog-first-reader`가 `content/drafts/`를 읽을 때 상위 `CLAUDE.md`가 `nested_memory`로 섞여 들어가지 않는지 도구 동작을 확인할 필요가 있다.
3. **Context Reset 계약과 `blog-texture-keeper`의 비교 기준선 보강:**
   - 초고 작성까지와 편집 사이에서 세션을 끊고 새로 열어도(Context Reset) 그대로 이어지도록, 단계별 **필수 입력 파일과 완료 상태 표기(초고 완료 / 편집 통과 / 저자 수락 / 발행 완료 분리)**를 `state.md`와 `article-design.md` 계약으로 닫아야 한다.
   - 편집 1에서 구성이 바뀌면 `article-design.md`를 먼저 갱신해야 뒤 단계의 스펙 드리프트가 막힌다.
   - `blog-texture-keeper`의 입력에 편집 전 사본(초고)뿐 아니라 **`source/interview.md`(저자 원문)**까지 포함해야 인터뷰 → 초고 단계에서 깎인 질감도 잡는다.
4. **평가 기준을 "표면 목록"에서 "진단력 질문 + 복합 저울"로 보강하고, 모델 등급을 명시한다:**
   - [sentences.md](2026-12-28-initial-proposal/sentences.md)의 AI 티 12개는 좋은 출발점이지만, 목록 매칭만 하면 글이 다시 무난해질 수 있다. 편집 1·3·4에 **"이 일을 직접 겪지 않은 사람도 이 문단을 그대로 쓸 수 있는가?"** 같은 진단력 질문과, 사실 안의 무게 이동(꾸밈)과 거짓을 가르는 선을 보강할 가치가 있다.
   - `dev-reference` A/B 실측에 따라 `blog-first-reader`와 `blog-texture-keeper`는 하위 모델로 내리지 않고 상위 모델(가능하면 초고 작성과 다른 모델 계열)을 기본으로 명시한다.
   - 또한 6만 자 → 1.6만 자 압축 과정에서 **판정이 갈리는 필요한 구체성**이 빠지지 않았는지 핵심 2~3개 장면으로 점검한다.
5. **저자 게이트 의식화 방지(조건부 에스컬레이션)와 역할 파일 경량화:**
   - 초고 직후 읽기와 편집 1 직후 확인이 너무 붙어 있으면 저자의 확인이 의식화(ritual)되기 쉽다. 편집 1 뒤 확인은 `blog-first-reader`가 주제를 다르게 읽었거나 도입·절 순서·저자 생각이 바뀐 경우에만 멈추는 조건부 게이트로 바꾸는 안을 검토한다.
   - 전용 agent 4개를 Claude·Codex 양쪽에 8개 파일로 둘지, 도구 권한 차단이 필수인 `blog-first-reader`(필요하면 단독 호출하는 `blog-evidence-checker`)만 전용 agent로 남기고 나머지는 `blog-write` 내부 역할로 줄일지 결정한다.
6. **수명 3성분 표기 + 엔트로피(말투 참고본 오염) 방지 + 작은 회귀 시험 세트:**
   - 단계 문서 안에서 **내 쪽(영구 기준)** / **AI 성질** / **AI 현재 약점(unhobbling 대상)**을 구별해 표시한다.
   - [설계 초안](2026-12-28-initial-proposal/design.md)의 "말투를 맞출 발행 글 하나"를 고를 때 AI 티가 많이 남은 5~8월 발행본을 참고본으로 집지 않도록 **깨끗한 기준 글 목록**을 명시해 슬롭 복제(entropy)를 막는다.
   - 과거 실패 원고 2~3편(5월 AI 티 문장, 7월 멈춘 초안, 8월 인터뷰 원문)을 작은 회귀 시험 세트로 고정해, 개편 전후와 향후 수정 효과를 실제 원고로 검증한다.
