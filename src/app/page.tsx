import Link from "next/link";

// Landing Page 초안 (UX_UI_SPEC §3): Hero · Problem · Core Features · CTA
const features = [
  {
    title: "카드로 보는 일정",
    body: "할 일을 핀처럼 카드로 만들어 보드 한 화면에서 살펴봐요.",
  },
  {
    title: "한 번의 클릭으로 상태 변경",
    body: "할 일 → 진행 중 → 완료. 끝낸 일은 시각적으로 정리돼요.",
  },
  {
    title: "상태별 필터",
    body: "전체 / 할 일 / 진행 중 / 완료 탭으로 지금 볼 것만 골라봐요.",
  },
];

export default function LandingPage() {
  return (
    <main className="mx-auto max-w-5xl px-4">
      {/* Hero */}
      <section className="flex flex-col items-center gap-6 py-20 text-center sm:py-28">
        <h1 className="text-3xl font-bold leading-tight text-ink sm:text-5xl">
          흩어진 일정을 한 보드에
        </h1>
        <p className="max-w-xl text-base text-mute sm:text-lg">
          오늘 해야 할 일을 카드처럼 보고, 한 번의 클릭으로 끝낸 일은 정리하세요.
        </p>
        <Link
          href="/app"
          className="rounded-md bg-primary px-6 py-3 text-base font-bold text-canvas transition-colors hover:bg-primary-pressed"
        >
          지금 시작하기
        </Link>
      </section>

      {/* Problem */}
      <section className="border-t border-hairline py-16">
        <h2 className="text-2xl font-bold text-ink">이런 적 없으셨나요?</h2>
        <ul className="mt-6 flex flex-col gap-3 text-base text-body">
          <li>· To-do 앱은 텍스트만 가득해 다시 열어보기 싫어져요.</li>
          <li>· 캘린더와 할 일 앱이 따로라 “오늘 할 일 전체”가 한눈에 안 보여요.</li>
          <li>· 메모와 일정이 여러 앱에 흩어져 결국 종이에 다시 적게 돼요.</li>
        </ul>
      </section>

      {/* Core Features */}
      <section className="border-t border-hairline py-16">
        <h2 className="text-2xl font-bold text-ink">핵심 기능</h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {features.map((f) => (
            <article key={f.title} className="rounded-md bg-surface-card p-6">
              <h3 className="text-lg font-semibold text-ink">{f.title}</h3>
              <p className="mt-2 text-sm text-mute">{f.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-hairline py-20 text-center">
        <h2 className="text-2xl font-bold text-ink">지금 보드를 열어보세요</h2>
        <p className="mt-3 text-base text-mute">설치도, 로그인도 필요 없어요.</p>
        <Link
          href="/app"
          className="mt-6 inline-block rounded-md bg-primary px-6 py-3 text-base font-bold text-canvas transition-colors hover:bg-primary-pressed"
        >
          지금 시작하기
        </Link>
      </section>
    </main>
  );
}
