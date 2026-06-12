import { ThemeColors } from "@/constants/theme";
import { DreamType } from "@/types/dream";

export function parseDreamType(value?: string): DreamType | undefined {
  if (value === "길몽" || value === "흉몽" || value === "보통") {
    return value;
  }
  return undefined;
}

export function getDreamTypeAccentColor(type: DreamType, colors: ThemeColors): string {
  switch (type) {
    case "길몽":
      return colors.good;
    case "흉몽":
      return colors.bad;
    case "보통":
      return colors.neutral;
  }
}
