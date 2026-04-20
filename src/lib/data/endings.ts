import type { EndingDefinition } from "@/types";

export const ENDINGS: EndingDefinition[] = [
  // Happy endings (7)
  {
    id: "commitment",
    category: "happy",
    title: "The Commitment",
    description: "Full relationship. They're yours. You're theirs. No ambiguity.",
    unlockConditions: ["trust >= 85", "attraction >= 80", "vulnerability >= 70"],
    isSecret: false,
  },
  {
    id: "escape",
    category: "happy",
    title: "The Escape",
    description: "You leave everything behind together. New city. New life.",
    unlockConditions: ["trust >= 75", "comfort >= 80", "at least 1 'leave it all behind' choice made"],
    isSecret: false,
  },
  {
    id: "quiet_victory",
    category: "happy",
    title: "The Quiet Victory",
    description: "No drama. Just peace. Morning coffee together. Enough.",
    unlockConditions: ["trust >= 70", "comfort >= 85", "low conflict score"],
    isSecret: false,
  },
  {
    id: "power_couple",
    category: "happy",
    title: "The Power Couple",
    description: "You don't just love each other — you build something together.",
    unlockConditions: ["trust >= 80", "attraction >= 75", "shared goal established in act 2"],
    isSecret: false,
  },
  {
    id: "long_game",
    category: "happy",
    title: "The Long Game",
    description: "Separated by circumstance. But you wait. And it was worth it.",
    unlockConditions: ["trust >= 90", "vulnerability >= 80", "separation event in act 3"],
    isSecret: false,
  },
  {
    id: "healing",
    category: "happy",
    title: "The Healing",
    description: "You both came in broken. You leave whole. The love is secondary to the growth.",
    unlockConditions: ["vulnerability >= 90", "comfort >= 75", "trauma acknowledged in dialogue"],
    isSecret: false,
  },
  {
    id: "surprise",
    category: "happy",
    title: "The Surprise",
    description: "An ending no one saw coming. An unexpected twist that makes everything click.",
    unlockConditions: ["balanced emotional stats", "at least 3 different trope paths explored"],
    isSecret: false,
  },
  // Sad endings (3)
  {
    id: "sacrifice",
    category: "sad",
    title: "The Sacrifice",
    description: "One of you gives up everything for the other. It saves them. It destroys you.",
    unlockConditions: ["trust >= 80", "selfless choice at key decision point", "happiness < 40"],
    isSecret: false,
  },
  {
    id: "drift",
    category: "sad",
    title: "The Drift",
    description: "No fight. No explosion. You just… stopped choosing each other.",
    unlockConditions: ["trust < 50", "comfort < 45", "low engagement in final act"],
    isSecret: false,
  },
  {
    id: "wrong_choice",
    category: "sad",
    title: "The Wrong Choice",
    description: "You had the moment. You didn't take it. Now it's too late.",
    unlockConditions: ["missed pivotal vulnerability moment", "jealousy > 70 unresolved"],
    isSecret: false,
  },
  // Secret endings (5)
  {
    id: "secret_puppet_master",
    category: "secret",
    title: "The Puppet Master",
    description: "The character reveals they've been playing you the entire time.",
    unlockConditions: [
      "suspicion raised and ignored multiple times",
      "specific secret dialogue phrase discovered",
      "trust >= 95 (overconfidence threshold)",
    ],
    isSecret: true,
  },
  {
    id: "secret_crossover",
    category: "secret",
    title: "The Thread Between",
    description: "A crossover with another character's route — they're connected.",
    unlockConditions: [
      "completed at least one other character route",
      "specific shared memory clue collected",
    ],
    isSecret: true,
  },
  {
    id: "secret_fourth_wall",
    category: "secret",
    title: "The Break",
    description: "The character acknowledges they're in a game.",
    unlockConditions: [
      "100+ freeform dialogue turns",
      "player types a specific meta phrase",
      "suspicion === 0 across entire route",
    ],
    isSecret: true,
  },
  {
    id: "secret_prequel",
    category: "secret",
    title: "Before You",
    description: "A prequel scene showing what the character was doing before they met you.",
    unlockConditions: [
      "all three relationship phases fully explored",
      "character secret discovered",
      "memory graph has 20+ entries",
    ],
    isSecret: true,
  },
  {
    id: "secret_true_ending",
    category: "secret",
    title: "The True Ending",
    description: "Recontextualises the entire story.",
    unlockConditions: [
      "all 9 non-secret endings unlocked for this character",
      "specific sequence of freeform phrases across 3 scenes",
    ],
    isSecret: true,
  },
];

export const getEnding = (id: string) => ENDINGS.find((e) => e.id === id);
export const getHappyEndings = () => ENDINGS.filter((e) => e.category === "happy");
export const getSadEndings = () => ENDINGS.filter((e) => e.category === "sad");
export const getSecretEndings = () => ENDINGS.filter((e) => e.category === "secret");
