export type Gender = "MMC" | "FMC";

export type RelationshipPhase = "walls_up" | "cracking" | "vulnerable";

export interface PhysicalTell {
  emotion: string;
  tell: string;
}

export interface PersonalityMatrix {
  traits: string[];
  speechPattern: {
    vocabulary: "formal" | "casual" | "poetic" | "clipped" | "lyrical" | "raw";
    sentenceLength: "short" | "medium" | "long" | "varied";
    humor: "none" | "dry" | "sarcastic" | "warm" | "self-deprecating";
    emotionalRegister: "guarded" | "expressive" | "volatile" | "measured" | "intense";
  };
  values: string[];
  contradictions: string[];
  emotionalTriggers: string[];
  physicalTells: PhysicalTell[];
  secret: string;
}

export interface CharacterBackstory {
  family: string;
  trauma: string;
  motivation: string;
}

export interface Character {
  id: string;
  name: string;
  gender: Gender;
  tropeId: string;
  archetype: string;
  backstory: CharacterBackstory;
  personality: PersonalityMatrix;
  phaseDialogueTone: Record<RelationshipPhase, string>;
  soundtrack: string;
  pairId: string; // id of the opposite-gender counterpart
}
