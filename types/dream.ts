export type DreamType = "길몽" | "흉몽" | "보통";

export interface Dream {
  id: number;
  title: string;
  slug: string;
  category: string;
  tags: string[];
  type: DreamType;
  summary: string;
  content: string;
  advice: string;
  isPopular?: boolean;
}
