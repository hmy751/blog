# 현재 발행 현황과 사이트 제약

이 문서는 무엇이 발행돼 있고 무엇이 진행 중인지, 사이트가 원고 형식에 거는 제약 가운데 글쓰기 판단을 바꾸는 것을 설명한다. 다음 글의 주제와 이전 글과의 연결을 정할 때, 원고의 도식·자료 형식을 고를 때, 진행 중인 원고를 찾을 때 읽는다. 마지막 대조는 2026-11-16에 `content/`, `site/docs/`, git 이력으로 했다.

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
- `content/drafts/pilab/`: PI Lab sprint-04 원고 세 편. 같은 주제의 글이 2026-05-08에 `content/posts/`로 발행됐다. drafts 쪽 판본을 남길지 정리할지는 정하지 않았다.
- `content/backlog/`: PI Lab 발행 계획과 sprint-04 글감 후보
- AI self-check 글: 발행 전 근거 대조에서 P0·P1은 없었고, P2 5건은 저자 판단으로 미뤄 두었다([보관 기록](../../_archive/workspaces/ai-native-topic-research-2026-07-20/process/shaping/2026-08-03-ai-self-check-dev-article-refinement/08-prepublish-evidence-check.md)). 이어 고칠지는 정하지 않았다.

## 사이트가 원고에 거는 제약

- **형식**: 발행 원고의 파일명 날짜와 frontmatter(`title`, `date`, `author`, `readTime`, `platform: Blog`, `tags`)는 [발행 기준](../guidance/publish.md)과 `node scripts/blog-prepublish-check.mjs`가 확인한다. 사이트가 원고를 읽는 계약은 [CONTENT_CONTRACT](../../site/docs/CONTENT_CONTRACT.md)가 맡는다.
- **도식**: 한글이 섞인 box-drawing 문자 도식은 배포 화면에서 정렬되지 않는다. 한글 한 글자의 폭이 라틴 문자 한 칸의 1.437배로 측정돼 고정폭 정렬이 성립하지 않았다. 2026-08 AI self-check 글을 배포하며 실측했고(커밋 `d0ed6f5`), 그 글의 도식을 정렬에 기대지 않는 형태로 바꿨다. 실행 코드가 아닌 짧은 흐름이나 규칙 요약은 fenced `text` 블록보다 callout을 먼저 검토한다([MARKDOWN_CONTRACT](../../site/docs/MARKDOWN_CONTRACT.md)).
- **편집 중 표시**: 편집 단계의 `<!-- 질문: -->`, `<!-- 자료: -->` 주석과 이전 원고의 `supporting-material candidate` 주석은 발행 원고에 남지 않아야 한다.

사이트의 폰트나 코드 블록 렌더링을 바꾸면 도식 제약을 다시 측정한다.

## 발행 뒤 독자 데이터

사이트 쪽 [site-reader-data-collector](../../site/.claude/skills/site-reader-data-collector/) 스킬이 Clarity와 PostHog의 독자 행동 데이터를 모은다. 원자료는 git에 올리지 않는다. 다음 글의 읽기 흐름을 판단할 근거로 쓸 수 있으며, 수집·해석 방법은 `site/`가 소유한다.

## 이 문서를 고칠 때

글을 발행하거나, 진행 중 원고의 위치·상태가 바뀌거나, 사이트의 렌더링 계약이 바뀌면 고친다. 글 목록 자체는 `content/posts/`가 정본이므로 묶음과 관계, 진행 중 원고의 위치만 맞춘다.
