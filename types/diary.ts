export interface DreamDiaryEntry {
  id: string;
  /** 꾼 날짜 (YYYY-MM-DD) */
  dreamDate: string;
  title: string;
  content: string;
  linkedDreamSlug?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DreamDiaryInput {
  dreamDate: string;
  title: string;
  content: string;
  linkedDreamSlug?: string;
}
