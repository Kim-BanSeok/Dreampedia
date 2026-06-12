import { getCategoryLabel } from "@/data/categories";
import { Dream, DreamType } from "@/types/dream";

export function searchDreams(
  query: string,
  dreams: Dream[],
  category?: string,
  type?: DreamType
): Dream[] {
  let filtered = dreams;

  if (category) {
    filtered = filtered.filter((dream) => dream.category === category);
  }

  if (type) {
    filtered = filtered.filter((dream) => dream.type === type);
  }

  const q = query.trim().toLowerCase();
  if (!q) {
    return category || type ? filtered : [];
  }

  return filtered.filter((dream) => {
    const categoryLabel = getCategoryLabel(dream.category) ?? "";
    const searchableFields = [
      dream.title,
      dream.category,
      categoryLabel,
      dream.summary,
      dream.content,
      ...dream.tags,
    ];

    return searchableFields.some((field) =>
      field.toLowerCase().includes(q)
    );
  });
}
