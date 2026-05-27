import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "일정 보드 — 흩어진 일정을 한 보드에",
  description:
    "오늘 해야 할 일을 카드처럼 보고, 한 번의 클릭으로 끝낸 일은 정리하세요.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
