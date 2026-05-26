# Architecture

## Overview

Next.js + React + TypeScript + Tailwind CSS 기반 Micro SaaS MVP.
디자인 세부는 [DESIGN.md](./DESIGN.md), 프로젝트 컨텍스트·규칙은 [CLAUDE.md](../CLAUDE.md) 참조.

## Tech Stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS

## Service Structure

```
User → Landing Page → App Page → UI Components → State → Data → Tests → Deploy
```

## Routes

| Path   | Page         |
|--------|--------------|
| `/`    | Landing page |
| `/app` | Main app page |

## Source Structure

- `src/` — 애플리케이션 소스 코드
  - App Router 기준: `src/app/page.tsx` → `/`, `src/app/app/page.tsx` → `/app`
- `docs/` — 프로젝트 문서 (CLAUDE.md, DESIGN.md, ARCHITECTURE.md)
- `tests/` — 테스트 코드

## State / Data

MVP 범위에서는 가벼운 클라이언트 상태 위주로 시작한다. 상세 설계는 다음 회차 SDD에서 정의.

## Out of Scope

CLAUDE.md의 Boundaries를 따른다 — 다음 항목은 추가하지 않는다:

- 결제(payment)
- 복잡한 인증(complex authentication)
- 실시간 협업(real-time collaboration)
- 대용량 파일 업로드(large file upload)
- 다중 외부 API 연동(multiple external API integrations)

## Next Steps

다음 회차에서 PRD(제품 요구사항)와 SDD(상세 설계) 방식으로 구체화한다.
