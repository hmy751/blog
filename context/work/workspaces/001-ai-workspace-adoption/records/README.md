# Records

이 폴더는 이 Workspace에서 판단하고 결과를 만든 과정과, 다시 판단할 때 필요한 근거를 보존한다. 현재 결과와 다음 판단은 [state](../current/state/index.md)가 연결한다.

## 사람이 읽는 기록

- [2026-11-16 분석과 판단](2026-11-16-01-analysis-and-decisions.md): ai-workspace를 blog에 어떻게 적용할지 분석한 과정, 사용자의 두 정정과 결정, 그 뒤의 아카이브 커밋·구조 작성·첫 기록·독립 검토와 수정의 경과. 계획과 달리 보관본의 검토 절차와 변경 권한이 `blog-write`에 들어온 사실도 여기 있다. Main의 제안, 사용자가 채택한 것, Main의 해석을 나눠 적고, 판단을 바꾼 사용자 발화를 원문으로 남긴다. 2026-11-16 시점의 미확인 판단 목록도 여기 있으며, 그 뒤 정리된 것은 2026-11-17 기록과 state를 본다.
- [2026-11-16 적용 기록](2026-11-16-02-application.md): Reference 판본, 책임별로 그대로 둔 것·적응한 것·뺀 것, 보존한 것, 검증 결과와 확인하지 못한 범위.
- [2026-11-16 독립 검토](2026-11-16-03-independent-review.md): 검토자에게 준 지시, 검토한 상태의 hash, 발견과 각 처리.
- [2026-11-17 blog-write 회차 구조 재설계](2026-11-17-04-blog-write-round-loop.md): 1차 결과 보고 뒤 사용자가 `blog-write`가 `development` 흐름을 그대로 따랐다고 정정한 데서 시작해, 외부 조사(출처와 핵심), 다른 모델의 독립 검토(발견과 Main의 판단), 청사진 두 장, 진행 지시와 실제 적용까지. 판단을 바꾼 사용자 발화를 원문으로 남기고, "청사진대로 진행"을 무엇의 승인으로 봤는지 같은 Main의 해석을 따로 표시한다. 1차의 "사용자 확인 전" 항목이 어떻게 정리됐는지도 여기서 찾는다.
- [2026-11-17 editorial을 context/project로 옮김](2026-11-17-05-editorial-into-project.md): editorial 폴더가 그대로인 것을 사용자가 정정한 원문, "editorial등"을 agent 정리로 좁게 읽은 Main의 오독과 "통합" 범위 질문의 답, 옮긴 층 배치와 보관, 앞선 계획(Project 정리, Personal 층)과의 관계.
- [2026-11-17 CONTENT-POLICY와 형성 자료를 들임](2026-11-17-06-content-policy-adoption.md): 커밋 전에 ai-workspace의 `_background`·CONTENT-POLICY를 보자는 요청과 "제안대로 진행하자" 승인의 원문, 11-16에 Main이 이 정책을 뺐던 경위, 분석 보고의 수치 정정, 언어 정정, 적용안과 실제 결과의 차이(기준 여덟 개의 폴더화, 결정 기록 15개 이동, Codex 세션 원문 조사)와 판단의 지위. 적용 범위와 미완료 기준의 정본은 `context/_background/content-policy/context.md`다.

## 변경 전 상태

- [`preflight/`](preflight/): 적용 전에 blog의 git 상태와 instruction 파일을 관찰한 receipt. 임시 위치의 원본과 SHA-256이 같은지 확인한 사본이다(`2d661c36f3ce80b1ce70d4f51c8c43a2675ac0e977a5e610fd596ea1e30c90f5`). 한 번의 관찰이며 원자적 snapshot이나 작성자를 증명하지 않는다.
