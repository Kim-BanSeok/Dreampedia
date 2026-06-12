export interface Category {
  name: string;
  label: string;
}

export const categories: Category[] = [
  { name: "animal", label: "동물" },
  { name: "money", label: "돈/재물" },
  { name: "people", label: "사람" },
  { name: "body", label: "신체" },
  { name: "nature", label: "자연" },
  { name: "death", label: "죽음/장례" },
  { name: "travel", label: "이동" },
  { name: "food", label: "음식" },
];

export function getCategoryLabel(name: string): string | undefined {
  return categories.find((c) => c.name === name)?.label;
}

export function getCategoryByName(name: string): Category | undefined {
  return categories.find((c) => c.name === name);
}
