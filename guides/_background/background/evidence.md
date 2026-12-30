# 형성 자료 지침과 본문 구성 원칙의 근거

[CONTEXT 지침](../../CONTEXT.md)의 본문 구성 원칙(이전 [CONTENT-POLICY](../../../_archive/context-meta-2026-12-30/CONTENT-POLICY.md)), [BACKGROUND 지침](../../BACKGROUND.md), [형성 맥락](context.md)의 근거가 되는 사용자 발화, 이전 적용 기록, Reference 원문을 모았다. 사용자 발화와 AI가 쓴 기록의 요약을 구별해 적는다.

## 사용자의 요청과 승인

2026-11-17, editorial을 Project로 옮긴 변경을 커밋하기 직전의 요청이다. 원문 위치는 사용자 로컬의 Claude Code 세션 기록(세션 ID `a1802f6b`), 08:30(UTC) 메시지다.

> 좋아 커밋하기전에 ai-workapce _background 구조랑 배경 목적 보고 CONTENT-POLICY에 관련되있는거로 아는데 잘 확인해서이것도 context쪽에 반영하자 일단 분석부터 해봐

Main은 Reference의 정책과 `_background` 예시, blog의 지금 상태를 분석해 다섯 단계 적용안과 대안 하나를 보고했다. 적용안의 요지는 정책을 blog에 맞게 들이고, 형성 자료가 있는 본문부터 폴더 단위로 바꾸고, 문서별 결정 기록을 그 본문의 `_background/records/`로 옮기며, 여러 본문에 걸친 기록은 decisions에 남기는 것이다. 대안은 decisions를 기록 보관소로 두고 각 `_background`에는 context·evidence만 두는 안이었다. 사용자의 답(같은 세션, 08:36 UTC):

> 그래 제안대로 진행하자

이 승인은 위 적용안에 대한 것이다. SYSTEM-GUIDANCE·WRITING-FORMAT 도입이나 Work 적용까지 승인한 것으로 넓히지 않는다.

## 형성 자료 지침을 나누자는 요청

2026-12-28, dev-reference의 `_background`·`_threads` 규격을 blog에 적용할지 비교한 뒤의 사용자 답이다(Claude Code 세션 ID `a08ac072`). AI는 blog의 `_background`에 이미 같은 원칙이 있으니 그대로 두자고 제안했었다.

> 스펙 티켓은 빼는데 recover, source 등 이런건 남기면 좋게고 background에 대한 지침은 나누며 좋겠어 기존에 있더라도 명확하게 보이게

## 위치가 정리됐는지 묻고 고치게 한 요청

2026-12-28, 위 지침을 나눈 작업을 마친 뒤 같은 세션(`a08ac072`)에서 사용자가 한 말이다.

09:27(UTC)
> 내부에 _background는 다 위치가 정리된건가?

09:28(UTC)
> 안됐으면 시켜 시키고 서브 띄워서 잘 됏나 확인 시키고  그다음 할만하면 또 수행자 시키고 해서 수정시켜

사용자는 위치가 정리됐는지 확인하고, 안 됐으면 고치고 검토까지 하라고 했다. 어디로 옮길지, 단일 파일 기준의 형성 자료를 어떤 모양으로 둘지는 Main이 제안하고 정했다. 사용자가 그 위치와 방식을 구체적으로 지정한 것은 아니다.

## 2026-11-16에 이 정책을 뺀 기록

첫 적용 때 Main이 남긴 적용 표(001 Workspace [적용 기록](../../../_archive/work-2026-12-28/workspaces/001-ai-workspace-adoption/records/2026-11-16-02-application.md) L33)의 해당 행:

> | `context/CONTENT-POLICY.md`, `_background/` | 없음 | 제외 | blog는 선택 이유를 decision 기록과 Work records에 남긴다 |

같은 Workspace의 제약 Spec(`current/memory/spec/05-constraints-design-assumptions.md` L16)도 "Reference의 형성 자료 정책(`_background`, CONTENT-POLICY)과 SYSTEM-GUIDANCE·WRITING-FORMAT은 들이지 않았다"고 적었다. 두 기록 어디에도 이 제외를 사용자가 정했다는 발화는 없다. 그날 사용자가 정한 것은 이전 workspace를 보관하는 것과, 표면이 아니라 각 요소가 왜 생겼는지로 보라는 방향이었다([그날의 분석 기록](../../../_archive/work-2026-12-28/workspaces/001-ai-workspace-adoption/records/2026-11-16-01-analysis-and-decisions.md)).

## 적용 직전 blog의 형성 자료 상태

2026-11-17 분석 때 Main이 직접 확인한 사실이다.

- `context/project/decisions/`에 결정 기록 22개가 날짜순으로 있었다. 그 가운데 reader-flow 렌즈를 고친 기록이 10개였다(2026-05-03~05-08).
- reader-flow 렌즈가 지금 왜 이 모습인지 설명하는 문서는 없었다. 10개 기록을 날짜순으로 읽고 정정 절("2026-05-04 정정")과 `superseded by` 표시를 따라가야 했다.
- 사용자 발화를 인용 블록으로 보존한 기록은 2026-11-16 이후의 3개(Context 적용, 회차 구조, editorial 이관)뿐이었다. 2026-07-28 dispatcher 기록과 2026-05 기록 몇 개("내가 쓴 글", "힘 많이 빼도 된다" 등)는 발화의 일부를 따옴표로 문장 안에 넣었고, 나머지 2026-05 기록은 "사용자 피드백"을 요약만 했다. 분석 보고 때 Main은 이를 "원문이 남은 기록 3개"라고 말했는데, 인용 블록 기준의 수였다. 이 기록에서 바로잡는다.
- 형성 원천으로 쓸 수 있는 것: editorial 관련 커밋 33개의 본문, `_archive/`의 2026-05-01 감사 기록과 2026-07~08 workspace process 기록, 001 Workspace records, Codex 세션 기록(2026-05-02~05-09 blog 세션 50개). Claude Code 세션 원문은 2026-11-09 이후 것만 남아 있다.

## Reference 원문

ai-workspace Reference commit `eb27d21a`의 `reference-project/context/CONTENT-POLICY.md`를 원본으로 읽었다(2026-11-17). blog 판에서 바꾼 부분은 [형성 맥락](context.md#reference에서-가져온-것과-바꾼-것)에 있다. Reference가 이 정책을 만든 출발점으로 보존한 사용자 발화(Reference `context/_background/content-policy/evidence.md`, 2026-10-20 무렵):

> 거기에 주변에 그 본문을 이루어지게 한 뭐 의도 배경 기준 뭐 이런걸 거기 폴더에 두자는거야

이 발화는 ai-workspace의 문서 구성에 관한 것이다. blog가 정책을 들인 근거는 위의 2026-11-17 요청과 승인이며, Reference 발화는 정책의 원래 의도를 이해하는 데만 쓴다.
