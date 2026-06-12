import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "@dreampedia/favorites";
const MAX_ITEMS = 50;

export async function getFavoriteSlugs(): Promise<string[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export async function isFavorite(slug: string): Promise<boolean> {
  const list = await getFavoriteSlugs();
  return list.includes(slug);
}

export async function toggleFavorite(slug: string): Promise<boolean> {
  const current = await getFavoriteSlugs();
  const exists = current.includes(slug);
  const next = exists
    ? current.filter((item) => item !== slug)
    : [slug, ...current].slice(0, MAX_ITEMS);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return !exists;
}
