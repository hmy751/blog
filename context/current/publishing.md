# 현재 발행 현황

이 문서는 무엇이 발행돼 있고 무엇이 진행 중이거나 멈췄는지 설명한다. 다음 글의 주제와 이전 글과의 연결을 정할 때, 진행 중인 원고를 찾을 때 읽는다. 발행 목록은 2026-11-16에 `content/`와 git 이력으로 대조했고, 멈춘 원고의 위치는 2026-12-30에 다시 맞췄다.

## 발행된 글

2026-11-16 대조 기준으로 마지막 발행은 2026-08-03이다. 묶음으로 보면 다음과 같다.

| 묶음 | 시기 | 글 |
| --- | --- | --- |
| 프론트엔드 구현·아키텍처 | 2024-11 ~ 2025-09 | 해커톤 InterPersona 개발기와 오류 처리, Turborepo·Storybook 컴포넌트 설계, Jest·MSW 테스트, 모노레포, 다국어 관리, 상태 관리, XState |
| 제품 아키텍처 | 2026-01 | Noline offline-first |
| 회고 | 2025-06, 2026-02 | 2025 중간 회고, 블로그 1년 회고 |
| AI/ML 학습·실험 | 2026-04 ~ 2026-05 | DistilBERT 파인튜닝, RAG 프롬프트와 평가, PI Lab sprint-04 세 편(실행 계약, Hybrid→HyDE→rerank, semantic chunking) |
| AI와 함께 일하는 방식 | 2026-07 ~ 2026-08 | Current(긴 작업의 지도와 커서), AI self-check(진단과 복구) |

마지막 묶음은 다섯 편으로 계획했고 두 편을 발행했다. 남은 세 편은 아래의 멈춘 원고이며, 이어 쓸지와 순서는 정하지 않았다. 글 하나하나의 제목과 날짜는 `content/posts/`가 정본이다.

## 진행 중이거나 멈춘 원고

- `_archive/workspaces/ai-native-topic-research-2026-07-20/src/`: Independent review, Judgment order, Product flow scope control 세 편의 원고. 2026-08-03 이후 멈췄다. 이어 쓰려면 새 작업 단위를 열고 이 원고와 원천을 그 단위의 `source/index.md`에서 가리킨다. 그때의 합의는 새 단위에서 다시 정한다.
- `_archive/drafts-pilab-2026-05/`: PI Lab sprint-04 원고 세 편의 초안 판본. 같은 주제의 글이 2026-05-08에 `content/posts/`로 발행돼, 2026-12-30에 `content/drafts/pilab/`에서 옮겨 보관했다. 이어 쓸 원고가 아니다.
- `content/backlog/`: PI Lab 발행 계획과 sprint-04 글감 후보
- AI self-check 글: 발행 전 근거 대조에서 P0·P1은 없었고, P2 5건은 저자 판단으로 미뤄 두었다([보관 기록](../../_archive/workspaces/ai-native-topic-research-2026-07-20/process/shaping/2026-08-03-ai-self-check-dev-article-refinement/08-prepublish-evidence-check.md)). 이어 고칠지는 정하지 않았다.

## 사이트가 원고에 거는 제약

여기서는 현황만 다룬다. 도식과 자료의 형식은 [visuals](../guidance/visuals.md), 글 정보와 발행 전 확인은 [publish](../guidance/publish.md), 사이트가 원고를 읽고 그리는 계약은 [site/docs](../../site/docs/)가 맡는다.

## 발행 뒤 독자 데이터

사이트 쪽 [site-reader-data-collector](../../site/.claude/skills/site-reader-data-collector/) 스킬이 Clarity와 PostHog의 독자 행동 데이터를 모은다. 원자료는 git에 올리지 않는다. 다음 글의 읽기 흐름을 판단할 근거로 쓸 수 있으며, 수집·해석 방법은 `site/`가 소유한다.

## 이 문서를 고칠 때

글을 발행하거나, 진행 중 원고의 위치·상태가 바뀌거나, 멈춘 원고를 이어 쓰거나 정리하면 고친다. 글 목록 자체는 `content/posts/`가 정본이므로 묶음과 관계, 진행 중 원고의 위치만 맞춘다.
