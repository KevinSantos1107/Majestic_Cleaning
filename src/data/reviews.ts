export type Review = {
  name: string;
  rating: number;
  text: string;
  date?: string;
  source: "Google" | "Facebook" | "Direct";
};
/** Real, verifiable reviews only. Empty until the client sends them. */
export const reviews: Review[] = [];
