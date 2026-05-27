import AppHeader from "@/components/layout/AppHeader";
import ItemForm from "@/features/items/components/ItemForm";
import FilterTabs from "@/features/items/components/FilterTabs";
import ItemList from "@/features/items/components/ItemList";
import { mockItems } from "@/features/items/mock-data";

// App Page shell (UX_UI_SPEC §4): Header · Input · Filter · List
// Session 2에서는 mock data를 정적으로 렌더한다. 실제 상태 관리는 Session 3.
export default function AppPage() {
  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-8">
        <section aria-labelledby="form-heading">
          <h2 id="form-heading" className="sr-only">
            새 일정 추가
          </h2>
          <ItemForm />
        </section>

        <section aria-labelledby="filter-heading">
          <h2 id="filter-heading" className="sr-only">
            상태별 필터
          </h2>
          <FilterTabs />
        </section>

        <section aria-labelledby="list-heading">
          <h2 id="list-heading" className="sr-only">
            일정 목록
          </h2>
          <ItemList items={mockItems} />
        </section>
      </main>
    </div>
  );
}
