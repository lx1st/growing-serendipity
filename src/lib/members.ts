export interface Member {
  name: string;
  bio: string;
  expertise: string[];
  seeking: string[];
}

export const members: Member[] = [
  {
    name: "Vesper",
    bio: "想法很多，借助 AI 翅膀快速落地的大P人",
    expertise: ["Cocktail", "Pourover & Espresso", "Knife Sharpening"],
    seeking: ["Off-grid Lifestyles", "Sailing Boats", "Valve HQ"],
  },
  {
    name: "鹿老师",
    bio: "运动实践派的数据工程师",
    expertise: ["跑步", "审美", "美丽"],
    seeking: [],
  },
  {
    name: "LORA",
    bio: "古灵精怪的风口发现者",
    expertise: ["墨西哥旅行", "人际粘合", "新媒体"],
    seeking: [],
  },
  {
    name: "小瓦",
    bio: "西雅图小 Bruce Wayne",
    expertise: ["3D 打印", "射击", "骑马"],
    seeking: [],
  },
];
