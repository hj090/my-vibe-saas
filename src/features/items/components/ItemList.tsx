import type { Item } from "../types";
import ItemCard from "./ItemCard";
import EmptyState from "./EmptyState";

// 그리드 형태로 카드를 표시한다 (FR-002). 비어 있으면 EmptyState로 대체.
export default function ItemList({ items }: { items: Item[] }) {
  if (items.length === 0) {
    return <EmptyState />;
  }

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.id}>
          <ItemCard item={item} />
        </li>
      ))}
    </ul>
  );
}
