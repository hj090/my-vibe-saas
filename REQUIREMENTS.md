# Requirements Spec

## 1. Actors

| Actor | Description |
|---|---|
| Primary User | 매일 일정과 할 일을 관리하려는 1인 사용자 |
| Optional Admin | 이번 MVP에서는 제외 (단일 사용자 기준으로 처리) |

## 2. Main Use Cases

### UC-001. 핵심 항목 생성

- Actor: Primary User
- Goal: 새로운 일정 카드를 추가한다
- Precondition: 사용자가 앱 화면(`/app`)에 진입한 상태
- Main Flow:
  1. 사용자가 입력 폼에 일정 제목을 입력한다
  2. 추가 버튼을 누른다
  3. 새 카드가 목록 최상단에 표시되고 입력 폼은 초기화된다
- Alternative Flow: 제목이 비어 있으면 추가가 무시되고 입력 오류 메시지가 표시된다
- Result: 카드 목록에 새 항목이 1개 늘어난다

### UC-002. 목록 확인

- Actor: Primary User
- Goal: 지금까지 등록한 카드들을 한 화면에서 확인한다
- Precondition: 카드가 1개 이상 존재
- Main Flow:
  1. 사용자가 `/app` 화면에 진입한다
  2. 그리드 형태로 카드 목록이 표시된다
- Alternative Flow: 카드가 0개일 때는 EmptyState 안내가 표시된다
- Result: 사용자는 현재 카드의 상태를 한눈에 파악할 수 있다

### UC-003. 상태 변경

- Actor: Primary User
- Goal: 카드의 진행 상태를 변경한다
- Precondition: 목록에 카드가 1개 이상
- Main Flow:
  1. 사용자가 카드의 상태 토글 버튼을 누른다
  2. 상태가 `todo → in_progress → done → todo` 순으로 순환한다
  3. 변경된 상태가 즉시 카드 UI에 반영된다
- Alternative Flow: 없음
- Result: 카드의 상태가 갱신되고 localStorage에 저장된다

### UC-004. 필터 또는 검색

- Actor: Primary User
- Goal: 특정 상태의 카드만 골라서 본다
- Precondition: 여러 상태의 카드가 1개 이상씩 존재
- Main Flow:
  1. 사용자가 상단 필터 탭에서 `전체 / 할 일 / 진행 중 / 완료` 중 하나를 선택한다
  2. 선택된 상태에 해당하는 카드만 목록에 표시된다
- Alternative Flow: 필터에 해당하는 카드가 없으면 "조건에 맞는 항목이 없어요" 메시지 표시
- Result: 사용자는 현재 관심 있는 상태의 카드에 집중할 수 있다

## 3. Functional Requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-001 | 사용자는 새 일정 카드를 생성할 수 있다. | Must |
| FR-002 | 사용자는 생성된 카드 목록을 그리드 형태로 확인할 수 있다. | Must |
| FR-003 | 사용자는 카드의 상태를 todo / in_progress / done으로 변경할 수 있다. | Must |
| FR-004 | 사용자는 상태별 필터 탭으로 카드를 필터링할 수 있다. | Should |
| FR-005 | 사용자는 카드를 삭제하거나 제목을 수정할 수 있다. | Nice |
| FR-006 | 새로고침 후에도 카드 데이터가 유지된다 (localStorage). | Should |

## 4. Non-functional Requirements

| ID | Requirement |
|---|---|
| NFR-001 | 모바일 화면(<480px)에서도 핵심 기능을 사용할 수 있어야 한다. |
| NFR-002 | 모든 버튼과 입력 필드는 접근 가능한 이름(label)을 가져야 한다. |
| NFR-003 | 민감한 정보는 GitHub 저장소에 커밋하지 않는다. |
| NFR-004 | 기본 MVP는 단일 사용자 기준으로 구현한다. |
| NFR-005 | 색상만으로 카드 상태를 구분하지 않는다 (텍스트/아이콘 병기). |
| NFR-006 | 첫 화면 로딩(LCP)은 일반 네트워크 환경에서 2.5초 이내. |

## 5. Acceptance Criteria

### AC-001. 항목 생성

Given 사용자가 제목 입력 필드에 1자 이상의 텍스트를 작성했을 때
When 추가 버튼을 누르면
Then 새 카드가 목록 최상단에 표시되고 입력 필드가 초기화된다.

### AC-002. 목록 확인

Given 카드가 1개 이상 저장되어 있을 때
When 사용자가 `/app` 화면을 열면
Then 모든 카드가 그리드 형태로 표시된다.

### AC-003. 상태 변경

Given 목록에 카드가 1개 이상 있을 때
When 카드의 상태 토글 버튼을 누르면
Then 해당 카드의 상태가 다음 상태로 변경되고 UI에 즉시 반영된다.

### AC-004. 필터

Given 여러 상태의 카드가 존재할 때
When 특정 필터 탭(예: "진행 중")을 선택하면
Then 해당 상태의 카드만 목록에 표시된다.

### AC-005. 영속화 (Should)

Given 카드를 1개 이상 생성한 상태에서
When 사용자가 브라우저를 새로고침하면
Then 카드 목록이 그대로 유지된다.

## 6. Requirement Traceability Lite

| Requirement ID | Use Case | Acceptance Criteria | Test Candidate |
|---|---|---|---|
| FR-001 | UC-001 | AC-001 | E2E create item |
| FR-002 | UC-002 | AC-002 | E2E view list |
| FR-003 | UC-003 | AC-003 | E2E update status |
| FR-004 | UC-004 | AC-004 | E2E filter items |
| FR-006 | — | AC-005 | E2E reload persistence |
