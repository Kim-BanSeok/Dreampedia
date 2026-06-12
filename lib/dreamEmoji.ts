import { categoryMeta } from "@/constants/categoryMeta";
import { Dream } from "@/types/dream";

const TITLE_EMOJI: [string, string][] = [
  ["돼지", "🐷"],
  ["뱀", "🐍"],
  ["호랑이", "🐯"],
  ["사자", "🦁"],
  ["개", "🐕"],
  ["강아지", "🐶"],
  ["고양이", "🐱"],
  ["쥐", "🐭"],
  ["토끼", "🐰"],
  ["말", "🐴"],
  ["소", "🐮"],
  ["닭", "🐔"],
  ["물고기", "🐟"],
  ["새", "🐦"],
  ["벌레", "🐛"],
  ["이빨", "🦷"],
  ["머리카락", "💇"],
  ["오줌", "💧"],
  ["똥", "💩"],
  ["변", "💩"],
  ["돈", "💰"],
  ["금", "🪙"],
  ["불", "🔥"],
  ["바다", "🌊"],
  ["비", "🌧️"],
  ["눈", "❄️"],
  ["태양", "☀️"],
  ["달", "🌙"],
  ["결혼", "💍"],
  ["아기", "👶"],
  ["시험", "📝"],
  ["학교", "🏫"],
  ["장례", "🕯️"],
  ["비행기", "✈️"],
  ["자동차", "🚗"],
  ["물에 빠", "🌊"],
  ["연예인", "⭐"],
  ["피", "🩸"],
];

export function getDreamEmoji(dream: Dream): string {
  for (const [keyword, emoji] of TITLE_EMOJI) {
    if (dream.title.includes(keyword)) return emoji;
  }
  return categoryMeta[dream.category]?.icon ?? "💭";
}
