export const categoryMeta: Record<
  string,
  { icon: string; description: string; shortDescription: string }
> = {
  animal: {
    icon: "🐾",
    description: "동물이 등장하는 꿈의 의미와 길흉을 모아봤어요",
    shortDescription: "재물운, 풍요로운 변화",
  },
  money: {
    icon: "💰",
    description: "돈, 재물, 행운과 관련된 꿈해몽이에요",
    shortDescription: "재물운, 돈과 관련된 꿈",
  },
  people: {
    icon: "👥",
    description: "사람, 관계, 가족이 나오는 꿈을 해석해요",
    shortDescription: "대인관계, 가족 관련",
  },
  body: {
    icon: "🧍",
    description: "신체 변화와 건강, 자존감과 연결된 꿈이에요",
    shortDescription: "신체 변화와 건강",
  },
  nature: {
    icon: "🌿",
    description: "자연, 날씨, 바다 등 자연 현상 관련 꿈이에요",
    shortDescription: "날씨, 자연 현상",
  },
  death: {
    icon: "🕯️",
    description: "죽음, 장례, 이별과 전환을 상징하는 꿈이에요",
    shortDescription: "전환과 변화",
  },
  travel: {
    icon: "✈️",
    description: "이동, 교통수단, 여정과 관련된 꿈해몽이에요",
    shortDescription: "교통, 여행 관련",
  },
  food: {
    icon: "🍚",
    description: "음식, 식사, 풍요와 관련된 꿈을 담았어요",
    shortDescription: "풍요, 즐거움",
  },
};

export function getCategoryMeta(name: string) {
  return categoryMeta[name];
}
