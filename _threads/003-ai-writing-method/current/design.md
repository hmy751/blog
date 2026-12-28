# 새 글쓰기 흐름

2026-12-28에 사용자가 이 정도로 생각하자고 한 방향이다. 아직 `blog-write`에 반영하지 않았고 실제 글로 써 보지도 않았다. 어떤 말이 오가며 정해졌는지는 [논의 기록](../records/2026-12-28-design-discussion.md)에 있다.

```text
인터뷰 → 설계 → 초고 → 편집(내용 → 흐름 → 문장 → 질감 확인) → 발행 확인
```

## 단계

| 단계 | 하는 일 | 쓰는 가이던스 | 끝나는 때 |
| --- | --- | --- | --- |
| 인터뷰 | AI가 되묻고 반박하며 재료를 모은다. 사실은 AI가 찾고, 저자는 두서없이 답해도 된다. 저자의 말은 원문으로 모은다 | [writing-stages](../../../context/project/guidance/writing-stages/INDEX.md)의 Material 질문, [article-types](../../../context/project/guidance/article-types/INDEX.md)의 유형별 재료 | 하려는 말이 한 문장으로 나올 때 |
| 설계 | 하려는 말, 독자, 도입부 후보 2~3개, 절 순서, 절마다 쓸 재료를 한 장에 적는다 | writing-stages의 Shaping 질문, [developer](../../../context/project/guidance/lenses/developer/INDEX.md), [reader-flow](../../../context/project/guidance/lenses/reader-flow/INDEX.md) | 저자가 승인할 때 |
| 초고 | AI가 저자의 말과 설계로 처음부터 끝까지 한 번 쓴다. 저자가 먼저 읽고, 필요하면 설계를 다시 연다 | [voice](../../../context/project/guidance/lenses/voice.md), [edit-patterns](../../../context/project/guidance/lenses/edit-patterns.md) | 저자가 읽고 편집으로 넘길 때 |
| 편집 | 아래 네 단계로 나눠 고친다 | 아래 표 | 저자가 자기 글로 받아들일 때 |
| 발행 확인 | 사실, 공개 경계, 발행 정보를 본다 | [prepublish-check](../../../context/project/guidance/prepublish-check.md), [공개 경계](../../../context/project/common/public-boundary/INDEX.md) | 저자가 발행을 정할 때 |

설계 한 장이 Spec, 그 안의 절 목록이 Ticket 역할을 한다. Ticket 파일은 따로 만들지 않는다.

## 초고에서 지킬 것

- 저자에게 초고를 쓰게 강제하지 않는다. 직접 쓰고 싶은 대목은 언제든 쓸 수 있다.
- 왜 만들었고 무엇을 판단했는지는 인터뷰에서 저자가 한 말에서 가져온다. 매끈한 일반론으로 바꾸지 않는다.
- 저자의 생각이 비는 곳은 지어내지 않고 원고에 질문으로 남긴다.
- AI 검토를 돌리기 전에 저자가 먼저 읽는다.

## 편집 네 단계

| 단계 | 고치는 것 | 건드리지 않는 것 | 쓰는 가이던스 |
| --- | --- | --- | --- |
| 1. 내용 | 주장, 근거, 절 순서, 빠진 판단 | 저자가 하지 않은 생각을 지어내지 않는다 | writing-stages의 Shaping, developer |
| 2. 흐름 | 도입, 소제목, 문단 역할, 표와 그림 | 주장과 판단 | reader-flow, [supporting-materials](../../../context/project/guidance/lenses/supporting-materials/INDEX.md) |
| 3. 문장 | 말투, 반복되는 어미, 상투적인 표현 | 뜻, 순서, 보호할 문장 | voice, edit-patterns |
| 4. 질감 확인 | 다듬다가 깎인 장면과 판단을 되살린다 | 새로 다듬지 않는다 | writing-stages의 Texture |

- 앞 단계의 문제를 뒤 단계에서 덮지 않는다. 소제목이 모두 같은 어미로 끝나면 어미를 바꾸기 전에 절들이 같은 역할을 하는지 본다.
- 편집을 시작하기 전에 보호할 문장을 정한다. 저자가 인터뷰에서 한 말과 판단이 바뀐 장면이 후보이며, 질감 확인에서 남아 있는지 대조한다.
- 저자는 두 번 본다. 내용 편집 뒤에 하려던 말이 맞는지, 질감 확인 뒤에 최종본을 읽는다. 흐름과 문장은 AI가 이어서 고치고 바꾼 것을 알린다.
- 새 agent는 1단계(처음 읽는 독자)와 4단계(이전 판본과 비교)에만 부른다.
- 단계마다 한 번씩만 도는 것이 기본이다.
- 가볍게 다듬는 요청은 3단계와 4단계만 한다.

## 개편 범위

가이던스의 내용은 지키고 `blog-write`, agent, 둘을 잇는 방식을 새로 짠다. 내용은 실제 글을 써 보며 고친다.
