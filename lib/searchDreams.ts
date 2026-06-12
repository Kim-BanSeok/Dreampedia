import { getCategoryLabel } from "@/data/categories";
import { Dream } from "@/types/dream";

export function searchDreams(
  query: string,
  dreams: Dream[],
  category?: string
): Dream[] {
  let filtered = dreams;

  if (category) {
    filtered = filtered.filter((dream) => dream.category === category);
  }

  const q = query.trim().toLowerCase();
  if (!q) {
    return category ? filtered : [];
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
