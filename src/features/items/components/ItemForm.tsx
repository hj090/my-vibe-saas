// 새 카드 입력 폼 placeholder.
// Session 3: 제목 검증(1~80자) + 카드 생성 로직(FR-001)을 연결한다.
export default function ItemForm() {
  return (
    <form className="flex flex-col gap-2" aria-label="새 일정 카드 추가">
      <label htmlFor="item-title" className="text-sm font-semibold text-ink">
        새 일정
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="item-title"
          name="title"
          type="text"
          placeholder="할 일을 입력하세요 (예: 보고서 초안 작성)"
          maxLength={80}
          className="h-11 flex-1 rounded-md border border-ash bg-canvas px-4 text-base text-ink placeholder:text-ash focus:border-ink focus:outline-none focus:ring-4 focus:ring-[#435ee5]/30"
        />
        <button
          type="submit"
          disabled
          className="h-11 shrink-0 rounded-md bg-primary px-5 text-sm font-bold text-canvas transition-colors hover:bg-primary-pressed disabled:cursor-not-allowed disabled:opacity-60"
        >
          추가
        </button>
      </div>
    </form>
  );
}
