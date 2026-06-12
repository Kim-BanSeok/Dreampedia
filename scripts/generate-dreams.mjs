import { writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, "..", "data", "dreams.ts");

const POPULAR_KEYWORDS = [
  "돼지꿈",
  "뱀꿈",
  "강아지꿈",
  "고양이꿈",
  "돈꿈",
  "불꿈",
  "바다꿈",
  "시험꿈",
  "학교꿈",
  "결혼꿈",
  "장례식꿈",
  "아기꿈",
  "연예인꿈",
  "자동차꿈",
  "비행기꿈",
  "머리카락꿈",
  "이빨꿈",
  "피꿈",
  "금꿈",
  "지갑꿈",
  "오줌꿈",
  "똥꿈",
  "대변꿈",
];

let idCounter = 0;

const SEO_POPULAR_TITLES = new Set([
  "돼지 보는 꿈",
  "뱀 보는 꿈",
  "강아지 보는 꿈",
  "고양이 보는 꿈",
  "돼지가 집에 들어오는 꿈",
  "돈 줍는 꿈",
  "불나는 꿈",
  "바다 꿈",
  "시험 보는 꿈",
  "학교 가는 꿈",
  "결혼하는 꿈",
  "장례식 꿈",
  "아기 보는 꿈",
  "연예인 보는 꿈",
  "자동차 운전 꿈",
  "비행기 타는 꿈",
  "머리카락 빠지는 꿈",
  "이빨 빠지는 꿈",
  "피 나는 꿈",
  "금 줍는 꿈",
  "지갑 잃어버리는 꿈",
  "오줌 싸는 꿈",
  "똥 싸는 꿈",
  "똥 밟는 꿈",
  "물에 빠지는 꿈",
]);

function isPopular(title) {
  return SEO_POPULAR_TITLES.has(title);
}

function makeContent({
  title,
  subject,
  basic,
  traditional,
  positive,
  negative,
  situational,
  psychological,
}) {
  return [
    `이 꿈은 ${subject}에 관한 상징적 메시지를 담고 있습니다. ${basic}`,
    "",
    "【기본 의미】",
    `${title}은(는) 무의식이 현재의 감정, 관계, 상황을 상징 언어로 표현한 결과로 볼 수 있습니다. 꿈의 분위기와 세부 장면이 해석의 방향을 크게 좌우하므로, 막연한 불안보다는 꿈속에서 느낀 감정을 함께 되짚어보는 것이 중요합니다.`,
    "",
    "【전통 해몽】",
    traditional,
    "",
    "【긍정적 해석】",
    positive,
    "",
    "【부정적 해석】",
    negative,
    "",
    "【상황별 해석】",
    situational,
    "",
    "【심리학적 해석】",
    psychological,
    "",
    "현재 사용자의 상황에 따라 이 꿈은 변화의 신호이거나, 잠시 멈추고 점검해야 할 영역을 알려주는 안내일 수 있습니다. 반복해서 꾼다면 생활 리듬, 스트레스, 관계 패턴을 함께 살펴보는 것이 도움이 됩니다.",
  ].join("\n");
}

function makeAdvice(lines) {
  const base = lines.join(" ");
  if (base.length >= 100) return base;
  return (
    base +
    " 지나친 해석에 얽매이기보다 현실에서 할 수 있는 작은 행동부터 시작해 보세요. 충분한 휴식과 규칙적인 생활은 꿈의 내용뿐 아니라 전반적인 마음의 안정에도 긍정적인 영향을 줄 수 있습니다."
  );
}

function dream(entry) {
  idCounter += 1;
  const tags = [...new Set(entry.tags)];
  const popular = entry.isPopular ?? isPopular(entry.title);
  return {
    id: idCounter,
    ...entry,
    tags,
    ...(popular ? { isPopular: true } : {}),
  };
}

function esc(str) {
  return str.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$/g, "\\$");
}

function formatDream(d) {
  const lines = [
    "  {",
    `    id: ${d.id},`,
    `    title: ${JSON.stringify(d.title)},`,
    `    slug: ${JSON.stringify(d.slug)},`,
    `    category: ${JSON.stringify(d.category)},`,
    `    tags: ${JSON.stringify(d.tags)},`,
    `    type: ${JSON.stringify(d.type)},`,
    `    summary: ${JSON.stringify(d.summary)},`,
    "    content:",
    `      ${JSON.stringify(d.content)},`,
    `    advice: ${JSON.stringify(d.advice)},`,
  ];
  if (d.isPopular) lines.push("    isPopular: true,");
  lines.push("  },");
  return lines.join("\n");
}

// ─── Animal scenarios ───────────────────────────────────────────────
const ANIMALS = [
  { ko: "돼지", en: "pig", type: "길몽", theme: "재물과 풍요" },
  { ko: "뱀", en: "snake", type: "보통", theme: "변화와 직관" },
  { ko: "호랑이", en: "tiger", type: "길몽", theme: "권위와 추진력" },
  { ko: "사자", en: "lion", type: "길몽", theme: "리더십과 존재감" },
  { ko: "개", en: "dog", type: "길몽", theme: "충성과 우정" },
  { ko: "강아지", en: "puppy", type: "길몽", theme: "순수함과 새 인연" },
  { ko: "고양이", en: "cat", type: "보통", theme: "직감과 독립" },
  { ko: "쥐", en: "mouse", type: "보통", theme: "걱정과 기회" },
  { ko: "토끼", en: "rabbit", type: "길몽", theme: "행운과 기민함" },
  { ko: "말", en: "horse", type: "길몽", theme: "도약과 성취" },
  { ko: "소", en: "cow", type: "길몽", theme: "안정과 성실" },
  { ko: "닭", en: "chicken", type: "보통", theme: "소식과 경계" },
  { ko: "독수리", en: "eagle", type: "길몽", theme: "야망과 통찰" },
  { ko: "까마귀", en: "crow", type: "흉몽", theme: "경고와 변화" },
  { ko: "비둘기", en: "pigeon", type: "길몽", theme: "평화와 화해" },
  { ko: "물고기", en: "fish", type: "길몽", theme: "재물과 기회" },
  { ko: "고래", en: "whale", type: "길몽", theme: "큰 변화와 깊은 감정" },
  { ko: "거북이", en: "turtle", type: "길몽", theme: "인내와 장수" },
  { ko: "용", en: "dragon", type: "길몽", theme: "대운과 성공" },
  { ko: "원숭이", en: "monkey", type: "보통", theme: "재치와 변화" },
];

const ANIMAL_SCENARIOS = [
  {
    key: "seeing",
    titleSuffix: " 보는 꿈",
    slugSuffix: "-seeing-dream",
    summaryFn: (a) => `${a.ko}가 나타나는 꿈은 ${a.theme}과 관련된 중요한 메시지를 전할 수 있습니다.`,
    typeFn: (a) => a.type,
    situational: (a) =>
      `꿈속에서 ${a.ko}가 조용히 있는 모습이었다면 안정적인 흐름을, 활발하게 움직였다면 변화의 에너지가 커지고 있음을 시사할 수 있습니다. ${a.ko}의 크기와 색, 거리감도 해석에 영향을 줍니다.`,
            psychological: (a) =>
      `심리학적으로 ${a.ko}는 내면의 특정 감정이나 관계 패턴을 투영하는 상징으로 읽히기도 합니다. 최근 ${a.theme}과 연결되는 사건이 있었다면 그 경험이 꿈으로 재조합되었을 가능성도 있습니다.`,
  },
  {
    key: "chasing",
    titleSuffix: "에게 쫓기는 꿈",
    slugSuffix: "-chasing-dream",
    summaryFn: (a) => `${a.ko}에게 쫓기는 꿈은 피하고 싶은 감정이나 책임, 관계 문제를 반영할 수 있습니다.`,
    typeFn: () => "흉몽",
    situational: (a) =>
      `쫓기는 속도가 빠르고 공포가 컸다면 현실의 압박이 큰 상태일 수 있습니다. 반대로 결국 도망에 성공했다면 위기를 관리할 여지가 남아 있음을 보여줍니다. ${a.ko}가 말을 걸거나 눈을 마주친다면 감정의 원인이 관계에 있을 수 있습니다.`,
    psychological: (a) =>
      `이 꿈은 회피하고 있는 문제를 상징하는 경우가 많습니다. ${a.theme}과 관련된 불안을 직면할 준비가 필요할 수 있으며, 반복된다면 생활 패턴의 조정이 도움이 됩니다.`,
  },
  {
    key: "dying",
    titleSuffix: " 죽는 꿈",
    slugSuffix: "-dying-dream",
    summaryFn: (a) => `${a.ko}가 죽는 꿈은 한 시기의 종료와 새로운 시작을 상징하는 경우가 많습니다.`,
    typeFn: () => "보통",
    situational: (a) =>
      `죽은 ${a.ko}를 직접 본 경우 과거의 습관이나 관계가 마무리 단계에 있음을 암시할 수 있습니다. 죽음 이후 새로운 장면으로 넘어갔다면 전환기에 놓여 있음을 나타냅니다. ${a.ko}와의 감정적 연결이 강할수록 해석의 개인적 의미도 커집니다.`,
    psychological: (a) =>
      `죽음은 실제 사망보다 변화와 상실, 정리의 은유로 해석됩니다. ${a.theme}과 관련된 오래된 패턴을 끊고 새 방식을 시도하려는 무의식의 신호일 수 있습니다.`,
  },
  {
    key: "attack",
    titleSuffix: "에게 공격당하는 꿈",
    slugSuffix: "-attack-dream",
    summaryFn: (a) => `${a.ko}에게 공격당하는 꿈은 경계가 필요한 관계나 상황을 나타낼 수 있습니다.`,
    typeFn: () => "흉몽",
    situational: (a) =>
      `공격의 강도가 강했다면 현실에서 느끼는 위협이나 배신감이 클 수 있습니다. 몸에 상처가 남았다면 감정적 상처의 가능성도 있습니다. ${a.ko}를 막아냈다면 자기 보호 능력이 작동하고 있음을 보여줍니다.`,
    psychological: (a) =>
      `공격 장면은 억눌린 분노, 경계심, 혹은 자기 비판이 외부 대상으로 투사된 결과일 수 있습니다. ${a.theme}과 연결된 스트레스 원인을 차분히 점검해 보세요.`,
  },
];

function animalDreams() {
  const list = [];
  for (const a of ANIMALS) {
    for (const s of ANIMAL_SCENARIOS) {
      const title = `${a.ko}${s.titleSuffix}`;
      const slug = `${a.en}${s.slugSuffix}`;
      const scenarioTag =
        s.key === "seeing" ? "보는 꿈" : s.key === "chasing" ? "쫓기는 꿈" : s.key === "dying" ? "죽는 꿈" : "공격당하는 꿈";
      const extraTags = [
        `${a.ko}꿈`,
        `${a.ko} 나오는 꿈`,
        `${a.ko} ${scenarioTag}`,
        a.theme,
        scenarioTag,
        s.typeFn(a),
        "동물꿈",
        "꿈해몽",
        "해몽",
      ];
      list.push(
        dream({
          title,
          slug,
          category: "animal",
          tags: extraTags,
          type: s.typeFn(a),
          summary: s.summaryFn(a),
          content: makeContent({
            title,
            subject: title,
            basic: `${a.ko}는 꿈해몽에서 ${a.theme}을 상징하는 대표적인 동물로 해석되어 왔습니다. 이 꿈은 단순한 우연이 아니라 현재 삶의 흐름과 맞닿아 있는 상징일 수 있습니다.`,
            traditional: `전통 해몽에서는 ${a.ko}가 등장하는 꿈을 ${a.theme}과 연결해 읽는 경우가 많습니다. 특히 ${a.ko}의 행동, 크기, 색, 친밀도에 따라 길흉이 달라지므로 꿈의 전체 맥락을 함께 기억하는 것이 좋습니다.`,
            positive: `긍정적으로 보면 ${a.ko}는 새로운 기회, 관계의 회복, 혹은 내면의 힘을 깨우는 계기가 될 수 있습니다. ${a.theme}이 삶에 자연스럽게 유입되거나, 오래 미뤄둔 일에 진전이 생길 가능성도 있습니다.`,
            negative: `부정적으로는 ${a.ko}가 불안, 경쟁, 혹은 통제하기 어려운 감정을 나타낼 수도 있습니다. 무리하게 밀어붙이거나 감정을 억누르면 꿈의 부정적 의미가 현실에서도 증폭될 수 있으니 주의가 필요합니다.`,
            situational: s.situational(a),
            psychological: s.psychological(a),
          }),
          advice: makeAdvice([
            `${a.ko}와 관련된 꿈은 ${a.theme}을 점검해 볼 시기입니다.`,
            `최근 중요한 결정이 있다면 감정과 사실을 분리해 차분히 검토해 보세요.`,
            `무리한 확장보다는 안정적인 선택이 장기적으로 도움이 될 수 있으며, 주변의 신호를 놓치지 않도록 주의 깊게 살펴보세요.`,
          ]),
          isPopular: undefined,
        })
      );
    }
  }
  list.push(
    dream({
      title: "뱀에 물리는 꿈",
      slug: "snake-biting-dream",
      category: "animal",
      tags: ["뱀꿈", "뱀 물리는 꿈", "뱀에 물림", "경고", "관계", "변화", "흉몽", "주의"],
      type: "흉몽",
      summary: "뱀에 물리는 꿈은 관계나 환경에서의 경계, 감정적 상처, 혹은 예상치 못한 변화를 경고할 수 있습니다.",
      content: makeContent({
        title: "뱀에 물리는 꿈",
        subject: "뱀에 물리는 장면",
        basic:
          "뱀에 물리는 꿈은 꿈해몽에서 가장 주의 깊게 읽히는 장면 중 하나입니다. 물린 부위, 뱀의 크기, 고통의 정도, 주변 인물의 존재 여부가 해석의 핵심 단서가 됩니다.",
        traditional:
          "전통 해몽에서는 뱀에 물리는 꿈을 주변 사람의 배신, 질병, 혹은 재물 손실의 징조로 보기도 합니다. 다만 뱀이 물고 떠나는 꿈은 위기가 지나갈 수 있음을, 계속 물고 있는 꿈은 해결되지 않은 문제가 남아 있음을 시사합니다.",
        positive:
          "긍정적으로는 날카로운 자극이 변화의 계기가 될 수 있습니다. 오래 미뤄온 문제를 직면하게 되거나, 잘못된 관계를 정리하는 계기가 될 수도 있습니다.",
        negative:
          "부정적으로는 신뢰했던 사람이나 환경에서 상처를 받을 가능성, 건강 관리 소홀, 감정적 소모가 커지는 상황을 경고할 수 있습니다.",
        situational:
          "손이나 팔이 물렸다면 행동과 능력에 대한 제약을, 다리가 물렸다면 진행 중인 일의 지연을, 얼굴이 물렸다면 평판이나 자존감의 손상을 암시할 수 있습니다.",
        psychological:
          "심리학적으로는 억누른 분노, 경계심, 혹은 죄책감이 신체 감각으로 표현된 결과일 수 있습니다. 최근 갈등이 있었다면 그 감정이 뱀의 이빨로 상징화되었을 가능성이 큽니다.",
      }),
      advice: makeAdvice([
        "주변 관계와 건강 상태를 함께 점검해 보세요.",
        "불편한 감정을 억누르기보다 안전한 방식으로 표현하는 것이 중요합니다.",
        "중요한 약속이나 계약은 한 번 더 확인하고, 성급한 결정은 피하는 것이 좋습니다.",
      ]),
    })
  );

  // Special: pig entering house
  list.push(
    dream({
      title: "돼지가 집에 들어오는 꿈",
      slug: "pig-entering-house",
      category: "animal",
      tags: ["돼지꿈", "돼지 들어오는 꿈", "재물운", "길몽", "복꿈", "돈 들어오는 꿈", "집안 꿈"],
      type: "길몽",
      summary:
        "돼지가 집 안으로 들어오는 꿈은 전통적인 꿈해몽에서 대표적인 재물운 상승의 상징으로 해석됩니다.",
      content: makeContent({
        title: "돼지가 집에 들어오는 꿈",
        subject: "돼지가 집에 들어오는 장면",
        basic:
          "돼지가 문을 통해 집 안으로 들어오는 모습은 외부에서 좋은 기운이나 기회가 가정 안으로 유입되는 이미지로 자주 해석됩니다. 특히 통통하고 건강해 보이는 돼지일수록 재물운과 복의 상징성이 강하게 읽힙니다.",
        traditional:
          "전통 해몽에서는 돼지가 집에 들어오면 예상치 못한 수입, 거래 성사, 혹은 가족에게 좋은 소식이 있을 수 있다고 봅니다. 돼지가 안방이나 거실처럼 중심 공간으로 들어올수록 영향력이 크다고 전해집니다.",
        positive:
          "긍정적으로는 사업·투자·부업 등에서 좋은 흐름이 생기거나, 오래 기다리던 제안이 들어올 수 있습니다. 현재 진행 중인 일이 있다면 긍정적인 방향으로 흘러갈 가능성이 높습니다.",
        negative:
          "반면 재물운이 들어오는 시기일수록 충동적인 소비나 과도한 낙관은 손실로 이어질 수 있습니다. 좋은 기회라도 검증 없이 확장하면 부담이 커질 수 있다는 점을 기억하세요.",
        situational:
          "돼지가 먹이를 먹으며 편안해 보였다면 안정적인 수익을, 집 안을 어지럽히며 돌아다녔다면 변화가 빠르게 올 수 있음을 시사합니다. 가족이 함께 있는 장면이었다면 가정 전체에 영향이 미칠 수 있습니다.",
        psychological:
          "심리학적으로는 풍요와 안정에 대한 열망, 혹은 경제적 불안의 반대급부로 나타날 수 있습니다. 최근 재정 관련 기대나 걱정이 컸다면 그 감정이 돼지라는 상징으로 구체화되었을 가능성이 있습니다.",
      }),
      advice: makeAdvice([
        "현재 새로운 기회가 들어올 수 있는 시기입니다.",
        "중요한 제안이나 계약이 있다면 신중하게 검토해 보는 것이 좋습니다.",
        "무리한 투자보다는 안정적인 선택이 도움이 될 수 있으며, 들어오는 재물은 계획적으로 관리하는 것이 바람직합니다.",
      ]),
      isPopular: true,
    })
  );
  return list;
}

// ─── Category item generator ────────────────────────────────────────
function categoryDreams(items) {
  return items.map((item) =>
    dream({
      title: item.title,
      slug: item.slug,
      category: item.category,
      tags: item.tags,
      type: item.type,
      summary: item.summary,
      content: makeContent({
        title: item.title,
        subject: item.subject ?? item.title,
        basic: item.basic,
        traditional: item.traditional,
        positive: item.positive,
        negative: item.negative,
        situational: item.situational,
        psychological: item.psychological,
      }),
      advice: makeAdvice(item.adviceLines),
      isPopular: item.isPopular,
    })
  );
}

function tpl(title, slug, category, type, theme, tags, isPopularFlag) {
  const base = theme;
  const categoryLabel =
    category === "animal"
      ? "동물꿈"
      : category === "money"
        ? "재물꿈"
        : category === "people"
          ? "사람꿈"
          : category === "body"
            ? "신체꿈"
            : category === "nature"
              ? "자연꿈"
              : category === "death"
                ? "죽음꿈"
                : category === "travel"
                  ? "이동꿈"
                  : "음식꿈";
  return {
    title,
    slug,
    category,
    type,
    tags: [...tags, title.replace(/ 꿈/g, "꿈"), title, theme, type, "꿈해몽", "해몽", categoryLabel],
    summary: `${title}은 ${base}과 깊이 연결되어 해석되는 대표적인 꿈입니다.`,
    subject: title,
    basic: `${title}은 현재의 감정 상태, 관계, 혹은 삶의 전환과 맞물려 나타나는 상징적 장면으로 볼 수 있습니다. 꿈의 분위기가 밝았는지, 불안했는지에 따라 해석의 초점이 달라집니다.`,
    traditional: `전통 해몽에서는 ${title}을 ${base}의 흐름과 연결해 읽는 경우가 많습니다. 조상들은 꿈의 형태와 감정, 등장 인물의 태도를 함께 보아 길흉을 판단했습니다.`,
    positive: `긍정적으로는 ${base}이 개선되거나, 오래 기다린 일에 진전이 생기며, 주변의 도움을 받을 가능성이 커질 수 있습니다. 마음이 가벼워지고 선택의 폭이 넓어지는 시기일 수 있습니다.`,
    negative: `부정적으로는 ${base}과 관련된 불안, 갈등, 지연이 커질 수 있음을 경고하기도 합니다. 성급한 결정이나 감정적 대응은 상황을 악화시킬 수 있으니 주의가 필요합니다.`,
    situational: `꿈속에서 편안하고 자연스러웠다면 현실에서도 비교적 순조로운 흐름을 기대할 수 있습니다. 반대로 답답하거나 두려웠다면 해결되지 않은 감정이나 과제가 남아 있음을 시사합니다. ${base}과 직접 연결된 사건이 있다면 그 맥락에서 해석하는 것이 가장 정확합니다.`,
    psychological: `심리학적으로 ${title}은 무의식이 처리 중인 감정과 기억의 표현일 수 있습니다. 최근 스트레스, 기대, 상실 경험이 꿈의 재료가 되었을 가능성이 있으며, 반복 꿈은 특정 감정 패턴이 고정되어 있음을 보여줄 수 있습니다.`,
    adviceLines: [
      `${base}과 관련해 지금 할 수 있는 작은 정리부터 시작해 보세요.`,
      `중요한 결정은 하루 정도 시간을 두고 다시 검토하면 더 안정적인 선택을 할 수 있습니다.`,
      `주변 사람과 솔직한 대화를 나누는 것도 마음의 부담을 줄이는 데 도움이 됩니다.`,
    ],
    isPopular: isPopularFlag,
  };
}

// People (32)
const PEOPLE_ITEMS = [
  ["엄마 보는 꿈", "mom-seeing-dream", "가족애와 보호"],
  ["엄마와 싸우는 꿈", "mom-fighting-dream", "가족 갈등"],
  ["아빠 보는 꿈", "dad-seeing-dream", "책임과 지지"],
  ["아빠와 대화하는 꿈", "dad-talking-dream", "조언과 방향"],
  ["할머니 보는 꿈", "grandmother-seeing-dream", "뿌리와 지혜"],
  ["할아버지 보는 꿈", "grandfather-seeing-dream", "유산과 가르침"],
  ["친구 보는 꿈", "friend-seeing-dream", "인연과 지지"],
  ["친구와 싸우는 꿈", "friend-fighting-dream", "관계 갈등"],
  ["연인 보는 꿈", "lover-seeing-dream", "사랑과 친밀"],
  ["연인과 헤어지는 꿈", "lover-breakup-dream", "관계 변화"],
  ["전남친 보는 꿈", "ex-boyfriend-dream", "과거 연애"],
  ["전여친 보는 꿈", "ex-girlfriend-dream", "과거 연애"],
  ["연예인 보는 꿈", "celebrity-seeing-dream", "인정과 열망"],
  ["연예인과 대화하는 꿈", "celebrity-talking-dream", "영감과 롤모델"],
  ["모르는 사람 보는 꿈", "stranger-seeing-dream", "새로운 가능성"],
  ["아기 보는 꿈", "baby-seeing-dream", "새 시작"],
  ["아기 안는 꿈", "holding-baby-dream", "보살핌과 책임"],
  ["아이와 노는 꿈", "playing-with-child-dream", "순수와 회복"],
  ["임신하는 꿈", "pregnancy-dream", "창조와 성장"],
  ["결혼하는 꿈", "wedding-dream", "약속과 전환"],
  ["이혼하는 꿈", "divorce-dream", "관계 정리"],
  ["싸우는 꿈", "fighting-dream", "갈등과 분노"],
  ["우는 꿈", "crying-dream", "감정 해방"],
  ["쫓기는 꿈", "being-chased-dream", "불안과 압박"],
  ["학교 가는 꿈", "school-dream", "성장과 평가"],
  ["시험 보는 꿈", "exam-dream", "준비와 불안"],
  ["회사 가는 꿈", "workplace-dream", "직장과 책임"],
  ["집에 있는 꿈", "house-dream", "안정과 가정"],
  ["이사하는 꿈", "moving-house-dream", "환경 변화"],
  ["청소하는 꿈", "cleaning-dream", "정리와 정화"],
  ["쇼핑하는 꿈", "shopping-dream", "욕구와 선택"],
  ["요리하는 꿈", "cooking-dream", "돌봄과 창조"],
].map(([title, slug, theme], i) => {
  const popular = ["결혼하는 꿈", "시험 보는 꿈", "학교 가는 꿈", "아기 보는 꿈", "연예인 보는 꿈"].includes(title);
  const cat = title.includes("요리") ? "food" : "people";
  const type = title.includes("싸우") || title.includes("쫓기") || title.includes("이혼") ? "흉몽" : title.includes("결혼") || title.includes("아기") || title.includes("임신") ? "길몽" : "보통";
  return tpl(title, slug, cat, type, theme, [title.split(" ")[0] + "꿈", theme], popular);
});

// Money (25)
const MONEY_ITEMS = [
  ["돈 줍는 꿈", "picking-money", "길몽", "재물 획득"],
  ["돈 잃어버리는 꿈", "losing-money", "흉몽", "재물 손실"],
  ["금 줍는 꿈", "picking-gold", "길몽", "가치 발견"],
  ["복권 당첨 꿈", "lottery-winning", "길몽", "행운과 기대"],
  ["지갑 줍는 꿈", "finding-wallet", "길몽", "기회 회복"],
  ["지갑 잃어버리는 꿈", "lost-wallet", "흉몽", "불안과 손실"],
  ["돈 베는 꿈", "counting-money", "길몽", "성과 확인"],
  ["돈 세는 꿈", "counting-cash", "길몽", "재정 점검"],
  ["돈 나눠주는 꿈", "giving-money", "보통", "베풂과 관계"],
  ["돈 도둑맞는 꿈", "money-stolen", "흉몽", "배신과 손실"],
  ["금반지 꿈", "gold-ring-dream", "길몽", "약속과 가치"],
  ["보석 꿈", "jewelry-dream", "길몽", "재물과 인정"],
  ["보물찾는 꿈", "treasure-hunt", "길몽", "숨은 기회"],
  ["통장 잔고 꿈", "bank-balance-dream", "보통", "안정과 걱정"],
  ["월급 받는 꿈", "salary-dream", "길몽", "보상과 성취"],
  ["빚 갚는 꿈", "paying-debt", "보통", "책임 해소"],
  ["동전 줍는 꿈", "picking-coins", "길몽", "소소한 행운"],
  ["지폐 꿈", "banknote-dream", "길몽", "수입과 기회"],
  ["금고 여는 꿈", "opening-safe", "길몽", "비축과 안전"],
  ["은 꿈", "silver-dream", "길몽", "꾸준한 축적"],
  ["다이아몬드 꿈", "diamond-dream", "길몽", "희소 가치"],
  ["재테크 성공 꿈", "investment-success", "길몽", "성장 전략"],
  ["돈 보따리 꿈", "money-bundle", "길몽", "큰 재물"],
  ["카드 결제 꿈", "card-payment", "보통", "지출과 선택"],
  ["로또 사는 꿈", "buying-lottery", "길몽", "기대와 도전"],
].map(([title, slug, type, theme]) =>
  tpl(title, slug, "money", type, theme, ["돈꿈", "재물운", theme, type], ["돈 줍는 꿈", "금 줍는 꿈", "지갑 잃어버리는 꿈", "복권 당첨 꿈"].includes(title))
);

// Nature (25)
const NATURE_ITEMS = [
  ["바다 꿈", "ocean-dream", "길몽", "감정과 가능성"],
  ["강 꿈", "river-dream", "보통", "흐름과 변화"],
  ["비 오는 꿈", "rain-dream", "보통", "정화와 감정"],
  ["눈 오는 꿈", "snow-dream", "길몽", "순수와 새 시작"],
  ["태풍 꿈", "typhoon-dream", "흉몽", "격변과 위기"],
  ["홍수 꿈", "flood-dream", "흉몽", "압도와 불안"],
  ["불나는 꿈", "fire-dream", "흉몽", "열정과 파괴"],
  ["번개 치는 꿈", "lightning-dream", "흉몽", "충격과 각성"],
  ["산 꿈", "mountain-dream", "길몽", "목표와 성취"],
  ["무지개 꿈", "rainbow-dream", "길몽", "희망과 화해"],
  ["지진 꿈", "earthquake-dream", "흉몽", "기반 흔들림"],
  ["바람 부는 꿈", "wind-dream", "보통", "변화의 기운"],
  ["태양 꿈", "sun-dream", "길몽", "에너지와 성공"],
  ["달 꿈", "moon-dream", "보통", "감정과 직관"],
  ["별 꿈", "star-dream", "길몽", "소원과 희망"],
  ["꽃 피는 꿈", "flower-bloom", "길몽", "성장과 인연"],
  ["숲 속 꿈", "forest-dream", "보통", "탐색과 내면"],
  ["폭포 꿈", "waterfall-dream", "길몽", "에너지 해방"],
  ["안개 낀 꿈", "fog-dream", "흉몽", "불확실성"],
  ["낙석 꿈", "rockfall-dream", "흉몽", "갑작스런 위험"],
  ["화산 꿈", "volcano-dream", "흉몽", "억눌린 감정"],
  ["들판 꿈", "field-dream", "길몽", "여유와 풍요"],
  ["호수 꿈", "lake-dream", "보통", "평온과 성찰"],
  ["우박 내리는 꿈", "hail-dream", "흉몽", "냉각과 경고"],
  ["일몰 꿈", "sunset-dream", "보통", "마무리와 전환"],
].map(([title, slug, type, theme]) =>
  tpl(title, slug, "nature", type, theme, ["자연꿈", theme, type], ["바다 꿈", "불나는 꿈"].includes(title))
);

// Body (20)
const BODY_ITEMS = [
  ["이빨 빠지는 꿈", "losing-teeth", "흉몽", "불안과 변화"],
  ["이빨 흔들리는 꿈", "loose-teeth", "흉몽", "불안정"],
  ["머리카락 빠지는 꿈", "hair-loss", "흉몽", "스트레스"],
  ["손 꿈", "hand-dream", "길몽", "능력과 행동"],
  ["발 꿈", "foot-dream", "보통", "방향과 기반"],
  ["피 나는 꿈", "bleeding-dream", "흉몽", "에너지 소모"],
  ["눈 꿈", "eye-dream", "보통", "통찰과 시야"],
  ["귀 꿈", "ear-dream", "보통", "소식과 경청"],
  ["코 꿈", "nose-dream", "보통", "직감과 판단"],
  ["입 꿈", "mouth-dream", "보통", "표현과 소통"],
  ["얼굴 꿈", "face-dream", "보통", "자아와 이미지"],
  ["등 꿈", "back-dream", "보통", "부담과 지지"],
  ["배 꿈", "stomach-dream", "보통", "소화와 감정"],
  ["심장 꿈", "heart-dream", "보통", "감정의 중심"],
  ["손톱 꿈", "nail-dream", "보통", "세부 관리"],
  ["피부 꿈", "skin-dream", "보통", "경계와 민감성"],
  ["키 크는 꿈", "growing-taller", "길몽", "성장과 자신감"],
  ["살찌는 꿈", "gaining-weight", "보통", "축적과 부담"],
  ["다치는 꿈", "injury-dream", "흉몽", "상처와 경고"],
  ["수술하는 꿈", "surgery-dream", "흉몽", "근본적 변화"],
].map(([title, slug, type, theme]) =>
  tpl(title, slug, "body", type, theme, ["신체꿈", theme, type], ["이빨 빠지는 꿈", "머리카락 빠지는 꿈", "피 나는 꿈"].includes(title))
);

// Death (20)
const DEATH_ITEMS = [
  ["장례식 꿈", "funeral-dream", "보통", "마무리와 추모"],
  ["무덤 꿈", "grave-dream", "보통", "과거와 기억"],
  ["죽는 꿈", "dying-dream", "보통", "전환과 새 출발"],
  ["관 보는 꿈", "coffin-dream", "흉몽", "종결과 불안"],
  ["영정사진 꿈", "memorial-photo", "보통", "그리움과 정리"],
  ["유령 꿈", "ghost-dream", "흉몽", "미해결 감정"],
  ["귀신 꿈", "evil-spirit-dream", "흉몽", "두려움과 경계"],
  ["초상집 꿈", "mourning-house", "보통", "애도와 변화"],
  ["제사 지내는 꿈", "ancestral-rite", "보통", "뿌리와 감사"],
  ["화장하는 꿈", "cremation-dream", "보통", "정리와 해방"],
  ["납골당 꿈", "columbarium-dream", "보통", "기억과 안식"],
  ["사망 소식 듣는 꿈", "death-news", "흉몽", "충격과 변화"],
  ["죽은 사람 살아나는 꿈", "dead-person-alive", "보통", "미련과 회복"],
  ["죽음의 신 꿈", "grim-reaper-dream", "흉몽", "두려움과 각성"],
  ["무덤 파는 꿈", "digging-grave", "흉몽", "근본적 변화"],
  ["비석 보는 꿈", "tombstone-dream", "보통", "기록과 유산"],
  ["조문 가는 꿈", "condolence-visit", "보통", "공감과 정리"],
  ["상복 입는 꿈", "mourning-clothes", "보통", "애도의 과정"],
  ["헌화하는 꿈", "flower-offering", "보통", "추모와 화해"],
  ["낙서된 묘비 꿈", "graffiti-tombstone", "흉몽", "평판과 불안"],
].map(([title, slug, type, theme]) =>
  tpl(title, slug, "death", type, theme, ["죽음꿈", theme, type], ["장례식 꿈"].includes(title))
);

// Travel (20)
const TRAVEL_ITEMS = [
  ["자동차 운전 꿈", "driving-car", "보통", "통제와 방향"],
  ["자동차 사고 꿈", "car-accident", "흉몽", "위기와 경고"],
  ["비행기 타는 꿈", "airplane-dream", "길몽", "도약과 확장"],
  ["기차 타는 꿈", "train-dream", "길몽", "인생 여정"],
  ["배 타는 꿈", "ship-dream", "보통", "감정의 항해"],
  ["엘리베이터 꿈", "elevator-dream", "보통", "상승과 하강"],
  ["오토바이 타는 꿈", "motorcycle-dream", "보통", "속도와 자유"],
  ["버스 타는 꿈", "bus-dream", "보통", "공동 경로"],
  ["택시 타는 꿈", "taxi-dream", "보통", "임시 도움"],
  ["자전거 타는 꿈", "bicycle-dream", "길몽", "균형과 노력"],
  ["걷는 꿈", "walking-dream", "보통", "진행과 인내"],
  ["도망가는 꿈", "running-away", "흉몽", "회피와 부담"],
  ["날아다니는 꿈", "flying-dream", "길몽", "해방과 자신감"],
  ["떨어지는 꿈", "falling-dream", "흉몽", "불안과 통제 상실"],
  ["길 잃는 꿈", "lost-way", "흉몽", "방향 상실"],
  ["터널 지나는 꿈", "tunnel-dream", "보통", "전환과 인내"],
  ["다리 건너는 꿈", "crossing-bridge", "길몽", "단계적 전환"],
  ["지하철 타는 꿈", "subway-dream", "보통", "반복과 루틴"],
  ["헬리콥터 타는 꿈", "helicopter-dream", "길몽", "신속한 해결"],
  ["우주선 타는 꿈", "spaceship-dream", "길몽", "새로운 영역"],
].map(([title, slug, type, theme]) =>
  tpl(title, slug, "travel", type, theme, ["이동꿈", theme, type], ["자동차 운전 꿈", "비행기 타는 꿈"].includes(title))
);

// Food (20)
const FOOD_ITEMS = [
  ["밥 먹는 꿈", "eating-rice", "길몽", "안정과 풍요"],
  ["과일 먹는 꿈", "eating-fruit", "길몽", "결실과 달콤함"],
  ["고기 먹는 꿈", "eating-meat", "길몽", "에너지와 활력"],
  ["떡 먹는 꿈", "eating-rice-cake", "길몽", "경사와 축하"],
  ["술 마시는 꿈", "drinking-alcohol", "보통", "사교와 해방"],
  ["케이크 먹는 꿈", "eating-cake", "길몽", "기쁨과 보상"],
  ["생선 먹는 꿈", "eating-fish-food", "길몽", "재물과 기회"],
  ["라면 먹는 꿈", "eating-ramen", "보통", "위로와 소소한 행복"],
  ["커피 마시는 꿈", "drinking-coffee", "보통", "각성과 대화"],
  ["빵 먹는 꿈", "eating-bread", "길몽", "기본과 안정"],
  ["김치 먹는 꿈", "eating-kimchi", "보통", "정서적 익숙함"],
  ["수박 먹는 꿈", "eating-watermelon", "길몽", "여름과 풍요"],
  ["사과 먹는 꿈", "eating-apple", "길몽", "건강과 선택"],
  ["배 먹는 꿈", "eating-pear", "길몽", "달콤한 소식"],
  ["치킨 먹는 꿈", "eating-chicken", "보통", "즐거움과 모임"],
  ["피자 먹는 꿈", "eating-pizza", "보통", "공유와 친목"],
  ["초밥 먹는 꿈", "eating-sushi", "길몽", "섬세한 기회"],
  ["냉면 먹는 꿈", "eating-naengmyeon", "보통", "쿨다운과 정리"],
  ["음식 쏟는 꿈", "spilling-food", "흉몽", "손실과 실수"],
  ["음식 만들기 꿈", "cooking-food", "길몽", "창조와 돌봄"],
].map(([title, slug, type, theme]) =>
  tpl(title, slug, "food", type, theme, ["음식꿈", theme, type], false)
);

// ─── Famous / high-search dreams (hand-written) ─────────────────────
function famousDreams() {
  return [
    dream({
      title: "오줌 싸는 꿈",
      slug: "urinating-dream",
      category: "body",
      tags: [
        "오줌꿈",
        "소변꿈",
        "오줌 싸는 꿈",
        "소변 보는 꿈",
        "배변꿈",
        "재물운",
        "해방",
        "길몽",
        "신체꿈",
        "꿈해몽",
      ],
      type: "길몽",
      summary:
        "오줌을 보는 꿈은 전통 해몽에서 불필요한 것을 비우고 새 기운·재물이 들어온다는 길몽으로 자주 해석됩니다.",
      content: makeContent({
        title: "오줌 싸는 꿈",
        subject: "오줌을 보는 장면",
        basic:
          "오줌은 꿈해몽에서 몸속의 불필요한 기운이나 감정, 걱정을 밖으로 내보내는 상징으로 읽혀 왔습니다. 시원하게 보았다면 마음의 답답함이 풀리고 흐름이 좋아질 수 있다는 뜻으로 해석하는 경우가 많습니다.",
        traditional:
          "전통 해몽에서는 오줌꿈을 재물이나 복이 들어오는 상징으로 보기도 하고, 답답했던 일이 풀리는 길한 꿈으로 전해집니다. 특히 화장실에서 편안하게 본 꿈은 길몽으로, 공공장소에서 당황하며 본 꿈은 체면이나 관계의 부담을 암시하기도 합니다.",
        positive:
          "긍정적으로는 스트레스 해소, 재정적 기회, 감정 정리, 새로운 시작의 에너지가 커질 수 있습니다. 오래 막혀 있던 일이 순조롭게 풀리거나 마음이 가벼워지는 시기일 수 있습니다.",
        negative:
          "부정적으로는 공개장소에서 지리거나 옷에 묻는 장면은 체면 손상, 실수, 혹은 감정 조절의 어려움을 경고할 수 있습니다. 무리하게 참고 있던 감정이 예기치 않게 드러날 수 있으니 주의가 필요합니다.",
        situational:
          "화장실에서 시원하게 본 꿈은 길몽으로, 길에서 갑자기 참지 못한 꿈은 현실의 압박감을 반영할 수 있습니다. 오줌 색이 탁하거나 냄새가 강했다면 건강·생활 습관 점검이 필요할 수 있습니다.",
        psychological:
          "심리학적으로는 억눌린 감정의 해방, 경계 설정, 혹은 통제 욕구와 관련될 수 있습니다. 최근 참고 있던 말이나 감정이 있다면 그것이 꿈으로 표현되었을 가능성이 있습니다.",
      }),
      advice: makeAdvice([
        "답답했던 감정이나 일을 작은 단위로 정리해 보세요.",
        "재물·일운이 좋아질 수 있는 시기이니 기회가 오면 차분히 검토해 보세요.",
        "공개적인 실수를 걱정한다면 중요한 약속 전에 한 번 더 준비하는 것이 도움이 됩니다.",
      ]),
      isPopular: true,
    }),
    dream({
      title: "오줌 지리는 꿈",
      slug: "wetting-pants-dream",
      category: "body",
      tags: [
        "오줌꿈",
        "오줌 지리는 꿈",
        "소변 지리는 꿈",
        "지리는 꿈",
        "당황",
        "스트레스",
        "흉몽",
        "신체꿈",
        "꿈해몽",
      ],
      type: "흉몽",
      summary:
        "오줌을 참지 못하고 지리는 꿈은 현실의 긴장, 체면, 통제 상실에 대한 불안을 반영하는 경우가 많습니다.",
      content: makeContent({
        title: "오줌 지리는 꿈",
        subject: "오줌을 참지 못하고 지리는 장면",
        basic:
          "지리는 꿈은 꿈해몽에서 수치심, 긴장, 감정 폭발 직전의 압박을 상징하는 장면으로 자주 해석됩니다. 다만 꿈속에서만 지리고 현실 문제가 없었다면 심리적 부담의 표현일 가능성이 큽니다.",
        traditional:
          "전통적으로는 실수나 체면 손상, 혹은 걱정거리가 커지는 흉몽으로 보기도 합니다. 반면 꿈에서 지리고 나서 오히려 마음이 편해졌다면 답답함이 풀리는 전환점으로 읽기도 합니다.",
        positive:
          "긍정적으로는 더 이상 참지 않아도 된다는 해방, 솔직해져야 할 관계나 상황을 직면하는 계기가 될 수 있습니다.",
        negative:
          "부정적으로는 중요한 자리에서의 실수, 평판 손상, 감정 폭발, 혹은 과도한 스트레스를 경고할 수 있습니다.",
        situational:
          "사람들 앞에서 지린 꿈은 체면과 평가에 대한 불안을, 혼자 지린 꿈은 내면의 압박을 반영할 수 있습니다. 옷이나 침대가 젖었다면 사적인 영역에서의 부담을 암시할 수 있습니다.",
        psychological:
          "심리학적으로는 통제감 상실, 수치심, 불안 장애적 긴장, 혹은 어린 시절의 기억이 재activated된 경우도 있습니다.",
      }),
      advice: makeAdvice([
        "최근 스트레스 원인을 적어 보고 하나씩 줄일 수 있는지 점검해 보세요.",
        "중요한 일 앞에서는 과도한 완벽주의보다 현실적인 준비가 도움이 됩니다.",
        "수치심이 크다면 혼자만의 시간으로 마음을 가라앉히는 것도 좋습니다.",
      ]),
      isPopular: true,
    }),
    dream({
      title: "똥 싸는 꿈",
      slug: "pooping-dream",
      category: "body",
      tags: [
        "똥꿈",
        "대변꿈",
        "똥 싸는 꿈",
        "변 보는 꿈",
        "재물운",
        "복꿈",
        "길몽",
        "신체꿈",
        "꿈해몽",
        "해몽",
      ],
      type: "길몽",
      summary:
        "똥 싸는 꿈은 한국 꿈해몽에서 가장 유명한 길몽 중 하나로, 재물·행운·답답함 해소의 상징으로 널리 알려져 있습니다.",
      content: makeContent({
        title: "똥 싸는 꿈",
        subject: "똥을 보는 장면",
        basic:
          "똥은 꿈해몽에서 '황금'이라 불릴 만큼 재물과 행운의 대표 상징입니다. 몸속의 찌꺼기를 밖으로 내보내는 행위는 답답함이 풀리고 새로운 기운이 들어온다는 뜻으로 자주 해석됩니다.",
        traditional:
          "전통 해몽에서는 똥꿈을 크게 길몽으로 봅니다. 특히 크고 많이 싼 꿈, 화장실에서 편안하게 본 꿈, 혹은 똥을 치우는 꿈까지 재물운과 연결해 해석하는 경우가 많습니다. 다만 옷이나 몸에 묻는 장면은 실수나 손재수로 읽기도 합니다.",
        positive:
          "긍정적으로는 예상치 못한 수입, 거래 성사, 오래 막혀 있던 일의 해결, 마음의 해방을 기대할 수 있습니다. 똥의 양이 많을수록 기회나 변화의 규모가 크다고 보는 해석도 있습니다.",
        negative:
          "부정적으로는 공공장소에서 싸거나 남에게 보이는 장면은 체면 손상, 구설, 혹은 감정 조절 실패를 암시할 수 있습니다. 냄새가 고약하거나 불편했다면 주변 관계나 환경 정리가 필요할 수 있습니다.",
        situational:
          "화장실에서 편안하게 본 꿈은 대표적인 길몽입니다. 길에서 급하게 본 꿈은 현실의 압박을, 똥을 치우는 꿈은 문제를 정리하고 재물로 바꾸는 흐름으로 읽히기도 합니다.",
        psychological:
          "심리학적으로는 억눌린 감정·스트레스의 배출, 자기 통제, 혹은 '버려야 할 것'을 정리하려는 무의식의 작용으로 해석됩니다.",
      }),
      advice: makeAdvice([
        "답답했던 일이나 관계를 정리하면 좋은 흐름이 이어질 수 있습니다.",
        "재물운과 연결된 기회가 올 수 있으니 무리한 소비보다 계획적인 관리가 좋습니다.",
        "꿈이 불편했다면 현실에서 쌓인 스트레스를 가볍게 풀 방법을 찾아 보세요.",
      ]),
      isPopular: true,
    }),
    dream({
      title: "똥 밟는 꿈",
      slug: "stepping-on-poop-dream",
      category: "body",
      tags: [
        "똥꿈",
        "똥 밟는 꿈",
        "대변 밟는 꿈",
        "재물운",
        "뜻밖의 행운",
        "길몽",
        "신체꿈",
        "꿈해몽",
      ],
      type: "길몽",
      summary:
        "똥을 밟는 꿈은 불쾌해 보여도 전통 해몽에서 뜻밖의 재물이나 행운을 만난다는 길몽으로 해석되는 경우가 많습니다.",
      content: makeContent({
        title: "똥 밟는 꿈",
        subject: "똥을 밟는 장면",
        basic:
          "현실에서는 불쾌하지만 꿈해몽에서는 똥을 밟는 장면이 오히려 길한 징조로 전해집니다. 예상치 못한 곳에서 기회나 도움이 찾아올 수 있다는 상징으로 읽힙니다.",
        traditional:
          "전통 해몽에서는 '황금을 밟는다'는 말처럼 똥 밟는 꿈을 재물운, 복권·로또·거래 성사와 연결해 해석합니다. 신발에 묻었다면 그 행운이 오래 이어질 수 있다고 보기도 합니다.",
        positive:
          "긍정적으로는 뜻밖의 수입, 좋은 제안, 귀인의 도움, 막혀 있던 일의 돌파구를 기대할 수 있습니다.",
        negative:
          "부정적으로는 꿈속에서 지나치게 역겨웠거나 주변 사람과 다투는 장면이 함께 있었다면 구설이나 오해를 경계해야 할 수 있습니다.",
        situational:
          "실수로 밟았지만 크게 개의치 않았다면 길몽으로, 밟고 나서 크게 화를 낸 장면은 관계 갈등과 연결될 수 있습니다.",
        psychological:
          "심리학적으로는 불쾌한 상황 속에서도 기회를 발견하려는 태도, 혹은 현실의 작은 실수에 대한 걱정이 과장되어 나타난 경우도 있습니다.",
      }),
      advice: makeAdvice([
        "작은 실수나 우연이 오히려 기회가 될 수 있으니 너무 낙담하지 마세요.",
        "새로운 제안이나 정보가 들어오면 가볍게 검토해 보는 것이 좋습니다.",
        "주변과의 오해가 생기지 않도록 말과 행동을 한 번 더 점검해 보세요.",
      ]),
      isPopular: true,
    }),
    dream({
      title: "변 보는 꿈",
      slug: "seeing-feces-dream",
      category: "body",
      tags: [
        "똥꿈",
        "변꿈",
        "변 보는 꿈",
        "대변 보는 꿈",
        "재물운",
        "길몽",
        "신체꿈",
        "꿈해몽",
      ],
      type: "길몽",
      summary:
        "변을 보는 꿈은 똥꿈과 마찬가지로 재물·행운·정리의 상징으로 해석되며, 상황에 따라 답답함이 풀릴 징조로 읽히기도 합니다.",
      content: makeContent({
        title: "변 보는 꿈",
        subject: "변을 보는 장면",
        basic:
          "변은 꿈에서 '쌓아 둔 것'이나 '정리해야 할 것'의 상징으로 해석됩니다. 깨끗이 치우거나 많이 보았다면 재물과 기회로 연결되는 길몽으로 자주 읽힙니다.",
        traditional:
          "전통 해몽에서는 변을 보는 꿈을 재물운, 저장, 축적과 연결합니다. 특히 크고 단단한 변, 혹은 황금색에 가까운 변은 길한 재물의 상징으로 전해집니다.",
        positive:
          "긍정적으로는 수입 증가, 저축, 문제 해결, 마음의 정리를 기대할 수 있습니다.",
        negative:
          "부정적으로는 방이나 옷에 묻은 변, 악취가 심한 장면은 구설, 건강·환경 관리 소홀, 관계의 불편함을 암시할 수 있습니다.",
        situational:
          "화장실 변기 안의 변은 비교적 길몽으로, 길바닥이나 집안에 흩어진 변은 정리가 필요한 문제를 상징할 수 있습니다.",
        psychological:
          "심리학적으로는 처리하지 못한 감정, 미루고 있는 일, 혹은 자기 평가와 관련된 수치심·부담이 표현된 경우도 있습니다.",
      }),
      advice: makeAdvice([
        "미뤄 두었던 정리·결정을 하나씩 처리해 보세요.",
        "재물운과 연결된 흐름이므로 작은 저축이나 계획을 세우기 좋은 시기입니다.",
        "불편한 감정이 있다면 혼자 끙끙 앓기보다 신뢰하는 사람과 나눠 보세요.",
      ]),
      isPopular: true,
    }),
    dream({
      title: "벌레 나오는 꿈",
      slug: "bugs-coming-out-dream",
      category: "body",
      tags: [
        "벌레꿈",
        "벌레 나오는 꿈",
        "충 꿈",
        "애벌레 꿈",
        "불안",
        "건강",
        "흉몽",
        "신체꿈",
        "꿈해몽",
      ],
      type: "흉몽",
      summary:
        "몸이나 주변에서 벌레가 나오는 꿈은 걱정, 스트레스, 관계·건강 관리에 대한 경고로 해석되는 경우가 많습니다.",
      content: makeContent({
        title: "벌레 나오는 꿈",
        subject: "벌레가 나오는 장면",
        basic:
          "벌레는 꿈에서 곪은 감정, 작은 걱정의 누적, 혹은 방치된 문제를 상징합니다. 몸에서 나온다면 내면의 불편함이나 건강 신호로 읽히기도 합니다.",
        traditional:
          "전통 해몽에서는 벌레꿈을 구설, 질병, 손재수, 혹은 주변의 시기와 연결해 경계하라는 꿈으로 보기도 합니다. 다만 벌레를 죽이거나 치우는 꿈은 문제를 해결하는 길한 전환으로 읽기도 합니다.",
        positive:
          "긍정적으로는 숨겨진 문제를 드러내 정리할 기회, 건강·생활 습관을 개선하는 계기가 될 수 있습니다.",
        negative:
          "부정적으로는 스트레스 증가, 건강 관리 소홀, 인간관계의 미세한 갈등, 혹은 불안감 확대를 경고할 수 있습니다.",
        situational:
          "머리카락이나 피부에서 벌레가 나온 꿈은 자존감·건강 걱정과, 음식이나 집안에서 나온 꿈은 환경·관계 정리 필요성과 연결될 수 있습니다.",
        psychological:
          "심리학적으로는 거부감, 수치심, 통제 불가능하다는 느낌, 혹은 반복되는 소소한 스트레스가 누적된 결과로 해석됩니다.",
      }),
      advice: makeAdvice([
        "건강과 생활 리듬을 점검하고 필요하면 가벼운 휴식을 취해 보세요.",
        "마음에 걸리는 말이나 관계가 있다면 정리할 수 있는지 생각해 보세요.",
        "불안이 크다면 혼자 끌어안기보다 도움을 요청하는 것도 좋습니다.",
      ]),
      isPopular: true,
    }),
    dream({
      title: "물에 빠지는 꿈",
      slug: "drowning-dream",
      category: "nature",
      tags: [
        "물꿈",
        "물에 빠지는 꿈",
        "익사 꿈",
        "수영",
        "불안",
        "감정",
        "흉몽",
        "자연꿈",
        "꿈해몽",
      ],
      type: "흉몽",
      summary:
        "물에 빠지는 꿈은 감정에 압도당하거나 현실의 부담·불안이 커졌음을 상징하는 대표적인 꿈입니다.",
      content: makeContent({
        title: "물에 빠지는 꿈",
        subject: "물에 빠지는 장면",
        basic:
          "물은 꿈에서 감정, 무의식, 삶의 흐름을 상징합니다. 빠진다는 것은 그 감정이나 상황에 휩쓸려 통제가 어렵다는 느낌을 반영할 수 있습니다.",
        traditional:
          "전통 해몽에서는 물에 빠지는 꿈을 재물 손실, 건강 주의, 혹은 큰 변화의 전조로 보기도 합니다. 반면 빠졌다가 구조되는 꿈은 위기를 넘길 힘을 암시합니다.",
        positive:
          "긍정적으로는 감정을 직면하고 정리할 계기, 도움을 받을 인연, 위기 이후 회복의 가능성을 시사할 수 있습니다.",
        negative:
          "부정적으로는 과도한 스트레스, 우울감, 재정·관계·일에서의 압박, 혹은 통제 상실감을 경고할 수 있습니다.",
        situational:
          "깊은 바다에 빠진 꿈은 큰 감정의 파도를, 얕은 물에 빠진 꿈은 일시적 어려움을 암시할 수 있습니다. 누군가가 구해주었다면 주변의 도움이 중요해질 수 있습니다.",
        psychological:
          "심리학적으로는 번아웃, 불안, 억눌린 슬픔, 혹은 '너무 많은 책임'에 대한 반응으로 자주 나타납니다.",
      }),
      advice: makeAdvice([
        "혼자 버티지 말고 도움을 요청할 수 있는지 생각해 보세요.",
        "일·관계·재정 중 부담이 큰 영역을 나눠 작은 단위로 정리해 보세요.",
        "반복된다면 충분한 휴식과 감정 기록이 마음을 가라앉히는 데 도움이 됩니다.",
      ]),
      isPopular: true,
    }),
  ];
}

// Assemble all
const allDreams = [
  ...animalDreams(),
  ...categoryDreams(PEOPLE_ITEMS),
  ...categoryDreams(MONEY_ITEMS),
  ...categoryDreams(NATURE_ITEMS),
  ...categoryDreams(BODY_ITEMS),
  ...categoryDreams(DEATH_ITEMS),
  ...categoryDreams(TRAVEL_ITEMS),
  ...categoryDreams(FOOD_ITEMS),
  ...famousDreams(),
];

// Re-assign IDs sequentially
allDreams.forEach((d, i) => {
  d.id = i + 1;
});

console.log(`Generated ${allDreams.length} dreams`);
const cats = {};
for (const d of allDreams) cats[d.category] = (cats[d.category] || 0) + 1;
console.log("By category:", cats);
console.log("Popular:", allDreams.filter((d) => d.isPopular).length);

// Verify SEO keywords
const seo = ["돼지", "뱀", "강아지", "고양이", "돈", "불", "바다", "시험", "학교", "결혼", "장례", "아기", "연예인", "자동차", "비행기", "머리카락", "이빨", "피", "금", "지갑", "오줌", "똥", "벌레", "물에 빠"];
for (const kw of seo) {
  const found = allDreams.some((d) => d.title.includes(kw) || d.tags.some((t) => t.includes(kw)));
  if (!found) console.warn(`MISSING SEO keyword: ${kw}`);
}

const file = `import { Dream } from "@/types/dream";

export const dreams: Dream[] = [
${allDreams.map(formatDream).join("\n")}
];

export const popularDreams: Dream[] = dreams.filter((dream) => dream.isPopular === true);
`;

writeFileSync(OUT, file, "utf8");
console.log(`Written to ${OUT}`);
