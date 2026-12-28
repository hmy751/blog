# 근거로 쓰는 자료

두 자료 모두 2026-12-28에 접근했다. 저장소가 공개이므로 글과 번역, 자막의 전문은 싣지 않고 링크와 짧은 발췌만 둔다. 자료를 풀어 읽고 검증한 내용은 [2026-12-28 분석 기록](../records/2026-12-28-source-analysis.md)에 있다.

## 글: The slop machine is a great editor

- **위치:** <https://felixrieseberg.com/the-slop-machine-is-a-great-editor/>
- **저자와 게시일:** Felix Rieseberg, 2026-12-04. 페이지 정보에 적힌 게시 시각은 2026-12-04 19:01 UTC이고, 같은 날 19:10에 한 번 수정됐다. 이 수정본을 읽었다.
- **왜 근거로 쓰는가:** 글쓰기 방법을 제안한 저자 본인의 원문이다. 영상도 이 글을 해설한 것이라, 저자가 무엇을 말했는지는 이 글로 판정한다.
- **언제 직접 읽는가:** 저자의 조언을 인용하거나 규칙으로 옮길 때, 조언의 세기("권한다"인지 "반드시"인지)를 확인할 때, 프롬프트를 가져다 쓸 때 영어 원문을 읽는다. 사용자가 준 한국어 번역은 대체로 정확하지만 몇 곳에서 말의 세기가 달라졌다.

핵심 발췌:

- 가장 중요한 단계: "nothing influences the quality of the final product as much as the thinking step."
- 개요를 짜는 순서: "I prefer to write an outline myself, before engaging Claude, to make sure I form my own opinion without bias."
- 초고: "Just write a garbage piece. I recommend against giving this part to the model."
- 새 세션: "I recommend giving this task to a new session, one that was not involved in crafting the text itself."
- 다시 쓰기를 맡기는 정도: "the more it matters, the less I'll ask Claude to rewrite it for me."
- 결론: "For now, models seem to be much better editors than authors"

## 영상: AI가 쓴 글, 고치느라 시간이 더 든다면

- **위치:** <https://www.youtube.com/watch?v=NQa2KwueWmg>. 사용자가 준 링크는 [1분 11초 지점](https://www.youtube.com/watch?v=NQa2KwueWmg&t=71s)이다.
- **만든 이와 게시일:** 유튜브 채널 "AI 설계자 이안", 2026-12-09, 7분 19초, 한국어. 자동 생성 자막과 화면, 고정 댓글을 확인했다.
- **왜 근거로 쓰는가:** 사용자가 이 방법을 접한 경로이고, 글을 5단계와 프롬프트 3개로 다시 짠 해설이다. 저자의 주장을 확인하는 근거로는 쓰지 않는다.
- **언제 직접 보는가:** "5단계"나 "프롬프트 3개"처럼 영상에서 나온 말을 논의할 때, 어떤 조언이 저자의 것인지 해설자의 것인지 가릴 때 본다.

핵심 발췌(자동 자막의 띄어쓰기만 다듬었다):

- 1분 30초, 시작 단계: "리제버그는 시작 단계에 아예 문장 자체를 쓰지 말라고 합니다."
- 4분 14초, 해설자 본인의 의견: "이때는 예외적으로 저는 AI에게 초안을 맡겨도 괜찮다고 봅니다."
- 5분 26초, 새 대화창: "무조건 새 대화창에 초안과 프롬프트를 넣으셔야 돼요."

## 글이 근거로 든 연구

사람 평가자의 선호에 관한 주장을 다시 따질 때 읽는다. 초록과 관련 절만 확인했다.

- [Verbalized Sampling (arXiv 2510.01171)](https://arxiv.org/abs/2510.01171): 평가자가 익숙한 글을 고르는 경향. 2절의 선호 데이터 검증과 부록 D.1을 읽었다.
- [Towards Understanding Sycophancy in Language Models (arXiv 2310.13548)](https://arxiv.org/abs/2310.13548): 평가자가 자기 견해에 맞는 답을 고르는 경향. 4.1절과 4.3절의 일부를 읽었다.
- [Base Models Beat Aligned Models at Randomness and Creativity (arXiv 2505.00047)](https://arxiv.org/abs/2505.00047): 시의 독창성, 유쾌함, 선호를 사람이 따로 평가한 실험. 4.1절과 4.2절을 읽었다.

## 초기 단계의 본보기: mattpocock/skills

사용자가 "그릴미나 스펙 티켓 정하듯이" 초기 단계를 두자고 해서 찾아 읽었다. 저장소는 [mattpocock/skills](https://github.com/mattpocock/skills), 읽은 판본은 커밋 `5beb35b`이다.

- `skills/productivity/grilling`: 앞의 답이 정해져야 물을 수 있는 질문을 뒤로 미루고, 지금 물을 수 있는 것만 한 차례에 모아 추천 답과 함께 묻는다. 사실은 AI가 찾고 결정은 사용자가 한다. `docs/productivity/grill-me.md`는 말로 답할 수 없는 질문은 임시 결과물을 보고 답하라고 한다.
- `skills/in-progress/writing-fragments`: 구조를 정하지 않은 채 인터뷰하며 글에 남을 만한 조각을 모은다.
- `skills/in-progress/writing-shape`: 모은 조각에서 도입부 후보를 두세 개 내어 고르게 하고, 독자가 다음에 알아야 할 것을 물으며 문단을 쌓는다.

인터뷰 단계와 구성 단계를 설계할 때 직접 읽는다.
