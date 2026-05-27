export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-hairline bg-surface-card px-6 py-16 text-center">
      <p className="text-lg font-semibold text-ink">아직 카드가 없어요</p>
      <p className="mt-2 text-sm text-mute">
        위 입력란에 할 일을 적어 첫 카드를 만들어 보세요.
      </p>
    </div>
  );
}
