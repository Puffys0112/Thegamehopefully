import type { CharacterStory } from "@/types/story";
import { chapter1Scenes, chapter1 } from "./chapter1";
import { chapter2Scenes, chapter2 } from "./chapter2";

export const nikolaiStory: CharacterStory = {
  characterId: "nikolai",
  defaultTropeId: "enemies_to_lovers",
  defaultWorldId: "dark_thriller",
  defaultTone: "dark_romance",
  chapters: [chapter1, chapter2],
  scenes: {
    ...chapter1Scenes,
    ...chapter2Scenes,
    // Placeholder scene for end-of-content (chapter 3+ not yet written)
    nik_3_1: {
      id: "nik_3_1",
      chapterId: "nik_ch3",
      type: "intro",
      title: "Chapter 3 — Coming Soon",
      narrative: `The story continues. Thursday became something neither of you planned for, and now there's no clean way back. The folder sits on your desk unopened. You know what's in it. You also know what you felt in that elevator.

Some things can't be un-known.

Chapter 3 is in progress — check back soon.`,
      characterBeat: `"You opened it." Not a question. He already knows.`,
      pulseHint:
        "Holding beat — graceful end-of-content message. Keep Nikolai's voice present but minimal.",
      atmosphere: {
        location: "Your apartment, early morning",
        timeOfDay: "dawn",
        mood: "quiet",
      },
      allowFreeform: false,
      choices: [],
    },
  },
  startSceneId: "nik_1_1",
};
