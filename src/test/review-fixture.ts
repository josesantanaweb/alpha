import type { ReviewWithVote } from "@/modules/reviews/types";

export const reviewFixture = {
  id: "review-1",
  perfumeId: "perfume-1",
  userId: "user-1",
  title: "Excelente fragancia",
  comment: "Dura todo el día y tiene una estela agradable.",
  rating: 5,
  createdAt: new Date("2026-01-15T12:00:00.000Z"),
  helpfulCount: 3,
  notHelpfulCount: 1,
  userVote: null,
  user: { id: "user-1", name: "Ana", avatar: null },
} as unknown as ReviewWithVote;
