// 화면 제목과 짧은 설명 (UX_UI_SPEC §5, FR-002)
export default function AppHeader() {
  return (
    <header className="border-b border-hairline bg-canvas">
      <div className="mx-auto flex max-w-5xl flex-col gap-1 px-4 py-5">
        <h1 className="text-xl font-bold text-ink">일정 보드</h1>
        <p className="text-sm text-mute">
          오늘 해야 할 일을 카드로 모아 한눈에 확인하세요.
        </p>
      </div>
    </header>
  );
}
