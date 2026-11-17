# Site Skills

사이트 개발 전용 Claude Code skill 자리다.

- `site-reader-data-collector`: Clarity 집계 export, heatmap/recordings UI download import, 로컬 reader behavior snapshot 해석 절차를 실행한다.

새 skill을 둘 때는 앱 구현, 디자인 계약, 콘텐츠 ingestion, 검증 스크립트처럼 `site/` 책임 안의 작업만 맡긴다.

글쓰기 workflow, voice, source policy, prepublish 판단은 root `.claude/skills/blog-write`와 `context/project/`를 참조한다.
