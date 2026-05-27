import type { StatusFilter } from "../types";
import { FILTER_LABELS } from "../types";

const FILTERS: StatusFilter[] = ["all", "todo", "in_progress", "done"];

// 상태별 필터 탭 placeholder.
// Session 3: 선택 상태(useState) + onClick으로 목록 필터링(FR-004)을 연결한다.
export default function FilterTabs() {
  const active: StatusFilter = "all";

  return (
    <div role="tablist" aria-label="상태별 필터" className="flex flex-wrap gap-2">
      {FILTERS.map((filter) => {
        const isActive = filter === active;
        return (
          <button
            key={filter}
            type="button"
            role="tab"
            aria-selected={isActive}
            disabled
            className={`rounded-full px-4 py-1.5 text-sm font-semibold disabled:cursor-not-allowed ${
              isActive ? "bg-ink text-canvas" : "bg-surface-card text-ink opacity-80"
            }`}
          >
            {FILTER_LABELS[filter]}
          </button>
        );
      })}
    </div>
  );
}
