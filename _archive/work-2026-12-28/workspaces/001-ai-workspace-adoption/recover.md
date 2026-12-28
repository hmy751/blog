# ai-workspace 적용 작업 재개

이 Work를 이어받을 때 읽는 안내다. 1차 적용 뒤 `blog-write`를 회차 구조로 다시 썼고, 이어 `editorial/`의 글쓰기 기준을 `context/project/`로 옮겼고, CONTENT-POLICY를 들여 기준 여덟 개를 본문과 형성 자료(`_background/`)로 나눴다. observer 지적까지 처리했고 2026-11-17에 주제별로 커밋했다(push 전). 지금 초점은 첫 글 Work로 실제 확인에 들어가는 것이다. 먼저 요청이 무엇인지 구별한다. 결과를 보고하거나 커밋하려는지, 구조나 스킬을 고치려는지, 첫 글로 적용을 확인하려는지, 지난 판단의 이유를 확인하려는지에 따라 읽을 것이 다르다. 현재 결과와 다음 판단은 state에서 확인한다. 이 파일은 상세 상태의 두 번째 정본이 아니다.

## 기본 읽기

| 자료 | 읽는 이유와 범위 |
| --- | --- |
| [문제·목표·범위](current/memory/spec/01-problem-goal-scope.md) | 무엇을 왜 적용했고 무엇을 뺐는지 이해한다. |
| [현재 상태](current/state/index.md) | 지금까지 된 것, 확인한 근거와 한계, 다음 행동을 이어받는다. |
| [산출물 지도](output/index.md) | 실제 구조와 스킬이 어디 있는지 찾는다. 연결된 본문을 항상 다 읽지는 않는다. |

## 요청에 따라 추가로 읽기

| 요청·판단 | 자료와 필요한 범위 |
| --- | --- |
| 구조나 스킬을 고치거나 설명한다 | [핵심 개념과 계약](current/memory/spec/03-concepts-and-contracts.md), [제약·현재 설계·가정](current/memory/spec/05-constraints-design-assumptions.md), [결정 기록](../../../../context/project/decisions/2026-11-16-ai-workspace-context-adoption.md), [독립 검토 기록](records/2026-11-16-03-independent-review.md)의 발견과 처리, 산출물 지도에서 해당 파일 |
| `blog-write`·writing agent·글 Work의 Spec 기준을 고치거나 왜 이렇게 됐는지 설명한다 | [Ticket 05](current/memory/tickets/05-blog-write-round-loop.md), [회차 구조 결정 기록](../../../../context/project/decisions/2026-11-17-blog-write-round-loop.md), [재설계 기록](records/2026-11-17-04-blog-write-round-loop.md)의 3~6절(정정 원문, 외부 조사, 다른 모델의 독립 검토, 청사진)과 판단의 지위 표 |
| 글쓰기 기준의 위치와 Project 층 배치를 고치거나 왜 editorial을 옮겼는지 설명한다 | [이관 결정 기록](../../../../context/project/decisions/2026-11-17-editorial-into-project-context.md), 옛·새 위치 대응표 [`_archive/editorial-2026-11-17/README.archive.md`](../../../editorial-2026-11-17/README.archive.md), [이관 기록](records/2026-11-17-05-editorial-into-project.md)의 정정 원문과 판단의 지위 |
| 기준 본문과 형성 자료(`_background`)의 구성을 고치거나, 미완료 기준의 형성 자료를 채우거나, 왜 CONTENT-POLICY를 들였는지 설명한다 | [Ticket 06](current/memory/tickets/06-content-policy-adoption.md), [`context/CONTENT-POLICY.md`](../../../../context/CONTENT-POLICY.md), 정책 형성 자료의 [적용 현황](../../../../context/_background/content-policy/context.md#적용-현황)(적용·미완료 목록과 원천), [결정 기록](../../../../context/project/decisions/2026-11-17-content-policy-adoption.md)의 기각한 대안, [도입 기록](records/2026-11-17-06-content-policy-adoption.md)의 승인 원문·적용안과 실제 결과의 차이·판단의 지위. 특정 기준의 형성 이유는 그 기준의 `_background/README.md`에서 시작한다 |
| 첫 글로 적용을 확인한다 | [품질과 완료 판단](current/memory/spec/04-quality-and-completion.md), [Ticket 04](current/memory/tickets/04-first-article-application.md), [Project 맥락 선택](current/memory/project-context.md)의 발행 현황. 글을 쓰는 방법 자체는 `blog-write`가 정한다 |
| 사용자가 왜 이렇게 정했는지, 또는 무엇이 아직 사용자 확인 전인지 알아야 한다(결과 보고나 작업 논의 전) | 지금 남은 판단은 [state](current/state/index.md)의 다음 행동. 판단의 근거는 1차는 [분석·판단 기록](records/2026-11-16-01-analysis-and-decisions.md)의 단계별 원문과 판단의 지위 표, 재설계는 [재설계 기록](records/2026-11-17-04-blog-write-round-loop.md)의 판단의 지위 표(특히 Main의 해석으로 표시한 행), 이관과 CONTENT-POLICY는 [이관 기록](records/2026-11-17-05-editorial-into-project.md)과 [도입 기록](records/2026-11-17-06-content-policy-adoption.md)의 판단의 지위 표. 더 필요하면 [source](source/index.md)의 대화 원문 위치 |
| 무엇을 그대로·적응·제외했는지, 어떻게 검증했는지 확인한다 | [적용 기록](records/2026-11-16-02-application.md), [독립 검토 기록](records/2026-11-16-03-independent-review.md), source의 Reference 판본 |
| 이전 작업에서 실제로 무슨 일이 있었는지 본다 | source에 연결된 `_archive/` 경로. 그 안의 기준을 현재 기준으로 옮기지 않는다. 그 가운데 회차 운영 규칙과 결정권은 `blog-write`에 의도적으로 빌려 왔으니 재설계 기록의 5절과 8절을 함께 본다. 내린 skill·agent 파일은 `_archive/harness/`에 있다. |

맡은 범위의 목표·이유·조건·확정된 것과 미정·다음 행동을 설명할 수 있으면 과업으로 돌아간다. 공백이 있으면 [Work 지침](../../CLAUDE.archived.md)에 따라 필요한 본문·원문을 더 읽는다.
