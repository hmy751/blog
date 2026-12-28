# 2026-11-16 적용 기록

ai-workspace Reference를 blog에 적용하면서 책임별로 무엇을 그대로 두고, 적응하고, 뺐는지와 검증 결과를 남긴다. 적용 절차는 ai-workspace의 `apply-context-harness`를 따랐다([source](../source/index.md)).

## 판본과 시작 상태

- Reference: `ai-workspace` commit `eb27d21a3ff1c9cfcaf5a7eca0bf2350ec1248c4`. `reference-project/`와 적용 절차 스킬 모두 clean이었다.
- Target: blog `main`(HEAD `9f3b181`)에서 `harness/ai-workspace-context` 브랜치를 만들어 작업했다. 시작 시 working tree는 clean이었다([preflight receipt](preflight/)).
- 승인 범위: 사용자가 바로 앞 답의 1차 구성에 "좋아 니말대로"라고 하고, 아카이브 위치를 root `_archive`로 정하고 커밋을 지시했으며, "계속 진행해줘"라고 했다. 아카이브 위치는 Main이 `archive/workspaces/`를 제안했고 사용자가 `_archive`로 바꿨다. 이것을 1차 구성 전체의 승인으로 보고 별도 dry-run manifest 승인 없이 썼다. 이 가정은 [Spec 05](../current/memory/spec/05-constraints-design-assumptions.md)에도 남겼다.

## blog의 기존 Owner와 보호 대상

| 대상 | 기존 Owner | 이번 처리 |
| --- | --- | --- |
| 글쓰기 기준 | `editorial/` (core, lenses, guards, reference-profiles, audits) | 그대로. Project guidance가 정본 위치로 안내 |
| 사이트 계약 | `site/docs/` | 그대로. Project guidance가 안내 |
| 결정 기록 | `editorial/decisions/`, `site/decisions/` | 새 결정 1건 추가, 대체된 2건의 상태 표시 |
| 원고와 발행글 | `content/` | 그대로 |
| 이전 작업 단위 | `content/workspaces/` | `_archive/workspaces/`로 보관(사용자 결정) |
| router | `CLAUDE.md` 원본, `AGENTS.md` symlink | 같은 관례로 섹션 추가 |
| 스킬 | `.claude/skills/` 원본, `.agents/skills/` Codex 연결 | 같은 관례로 스킬 추가, `blog-write` 재작성 |
| writing agents | `.claude/agents/`, `.codex/agents/` | source-collector의 검색 영역만 고침 |

시작 상태에 사용자 변경이나 미추적 파일이 없어 적용 범위와 겹치는 충돌은 없었다.

## 책임별 매핑

| Reference Owner | blog 배치 | 처리 | 이유 |
| --- | --- | --- | --- |
| root `AGENTS.md`의 범위별 지침 | `CLAUDE.md` "작업 단위와 맥락" 섹션 | 적응 | blog의 router 원본이 `CLAUDE.md`다. 기존 지침을 바꾸지 않고 섹션을 더했다 |
| `context/README.md`, `USAGE.md` | 같은 경로 | 적응 | Personal이 없고, 예시를 글쓰기로 바꿨다 |
| `context/SYSTEM-GUIDANCE.md` | 없음 | 제외 | 체계 지침의 작성·분할 기준. blog는 하네스 변경을 decision 기록으로 관리한다. 대신 `CLAUDE.md`의 하네스 변경 기록 규칙과 `editorial/decisions/README.md`를 따른다 |
| `context/CONTENT-POLICY.md`, `_background/` | 없음 | 제외 | blog는 선택 이유를 decision 기록과 Work records에 남긴다 |
| `context/WRITING-FORMAT.md` | 없음 | 제외 | 전역 `ai-system_instruction-clarity.md`, `ai-system_human-readable-structure.md`로 대신한다 |
| `context/personal/` | 없음 | 제외(2차) | 저자의 글쓰기 기준은 지금 `editorial/` lens가 맡는다 |
| `context/project/` README·MAINTENANCE·REFERENCE | `context/project/` 같은 구조 | 적응 | 예시를 글쓰기로 바꿨다. Project 갱신 전용 스킬이 없어 관리 계약을 직접 적용하게 했다 |
| `project/common`, `current` | `common/blog.md`, `current/publishing.md` | 적응 | blog의 목적·독자·공개 원칙과 발행 현실을 다시 서술했다 |
| `project/guidance`, `decisions` | 각 README | 적응 | 정본을 옮기지 않았다. README가 `editorial/`, `site/docs/`, 각 `decisions/`를 안내한다 |
| `context/work/` 지침·Workspace 계약·Spec·Ticket 기준 | `context/work/` | 적응 | 아래 [Work 층과 스킬](#work-층과-스킬) |
| `spec-and-tickets/HISTORY.md`, Noline 증거 | 없음 | 제외 | Reference 자체의 형성 이력이다 |
| 샘플 Workspace, receipt, Python harness | 없음 | 제외 | 샘플 제품의 payload다 |
| `development` | `blog-write` | 적응 | 아래 [Work 층과 스킬](#work-층과-스킬). 개선 검토자의 입력은 Reference와 반대 방향으로 적응했다. Reference는 관련 본문과 선택 이유를 검증할 주장으로 주지만, `blog-write`는 Spec 파일·state·records·작성자의 선택 이유를 주지 않는다 |
| 보관된 작업의 `core/review-workflow.md` 입력·반환·회수 절 | `blog-write/references/review.md` | 가져옴(용어만 바꿈) | 사용자에게 "문서는 들여오지 않는다"고 했던 부분이다. 독립 검토가 찾아냈고 유지 여부는 사용자 확인 전이다([결정 기록](../../../../editorial-2026-11-17/decisions/2026-11-16-ai-workspace-context-adoption.md)) |
| 보관된 작업의 `core/workflow.md` 변경 권한 절 | `blog-write/SKILL.md`의 결정권 표, `common/blog.md`의 결정권 | 가져옴 | 위와 같다 |
| `record-work`, `create-context-workspace`, `work-discussion`, `shared/` | `.claude/skills/` 같은 이름 | 적응 | 아래 [Work 층과 스킬](#work-층과-스킬) |
| `explain`, `reconsider-work`, `improvement-loop`, `context-update` | 없음 | 제외(2차) | 1차 범위 밖이다. Project 갱신은 관리 계약을 직접 적용하고, 나머지는 Main이 요청에 따라 처리한다 |
| `.agents/skills/README.md`, `SKILLS-CONTENT-POLICY.md` | 없음 | 제외 | 스킬 목록은 root `CLAUDE.md`의 역할 표와 "작업 단위와 맥락"이 안내한다. 스킬의 형성 이유는 decision 기록에 둔다 |
| 도구 연결(`.claude/skills`·`.codex/skills` → `.agents/skills` 원본) | `.claude/skills` 원본 → `.agents/skills` symlink | 적응 | blog의 기존 관례다. blog는 `.codex/skills`를 쓰지 않는다 |

## Work 층과 스킬

Work 층과 세 스킬은 subagent 하나, `blog-write`는 다른 subagent 하나가 Reference와 blog 원자료를 읽고 적응했다. 두 subagent에게 준 지시에는 사용자의 결정과 경로 계획 말고도 Main이 정한 설계(스킬 원본 위치와 router 관례, 모드별 참여 역할·원고 변경 결정권·검토 입력)가 "사용자와 정한 결정"이라는 제목 아래 함께 들어 있었다. 이전 형식을 들여오지 말라는 경계도 줬지만, `blog-write` 담당은 보관된 검토 절차 문서를 읽고 그 내용을 옮겼다(아래 매핑과 [독립 검토](2026-11-16-03-independent-review.md)). Main은 결과를 읽고 아래처럼 맞췄다.

| Reference | blog 배치 | 처리와 이유 |
| --- | --- | --- |
| `context/work/AGENTS.md` | `context/work/CLAUDE.md`, `AGENTS.md`는 symlink | 적응. 원고 작업은 `blog-write`, 사이트는 `site/CLAUDE.md`로 연결했다. 검사는 prepublish·blog-write의 검증·site 검증과 Spec 04로 바꿨다. editorial의 강제 규칙은 지키되 lens를 읽었다고 Work의 합의를 바꾸지 않는다는 문장을 Personal 관련 문장 대신 넣었다 |
| `work/README.md`, `workspaces/README.md` | 같은 경로 | 적응. 001을 기본 Workspace로 두었다. 글 Work의 output은 `content/drafts`·`posts`를 가리키는 지도이고 중간판·검토 보고는 records에 둔다. 기계 증거용 `records/<종류>/` 행을 더했다 |
| `CREATE-AND-TRANSITION.md` | 같은 경로 | 적응. Work 단위의 종류를 고정하지 않고 두 연속성 규칙만 남겼다. `_archive/`의 작업을 이어 갈 때의 규칙을 넣었다 |
| `DOCUMENT-WRITING.md` | 같은 경로 | 적응. Work 문서용 기준이며 공개 원고는 editorial이 소유한다고 범위를 밝혔다 |
| `spec-and-tickets/` README·SPEC·TICKET·EXECUTION-CRITERIA·MAINTENANCE | 같은 경로 | 적응. 글 Work의 Spec 관점과 "원고 회차 하나가 Ticket"을 더하고 예시를 글쓰기·사이트·하네스 작업으로 바꿨다 |
| `SPEC-AND-TICKETS.md` | 없음 | 제외. blog에는 이 옛 경로로 들어오는 링크가 없다 |
| `development` | `blog-write` (SKILL.md, references의 writing·review·verification·execution, `agents/openai.yaml`) | 적응. 아래 표 |
| `record-work` (SKILL, references) | 같은 이름 | 적응. Claude Code에서는 Agent tool로 담당자를 만들고 SendMessage로 같은 담당자를 다시 부르며, Main이 세션 JSONL 경로를 넘긴다. 수정 범위에서 `content/`·editorial·`site/`·`scripts/`를 뺐다. Reference에 `openai.yaml`이 없어 만들지 않았다 |
| `shared/conversation-source.md` | 같은 이름 | 적응. Claude Code 절을 더했다. 처음에는 한 세션 파일에서 관찰한 미검증 구조였고, 첫 실제 기록에서 기록 담당과 Main이 확인한 구조로 고쳤다 |
| `create-context-workspace` | 같은 이름 | 적응. 최초 이식을 가리키던 문장을 "최초 적용은 별도 작업"으로 바꿨다 |
| `work-discussion`, `shared/explanation-and-evidence-criteria.md` | 같은 이름 | 적응. 저자만 아는 경험·의도는 사람에게 묻게 하고 글 Work의 Spec과 원고 회차를 연결했다. Reference처럼 사용자가 직접 부를 때만 쓰도록, Codex는 `allow_implicit_invocation: false`, Claude Code는 Main이 `disable-model-invocation: true`를 더했다 |

`development`에서 `blog-write`로 옮긴 것과 뺀 것:

- **옮긴 것**: Main의 실행 계약(요청 모드별 참여 역할, 역할표, agent 배치, 원고 변경 결정권, 채택·조정·기각·보류의 회수, 역할 이름이 아니라 원고에 일어난 일로 보고하기, Work 기록 연결). implementation은 writing으로, verification의 INDEX와 evidence는 하나로 합쳤다.
- **뺀 것**: 고정 worker 모델, 코드 전용 내용(lint·E2E·mock·검증자의 테스트 작성), `_background`, Personal, 설치하지 않은 스킬 링크.
- **subagent가 주어진 결정 밖에서 정한 것** (Main이 검토해 그대로 두었다):
  - 요청 범위·보호 문장·합의한 장면의 유지는 검증자가 아니라 Main이 회수할 때 대조한다.
  - Agent tool이 지침에 적힌 경우에만 effort를 지정하므로 시작값을 적었다. 개선 검토자와 new-draft·shape 작성자는 `high` 이상, 합의 안의 국소 수정과 범위가 정해진 원천 수집은 `medium`이다.
  - "의미 있는 변경"을 중심·대표 장면·구조와 순서·해석을 바꾸거나 재료를 크게 더하고 빼는 변경으로 정했다.
  - 개선 검토자에게는 Spec 가운데 독자·최소 결과와 공개 경계만 주고, 이전 원고(보관된 원고 포함)는 주지 않는다.
  - publish-ready에서 고칠 수 있는 범위를 guard가 요구하는 정리, 명백한 사실 오류, 저자가 정한 발행일로의 승격으로 한정했다.
  - 고칠 원고의 판본을 먼저 확인하고, 이미 발행한 글은 `content/posts/`에서 고친 뒤 guard를 다시 적용한다. 시나리오 시험에서 `content/drafts/pilab/`과 발행본이 함께 있는 사례가 드러나 넣었다.
- **subagent의 시나리오 시험**: 원고만 받은 일반 subagent에게 polish, 보관 원고로 새 글, publish-ready 세 요청을 계획하게 했다. polish에서 틀이 드러나지 않았고, 지적 5건을 고쳤다. 고친 뒤 다시 시험하지는 않았다.

Main이 결과를 읽고 맞춘 것:

- root `CLAUDE.md`의 work-discussion 설명을 스킬의 조건("직접 부를 때만")에 맞췄다.
- Workspace를 여는 조건이 문서마다 달랐다. root `CLAUDE.md`와 001 Spec 02를 생성·전환 계약("독립 목표를 따로 관리하자는 요청이 있을 때")에 맞췄다.
- root `.claude/`·`.codex/`·`.agents/`의 용도 문장에 작업 기록·생성·논의 스킬을 더했다.

## 갱신한 진입점과 소비자

- root `CLAUDE.md`(`AGENTS.md` 포함), `README.md`: `_archive/`·`context/` 행, 스킬 행, "작업 단위와 맥락" 섹션, `blog-write` 설명, 하네스 변경 기록 범위
- `.claude/agents/blog-source-collector.md`, `.codex/agents/blog-source-collector.toml`: 검색 영역에서 `content/workspaces/`를 빼고 `_archive/`의 취급을 적었다
- `editorial/decisions/2026-07-28-work-unit-context-layer.md`: 링크 경로를 `_archive/`로 고치고 상태를 superseded로 바꿨다
- `editorial/decisions/2026-07-28-blog-write-dispatcher-boundary.md`: 상태를 superseded로 바꾸고 대체 결정과 이어받는 경계를 적었다
- 두 subagent 반환 뒤: `editorial/README.md`의 선택형 파트너와 역할 배치 안내, `content/drafts/README.md`의 검토 역할 안내, `blog-harness-observer`의 읽을 자료(Claude용과 Codex용)
- 독립 검토 뒤: root `CLAUDE.md`의 로컬 guide 우선 규칙에 `_archive/` 예외와 발행 직전 확인의 담당 안내, 보관 workspace의 지침 파일 이름 변경과 그 README의 링크 1개, `_archive/README.md`, `editorial/core/workflow.md`·Work의 `SPEC.md`에 확인 담당 안내, `context/project/current/publishing.md`, `blog-write`의 SKILL·review·verification, record-work의 시점 문장
- 진행 중이던 Workspace는 둘 다 보관돼, 새 경로에 맞출 다른 live Workspace는 없다

## 검증

| 확인 | 방법과 대상 | 결과 |
| --- | --- | --- |
| 보관 이동 | 옮긴 파일의 Markdown 링크를 HEAD의 원래 경로와 대조하는 Python 스크립트 | 새로 깨진 링크 0, 고친 링크 12, 옮기기 전부터 열리지 않던 링크 27 ([Ticket 01](../current/memory/tickets/01-archive.md)) |
| 상대 링크와 anchor | `git status`의 변경·미추적 Markdown 64개(`_archive/` 제외)에서 링크 403개를 뽑아 대상 존재와 heading anchor를 검사하는 Python 스크립트. anchor는 GitHub식 slug를 흉내 낸 근사 | 문제 0 |
| symlink | `.agents/skills/`의 5개, `AGENTS.md`와 `context/work/AGENTS.md` | 모두 같은 원본으로 열림 |
| 스킬 frontmatter와 Codex 설정 | Ruby YAML parser로 `SKILL.md` 4개와 `agents/openai.yaml` 3개를 파싱 | 모두 유효. work-discussion만 암묵 호출을 막는다 |
| Reference 샘플 잔재 | `context/`, `.claude/skills/`, root `CLAUDE.md`·`README.md`에서 샘플 제품 이름과 제외한 문서·스킬 이름을 fixed-string으로 검색 | 이 Workspace의 기록·Spec·state에만 나온다. 제외 내역과 이전 형식을 설명하는 provenance라 그대로 둔다 |
| `blog-write`의 흐름 | 작성한 subagent가 원고만 받은 다른 subagent에게 polish·보관 원고로 새 글·publish-ready를 계획하게 함 | polish에서 틀이 드러나지 않았다. 지적 5건을 고쳤고, 고친 뒤 다시 시험하지는 않았다 |

### record-work 실측

- **원문 접근**: 확인했다. 기록 담당 subagent가 Main이 넘긴 JSONL 경로에서 L1–L1600을 줄 순서대로 읽었다. 반환에 줄 단위 근거가 있었고, Main이 그 가운데 L4·L375·L1281(사용자 발화), L1509(subagent 보고), L1277(도구 거절), L1278(요청 중단), L351·L729(압축 경계)의 구조를 직접 다시 대조해 맞는 것을 확인했다.
- **직접 반영**: 확인했다. 담당자가 [분석·판단 기록](2026-11-16-01-analysis-and-decisions.md)을 새로 만들고 Spec 01·04·05, state, recover, Ticket 01·04와 색인, source·output 색인, records 색인을 직접 고쳤다. Main 소유 문서는 고치지 않았다. Main은 반환과 바뀐 내용을 읽고 받아들였다.
- **반환의 미반영 사항**: Main 소유 문서의 부정확한 점(Ticket 02의 지시 범위 설명, 아카이브 위치의 제안 경위, README의 하네스 용도 문장, decision 기록의 후속 점검 표현)을 Main이 고쳤다.
- **원문 구조**: 담당자가 관찰한 JSONL 구조 가운데 실제로 확인한 것을 [conversation-source](../../../../harness/2026-12-28-work-to-threads/shared/conversation-source.md)의 Claude Code 절에 반영했다.
- **같은 담당자 재사용**: 확인했다. 남은 구간(L1601–L1971)을 SendMessage로 같은 agent id에 보냈고, 그 agent가 이전 transcript에서 다시 깨어나 받았다. 담당자는 L1–L1600을 다시 읽지 않고 이전 읽기와 줄 위치를 재사용했으며, 고치기 전에 현재 파일을 모두 다시 대조했다. 새 구간만 반영해 분석 기록에 6–11단계를 더하고 Spec 01·02·03·05, state, recover, 색인을 맞췄다. Main은 그 반환을 읽고 받아들였다.

## 독립 검토

[독립 검토 기록](2026-11-16-03-independent-review.md)에 지시, 검토한 상태의 hash, 발견과 처리가 있다. P1 두 건(보관본 규칙이 들어왔는데 기록이 반대로 적은 것, 보관본 지침 파일이 활성 이름으로 남은 것)은 고쳤다. P2·P3는 고치거나 사용자 선택으로 올렸다.

## 확인하지 못한 범위와 남은 판단

- **실제 발견·호출**: blog root에서 시작한 새 Claude Code 세션이나 Codex에서 네 스킬이 발견되고 정해진 조건으로 불리는지는 관찰하지 않았다. 이 세션은 blog 밖 폴더에서 시작돼 blog의 repo-local skill과 agent가 등록되지 않았다. record-work도 Main이 스킬 문서를 따라 subagent를 직접 띄운 것이다.
- **보관 지침의 비활성화 효과**: 이름을 바꾼 뒤 blog root 세션에서 보관 원고를 읽을 때 이전 지침이 주입되지 않는지는 확인하지 못했다.
- **`blog-write` 재시험**: 시나리오 시험의 지적과 독립 검토의 발견을 고친 뒤 다시 시험하지 않았다.
- **harness-observer**: 등록된 agent로 돌리지 못했다. 그 기준은 독립 검토가 대신 적용했다.
- **사용자 확인 전**: 보관본에서 들어온 검토 절차와 결정권 표를 유지할지, 개선 검토자의 기본 입력 입장, 의미 있는 변경마다 독립 확인을 기본으로 둘지, 첫 글로 1차 적용을 확인할지와 대상, 공개 repo라면 로컬 경로를 줄일지. 상세와 원문은 [분석·판단 기록](2026-11-16-01-analysis-and-decisions.md)에 있다.
- **커밋 경계**: 보관은 `e5214e4`로 커밋했다. 나머지는 `harness/ai-workspace-context`에 커밋하지 않은 채로 있다.

> 2026-11-17 후속: `blog-write`의 `development` 역할 구조와 보관본에서 가져온 두 행은 회차 구조 재설계로 대체됐고, 1판은 `_archive/harness/2026-11-17-blog-write-round-loop/`에 있다. 같은 날 이 세션이 blog로 작업 위치를 옮긴 뒤 blog의 스킬·agent가 목록에 올라왔고 `record-work`와 `blog-harness-observer`를 명시적으로 불렀다. 상세는 [재설계 기록](2026-11-17-04-blog-write-round-loop.md)에 있다.
