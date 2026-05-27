import type { Item } from "../types";
import { STATUS_LABELS } from "../types";

const statusBadge: Record<Item["status"], string> = {
  todo: "bg-canvas text-ink",
  in_progress: "bg-success-pale text-success-deep",
  done: "bg-ink text-canvas",
};

// 카드 1개의 표현(presentational) 컴포넌트.
// UX_UI_SPEC §6: done 상태는 opacity 70% + 제목 strikethrough.
export default function ItemCard({ item }: { item: Item }) {
  const isDone = item.status === "done";

  return (
    <article
      className={`flex h-full flex-col gap-3 rounded-md bg-surface-card p-4 ${
        isDone ? "opacity-70" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <h3
          className={`text-base font-semibold text-ink ${
            isDone ? "line-through" : ""
          }`}
        >
          {item.title}
        </h3>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${statusBadge[item.status]}`}
        >
          {STATUS_LABELS[item.status]}
        </span>
      </div>

      {item.description ? (
        <p className="text-sm text-mute">{item.description}</p>
      ) : null}

      {/* Session 3: onClick으로 todo → in_progress → done 순환 (FR-003) */}
      <button
        type="button"
        aria-label={`상태 변경 (현재: ${STATUS_LABELS[item.status]})`}
        disabled
        className="mt-auto self-start rounded-full bg-canvas px-3 py-1.5 text-sm font-semibold text-ink disabled:cursor-not-allowed disabled:opacity-60"
      >
        상태 변경
      </button>
    </article>
  );
}
