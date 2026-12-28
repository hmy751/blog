# 같은 대화의 원문에 접근한다

대화를 근거로 쓰는 스킬이 원문을 찾을 때 적용한다. 읽을 범위와 보존할 내용은 호출한 스킬이 정하고, 이 문서는 세션 식별·실제 발화 구별·재접근 방법을 공유한다. 현재 이 문서를 쓰는 스킬은 [record-work](../record-work/SKILL.archived.md)다.

현재 host의 대화 식별자와 원문 접근점을 대조한다. 가장 최근 파일이나 제목이 비슷한 대화를 대신 고르지 않는다. 현재 문맥의 압축 요약은 위치를 찾는 단서이며 원문을 확인한 증거가 아니다. 대상 구간은 원래 순서로 읽고 잘린 출력은 이어 읽는다. 검색은 위치 탐색에 쓰며 요청된 구간의 열람을 대체하지 않는다.

사용자·Main 발화와 주입 지침·도구 결과·다른 담당자의 보고를 구별한다. 주장 확인에 필요한 도구 입출력과 산출물은 해당 위치에서 추가로 확인한다. 같은 세션의 확인된 경로를 재사용하며 무관한 로그나 다른 프로젝트의 대화를 수집하지 않는다.

## Claude Code의 세션 기록을 쓰는 경우

Claude Code는 대화를 시작한 폴더를 인코딩한 이름 아래에 세션 원문을 JSONL로 남긴다.

```text
~/.claude/projects/<인코딩한 시작 폴더>/<session-id>.jsonl
~/.claude/projects/<인코딩한 시작 폴더>/<session-id>/subagents/agent-<agent-id>.jsonl
```

시작 폴더는 blog repo가 아닐 수 있다. 예를 들어 앱이 만든 작업 폴더에서 대화를 시작하고 blog를 추가 작업 폴더로 열었다면, 원문은 blog가 아니라 그 시작 폴더의 이름 아래에 있다. 그래서 Main이 자기 세션 파일의 정확한 경로를 담당자에게 넘기고, 담당자는 blog 경로로 폴더 이름을 추정하지 않는다.

Main은 자기 세션 식별자로 파일을 고르고, 파일 안 entry의 `sessionId`가 맞는지 확인한다. `cwd`는 세션 중에 바뀔 수 있어 보조 단서로만 쓴다. 2026-11-16 한 환경에서는 `CLAUDE_CODE_SESSION_ID` 환경 변수에 세션 식별자가 있었고, 그 값으로 위 경로의 파일을 찾을 수 있었다. 한 번 관찰한 접근 예이며 모든 판본에서 보장되지 않는다.

읽기 전에 실제 파일의 entry 구조를 확인한다. 2026-11-16 이 blog의 첫 실제 기록(Workspace 001)에서 기록 담당이 한 세션 파일을 처음부터 읽었고, Main이 그중 일부 줄을 다시 대조했다. 그때 확인한 구조는 다음과 같다.

- 한 줄이 entry 하나이며 `type`으로 종류를 구별한다. 대화 내용은 `type`이 `user`나 `assistant`인 entry의 `message.content`에 있다. 순서는 줄 순서와 `parentUuid`로 본다. 압축 요약이나 대기열에서 흡수된 보고는 `timestamp`가 줄 순서와 어긋날 수 있다.
- **실제 사용자 발화**는 `origin.kind`가 `human`, `promptSource`가 `sdk`, `turnOrigin`이 `human`이다. 첫 발화는 content가 목록이라 주입된 `<system-reminder>` block 뒤에 실제 발화 block이 올 수 있다.
- `user` entry에는 발화가 아닌 것도 들어온다. tool 결과(`tool_result` block과 `toolUseResult` 필드), skill 본문과 주입된 meta 메시지(`isMeta`), subagent의 완료 보고(`isMeta`와 `origin.kind: peer`), 요청 중단(`[Request interrupted by user]`), 도구 거절(`toolUseResult`가 `User rejected tool use`), `/compact` 같은 로컬 명령의 출력이 그 예다. `attachment` entry에도 주입된 알림이 들어온다. 다른 주체나 셸이 파일을 바꾸면 오는 변경 알림(`edited_text_file`)과 날짜가 바뀌었다는 알림(`date`)이 그 예이며, 발화로 세지 않는다. 작업 도중에 흡수된 subagent 보고는 `attachment` entry로 들어오고, 그보다 먼저 `queue-operation` entry에 전문이 남는다.
- 압축은 `system` entry의 `subtype: compact_boundary`로 남고 그 뒤에 압축 요약(`isCompactSummary`)이 온다. 압축 전 원문은 같은 파일 앞쪽에 그대로 남아 있었다.
- `assistant` entry에는 답변 text와 함께 `thinking`·`tool_use` block이 있다. thinking은 비어 있을 수 있다.
- 큰 도구 출력은 미리보기만 남고, 전체는 `<session-id>/tool-results/` 아래 파일에 있다. subagent의 대화는 `<session-id>/subagents/` 아래에 따로 있다.
- 요청 사본(`api-request*`), 제목, 대기열, 파일 snapshot 같은 기록용 entry는 발화로 세지 않는다. `attachment`의 세션 맥락에는 사용자 이메일 같은 개인 정보가 있을 수 있으니 Work 문서로 옮기지 않는다.
- `cwd`는 세션 중에 셸 위치를 따라 바뀐다. 파일을 확인할 때는 `sessionId`를 기준으로 삼고 `cwd` 하나로 판단하지 않는다.

사용자 발화를 셀 때 tool 결과·주입 지침·압축 요약·thinking을 합치지 않는다. 도구 호출과 출력은 필요한 사건에서 원래 줄로 돌아가 확인한다. 압축 요약은 재구성이므로 같은 파일에 압축 전 원문이 남아 있는지 확인하고 원문을 우선한다. 다른 담당자의 반환이 `user`·`assistant` 밖의 entry나 subagent 파일에 있으면 Main이 그 위치를 연결한다. 파일이 크면 필요한 entry를 줄 번호와 함께 뽑아 읽되, 대상 구간은 원래 순서대로 빠짐없이 읽는다. 파일이 있다는 사실이나 첫·끝 발화가 맞는다는 사실은 중간 원문의 완전성을 보장하지 않는다. 세션을 이어 시작했거나 갈라져 나온 세션이면 이전 세션 파일과의 연결과 필요한 이전 원문을 확인한다.

이 구조는 위 한 세션에서 확인한 판본이다. Claude Code 판본이 바뀌면 다시 확인하고, 달라진 부분이 있으면 이 절을 고친다.

## Codex에서 쓰는 경우

Codex에서는 그 host가 제공하는 세션 식별자와 로컬 세션 기록을 대조해 같은 의미를 충족한다. 파일 위치와 메시지 구조는 쓰는 판본에서 직접 확인하고, 실제 발화·주입 지침·도구 결과·압축 요약을 구별하는 기준은 위와 같다.

## 접근할 수 있는 범위와 공백을 구별한다

원문 접근점·구간 경계와 확인한 내용의 지위를 반환한다. 누락 구간이 있으면 필요한 복구를 시도하고 해당 결론의 한계를 밝힌다. 읽은 범위와 기록 반영·전체 검토 완료는 각 스킬의 완료 기준으로 구별한다. 공통 접근 방법을 바꿀 때는 이 문서를 쓰는 스킬의 입력·범위가 유지되는지 함께 확인한다.
