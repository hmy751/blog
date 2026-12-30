---
date: 2026-12-28
status: accepted
scope: guides 지침의 형성 자료 위치, 단일 파일 기준의 형성 자료 위치, CONTENT-POLICY·BACKGROUND 형성 자료의 이동
partially_supersedes: 2026-11-17-content-policy-adoption (단일 파일 기준은 기록이 처음 생길 때 폴더로 바꾸게 한 규칙, 정책 형성 자료의 위치)
partially_superseded_by: 2026-12-30-blog-eval-and-design-advisor (CONTENT-POLICY를 `context/`에 둔 것. 본문 구성 원칙은 `guides/CONTEXT.md`로 합쳤다)
---

# 지침과 단일 파일 기준의 형성 자료를 둘 곳을 정한다

## 배경

같은 날 [Work를 `_threads`로 바꾸면서](2026-12-28-work-to-threads.md) 형성 자료 지침을 `guides/BACKGROUND.md`로 떼어 냈다. 작업을 마친 뒤 사용자가 물었다.

> "내부에 _background는 다 위치가 정리된건가?"

> "안됐으면 시켜 시키고 서브 띄워서 잘 됏나 확인 시키고  그다음 할만하면 또 수행자 시키고 해서 수정시켜"

사용자는 확인하고 고치라고 했다. 아래 위치와 방식은 Main이 제안하고 정한 것이며, 사용자가 구체적으로 지정한 것은 아니다.

## 문제

- `BACKGROUND` 지침은 `guides/`에 있는데 형성 자료는 `context/_background/content-policy/`에 남아 있었다. 본문 곁에 둔다는 원칙과 달랐다.
- 지침은 `guides/`의 이유를 decisions에만 남기게 해서, 자기 형성 자료를 설명하지 못했다.
- 단일 파일 기준은 "기록이 처음 생길 때 폴더로 바꾼다"고 했다. 그런데 이 규칙대로면 이유를 남기려고 본문의 경로까지 바꿔야 했다. 본문이 파일 하나로 충분한 기준에는 필요 없는 일이었다.

## 결정

- `CONTENT-POLICY`와 `BACKGROUND`의 형성 자료를 [guides/_background/background/](../../guides/_background/background/README.md)로 옮긴다. 옛 폴더나 안내 파일은 남기지 않는다.
- `guides/`의 지침은 곁의 `guides/_background/<이름>/`에 이유를 둘 수 있다. 여러 구조에 걸친 결정은 계속 이 폴더에 둔다. `THREADS`의 이유는 이미 결정 기록에 있어 따로 만들지 않는다.
- 단일 파일 기준은 파일을 그대로 두고 상위 폴더의 `_background/<문서 이름>/`에 형성 자료를 둘 수 있다. 폴더로 바꿀지는 본문을 읽고 고치기에 나은지로 정한다.
- 이유가 다른 기록에 이미 충분하면 새 폴더를 만들지 않고, [적용 현황](../../guides/_background/background/context.md#적용-현황)에 그 위치와 까닭을 적는다.

## 기각한 대안

- **형성 자료를 그대로 두고 링크만 보강한다.** 고칠 것은 적지만, 지침의 이유가 다른 문서의 이름으로 다른 폴더에 남는다.
- **두 문서의 형성 자료를 각각 나눈다.** 형성 과정이 같아서 같은 내용을 두 번 적게 된다.
- **단일 파일 기준을 모두 폴더로 바꾼다.** 본문을 가리키는 skill·agent·사이트 문서의 경로를 모두 고쳐야 하는데, 본문을 읽는 데 나아지는 것이 없다.

## 범위

`guides/BACKGROUND.md`, `guides/_background/background/`, `context/CONTENT-POLICY.md`와 context·Project의 관리 문서, root `CLAUDE.md`, `.claude/agents/blog-harness-observer.md`의 한 문장, 옛 위치를 가리키던 링크. 지난 결정 기록과 보관본은 링크 경로만 고쳤고 평문 경로는 그대로 두었다.

## 비목표

- 기준 본문의 뜻은 바꾸지 않는다. 본문에는 형성 자료를 안내하는 문장만 더했다.
- 이미 폴더로 둔 기준의 배치는 바꾸지 않는다.
- 지난 결정을 새 기록으로 뒤늦게 만들지 않는다. 경위는 각 `context.md`에 다시 구성했다.

## 근거

- 사용자의 물음과 요청(위 원문). 원문의 출처와 해석의 범위는 [형성 자료의 근거](../../guides/_background/background/evidence.md#위치가-정리됐는지-묻고-고치게-한-요청)에 있다.
- 옮기기 전 `BACKGROUND` 지침은 이미 낱개 문서의 형성 자료를 상위 폴더의 `_background/<문서 이름>/`에 둘 수 있다고 적었지만, 같은 문서의 결정 기록 절은 폴더로 바꾸라고 해 서로 맞지 않았다.

## 후속 점검

- 단일 파일 기준을 고칠 때 상위 폴더의 형성 자료를 찾아 함께 고치는지 본다.
- `guides/`의 지침 하나만 바꾼 기록을 decisions와 `_background/records/` 가운데 어디에 둘지 망설이는 일이 생기는지 본다.
