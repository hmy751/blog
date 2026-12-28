# context

이 디렉터리는 블로그라는 매체의 지속 맥락을 맡는다. 진행 중인 일의 목표와 상태는 저장소 맨 위의 [`_threads/`](../_threads/README.md)가 맡는다. 작업 단위는 이번 목표에 필요한 Project 본문을 골라 쓰며, 그 내용을 복제하거나 자동으로 채택하지 않는다.

- [Project](project/README.md): 블로그의 목적·독자·다루는 영역·공개 원칙, 지금의 발행 현실, 원고를 쓰고 고치고 발행할 때의 글쓰기 기준과 그 기준을 바꾼 이유를 맡는다. 사이트 구현 계약은 `site/docs/`에 있고 Project가 그 위치를 안내한다.

개인의 판단 기준과 AI와 일한 경험을 담는 Personal 층은 아직 두지 않았다. 저자 개인에게 붙은 기준(반복해서 거부한 수정 방향)은 지금 Project guidance의 `edit-patterns` 렌즈에 있고, Personal 층을 만들면 옮길 첫 후보다.

원고와 발행글은 `content/`, 사이트 구현은 `site/`가 소유한다.

## 읽고 적용할 때

질문별로 필요한 본문을 고르고 근거와 대조하는 방법은 [USAGE](USAGE.md)를 따른다. 블로그의 의미나 기준에 관한 한정된 질문은 [Project 읽기 기준](project/REFERENCE/reading.md)으로, 진행 중인 일은 그 작업 단위의 `recover.md`로 시작한다. 모든 영역을 매번 함께 읽는 필독 묶음으로 만들지 않는다.

## 본문을 관리할 때

Project 본문의 갱신 시점·권한·완료 확인은 [관리 계약](project/MAINTENANCE.md), 무엇을 어떤 주제로 쓸지는 [구성 기준](project/REFERENCE/composition.md)이 맡는다.

이 구조를 택한 이유와 기각한 대안은 [2026-11-16 결정 기록](project/decisions/2026-11-16-ai-workspace-context-adoption.md)에, 글쓰기 기준을 `editorial/`에서 Project로 옮긴 이유는 [2026-11-17 결정 기록](project/decisions/2026-11-17-editorial-into-project-context.md)에 있다. 본문 곁에 형성 자료를 두는 방식(`_background/`)과 이를 들인 이유는 [2026-11-17 결정 기록](project/decisions/2026-11-17-content-policy-adoption.md)에, 이 폴더에 있던 Work를 `_threads/`로 바꾼 이유는 [2026-12-28 결정 기록](project/decisions/2026-12-28-work-to-threads.md)에 있다.

## 본문과 형성 자료

Project 본문과 이 폴더의 공통 설명은 지금 적용할 본문과, 그 본문이 왜 이렇게 됐는지 보여 주는 형성 자료(`_background/`)를 나누어 둔다. 평소에는 본문만 읽는다. 형성 자료를 언제 읽고 어떻게 남기는지는 [BACKGROUND 지침](../guides/BACKGROUND.md), 본문을 어떤 파일로 구성하는지는 [CONTENT-POLICY](CONTENT-POLICY.md)가 맡는다. 어디까지 적용했는지는 [적용 현황](../guides/_background/background/context.md#적용-현황)에 있다.
