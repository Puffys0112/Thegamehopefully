import type { ToneDefinition } from "@/types";

export const TONES: ToneDefinition[] = [
  {
    id: "light_romance",
    label: "Light Romance",
    description: "Warm, funny, hopeful. Fade-to-black intimacy. Think: rom-com energy.",
    intimacyLevel: "fade_to_black",
    requiresExplicitToggle: false,
  },
  {
    id: "steamy",
    label: "Steamy",
    description: "Tension-heavy. Explicit scenes. The story leads and the heat follows.",
    intimacyLevel: "explicit",
    requiresExplicitToggle: true,
  },
  {
    id: "dark_romance",
    label: "Dark Romance",
    description: "Morally grey. Psychologically intense. Power dynamics, obsession, possession.",
    intimacyLevel: "suggestive",
    requiresExplicitToggle: false,
  },
  {
    id: "romantic_thriller",
    label: "Romantic Thriller",
    description: "The love story is wrapped in danger. Someone's lying. Someone might die.",
    intimacyLevel: "suggestive",
    requiresExplicitToggle: false,
  },
  {
    id: "romantic_comedy",
    label: "Romantic Comedy",
    description: "Banter-first. Embarrassing situations. Laughs and then suddenly — chest pain.",
    intimacyLevel: "fade_to_black",
    requiresExplicitToggle: false,
  },
  {
    id: "slow_literary",
    label: "Slow Literary",
    description: "Quiet. Internal. Every sentence matters. The love story is in the silences.",
    intimacyLevel: "fade_to_black",
    requiresExplicitToggle: false,
  },
  {
    id: "erotic",
    label: "Erotic",
    description: "The explicit content is front and center. Story exists, but the physical drives the narrative.",
    intimacyLevel: "explicit",
    requiresExplicitToggle: true,
  },
  {
    id: "angst_heavy",
    label: "Angst-Heavy",
    description: "Pain. Miscommunication. You want to shake both characters. Cathartic when it lands.",
    intimacyLevel: "suggestive",
    requiresExplicitToggle: false,
  },
  {
    id: "gothic",
    label: "Gothic",
    description: "Atmosphere-first. Dread, beauty, the feeling that something is wrong. Romance as the light in the dark.",
    intimacyLevel: "suggestive",
    requiresExplicitToggle: false,
  },
  {
    id: "wholesome",
    label: "Wholesome",
    description: "Gentle. Kind. No villains. Just two people figuring it out. A warm blanket of a story.",
    intimacyLevel: "fade_to_black",
    requiresExplicitToggle: false,
  },
];

export const getTone = (id: string) => TONES.find((t) => t.id === id);
