import { dreams } from "@/data/dreams";
import { Dream } from "@/types/dream";

export function getDreamsByCategory(categoryName: string): Dream[] {
  return dreams.filter((dream) => dream.category === categoryName);
}
