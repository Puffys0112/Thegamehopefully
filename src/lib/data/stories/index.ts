import { nikolaiStory } from "./nikolai";
import { seraphinaStory } from "./seraphina";
import type { CharacterStory } from "@/types/story";

export const STORIES: Record<string, CharacterStory> = {
  nikolai: nikolaiStory,
  seraphina: seraphinaStory,
  // other characters will be added as their stories are written
};

export const getStory = (characterId: string): CharacterStory | undefined =>
  STORIES[characterId];
