import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "@dreampedia/recent-dreams";
const MAX_ITEMS = 10;

export async function getRecentDreamSlugs(): Promise<string[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export async function addRecentDream(slug: string): Promise<void> {
  if (!slug) return;
  const current = await getRecentDreamSlugs();
  const next = [slug, ...current.filter((item) => item !== slug)].slice(0, MAX_ITEMS);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}
