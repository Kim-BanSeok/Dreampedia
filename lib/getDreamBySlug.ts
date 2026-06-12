import { dreams } from "@/data/dreams";
import { Dream } from "@/types/dream";

export function getDreamBySlug(slug: string): Dream | undefined {
  return dreams.find((dream) => dream.slug === slug);
}
