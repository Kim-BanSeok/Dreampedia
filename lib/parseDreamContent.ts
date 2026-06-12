export interface DreamContentSection {
  title: string;
  paragraphs: string[];
}

export interface ParsedDreamContent {
  intro: string[];
  sections: DreamContentSection[];
  footnote?: string;
}

const SECTION_MARKER = /【([^】]+)】\n?/;

function splitParagraphs(text: string): string[] {
  return text
    .split(/\n\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

export function parseDreamContent(content: string): ParsedDreamContent {
  if (!content.includes("【")) {
    return { intro: splitParagraphs(content), sections: [] };
  }

  const chunks = content.split(SECTION_MARKER);
  const intro = splitParagraphs(chunks[0] ?? "");

  const sections: DreamContentSection[] = [];
  for (let index = 1; index < chunks.length; index += 2) {
    const title = chunks[index]?.trim();
    const body = chunks[index + 1]?.trim() ?? "";
    if (!title) continue;

    sections.push({
      title,
      paragraphs: splitParagraphs(body),
    });
  }

  let footnote: string | undefined;
  if (sections.length > 0) {
    const lastSection = sections[sections.length - 1];
    const closing = lastSection.paragraphs[lastSection.paragraphs.length - 1];
    if (closing?.startsWith("현재 사용자")) {
      footnote = lastSection.paragraphs.pop();
    }
  }

  return { intro, sections, footnote };
}

export type DreamSectionTone = "default" | "good" | "bad" | "neutral";

export function getDreamSectionTone(title: string): DreamSectionTone {
  if (title.includes("긍정")) return "good";
  if (title.includes("부정")) return "bad";
  if (title.includes("심리")) return "neutral";
  return "default";
}

export function getDreamSectionIcon(title: string): string {
  if (title.includes("기본")) return "📌";
  if (title.includes("전통")) return "📜";
  if (title.includes("긍정")) return "✨";
  if (title.includes("부정")) return "⚠️";
  if (title.includes("상황")) return "🔍";
  if (title.includes("심리")) return "🧠";
  return "·";
}
