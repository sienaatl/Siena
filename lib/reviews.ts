export type ReviewStats = {
  /** Drives how far the stars fill. Never printed as text. */
  rating: number;
  /** Review count verified on the checked date; Google figures may change. */
  countFloor: number;
  /** When the figures were last checked against the Google profile. */
  checked: string;
  /** The live profile, where anyone can see the real current numbers. */
  url: string;
};

export const REVIEW_STATS: ReviewStats = {
  rating: 4.5,
  countFloor: 335,
  checked: "2026-11-30",
  url: "https://maps.app.goo.gl/9rkP14kjw5Dhmrsy5",
};
