# Project·Work context

이 디렉터리는 블로그라는 매체의 지속 맥락과 개별 작업의 현재 의미·기록을 서로 다른 책임으로 유지한다. Work는 이번 목표에 필요한 Project 본문을 골라 쓰며, 그 내용을 Work 안에 복제하거나 자동으로 채택하지 않는다.

- [Project](project/README.md): 블로그의 목적·독자·다루는 영역·공개 원칙, 지금의 발행 현실, 원고를 쓰고 고치고 발행할 때의 글쓰기 기준과 그 기준을 바꾼 이유를 맡는다. 사이트 구현 계약은 `site/docs/`에 있고 Project가 그 위치를 안내한다.
- [Work](work/README.md): Workspace 하나의 목표·현재 상태·원자료·산출물 지도·기록과 재개 안내를 맡는다. Main과 기록 담당자의 갱신 관계, 생성·전환 계약을 따른다.

개인의 판단 기준과 AI와 일한 경험을 담는 Personal 층은 아직 두지 않았다. 저자 개인에게 붙은 기준(반복해서 거부한 수정 방향)은 지금 Project guidance의 `edit-patterns` 렌즈에 있고, Personal 층을 만들면 옮길 첫 후보다.

원고와 발행글은 `content/`, 사이트 구현은 `site/`가 소유한다. Work 문서 아래에 원고나 사이트 코드를 복제하지 않는다.

## 읽고 적용할 때

질문별로 필요한 본문을 고르고 근거와 대조하는 방법은 [USAGE](USAGE.md)를 따른다. 진행 중인 작업을 이어갈 때는 [Work 지침](work/CLAUDE.md), 블로그의 의미나 기준에 관한 한정된 질문은 [Project 읽기 기준](project/REFERENCE/reading.md)으로 시작한다. 모든 영역을 매번 함께 읽는 필독 묶음으로 만들지 않는다.

## 본문을 관리할 때

Project 본문의 갱신 시점·권한·완료 확인은 [관리 계약](project/MAINTENANCE.md), 무엇을 어떤 주제로 쓸지는 [구성 기준](project/REFERENCE/composition.md)이 맡는다. Work 문서는 Work의 관리 계약을 따른다.

이 구조를 택한 이유와 기각한 대안은 [2026-11-16 결정 기록](project/decisions/2026-11-16-ai-workspace-context-adoption.md)에, 글쓰기 기준을 `editorial/`에서 Project로 옮긴 이유는 [2026-11-17 결정 기록](project/decisions/2026-11-17-editorial-into-project-context.md)에 있다. 본문 곁에 형성 자료를 두는 방식(`_background/`)과 이를 들인 이유는 [2026-11-17 결정 기록](project/decisions/2026-11-17-content-policy-adoption.md)에 있다.

## 본문과 형성 자료

Project 본문과 이 폴더의 공통 설명은 지금 적용할 본문과, 그 본문을 형성한 의도·배경·선택·근거(`_background/`)를 나누어 두는 것을 원칙으로 한다. 2026-11-17 현재 guidance·common의 기준 여덟 개와 이 정책에 적용했고, 나머지 본문은 미완료다([적용 현황](_background/content-policy/context.md#적용-현황)). 평소에는 본문만 읽고, 기준의 의미를 바꾸거나 과거 선택을 다시 볼 때 형성 자료를 고른다. 구성·보존·갱신 원칙은 [CONTENT-POLICY](CONTENT-POLICY.md)가 소유한다. Work에는 이 원칙의 적용을 보류했다.
