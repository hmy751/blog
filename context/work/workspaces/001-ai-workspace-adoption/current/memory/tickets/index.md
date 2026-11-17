# Tickets

이 Work에서 나눈 실행 단위다. 각 Ticket의 정의·완료 조건·진행·결과는 본문에 함께 적는다. 전체 상황과 다음 판단은 [state](../../state/index.md)가 맡는다. 구성과 관리 기준은 [Workspace의 Spec과 Ticket](../../../../spec-and-tickets/README.md)을 따른다.

| Ticket | 하는 일 | 상태 |
| --- | --- | --- |
| [01 이전 작업 단위 보관](01-archive.md) | `content/workspaces/`를 `_archive/workspaces/`로 옮기고 참조를 맞춘다 | 완료 (`e5214e4`). 검토 뒤 보관 지침 파일 이름 변경은 커밋 전 |
| [02 Project·Work 구조와 스킬 적용](02-framework.md) | Project·Work 층, 스킬 네 개, routing, 결정 기록을 만든다 | 작성 끝, 검토 뒤 수정 반영, 커밋 전. 그 가운데 `blog-write`의 역할 구조는 05가 대체했다 |
| [03 세션 기록과 독립 검토](03-session-record-and-review.md) | record-work로 이 대화를 기록하고 독립 검토로 적용 결과를 대조한다 | 1차 범위의 기록과 독립 검토 끝. 2026-11-17 후속 구간도 기록했다 |
| [04 첫 글로 1차 적용 확인](04-first-article-application.md) | 다음 실제 글 한 편을 새 Workspace로 끝까지 진행한다 | 시작 전. 05·06의 커밋 뒤, 대상은 사용자가 정한다 |
| [05 blog-write 회차 구조 재설계](05-blog-write-round-loop.md) | `blog-write`를 Main이 쓰고 회차마다 새 눈으로 끌어올리는 구조로 바꾸고 agent를 정리한다 | 작성과 observer 처리 끝, 커밋 전 |
| [06 CONTENT-POLICY와 형성 자료 적용](06-content-policy-adoption.md) | 기준마다 본문과 형성 자료(`_background`)를 나누고 문서별 결정 기록을 기준 옆으로 옮긴다 | 작성과 observer 처리 끝, 사용자 보고 전, 커밋 전 |
