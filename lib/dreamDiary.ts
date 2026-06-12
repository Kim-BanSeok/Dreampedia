import AsyncStorage from "@react-native-async-storage/async-storage";

import { DreamDiaryEntry, DreamDiaryInput } from "@/types/diary";

const STORAGE_KEY = "@dreampedia/dream-diary";
const MAX_ITEMS = 100;

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function isValidEntry(value: unknown): value is DreamDiaryEntry {
  if (!value || typeof value !== "object") return false;
  const entry = value as DreamDiaryEntry;
  return (
    typeof entry.id === "string" &&
    typeof entry.dreamDate === "string" &&
    typeof entry.title === "string" &&
    typeof entry.content === "string" &&
    typeof entry.createdAt === "string" &&
    typeof entry.updatedAt === "string"
  );
}

async function readAll(): Promise<DreamDiaryEntry[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidEntry);
  } catch {
    return [];
  }
}

async function writeAll(entries: DreamDiaryEntry[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

function sortEntries(entries: DreamDiaryEntry[]): DreamDiaryEntry[] {
  return [...entries].sort((a, b) => {
    const dateCompare = b.dreamDate.localeCompare(a.dreamDate);
    if (dateCompare !== 0) return dateCompare;
    return b.updatedAt.localeCompare(a.updatedAt);
  });
}

export function todayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function formatDiaryDate(dateString: string): string {
  const [year, month, day] = dateString.split("-");
  if (!year || !month || !day) return dateString;
  return `${year}.${month}.${day}`;
}

export async function getDiaryEntries(): Promise<DreamDiaryEntry[]> {
  return sortEntries(await readAll());
}

export async function getDiaryEntry(id: string): Promise<DreamDiaryEntry | null> {
  const entries = await readAll();
  return entries.find((entry) => entry.id === id) ?? null;
}

export async function createDiaryEntry(input: DreamDiaryInput): Promise<DreamDiaryEntry> {
  const now = new Date().toISOString();
  const entry: DreamDiaryEntry = {
    id: generateId(),
    dreamDate: input.dreamDate,
    title: input.title.trim(),
    content: input.content.trim(),
    linkedDreamSlug: input.linkedDreamSlug,
    createdAt: now,
    updatedAt: now,
  };

  const entries = sortEntries([entry, ...(await readAll())]).slice(0, MAX_ITEMS);
  await writeAll(entries);
  return entry;
}

export async function updateDiaryEntry(
  id: string,
  input: DreamDiaryInput
): Promise<DreamDiaryEntry | null> {
  const entries = await readAll();
  const index = entries.findIndex((entry) => entry.id === id);
  if (index === -1) return null;

  const updated: DreamDiaryEntry = {
    ...entries[index],
    dreamDate: input.dreamDate,
    title: input.title.trim(),
    content: input.content.trim(),
    linkedDreamSlug: input.linkedDreamSlug,
    updatedAt: new Date().toISOString(),
  };

  entries[index] = updated;
  await writeAll(sortEntries(entries));
  return updated;
}

export async function deleteDiaryEntry(id: string): Promise<boolean> {
  const entries = await readAll();
  const next = entries.filter((entry) => entry.id !== id);
  if (next.length === entries.length) return false;
  await writeAll(next);
  return true;
}
