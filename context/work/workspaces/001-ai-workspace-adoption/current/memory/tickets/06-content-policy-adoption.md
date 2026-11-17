# 06 CONTENT-POLICY와 형성 자료 적용

## 맡은 결과와 범위

글쓰기 기준마다 지금 적용할 본문과 그 본문이 왜 이렇게 됐는지 알려 주는 형성 자료를 나눠 가까이 둔다. 그래서 기준을 고치는 사람이 날짜별 결정 기록 여러 개를 직접 조립하지 않고, 한 기준의 `_background/context.md`에서 지금 모습의 이유를, `evidence.md`에서 사용자 원문을 찾게 한다. 평소 원고 작업은 계속 `INDEX.md`(본문)만 읽는다.

범위는 사용자가 승인한 다섯 단계 적용안이다(2026-11-17, [기록](../../../records/2026-11-17-06-content-policy-adoption.md#3-승인)). `context/CONTENT-POLICY.md`를 blog에 맞게 들이고, 형성 자료를 찾을 수 있는 기준부터 폴더 단위로 바꾸고, 문서별 결정 기록을 그 기준의 `_background/records/`로 옮기고, 형성 맥락과 근거를 원천에서 복원하고, 옛 경로를 남기지 않는다. Work 적용, SYSTEM-GUIDANCE·WRITING-FORMAT 도입, 기준 본문의 재작성은 범위 밖이다.

## 실행 맥락과 접근

- 정책 원본은 ai-workspace Reference(commit `eb27d21a`)의 `reference-project/context/CONTENT-POLICY.md`와 `_background` 실례다. 2026-11-16 1차 적용 때 Main이 이 정책을 뺐고 사용자가 정한 제외가 아니었다([적용 기록](../../../records/2026-11-16-02-application.md)의 제외 행).
- 이 Ticket은 editorial 이관([이관 기록](../../../records/2026-11-17-05-editorial-into-project.md)) 직후, 커밋 전에 시작했다. 이관으로 `context/project/guidance/`·`common/`·`decisions/`에 들어온 기준과 결정 기록이 대상이다.
- 형성 원천은 결정 기록, 커밋 본문, `_archive/editorial-2026-11-17/`의 2026-05-01 감사 기록, 사용자 로컬의 Codex 세션 기록(2026-05, 07-27)이다. Claude Code 세션 원문은 2026-11-09 이후만 남아 있다.

## 완료 조건과 확인 방법

- 정책 본문과 정책 자체의 형성 자료가 있고, 적용한 기준·미완료 기준·적용하지 않은 영역이 [적용 현황](../../../../../../_background/content-policy/context.md#적용-현황)에 드러난다.
- 폴더로 바꾼 기준마다 README가 두 층의 역할을 설명하고, `INDEX.md`가 본문이며, `_background/`에 context·evidence(기록이 있으면 records)가 있다. 형식을 채우려는 빈 파일이 없다.
- 옛 경로의 파일이 연결 안내로 남지 않고, 현재 문서·skill·agent의 링크가 새 위치를 가리킨다.
- `blog-harness-observer`의 점검 결과를 Main이 처리했다.
- 사용자가 결과를 보고 커밋을 승인했다.
- `INDEX.md`만으로 기준을 적용하는지, `_background`를 기본 입력처럼 읽게 되는지는 [Ticket 04](04-first-article-application.md)의 첫 글에서 본다. 이 Ticket의 완료가 그 확인을 대신하지 않는다.

## 현재 상태와 실제 결과

작성과 observer 처리 끝, 사용자 보고 전, 커밋 전. 커밋 전에 저장소 공개 여부를 사용자가 확인해야 한다.

- 정책: `context/CONTENT-POLICY.md`와 `context/_background/content-policy/`(README·context·evidence).
- 폴더로 바꾼 기준 여덟 개: `guidance/writing-stages/`, `guidance/article-types/`, `guidance/reference-use/`(페이지 리듬 패턴을 `INDEX.technical-blog-page-cadence.md`로 합침, `reference-patterns/` 폴더 없앰), `guidance/lenses/reader-flow/`, `guidance/lenses/supporting-materials/`, `guidance/lenses/developer/`, `guidance/lenses/portfolio-signal/`, `common/public-boundary/`. 본문 내용은 바꾸지 않았다.
- 결정 기록 15개를 기준 옆으로 옮겼다(reader-flow 10, supporting-materials 1, article-types 3, developer 1). `decisions/`에는 여러 기준·구조에 걸친 8개가 남았다.
- 근거: 읽기 전용 subagent 둘의 조사로 각 evidence에 Codex 세션의 사용자 원문을 발췌했고, 결정 기록 요약과 원문이 다른 곳을 "기록과 다른 점"으로 적었다. 이 발췌를 원본과 다시 대조한 것은 subagent와 Main이며, 기록 담당자는 대조하지 않았다.
- 미완료: voice, edit-patterns, output-contracts, prepublish-check, guidance README, `common/blog.md`·`current/publishing.md`, Project·context 관리 진입 문서. 원천 위치와 이유는 적용 현황에 있다. 언제 채울지는 정하지 않았고 "다음에 그 기준을 고칠 때"가 Main의 잠정 기본값이다.
- 결정 기록: [`2026-11-17-content-policy-adoption.md`](../../../../../../project/decisions/2026-11-17-content-policy-adoption.md). 2026-11-16 결정에 대체 표시를 했다.
- observer: 판정 adjust. P1-1(decisions와 records를 가르는 문장이 실제 이관 기준과 어긋남)은 CONTENT-POLICY의 새 절 [결정 기록을 둘 곳](../../../../../../CONTENT-POLICY.md#결정-기록을-둘-곳)에 "기록이 주로 무엇의 의미를 형성했는가"로 기준을 한 번 적고 다른 문서는 그 절로 연결해 처리했다. 단일 파일 기준의 기록 위치(P2)도 같은 절에 넣었고, observer 정의(Claude·Codex)에 records 위치와 CONTENT-POLICY 조건을 더했고, P3 대부분을 고쳤다. 001 current에 대한 지적은 기록 담당자의 반영으로 이미 처리돼 있었다. 상세는 [도입 기록 6절](../../../records/2026-11-17-06-content-policy-adoption.md#6-observer-점검과-처리).
- 링크 검사(Main, observer 처리 뒤): 현재 Markdown 링크 1016개 가운데 깨진 41개는 이전부터 있던 것이고 anchor 오류는 0개였다.
- 공개 여부(P3-10, 미정): 각 evidence에 사용자 원문 발화와 로컬 세션 경로가 들어 있다. 원격은 GitHub `hmy751/blog`이고 공개 여부는 Main이 확인하지 못했다(`gh` 응답 없음).
- 남은 것: 사용자에게 결과 보고, 저장소 공개 여부와 evidence의 원문·경로 처리 확인, 주제별 커밋 승인.
