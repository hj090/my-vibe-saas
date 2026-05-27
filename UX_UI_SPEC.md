# UX / UI Spec

## 1. Design Reference

Follow:

- `DESIGN.md` (Pinterest 디자인 시스템 — 컬러 토큰, 타이포, 라운드 규칙, 컴포넌트 스펙)
- 컬러는 `{colors.primary}` (Pinterest Red `#e60023`)를 1차 CTA에만 사용하고, 그 외 표면은 `{colors.surface-card}` 따뜻한 크림 톤을 기본으로 한다
- 라운드는 16px(`{rounded.md}`) / 32px(`{rounded.lg}`) / pill(`{rounded.full}`) 세 값만 사용

## 2. Screen Map

| Screen | Route | Purpose |
|---|---|---|
| Landing Page | `/` | 서비스 소개와 앱 진입 |
| App Page | `/app` | 핵심 기능 사용 (카드 생성·목록·상태 변경·필터) |

## 3. Landing Page

### Purpose

서비스의 문제, 가치, 핵심 기능을 설명하고 사용자를 앱 화면(`/app`)으로 이동시킨다.

### Required Sections

- Hero (헤드라인 + 서브헤드라인 + 1차 CTA)
- Problem (사용자가 겪는 문제 3문장)
- Core Features (3개 핵심 기능을 카드 형태로)
- CTA Button (페이지 하단 재CTA)

### Key Copy

- Headline: "흩어진 일정을 한 보드에"
- Subheadline: "오늘 해야 할 일을 카드처럼 보고, 한 번의 클릭으로 끝낸 일은 정리하세요."
- CTA: "지금 시작하기"

## 4. App Page

### Purpose

사용자가 일정 카드를 생성하고, 목록을 확인하고, 상태를 변경하고, 필터링하는 핵심 화면이다.

### Required Areas

- Header (서비스 이름 + 짧은 설명)
- Input Form (제목 입력 필드 + 추가 버튼)
- Filter Area (전체 / 할 일 / 진행 중 / 완료 탭)
- List Area (그리드 형태의 카드 목록)
- Empty State (카드가 없을 때의 안내)
- Status Action (각 카드 우측의 상태 토글 버튼)

## 5. Component Plan

| Component | Purpose | Requirement Link |
|---|---|---|
| AppHeader | 화면 제목과 짧은 설명 표시 | FR-002 |
| ItemForm | 새 카드 제목 입력과 추가 액션 | FR-001 |
| FilterTabs | 상태별 필터 탭 | FR-004 |
| ItemList | 그리드 형태로 카드 목록 표시 | FR-002 |
| ItemCard | 카드 1개의 제목과 상태 토글 | FR-002, FR-003 |
| EmptyState | 데이터 없음 안내 | FR-002 |

## 6. Interaction Rules

- 카드 생성 후 입력 필드는 자동으로 초기화된다.
- 제목이 비어 있으면 추가 버튼을 눌러도 카드가 생성되지 않고, 입력 필드 아래에 오류 메시지가 표시된다.
- 카드의 상태 토글 버튼을 누르면 즉시 UI에 반영되고 localStorage가 갱신된다.
- 필터 탭을 변경하면 목록이 즉시 갱신되며, 페이지 리로드는 발생하지 않는다.
- 완료(`done`) 상태의 카드는 표면 opacity가 70%로 흐려지고, 제목에 strikethrough가 적용된다.

## 7. Accessibility Rules

- 모든 입력 필드에는 `<label>`이 연결되어 있어야 한다.
- 버튼 텍스트는 기능을 설명해야 한다 (예: "추가", "상태 변경" — "X" 같은 기호만 쓰지 않는다).
- 상태 구분은 색상에만 의존하지 않고, 텍스트 라벨(`할 일`, `진행 중`, `완료`)을 항상 함께 표시한다.
- 주요 영역(`<header>`, `<main>`, `<section>`)은 시맨틱 heading 구조를 가진다 (h1 → h2 → h3 순서 유지).
- 모든 인터랙티브 요소는 키보드 Tab 순서로 접근 가능해야 한다.
