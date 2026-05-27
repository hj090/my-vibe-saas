import type { Item } from "./types";

// Session 2 placeholder 데이터. 화면 구성 확인용이며,
// Session 3에서 실제 생성/상태변경/localStorage 로직으로 대체된다.
export const mockItems: Item[] = [
  {
    id: "1",
    title: "이번 주 회고 노트 정리하기",
    status: "todo",
    createdAt: "2026-05-26T09:00:00.000Z",
    updatedAt: "2026-05-26T09:00:00.000Z",
  },
  {
    id: "2",
    title: "포트폴리오 랜딩 페이지 카피 작성",
    description: "Hero 헤드라인과 CTA 문구 초안 잡기",
    status: "in_progress",
    createdAt: "2026-05-25T13:30:00.000Z",
    updatedAt: "2026-05-27T08:10:00.000Z",
  },
  {
    id: "3",
    title: "장보기 — 우유, 달걀, 커피 원두",
    status: "todo",
    createdAt: "2026-05-27T07:45:00.000Z",
    updatedAt: "2026-05-27T07:45:00.000Z",
  },
  {
    id: "4",
    title: "스터디 발표 자료 업로드",
    status: "done",
    createdAt: "2026-05-24T19:00:00.000Z",
    updatedAt: "2026-05-26T21:20:00.000Z",
  },
];
