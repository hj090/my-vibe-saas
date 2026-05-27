# Technical Design

## 1. 문서 목적

이 문서는 서비스의 기술 구현 방향을 정리한다.
제품의 가치나 사용자 문제는 `PRODUCT_BRIEF.md`에서 다루고, 이 문서에서는 실제 개발자가 구현할 구조를 정의한다.

---

## 2. Architecture Overview

### 전체 구조

```text
User
→ Next.js App
→ Pages / Routes
→ UI Components
→ Feature Logic
→ Client State
→ Storage (localStorage / mock data)
→ Future Backend
```

### 이번 MVP의 구현 범위

- 단일 사용자 기준
- 프론트엔드 중심 구현
- 서버 DB 없이 localStorage 또는 mock data 사용
- 인증, 결제, 실시간 기능 제외

---

## 3. Tech Stack

| Area | Technology | Reason |
|---|---|---|
| Framework | Next.js | App Router 기반 웹앱 구현 |
| UI Library | React | 컴포넌트 기반 UI 구성 |
| Language | TypeScript | 타입 기반 안정성 확보 |
| Styling | Tailwind CSS | 빠른 UI 스타일링, DESIGN.md 토큰을 tailwind.config에 매핑 |
| AI Coding | Claude Code | 코드 생성, 수정, 검토 |
| Version Control | GitHub | 커밋, 브랜치, 비교 실험 |
| Test | Playwright later | 4회차 테스트 자동화 예정 |

---

## 4. Route Design

| Route | File Path | Purpose | Notes |
|---|---|---|---|
| `/` | `src/app/page.tsx` | Landing Page | 서비스 소개, CTA |
| `/app` | `src/app/app/page.tsx` | Main App Page | 실제 기능 사용 화면 |

---

## 5. Source Structure

```text
src/
  app/
    page.tsx
    app/
      page.tsx
  components/
    ui/
      Button.tsx
      Input.tsx
      Card.tsx
    layout/
      AppHeader.tsx
  features/
    items/
      types.ts
      mock-data.ts
      storage.ts
      components/
        ItemForm.tsx
        ItemList.tsx
        ItemCard.tsx
        FilterTabs.tsx
        EmptyState.tsx
```

### 폴더 역할

| Folder | Role |
|---|---|
| `src/app` | Next.js route와 page 관리 |
| `src/components/ui` | 재사용 가능한 기본 UI 컴포넌트 |
| `src/components/layout` | 레이아웃 관련 컴포넌트 |
| `src/features/items` | 핵심 기능 단위 코드 |
| `src/features/items/components` | items 기능 전용 컴포넌트 |

---

## 6. Feature Module Design

### 핵심 Feature

| Feature | Description | Priority |
|---|---|---|
| Item Create | 사용자가 새 항목을 생성 | Must |
| Item List | 생성된 항목 목록 표시 | Must |
| Item Status Update | 항목 상태 변경 | Must |
| Item Filter | 조건별 항목 필터링 | Should |
| Item Delete/Edit | 항목 삭제 또는 수정 | Nice |

### 이번 회차에서 구현할 Feature

- Route 구조
- Landing Page 초안
- App Page shell
- 기본 타입
- 컴포넌트 placeholder
- mock data 또는 빈 상태

### 다음 회차로 넘길 Feature

- 실제 항목 생성
- 목록 상태 관리
- 상태 변경 로직
- 필터 로직
- 삭제 또는 수정 로직

---

## 7. Data Model

### 기본 타입

```ts
export type ItemStatus = "todo" | "in_progress" | "done";

export type Item = {
  id: string;
  title: string;
  description?: string;
  status: ItemStatus;
  createdAt: string;
  updatedAt: string;
};
```

### 서비스별 확장 필드

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | `string` | Yes | 고유 ID (crypto.randomUUID) |
| `title` | `string` | Yes | 항목 제목 (1~80자) |
| `description` | `string` | No | 항목 설명 (0~500자) |
| `status` | `ItemStatus` | Yes | 진행 상태 |
| `createdAt` | `string` | Yes | 생성 시각 (ISO 8601) |
| `updatedAt` | `string` | Yes | 수정 시각 (ISO 8601) |

### 서비스별 추가 필드

| Field | Type | Required | Description |
|---|---|---|---|
| `colorTag` | `string` | No | 향후 색상 태그 (Phase 2) |
| `dueAt` | `string` | No | 향후 마감 일시 (Phase 2) |

---

## 8. State Design

| State | Type | Purpose |
|---|---|---|
| `items` | `Item[]` | 현재 항목 목록 |
| `formInput` | `string` 또는 object | 입력 폼 상태 |
| `selectedFilter` | `ItemStatus \| "all"` | 필터 상태 |
| `validationError` | `string \| null` | 입력 오류 메시지 |
| `isLoading` | `boolean` | 향후 서버 연동 대비 |

### 상태 관리 방식

이번 MVP에서는 별도 상태 관리 라이브러리를 사용하지 않는다.

- React `useState`
- 필요 시 `useMemo`
- localStorage helper 함수

---

## 9. Storage Strategy

### 1차 MVP

| Option | Decision |
|---|---|
| DB | 사용하지 않음 |
| API Server | 사용하지 않음 |
| localStorage | 기본 저장 방식 후보 |
| mock data | 초기 화면 구성용 |

### 저장 흐름

```text
User Action
→ React State Update
→ localStorage Save
→ UI Re-render
```

### 향후 확장 가능성

- DB 저장
- 사용자 인증
- Server Actions
- API Route
- 외부 서비스 연동

---

## 10. API Design

이번 MVP에서는 서버 API를 구현하지 않는다.

### 향후 확장 시 API 후보

| API | Method | Purpose |
|---|---|---|
| `/api/items` | `GET` | 항목 목록 조회 |
| `/api/items` | `POST` | 항목 생성 |
| `/api/items/:id` | `PATCH` | 항목 수정 또는 상태 변경 |
| `/api/items/:id` | `DELETE` | 항목 삭제 |

### 이번 회차 결정

- API 구현 없음
- 서버 DB 없음
- 클라이언트 상태와 localStorage 중심

---

## 11. Validation Rules

| Rule | Description |
|---|---|
| Required Title | 제목은 비어 있을 수 없다 |
| Title Length | 제목은 1~80자 사이여야 한다 |
| Valid Status | 상태는 `todo` / `in_progress` / `done`만 허용한다 |
| No Sensitive Data | 민감 정보는 저장하지 않는다 |

---

## 12. Error Handling

| Situation | Handling |
|---|---|
| 제목 미입력 | 입력 오류 메시지 표시 |
| localStorage 읽기 실패 | 빈 배열로 fallback |
| 알 수 없는 상태값 | 기본 상태(`todo`)로 fallback |
| 데이터 없음 | EmptyState 표시 |
| localStorage 쿼터 초과 | 토스트 알림 + 가장 오래된 완료 항목 정리 제안 |

---

## 13. Accessibility Considerations

- 입력 필드는 `<label>`을 가진다.
- 버튼 텍스트는 기능을 설명한다 ("X" 같은 기호 단독 사용 금지).
- 색상만으로 상태를 구분하지 않는다 (텍스트 라벨 병기).
- 주요 영역은 heading 구조를 가진다 (h1 → h2 → h3).
- 키보드로 주요 액션(추가, 상태 변경, 필터 선택)을 수행할 수 있어야 한다.

---

## 14. Security Considerations

이번 MVP에서 지킬 보안 원칙:

- API key를 코드에 넣지 않는다.
- `.env` 파일을 GitHub에 올리지 않는다 (`.gitignore`에 포함).
- 민감한 개인정보를 저장하지 않는다.
- localStorage에는 민감 정보 저장을 피한다.
- 인증이 필요한 기능은 이번 MVP에서 제외한다.

---

## 15. Decision Log

| Decision | Reason | Consequence |
|---|---|---|
| Next.js App Router 사용 | 현재 Next.js 기본 구조와 수업 방향에 적합 | `src/app` 기준 라우팅 |
| TypeScript 사용 | 데이터 구조와 컴포넌트 props를 명확히 하기 위해 | 초기 작성량 증가 |
| localStorage 우선 | 4회차 안에 MVP 완성하기 위해 | 다중 사용자 기능 제외 |
| 단일 Entity 중심 | 범위 통제 | 복잡한 관계형 데이터 제외 |
| API 미구현 | 시간 제한과 학습 목표 고려 | 서버 기능은 향후 확장 |
| Tailwind CSS 채택 | DESIGN.md 토큰을 빠르게 매핑 | 유틸리티 클래스에 익숙해질 필요 |

---

## 16. Implementation Notes

3회차에서 구현할 때 Claude Code는 다음 순서를 따른다.

1. 현재 파일 구조 확인
2. `planning/md-design` 문서 읽기 (또는 본 프로젝트의 5개 MD 파일)
3. 수정 전 계획 제안
4. 작은 단위로 구현
5. 실행 또는 build로 검증
6. 변경 파일 요약
7. commit message 제안

---

## 17. Open Questions

| Question | Decision Needed By |
|---|---|
| 카드의 정확한 이름은 "할 일" / "일정" / "핀" 중 무엇으로 통일할 것인가? | 3회차 시작 전 |
| 상태값은 3개(todo/in_progress/done) 그대로 갈지, 단순화(todo/done)할지? | 3회차 시작 전 |
| 삭제 기능을 MVP에 포함할 것인가? | 3회차 중 |
| 필터는 상태 기준만 유지할 것인가, 날짜 기준도 추가할 것인가? | 3회차 시작 전 |
| 모바일에서 필터 탭을 가로 스크롤로 둘지, 드롭다운으로 바꿀지? | 3회차 중 |
