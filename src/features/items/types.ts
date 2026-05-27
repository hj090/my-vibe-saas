// 핵심 도메인 타입 (TECHNICAL_DESIGN.md §7 Data Model)

export type ItemStatus = "todo" | "in_progress" | "done";

export type Item = {
  id: string;
  title: string;
  description?: string;
  status: ItemStatus;
  createdAt: string; // ISO 8601
  updatedAt: string; // ISO 8601
};

// 색상만으로 상태를 구분하지 않기 위해 항상 텍스트 라벨을 병기한다 (NFR-005).
export const STATUS_LABELS: Record<ItemStatus, string> = {
  todo: "할 일",
  in_progress: "진행 중",
  done: "완료",
};

export type StatusFilter = ItemStatus | "all";

export const FILTER_LABELS: Record<StatusFilter, string> = {
  all: "전체",
  todo: "할 일",
  in_progress: "진행 중",
  done: "완료",
};
