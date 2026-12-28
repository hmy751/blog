# 2026-11-17 editorial을 context/project로 옮김

`blog-write` 회차 구조 재설계를 보고받은 사용자가 `editorial/`이 그대로 남은 것을 정정했고, Main이 글쓰기 기준의 Owner를 `context/project/`로 옮겼다. 이 기록은 그 정정의 원문, 앞선 해석이 어디서 어긋났는지, 실제로 옮긴 결과와 확인 범위를 남긴다. 현재 결정의 정본은 [결정 기록](../../../../../context/project/decisions/2026-11-17-editorial-into-project-context.md)이고, 옛 위치와 새 위치의 대응표는 [editorial 보관본 안내](../../../../editorial-2026-11-17/README.archive.md)에 있다.

## 읽는 방법

- 근거는 Main 세션 원문의 L3392–L3900이다. 이 구간의 사용자 발화는 L3453 하나다. 압축이 L3426에 한 번 있고, 압축 요약(L3427)은 원문 대신 쓰지 않았다.
- 실제 결과는 working tree의 결정 기록, 보관본 안내, `context/project/`의 파일 목록, 001 문서의 링크로 대조했다. Main이 돌린 링크 검사는 다시 돌리지 않았다.

## 앞선 보고와 사용자 정정

재설계를 마친 Main의 보고(L3416)는 끝에 확인할 가정 두 가지를 올렸다. 하나는 "청사진대로 진행해봐"를 세 추천의 승인으로 읽었다는 것이고, 다른 하나는 다음과 같다.

> "**"editorial등"이 agent 말고 무엇을 더 가리키는지 분명하지 않았습니다.** editorial의 기준 문서는 지금 위치에 그대로 두었습니다." (L3416)

사용자는 커밋 대신 다음과 같이 답했다.

> "너무 아쉬운데 editotiral폴더도 그대로이고 context에 이관했을줄 알았거든 내용들 기존 판본은 아카이빙하고 그리고 project나 내부 층위가 안 맞으면 blog 고려해서 다듬든지 아무튼 너무 아쉬운데 여전히 그대로 대부분 있고" (L3453)

이 정정으로 열려 있던 두 질문이 닫혔다.

- **"통합"의 범위**: L2250에서 사용자가 "editorial을 반영할거면 통합을 해야한다"고 했을 때 Main은 흐름의 통합으로 읽고 폴더 이동은 제안하지 않았다(L2440). 독립 검토는 이를 미확정으로 짚고 (가) 그대로, (나) editorial을 guidance 본체로 인정하고 껍데기를 줄임, (다) editorial을 옮김 가운데 (나)를 추천했다. 사용자는 답하지 않았고 청사진은 Project 정리를 "첫 글 뒤"로 미뤘다. L3453은 사용자가 처음부터 내용의 이관, 곧 (다)에 가까운 결과를 기대했음을 보여 준다.
- **"editorial등"의 뜻**: L2837 "editorial등 기존 에이전트나 이런건 삭제보단 잘 archive에 저장해서 놔줘"를 Main은 agent 정리로 좁게 읽고 editorial 문서는 그대로 두었다. 이전 기록(2026-11-17-04)도 이 범위를 "원문만으로 분명하지 않다"며 열린 채로 두었다. 사용자는 editorial의 내용도 옮기고 기존 판본은 보관하라는 뜻이었다고 정정했다. 결정 기록은 이를 "'editorial등'을 agent 정리로만 읽고"라고 적는다.

사용자가 정한 것은 셋이다. editorial의 내용을 context로 옮긴다. 기존 판본은 보관한다. Project나 내부 층위가 맞지 않으면 blog에 맞게 다듬는다. Main은 추가 질문 없이 이 지시로 작업을 시작했다(L3476 계획).

## Main이 한 일

Main은 `editorial/`, `context/project/`, ai-workspace Reference의 Project 구조를 대조한 뒤(L3478–L3577) 다음과 같이 옮겼다(L3587–L3860). 판단과 수정은 모두 Main의 것이다.

- **보관**: 옮기기 직전의 `editorial/` 전체를 `_archive/editorial-2026-11-17/`에 복사하고 `editorial/` 폴더를 없앴다. 보관본의 `README.md`는 그때의 editorial 색인이고, 안내문 `README.archive.md`만 새로 썼다. 2026-05-01 감사 기록은 옮기지 않아 보관본에만 있다. 이 판본에는 같은 날 회차 구조 재설계로 고친 내용이 반영돼 있고, 그 전 판본은 커밋 `e5214e4`에 있다.
- **층 배치**:
  - `guidance/`: 글쓰기 단계(`writing-stages.md`, 이전 `core/workflow.md`), 결과 계약, 글 유형, 레퍼런스 사용, `reference-patterns/`(이전 `reference-profiles/`), 렌즈 여섯 개(`lenses/`), 발행 전 확인(`prepublish-check.md`). guidance README가 editorial 색인의 "언제 무엇을 읽는가", "반드시 지키는 것과 비춰 보는 것", "렌즈는 단계가 아니다"를 이어받았다.
  - `common/public-boundary.md`: 이전 `guards/source-policy.md`. 무엇을 공개하지 않는지는 한 단계의 기준이 아니라 블로그 전체의 제약이라 common에 뒀다. `common/blog.md`는 요약, 이 문서는 상세 정본이다.
  - `decisions/`: 이전 `editorial/decisions/`의 기록 21개(이번 결정 기록을 더해 지금 22개). 파일 이름과 본문은 그대로이고 링크만 고쳤다. 기록 조건과 형식은 `decisions/README.md`에 합쳤다.
- **blog에 맞춘 다듬기**: 렌즈는 하위 폴더로 유지했다. 단계와 렌즈의 구별이 이 기준의 핵심이라는 이유다. 옮긴 문서의 YAML 머리말을 본문 첫 문단으로 바꾸고 제목과 자기 위치를 가리키는 문장을 고쳤다. 기준 본문은 다시 쓰지 않았다. 사이트 계약(`site/docs/`, `site/decisions/`)은 옮기지 않고 경로 문장만 고쳤다.
- **진입점과 소비자**: root `CLAUDE.md`·`README.md`, `context/README.md`·`USAGE.md`, Project README·MAINTENANCE·common README, 스킬(`blog-write`, `record-work`, `create-context-workspace`), writing agent의 Claude·Codex 정의, Work 지침과 운영 문서, `content/` 안내, `site/` 안내의 `editorial/` 경로를 새 위치로 바꿨다. 링크는 스크립트로 재작성했다. 001의 records 안 editorial 링크는 보관본을, current 문서의 링크는 새 위치를 가리키게 돌렸다.
- **2026-11-16 결정**: "editorial을 옮기지 않는다"는 비목표와 guidance·decisions의 정본 위치 부분이 새 결정으로 대체됐다고 표시했다.
- **결정 기록**: [`context/project/decisions/2026-11-17-editorial-into-project-context.md`](../../../../../context/project/decisions/2026-11-17-editorial-into-project-context.md)에 배경(L3453 원문), 문제, 결정, 범위, 비목표, 근거(Project 관리 계약의 주제별 Owner 이동 절차, Reference Project README), 후속 점검을 남겼다.

## 앞선 계획과의 관계

- **Project guidance 껍데기 정리**: 재설계 때 "첫 글 뒤"로 미룬 일이 이번에 사실상 수행됐다. 독립 검토가 지적한 껍데기 문제(guidance·decisions가 위치 안내뿐)는 정본을 옮겨 해소했다. 다만 독립 검토가 함께 제안한 REFERENCE·MAINTENANCE 축소는 하지 않았고, 이번 결정의 범위에도 없다.
- **Personal 층**: 여전히 만들지 않았다. 결정 기록은 저자 개인에게 붙은 `edit-patterns`를 guidance 렌즈로 두고 Personal 층을 만들 때 옮길 첫 후보로 적었다.
- **기준 본문**: 다시 쓰지 않았다. 결정 기록의 후속 점검은 공개 원칙이 `common/blog.md`, `public-boundary.md`, `voice` 렌즈에서 세 번 말해지는 것과 guidance 본문에 남은 영어 제목·editorial 시절 서술을 첫 글에서 보자고 한다.

## 판단의 지위

| 판단 | 근거 위치 | 지위 |
| --- | --- | --- |
| editorial의 내용을 context로 옮기고 기존 판본은 보관한다 | L3453 | 사용자 정정이자 지시 |
| "통합"에 editorial 이동까지 포함된다 | L2250, L2440, L3453 | 사용자가 L3453으로 답함. 앞선 Main의 "흐름의 통합" 해석은 좁았다 |
| L2837 "editorial등"을 agent 정리로 좁게 읽고 editorial을 남긴 것 | L2837, L3416, L3453 | Main의 오독. 사용자가 정정했다 |
| 층 배치(guidance, `common/public-boundary.md`, decisions)와 렌즈 하위 폴더 유지 | L3587–L3860, 결정 기록 | Main 결정. 사용자가 "blog 고려해서 다듬든지"로 맡긴 범위 안의 선택이며 항목별 확인은 없다 |
| 기준 본문은 다시 쓰지 않고 머리말과 자기 위치만 고친다 | 결정 기록 | Main 결정 |
| 감사 기록(2026-05-01)은 옮기지 않고 보관본에만 둔다 | 보관본 안내 | Main 결정 |
| Personal 층은 계속 미루고 `edit-patterns`를 첫 후보로 둔다 | 결정 기록 | Main 결정. 첫 글 뒤에 본다 |

## 확인 범위와 남은 것

- **링크**: Main의 검사(L3869)에서 현재 문서의 링크 646개 가운데 41개가 열리지 않았다. Main은 41개가 모두 원래부터 있던 사이트 절대 경로 이미지와 로컬 절대 경로이고 이번 이동으로 깨진 것은 없다고 판단했다. 이 기록을 쓴 뒤 001 안의 링크는 기록 담당자가 다시 검사했다.
- **observer**: Main이 이동에 대한 `blog-harness-observer` 점검을 띄웠다(L3888). 결과는 이 범위에 없다.
- **실제 사용**: 옮긴 구조로 실제 글을 써 본 적은 없다. Project README → guidance README → 필요한 문서로 기준을 찾을 수 있는지는 첫 글에서 본다(결정 기록의 후속 점검).
- **커밋**: 없다. 보관 커밋 `e5214e4` 위의 모든 변경이 커밋 전이다.

## 출처

- 사용자 발화: L3453(`origin.kind`가 `human`). 그 앞의 `/compact` 실행 기록은 L3429다.
- Main의 앞선 보고 L3416, 이번 작업 계획 L3476, 대조 L3478–L3577, 이동과 수정 L3587–L3860, 링크 검사 L3861–L3869, observer와 기록 호출 L3887–L3888.
- 주입 지침, 압축 요약, 도구 결과, 세션 맥락의 개인 정보는 사용자 발화로 세지 않았고 옮기지 않았다.
