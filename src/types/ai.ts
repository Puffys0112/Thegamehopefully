export interface EmotionalState {
  trust: number;       // 0–100
  attraction: number;  // 0–100
  comfort: number;     // 0–100
  suspicion: number;   // 0–100
  jealousy: number;    // 0–100
  vulnerability: number; // 0–100
  mood: "warm" | "neutral" | "guarded" | "playful" | "tense" | "tender" | "cold" | "volatile";
}

export interface MemoryEntry {
  id: string;
  turn: number;
  summary: string;
  tags: string[];
  emotionalWeight: "low" | "medium" | "high" | "pivotal";
  timestamp: number;
}

export interface MemoryGraph {
  entries: MemoryEntry[];
  keyFacts: Record<string, string>; // e.g. { "favorite_flower": "orchids" }
  pivotalMoments: string[];         // entry ids
}

export interface DialogueTurn {
  role: "player" | "character";
  content: string;
  timestamp: number;
  emotionalStateSnapshot?: Partial<EmotionalState>;
}

export interface PulseContext {
  characterId: string;
  tropeId: string;
  worldId: string;
  tone: string;
  sceneNumber: number;
  relationshipPhase: "walls_up" | "cracking" | "vulnerable";
  emotionalState: EmotionalState;
  memoryGraph: MemoryGraph;
  recentHistory: DialogueTurn[];
  playerPersonality: PlayerPersonality;
  explicitContentEnabled: boolean;
}

export interface PlayerPersonality {
  conflictStyle: "confrontational" | "forgiving" | "witty" | "cold";
  biggestFear: "vulnerability" | "forgotten" | "controlled" | "ordinary";
  argumentStyle: "silent" | "loud" | "logical" | "walks_away";
  loveDefinition: "safety" | "chaos" | "freedom" | "proof";
  fatalFlaw: "pride" | "self_sabotage" | "trust_issues" | "people_pleasing";
}

export interface PulseResponse {
  dialogue: string;
  stateDeltas: Partial<EmotionalState>;
  newMemories: Omit<MemoryEntry, "id" | "timestamp">[];
  sceneDirectorNotes: string;
  endingSignals: string[];
}
