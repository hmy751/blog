---
date: 2026-12-28
status: accepted
scope: 작업 단위의 위치와 구성, 기록·생성·논의 skill, 형성 자료 지침의 위치
partially_supersedes: 2026-11-16-ai-workspace-context-adoption (Work 층과 Spec·Ticket, record-work·create-context-workspace·work-discussion); 2026-11-17-content-policy-adoption (형성 자료 원칙을 CONTENT-POLICY 한 문서에 둔 것, Work 적용 보류)
partially_superseded_by: 2026-12-29-writing-harness-overhaul (guidance-boundary 규격을 들이지 않는다는 비목표); 2026-12-30-blog-eval-and-design-advisor (CONTENT-POLICY에 본문 구성 원칙을 남긴 것)
---

# Work를 `_threads`로 가볍게 바꾸고 형성 자료 지침을 따로 둔다

## 배경

2026-11-16에 ai-workspace의 Work 구조를 들였다. 2026-12-28에 사용자가 dev-reference 저장소에 정리해 둔 `_background`·`_threads` 규격을 blog에 적용할지, 지금 Work를 유지할지 비교해 달라고 했다.

> "지금 10_work/blog에 dev-reference 에 있는 _background, threads 등을 적용하려고 해 / 지금은 work로 되어 있긴한데 아니다 그냥 유지할까? 일단 좀 비교 확인 부터해봐"

AI는 `_background`는 그대로 두고 Work만 `_threads`로 바꾸며, 관련 skill 셋을 보관하자고 제안했다. 사용자의 답이다.

> "스펙 티켓은 빼는데 recover, source 등 이런건 남기면 좋게고 background에 대한 지침은 나누며 좋겠어 기존에 있더라도 명확하게 보이게"

## 문제

- Work의 운영 규칙은 문서 10개, 약 79KB였다. 도입한 뒤 연 단위는 Work를 도입한 일 자체를 기록한 `001` 하나였고, 글을 쓰는 데는 쓰이지 않았다.
- `001`의 현재 상태 문서에는 지난 경과가 쌓였다. push하지 않았다고 적힌 커밋이 이미 `origin/main`에 있었다.
- 형성 자료를 어디에 두고 언제 읽는지가 `context/CONTENT-POLICY.md` 안에 본문 구성 원칙과 섞여 있어, 문서 이름과 root guide만 보고는 찾기 어려웠다.

## 결정

- **작업 단위를 `_threads/`에 둔다.** 운영 규칙은 [guides/THREADS.md](../../guides/THREADS.md) 하나가 맡는다. dev-reference의 `threads` 규격(그 저장소 커밋 `b360d06` 시점)을 바탕으로 blog에 맞췄다.
- **Spec과 Ticket은 뺀다.** 목표·범위·끝낼 조건과 구성안은 `current/state.md`에, 회차 기록은 `records/`에 둔다.
- **`recover.md`, `source/`, `output/`은 남긴다.** 규격에는 없는 부분이다. 규격은 단위 README와 state가 재개 안내를 대신한다. blog에서는 `recover.md`가 읽을 자료와 이유를 맡고, 상태는 state에만 적어 두 문서가 겹치지 않게 했다. `source/`와 `output/`은 내용이 생길 때 만든다. 사용자가 이름을 든 것은 `recover`와 `source`이고, "등"에 `output`이 든다고 본 것은 AI의 해석이다.
- **형성 자료 지침을 [guides/BACKGROUND.md](../../guides/BACKGROUND.md)로 떼어 낸다.** `CONTENT-POLICY.md`에는 본문 구성 원칙만 남긴다. `_background/` 안의 이름(`context.md`, `evidence.md`)과 기준별 배치는 바꾸지 않았다.
- **`record-work`, `create-context-workspace`, `work-discussion`과 `shared/`를 보관한다.** 기록은 작업하던 세션이 직접 한다. 여는 방법은 THREADS가, 글의 쓰기 전 합의는 `blog-write`가 맡는다.
- 이전 Work는 `_archive/work-2026-12-28/`로, skill은 `_archive/harness/2026-12-28-work-to-threads/`로 옮겼다. 첫 글에서 확인하기로 한 항목은 [002 단위](../../_threads/002-first-article-check/README.md)로 넘겼다.

## 기각한 대안

- **Work를 유지한다.** 글마다 합의, 회차, 기록을 엄격히 남기는 데는 낫다. 하지만 글에 쓰기도 전에 관리할 규칙이 많았다.
- **Work와 `_threads`를 함께 둔다.** 진행 상태를 적는 곳이 둘이 된다.
- **규격대로 `recover.md` 없이 README와 state만 둔다.** AI의 첫 제안이었다. 사용자가 `recover`와 `source`를 남기자고 했다.
- **`_background/` 안의 구성을 규격의 `current/`·`records/`로 바꾼다.** 뜻이 같아서 링크만 끊어진다. 규격도 이미 있는 체계의 배치는 옮기지 말라고 한다.

## 비목표

- 글쓰기 기준 본문과 각 기준의 `_background/` 내용은 바꾸지 않는다.
- `blog-write`의 회차 구조와 agent 배치는 바꾸지 않는다. 기록하는 위치만 고쳤다.
- dev-reference의 `guidance-boundary` 규격은 들이지 않는다. 그 저장소에서도 아직 실제 운영 저장소에 심지 않았다.
- blog 문서가 dev-reference를 읽어야만 쓸 수 있게 하지 않는다.

## 감수한 점

- 대화 원문을 다시 읽고 기록하는 담당이 없어진다. 세션이 state를 맞추지 않으면 기록이 빠진다.
- 글이 아닌 일을 논의하던 `work-discussion`의 자리는 비어 있다. 필요해지면 보관본에서 다시 가져온다.

## 후속 점검

[002 단위의 확인할 것](../../_threads/002-first-article-check/current/state.md#확인할-것)에서 본다. 특히 `recover.md`와 state가 겹치지 않는지, 기록 담당 없이 저자 발화 원문이 남는지를 본다.
