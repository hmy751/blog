---
date: 2026-11-17
status: accepted
scope: context의 본문·형성 자료 구성, guidance·common 일부 기준의 폴더 단위 재배치, 문서별 결정 기록의 위치
partially_supersedes: 2026-11-16-ai-workspace-context-adoption (CONTENT-POLICY·_background를 들이지 않은 선택)
partially_superseded_by: 2026-12-28-work-to-threads (형성 자료 원칙을 CONTENT-POLICY 한 문서에 둔 것, Work 적용 보류); 2026-12-28-background-placement (단일 파일 기준을 폴더로 바꾸게 한 규칙, 정책 형성 자료의 위치)
---

# 본문과 형성 자료를 나누는 CONTENT-POLICY를 들인다

## 배경

2026-11-16에 ai-workspace Reference(commit `eb27d21a`)를 들일 때, Main은 Reference의 형성 자료 정책(`context/CONTENT-POLICY.md`와 본문 옆 `_background/`)을 "blog는 선택 이유를 decision 기록과 Work records에 남긴다"는 이유로 뺐다. 사용자가 정한 제외가 아니었다. 2026-11-17에 editorial을 Project로 옮긴 뒤, 커밋 전에 사용자가 이 정책을 다시 보자고 했다.

> "좋아 커밋하기전에 ai-workapce _background 구조랑 배경 목적 보고 CONTENT-POLICY에 관련되있는거로 아는데 잘 확인해서이것도 context쪽에 반영하자 일단 분석부터 해봐"

Main의 분석과 적용안을 보고 사용자가 승인했다. 근거 원문은 [정책의 근거](../../../guides/_background/background/evidence.md)에 있다.

> "그래 제안대로 진행하자"

## 문제

- 기준의 형성 이유가 사건 단위로 쪼개져 있었다. reader-flow 렌즈 하나에 날짜별 결정 기록이 10개였고, 렌즈가 왜 지금 모습인지 알려면 기록을 차례로 읽으며 정정과 대체 관계를 직접 조립해야 했다. 지금 이해를 설명하는 문서는 없었다.
- 결정 기록은 결정 하나씩만 남겨서, 한 기준을 형성한 여러 결정의 관계(무엇이 무엇을 되돌렸고, 어떤 긴장이 반복됐는지)가 어디에도 없었다.
- 2026-05 기록들은 사용자 피드백을 요약만 했다. 원문은 Codex 세션 기록에 남아 있었지만 기준 가까이에는 없었다.

## 결정

- **`context/CONTENT-POLICY.md`를 blog에 맞게 들인다.** 적용 대상은 Project 본문과 context 공통 설명이다. Work는 Reference처럼 보류한다. skill·agent 정의와 사이트 계약은 대상이 아니다. Reference에서 바꾼 부분은 [정책의 형성 맥락](../../../guides/_background/background/context.md#reference에서-가져온-것과-바꾼-것)에 있다.
- **형성 자료를 찾을 수 있는 기준부터 폴더 단위(`README.md`·`INDEX.md`·`_background/`)로 바꾼다.** 이번에 바꾼 것: `guidance/writing-stages/`, `guidance/article-types/`, `guidance/reference-use/`, `guidance/lenses/reader-flow/`, `guidance/lenses/supporting-materials/`, `guidance/lenses/developer/`, `guidance/lenses/portfolio-signal/`, `common/public-boundary/`. 본문 내용은 바꾸지 않고 위치와 머리 문단의 연결만 고쳤다.
- **기술 글 페이지 리듬 패턴은 reference-use의 나눈 본문으로 둔다.** `guidance/reference-patterns/technical-blog-page-cadence.md`를 `guidance/reference-use/INDEX.technical-blog-page-cadence.md`로 옮기고 `reference-patterns/` 폴더는 없앴다. 이 패턴은 레퍼런스 사용 원칙을 적용해 뽑은 결과이고 형성 자료도 같다.
- **기준 하나의 의미를 주로 형성한 결정 기록은 그 기준의 `_background/records/`로 옮긴다.** skill·agent를 함께 고친 기록이라도 그 수정이 이 기준을 적용하기 위한 연결에 그쳤으면 records로 보냈다. 이 판단 기준은 [CONTENT-POLICY의 결정 기록을 둘 곳](../../../guides/BACKGROUND.md#결정-기록을-둘-곳)에 적었다. reader-flow 10개, supporting-materials 1개, article-types 3개, developer 1개를 옮겼다. 파일 이름과 본문은 그대로이고 링크만 고쳤다. 여러 기준이나 skill·agent·context 구조에 걸친 기록(editorial 층위 재정리, harness observer, blog-write dispatcher, 작업 단위 context, 2026-11-16 적용, 2026-11-17 회차 구조, editorial 이관, 이 기록)은 `decisions/`에 남긴다. 각 `_background`는 이 기록들을 복제하지 않고 연결한다.
- **각 `_background/context.md`와 `evidence.md`를 원천에서 복원한다.** 원천은 결정 기록, 커밋 본문, 2026-05-01 감사 기록, Codex 세션 기록(2026-05-02~05-09)이다. 찾지 못한 경위는 그렇다고 적는다.
- **옛 경로는 남기지 않는다.** 옮긴 본문을 가리키던 root `CLAUDE.md`, guidance·common·Project README, skill, Claude·Codex agent 정의, Work 지침, site 문서의 링크와 경로 문장을 같은 변경에서 새 위치로 고쳤다. 결정 기록과 Work records 본문에 평문으로 적힌 옛 경로는 그때의 위치로 둔다.

## 기각한 대안

- **decisions를 기록 보관소로 두고 각 `_background`에는 context·evidence만 둔다.** 파일 이동이 적다. 하지만 기준 하나의 형성 기록이 다른 기준·구조의 기록과 한 폴더에 섞인 상태가 남고, 정책의 구성(맥락·기록·근거를 처음부터 구별)과도 달라 택하지 않았다. 분석 보고 때 대안으로 제시했고 사용자가 원안을 골랐다.
- **guidance의 모든 기준을 한 번에 폴더로 바꾼다.** 형성 자료를 아직 찾지 못한 기준에 빈 `_background`를 만들게 되고, 정책이 금지하는 "형식을 채우기 위한 빈 파일"이 된다. 자료를 찾은 기준부터 바꾸고 나머지는 미완료로 드러냈다.
- **supporting-materials를 reader-flow의 나눈 본문으로 합친다.** 형성 기록이 많이 겹친다. 하지만 2026-05-04에 두 기준을 일부러 나눴고, 지금도 "읽힘을 보는 렌즈"와 "gap이 확인된 뒤 자료를 고르는 처방"은 다른 질문에 답한다. 각자 단위를 두고, 겹치는 기록은 reader-flow 쪽에 두고 supporting-materials에서 연결했다.
- **SYSTEM-GUIDANCE·WRITING-FORMAT도 함께 들인다.** CONTENT-POLICY와 짝을 이루는 Reference 문서지만 이번 적용에 꼭 필요하지 않아 분석 보고에서 범위 밖으로 두었다. 사용자가 따로 원하면 다룬다.

## 범위

`context/CONTENT-POLICY.md`, `context/_background/content-policy/`, `context/README.md`·`USAGE.md`, `context/project/`의 README·guidance·common·decisions, 위 여덟 기준 폴더, root `CLAUDE.md`, `.claude/skills/blog-write`, `.claude/agents/`, `.codex/agents/`, `context/work/`의 지침 문서, `site/docs/platform-boundary.md`, `content/backlog/pilab-publishing-plan.md`의 경로.

## 비목표

- Work에는 적용하지 않는다. Workspace 안에 `_background`를 만들지 않는다.
- 기준 본문의 내용을 다시 쓰지 않는다. 형성 자료를 복원하다 본문과 어긋나는 점을 발견하면 열린 판단으로 남긴다.
- skill·agent의 형성 자료를 별도 정책으로 두지 않는다. 그 이유는 계속 decisions에 남긴다.
- 옮긴 결정 기록의 본문을 새 구조에 맞춰 고쳐 쓰지 않는다.

## 근거

- 사용자의 요청과 승인(위 원문).
- 2026-11-16 적용 기록이 이 정책을 Main의 판단으로 뺐다는 사실([근거](../../../guides/_background/background/evidence.md#2026-11-16에-이-정책을-뺀-기록)).
- Reference의 CONTENT-POLICY: 본문과 형성 자료를 구별하되 가까이 두고, 맥락·기록·근거의 책임을 처음부터 나누며, 찾지 못한 경위는 꾸미지 않는다.

## 후속 점검

- 미완료로 남긴 기준(적용 현황 참고)의 형성 자료를 다음에 그 기준을 고칠 때 복원한다.
- 다음 글 Work에서 원고 작업자가 `INDEX.md`만으로 기준을 적용하는지, `_background`를 기본 입력처럼 읽게 되는지 본다.
- 기준 하나를 고칠 때 `_background/context.md`가 함께 갱신되는지, 날짜별 기록만 쌓이는지 본다.
- 새 기록을 둘 때 "주로 무엇의 의미를 형성했는가" 기준이 실제로 가르기 쉬운지, decisions와 records 사이에서 망설이는 기록이 생기는지 본다.
- 원천 수집 agent(`blog-source-collector`)가 하네스 주제 글에서 `_background/evidence.md`의 사용자 원문을 공개 원천으로 가져오지 않는지 본다.
- Work에 형성 자료를 둘지는 Work 운영 경험이 더 쌓인 뒤 따로 논의한다.
