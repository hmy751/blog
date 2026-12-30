# decisions — 여러 기준에 걸친 결정

이 폴더는 여러 글쓰기 기준에 걸치거나, 기준을 적용하는 skill·agent, `context/` 구조를 바꾼 결정의 이유를 보존한다. 무엇을 골랐고 왜 골랐는지, 기각한 대안과 다시 볼 신호를 남긴다. 현재 답은 각 본문(`common/`, `current/`, `guidance/`)이 소유하며, 결정 기록이 현재 기준을 대신하지 않는다.

## 지금 유효한 결정

아래 다섯 개가 지금 구조와 기준을 설명한다. 일부가 뒤의 결정으로 바뀐 기록은 머리말의 `partially_superseded_by`에 바뀐 부분을 적었다.

| 결정 | 정한 것 |
| --- | --- |
| [2026-12-30 시스템 메인테이너와 운영 지침의 닫힌 면](2026-12-30-blog-system-maintainer.md) | `@system-maintainer`, `guides/` 네 지침의 열린 면과 닫힌 면, 하네스 수정의 위임과 훅, 일급 에이전트 넷의 옛 이름과 지금 이름 |
| [2026-12-30 최상위 글쓰기 기준, 설계 조언자, 독립 평가지](2026-12-30-blog-eval-and-design-advisor.md) | `north-star.md`, 일급 에이전트 셋, `blog-eval`, `context/`와 `guides/`의 경계 |
| [2026-12-29 글쓰기 하네스 개편](2026-12-29-writing-harness-overhaul.md) | `blog-write` 다섯 단계, 열린 면과 닫힌 면, 영구 기준 세 개, `.agents/` 정본 |
| [2026-12-28 형성 자료를 둘 곳](2026-12-28-background-placement.md) | 지침과 단일 파일 기준의 `_background/` 위치 |
| [2026-12-28 Work를 `_threads`로](2026-12-28-work-to-threads.md) | 작업 단위의 구성과 형성 자료 지침의 분리 |

## 대체된 결정

[`superseded/`](superseded/)에는 뒤의 결정이나 개편으로 더는 현재 구조를 설명하지 않는 기록을 둔다. 지난 판단의 이유를 대조할 때만 읽고 지금 따를 기준으로 쓰지 않는다. 옮길 때 깨진 링크만 고쳤으므로 머리말의 `status: accepted`는 당시의 상태다. 지금 상태는 이 표를 따른다.

| 기록 | 이어받거나 대체한 것 |
| --- | --- |
| [2026-11-17 본문과 형성 자료를 나누는 CONTENT-POLICY](superseded/2026-11-17-content-policy-adoption.md) | [2026-12-28 형성 자료 위치](2026-12-28-background-placement.md), [2026-12-30](2026-12-30-blog-eval-and-design-advisor.md)의 `guides/CONTEXT.md` 통합. 본문과 형성 자료를 나누는 원칙은 이어진다 |
| [2026-11-17 editorial을 context/project로](superseded/2026-11-17-editorial-into-project-context.md) | [2026-12-29](2026-12-29-writing-harness-overhaul.md)의 기준 재구성과 `project/` 폴더 제거. 공개 경계를 `common/`에 두는 판단은 이어진다 |
| [2026-11-17 blog-write 회차 구조](superseded/2026-11-17-blog-write-round-loop.md) | [2026-12-29](2026-12-29-writing-harness-overhaul.md)의 다섯 단계 |
| [2026-11-16 ai-workspace의 Project·Work](superseded/2026-11-16-ai-workspace-context-adoption.md) | [2026-12-28 Work를 `_threads`로](2026-12-28-work-to-threads.md), [2026-12-29](2026-12-29-writing-harness-overhaul.md). `common/`·`current/`의 구분은 이어진다 |
| [2026-07-28 장기 작업 단위의 context 층](superseded/2026-07-28-work-unit-context-layer.md) | [2026-11-16](superseded/2026-11-16-ai-workspace-context-adoption.md) |
| [2026-07-28 blog-write dispatcher](superseded/2026-07-28-blog-write-dispatcher-boundary.md) | [2026-11-16](superseded/2026-11-16-ai-workspace-context-adoption.md) |
| [2026-05-04 하네스 관찰자 agent](superseded/2026-05-04-harness-observer.md) | [2026-12-29](2026-12-29-writing-harness-overhaul.md)의 agent 축소 |
| [2026-05-04 editorial 층위 재정리](superseded/2026-05-04-editorial-layer-restructure.md) | [2026-12-29](2026-12-29-writing-harness-overhaul.md)의 기준 재구성 |

결정이 부분만 바뀌었으면 옮기지 않고 머리말에 바뀐 부분을 적는다. 지금 구조를 설명하는 내용이 남지 않았을 때 `superseded/`로 옮기고 이 표에 한 줄을 더한다.

## 언제 기록을 남기나

이 폴더와 각 기준의 `_background/records/` 가운데 어디에 둘지는 [BACKGROUND의 결정 기록을 둘 곳](../../guides/BACKGROUND.md#결정-기록을-둘-곳)을 따른다. 어느 쪽이든 아래 조건과 형식은 같다.

모든 변경에 기록을 만들지는 않는다. 다음 중 하나에 해당하면 남긴다.

- 새 영구 기준, 새 글쓰기 단계, 새 writing agent 역할을 더한다.
- `common/`의 `north-star`·공개 경계나 `guidance/`의 `voice`·`visuals`·`publish`처럼 여러 글에 영향을 주는 기준을 바꾼다.
- Claude·Codex writing agent 정의나 writing skill의 흐름을 바꾼다.
- `context/`·`guides/`·`_threads/`의 구조와 운영 기준을 바꾼다. `guides/`의 지침 하나의 뜻만 바꾸는 기록은 그 지침의 `_background/records/`에 둔다.
- 사용자 피드백이나 발행글 분석에서 반복된 문제를 일반 기준으로 올린다.
- 이유를 잃으면 다음 작업이 같은 논쟁을 되풀이할 선택이거나, 특정 신호가 나타나면 다시 판단해야 하는 선택이다.

오타, 링크·문서 정렬 같은 운영 정리, 이미 합의한 기준의 표현만 다듬는 변경은 기록하지 않는다.

## 무엇을 남기나

배경(무슨 작업에서 문제가 드러났나), 문제(기존 기준이 무엇을 놓쳤나), 결정(무엇을 어디에 바꿨나), 범위, 비목표(과잉 적용을 막는 구역), 근거(발행글·원고 작업·사용자 피드백·원천), 후속 점검을 담는다. 파일 이름은 `YYYY-MM-DD-주제.md`다. 이전 기록은 날짜·관련 커밋·상태를 본문 머리에 적었고, 2026-11-16 이후 기록은 frontmatter에 적는다. 어느 쪽이든 날짜와 상태(`accepted`, `superseded`, `draft`)를 찾을 수 있으면 된다.

과거 자료에 없는 대안이나 이유를 추정해 채우지 않는다. 결정이 대체되면 지난 기록을 지우지 않고 상태와 대체한 결정을 연결한다. 사용자 발화가 판단 근거면 원문을 짧게 남긴다.

## 다른 곳에 있는 기록

한 기준에만 속하는 결정 기록은 그 기준의 `_background/records/`에 있다. 2026-11-17에 [본문과 형성 자료를 나누면서](superseded/2026-11-17-content-policy-adoption.md) 이 폴더에 있던 기록 15개를 해당 기준 옆으로 옮겼다. 파일 이름과 본문은 그대로이고 링크만 고쳤다.

| 옮긴 기록 | 지금 위치 |
| --- | --- |
| reader-flow 렌즈의 형성(2026-05-03~05-08, 10개) | [reader-flow/_background/records/](../../_archive/guidance-2026-12-29/lenses/reader-flow/_background/README.md) |
| artifact gap guard(2026-05-04) | [supporting-materials/_background/records/](../../_archive/guidance-2026-12-29/lenses/supporting-materials/_background/README.md) |
| 글 유형 material signature, series-pilab 권한 낮추기·삭제(2026-05-03~05-08, 3개) | [article-types/_background/records/](../../_archive/guidance-2026-12-29/article-types/_background/README.md) |
| 이해와 판단의 연결 기준(2026-05-03) | [developer/_background/records/](../../_archive/guidance-2026-12-29/lenses/developer/_background/README.md) |

2026-11-17까지 이 기록은 `editorial/decisions/`에 있었다. 파일 이름과 본문은 그대로 옮겼고, 본문 안의 링크만 새 위치로 고쳤다. 기록 안에 적힌 `editorial/...` 경로는 그 결정을 내린 때의 위치다. 그 기준들은 2026-12-29에 보관했으며 [guidance 보관본](../../_archive/guidance-2026-12-29/README.md)에서 찾는다. 지금 적용할 기준은 [guidance 안내](../guidance/INDEX.md)에 있다. 결정의 근거로 쓰인 2026-05-01 감사 기록은 [보관본](../../_archive/editorial-2026-11-17/audits/2026-05-01-harness-posts-audit.md)에 있다.

사이트 구현과 사이트 전용 agent·skill의 결정은 [site/decisions/](../../site/decisions/)에 남긴다.
