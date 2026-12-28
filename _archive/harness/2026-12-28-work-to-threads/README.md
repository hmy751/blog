# 작업 단위를 `_threads`로 바꾸며 내린 skill

2026-12-28에 `context/work/`를 `_threads/`로 바꾸면서 현재 하네스에서 내린 파일이다. 이유는 [결정 기록](../../../context/project/decisions/2026-12-28-work-to-threads.md)에 있다.

| 폴더 | 무엇이었나 | 지금 맡는 곳 |
| --- | --- | --- |
| `record-work/` | 기록 담당 subagent를 불러 Work 문서를 갱신하던 skill | 작업하던 세션이 [THREADS 지침](../../../guides/THREADS.md)에 따라 직접 남긴다 |
| `create-context-workspace/` | 새 Workspace를 만들고 인수를 확인하던 skill | THREADS 지침의 「열기, 이어 가기, 닫기」 |
| `work-discussion/` | 쓰기 전에 결과와 경계를 맞춰 Spec으로 잇던 skill | 글은 [blog-write](../../../.claude/skills/blog-write/SKILL.md)의 「쓰기 전에 저자와 맞출 것」. 글이 아닌 일의 논의는 맡는 곳이 없다 |
| `shared/` | 위 skill들이 쓰던 세션 원문 접근법과 설명 기준 | 없음 |

`SKILL.md`는 skill로 발견되지 않도록 `SKILL.archived.md`로 이름을 바꿨다. 그 밖에 고친 것은 상대 링크의 대상뿐이다. 지금 기준이 아니다.
