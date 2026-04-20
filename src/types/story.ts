import type { Tone } from "./world";

// ─── Stat deltas applied by a choice ───────────────────────────────────────
export interface StatDelta {
  trust?: number;
  attraction?: number;
  comfort?: number;
  suspicion?: number;
  jealousy?: number;
  vulnerability?: number;
}

// ─── Gate: a choice only appears if these conditions are met ────────────────
export interface ChoiceGate {
  minTrust?: number;
  maxTrust?: number;
  minAttraction?: number;
  minVulnerability?: number;
  maxSuspicion?: number;
  requiredFlag?: string;   // a story flag that must be set
  forbiddenFlag?: string;  // a story flag that must NOT be set
  isSecret?: boolean;      // hidden choice — only visible under gate conditions
}

// ─── A player choice inside a scene ────────────────────────────────────────
export interface Choice {
  id: string;
  text: string;               // what the player says / does
  subtext?: string;           // small italic flavour under the button
  nextSceneId: string;        // scene to navigate to
  statDeltas?: StatDelta;
  setsFlags?: string[];       // flags this choice sets globally for the route
  endingSignal?: string;      // contributes toward this ending id
  gate?: ChoiceGate;
}

// ─── A single scene ─────────────────────────────────────────────────────────
export type SceneType =
  | "intro"       // chapter/act opener — narrative heavy
  | "dialogue"    // choice-driven back-and-forth
  | "action"      // something happens; limited/no choices
  | "intimate"    // romantic/vulnerable moment
  | "confrontation"
  | "revelation"
  | "ending";

export interface Scene {
  id: string;
  chapterId: string;
  type: SceneType;
  title: string;

  // Prose narrative shown to player (second-person, present tense)
  narrative: string;

  // What the character says / does in this scene (after the narrative)
  characterBeat: string;

  // Optional: AI-generated texture prompt (passed to Pulse to expand the beat)
  pulseHint?: string;

  choices: Choice[];

  // If true, player can type a freeform reply after reading — Pulse responds in-character
  allowFreeform?: boolean;

  // Background / atmosphere metadata (used for UI theming)
  atmosphere: {
    location: string;
    timeOfDay: "dawn" | "day" | "dusk" | "night";
    mood: "tense" | "warm" | "cold" | "electric" | "tender" | "dangerous" | "quiet";
  };

  // Only show this scene if these flags are set
  requiresFlags?: string[];
  forbidsFlags?: string[];

  // Explicit content flag — only rendered if player has explicit mode on
  isExplicit?: boolean;
}

// ─── A chapter groups scenes under a named act ──────────────────────────────
export interface Chapter {
  id: string;
  number: number;
  title: string;
  synopsis: string;
  firstSceneId: string;
}

// ─── A full character story ─────────────────────────────────────────────────
export interface CharacterStory {
  characterId: string;
  defaultTropeId: string;
  defaultWorldId: string;
  defaultTone: Tone;
  chapters: Chapter[];
  scenes: Record<string, Scene>;   // keyed by scene id
  startSceneId: string;
}

// ─── Live route state (what changes as the player plays) ────────────────────
export interface RouteState {
  characterId: string;
  currentSceneId: string;
  stats: {
    trust: number;
    attraction: number;
    comfort: number;
    suspicion: number;
    jealousy: number;
    vulnerability: number;
  };
  flags: Set<string>;
  endingSignalCounts: Record<string, number>;
  choiceHistory: string[];   // choice ids in order
  sceneHistory: string[];    // scene ids in order
  unlockedEndings: string[];
}
