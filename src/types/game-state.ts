import type { EmotionalState, MemoryGraph, DialogueTurn, PlayerPersonality } from "./ai";
import type { Tone, TimePeriod } from "./world";

export type EndingCategory = "happy" | "sad" | "secret";

export interface EndingDefinition {
  id: string;
  category: EndingCategory;
  title: string;
  description: string;
  unlockConditions: string[];
  isSecret: boolean;
}

export interface PlayerAppearance {
  bodyType: string;
  skinTone: string;
  hairStyle: string;
  hairColor: string;
  eyeShape: string;
  features: string[];
}

export interface ActiveRoute {
  characterId: string;
  tropeId: string;
  worldId: string;
  timePeriod: TimePeriod;
  tone: Tone;
  sceneNumber: number;
  relationshipPhase: "walls_up" | "cracking" | "vulnerable";
  emotionalState: EmotionalState;
  memoryGraph: MemoryGraph;
  dialogueHistory: DialogueTurn[];
  unlockedEndings: string[];
  endingSignalCounts: Record<string, number>;
  startedAt: number;
  lastPlayedAt: number;
}

export interface PlayerProfile {
  id: string;
  ageVerified: boolean;
  explicitContentEnabled: boolean;
  appearance: PlayerAppearance;
  personality: PlayerPersonality;
  activeRoutes: Record<string, ActiveRoute>; // keyed by characterId
  completedRoutes: Record<string, string[]>;  // characterId -> ending ids
  isPremium: boolean;
  dailySceneCount: number;
  lastSceneDate: string; // ISO date
}
