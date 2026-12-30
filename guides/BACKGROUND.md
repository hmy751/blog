# 형성 자료 (`_background/`) 지침

기준이나 구조를 왜 이렇게 정했는지가 어디에 있고, 새로 남길 때 어디에 둘지 알려 주는 지침이다. 형성 자료와 결정 기록을 직접 쓰고 고치고 점검할 때 따르는 상세 규칙은 `BACKGROUND.internal.md`에 있으며, 맡지 않은 쪽은 이 문서까지만 읽는다.

**핵심:** 평소 일할 때 읽는 본문과, 그 본문이 왜 이렇게 됐는지 보여 주는 형성 자료를 가른다. 형성 자료는 그 본문 곁의 `_background/`에 둔다. 본문만 읽고도 기준을 맞게 적용할 수 있어야 한다.

- 정해진 기준을 적용하기만 할 때(원고 작성·검토 포함)는 `_background/`를 읽지 않는다. 문장만으로 의도가 확실하지 않거나 본문에 없는 경우를 판단할 때만 그 `_background/README.md`에서 질문에 맞는 곳을 찾아 읽는다.
- 형성 자료와 결정 기록은 지금 따를 기준이 아니다. 지금 기준은 본문에서 찾는다.
- 지난 결정 기록은 새 결론에 맞춰 고치거나 지우지 않는다.

글의 자리와 열린 면·닫힌 면 경계는 [GUIDANCE-BOUNDARY](GUIDANCE-BOUNDARY.md)가, `context/` 본문은 [CONTEXT](CONTEXT.md)가, 진행 중인 일은 [THREADS](THREADS.md)가 맡는다.

## 두는 곳과 두지 않는 곳

| 대상 | 이유를 남기는 곳 |
| --- | --- |
| Project 본문(`context/`의 `common/`·`current/`·`guidance/`), `context/`의 공통 설명 | 그 본문 곁의 `_background/`, 여러 기준에 걸치면 [decisions](../context/decisions/README.md) |
| `guides/`의 지침 | 그 지침 곁의 `guides/_background/<이름>/`, 여러 구조에 걸치면 [decisions](../context/decisions/README.md) |
| skill·agent 정의, `context/`·`guides/`·`_threads/`의 구조 | [decisions](../context/decisions/README.md) |
| 사이트 계약과 구현(`site/`) | `site/decisions/` |
| `_threads/`의 작업 단위 | `_background/`를 만들지 않는다. 지금 상태는 `current/`, 지난 경과는 `records/`가 맡는다 |

지침의 이유가 이미 decisions 기록에 충분하면 `guides/_background/`에 같은 내용을 다시 만들지 않는다. [THREADS](THREADS.md)의 이유는 [2026-12-28 결정 기록](../context/decisions/2026-12-28-work-to-threads.md)에 있다.

어떤 기준에 `_background/`가 있고, 없는 기준의 이유는 어디에 있는지는 [적용 현황](_background/background/context.md#적용-현황)에 있다.

## 결정 기록을 둘 곳

기록이 무엇의 뜻을 주로 바꿨는지로 가른다. 함께 고친 파일 수로 가르지 않는다.

- **그 기준의 `_background/records/`:** 기준이나 지침 하나의 의미나 적용 조건을 주로 바꾼 기록. skill·agent나 다른 기준의 문장을 함께 고쳤더라도 이 기준을 연결하기 위한 수정이었다면 여기에 둔다.
- **[Project decisions](../context/decisions/README.md):** 여러 기준 사이의 책임 배치, skill·agent의 역할, `context/`·`guides/`·`_threads/`의 구조를 바꾼 기록.
- **단일 파일인 기준:** 기록이나 형성 자료가 생겼다는 이유만으로 폴더로 바꾸지 않아도 된다. 파일은 그대로 두고 상위 폴더의 `_background/<문서 이름>/`에 둘 수 있다.

## 쓰고 고치는 일은 맡긴다

`_background/`와 결정 기록을 새로 쓰거나 고치는 일, 이미 정한 기준의 뜻을 바꾸거나 되돌리는 일은 직접 하지 않고 `@blog-system-maintainer`에게 맡긴다. 넘길 것과 돌려받을 것은 [blog-system-maintainer](../.agents/agents/blog-system-maintainer.md)에 있다. 조건이나 예외를 줄이는 것도 뜻을 바꾸는 일이다.

이 지침이 왜 이런 모양인지는 [이 지침과 CONTEXT의 형성 자료](_background/background/README.md)에 있다. 이 지침의 뜻을 바꿀 때 읽는다.
