export type WorldCategory =
  | "contemporary"
  | "dark_thriller"
  | "historical"
  | "fantasy"
  | "sci_fi"
  | "specialized";

export type Tone =
  | "light_romance"
  | "steamy"
  | "dark_romance"
  | "romantic_thriller"
  | "romantic_comedy"
  | "slow_literary"
  | "erotic"
  | "angst_heavy"
  | "gothic"
  | "wholesome";

export type TimePeriod = "past" | "modern" | "future";

export interface WorldFlavorPack {
  colorPalette: string[];
  musicStyle: string;
  languageRegister: string;
  socialRules: string[];
  taboos: string[];
  worldObstacles: string[];
}

export interface World {
  id: string;
  name: string;
  category: WorldCategory;
  description: string;
  flavor: string;
  flavorPack: WorldFlavorPack;
  supportsTimePeriods: boolean;
}

export interface ToneDefinition {
  id: Tone;
  label: string;
  description: string;
  intimacyLevel: "fade_to_black" | "suggestive" | "explicit";
  requiresExplicitToggle: boolean;
}
