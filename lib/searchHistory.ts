import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "@dreampedia/search-history";
const MAX_ITEMS = 5;

export async function getSearchHistory(): Promise<string[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export async function addSearchHistory(query: string): Promise<string[]> {
  const trimmed = query.trim();
  if (!trimmed) return getSearchHistory();

  const current = await getSearchHistory();
  const next = [trimmed, ...current.filter((item) => item !== trimmed)].slice(0, MAX_ITEMS);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export async function removeSearchHistory(query: string): Promise<string[]> {
  const current = await getSearchHistory();
  const next = current.filter((item) => item !== query);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export async function clearSearchHistory(): Promise<void> {
  await AsyncStorage.removeItem(STORAGE_KEY);
}
