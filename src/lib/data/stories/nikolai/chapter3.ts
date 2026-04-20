import type { Scene, Chapter } from "@/types/story";

// CHAPTER 3: THE REPORT
// She's back at her desk. The intel is good. The feeling isn't.
// Every choice here feeds ending signals — honesty seeds commitment/healing,
// deception seeds drift/wrong_choice, strategic omission seeds power_couple/sacrifice.

const chapter3Scenes: Record<string, Scene> = {

  "nik_3_1": {
    id: "nik_3_1",
    chapterId: "nik_ch3",
    type: "action",
    title: "The After-Action",
    narrative: `Your desk at the bureau looks smaller than it did three days ago. The fluorescent light buzzes the way it always has. The coffee is still bad. Everything is exactly the same and you are not.

You open a new document. *Vasek, Nikolai — Subject Contact Report, Thursday.* The cursor blinks. You have eleven pages of observations to file, a voice memo from the car ride home, and a photograph of his mother's painting that you took on instinct and have not yet deleted.

Your handler wants a full debrief in the morning.`,
    characterBeat: `Nikolai's voice comes back to you without asking: *I don't know why I'm telling you that.* You do. That's the problem.`,
    pulseHint: "She's alone but he's present in the room anyway. This is the moment she first feels the weight of what she's doing.",
    atmosphere: { location: "Bureau field office, late evening", timeOfDay: "night", mood: "quiet" },
    allowFreeform: false,
    choices: [
      {
        id: "nik_3_1_full_report",
        text: "File everything. The painting. The mother. All of it.",
        subtext: "The job comes first. It has to.",
        nextSceneId: "nik_3_2",
        statDeltas: { suspicion: 5, trust: -5, comfort: -8 },
        setsFlags: ["filed_full_report"],
        endingSignal: "wrong_choice",
      },
      {
        id: "nik_3_1_omit_personal",
        text: "File the facts. Leave out the painting, the mother, the moment.",
        subtext: "Operational detail only. You tell yourself that's professional.",
        nextSceneId: "nik_3_2",
        statDeltas: { trust: 8, vulnerability: 5, comfort: 3 },
        setsFlags: ["omitted_personal_intel"],
        endingSignal: "healing",
      },
      {
        id: "nik_3_1_stall",
        text: "Close the document without saving. You'll write it in the morning.",
        subtext: "You need one more night before you decide what this means.",
        nextSceneId: "nik_3_2",
        statDeltas: { trust: 12, attraction: 6, suspicion: -3 },
        setsFlags: ["stalled_report", "player_hesitates"],
        endingSignal: "commitment",
      },
    ],
  },

  "nik_3_2": {
    id: "nik_3_2",
    chapterId: "nik_ch3",
    type: "confrontation",
    title: "The Debrief",
    narrative: `Your handler, Raines, has the kind of face that hasn't changed in twenty years. He pours bad coffee. He reads your report — or whatever you filed — without expression. Then he puts it down and looks at you.

"He let you in fast," Raines says. Not praise. Analysis. "That's either very good work or it's something else." He taps the folder. "We need financials. Account structures. Names of intermediaries. You're close enough to ask."

You think about the way Nikolai looked at the painting. The specific quality of a man who doesn't explain himself explaining himself.

"Close enough," you say. "Right."`,
    characterBeat: `Raines leans forward. "You said he showed you something personal. Good. Use it. People who talk about their mothers want to be known. Make him feel known." He means it as a tactical observation. It lands like a verdict.`,
    pulseHint: "Raines doesn't know what he's just asked her to do to a person, because she hasn't let herself know either. Until now.",
    atmosphere: { location: "Bureau field office, interrogation-adjacent room", timeOfDay: "day", mood: "tense" },
    allowFreeform: false,
    choices: [
      {
        id: "nik_3_2_comply",
        text: `"Understood. I'll push for access to his inner circle."`,
        subtext: "Compartmentalise. It's a job.",
        nextSceneId: "nik_3_3",
        statDeltas: { suspicion: 8, trust: -8, vulnerability: -5 },
        setsFlags: ["agreed_to_push"],
        endingSignal: "sacrifice",
      },
      {
        id: "nik_3_2_deflect",
        text: `"It's not that simple. Pushing too fast will spook him."`,
        subtext: "Buy time. Call it strategy.",
        nextSceneId: "nik_3_3",
        statDeltas: { trust: 6, comfort: 4 },
        setsFlags: ["pushed_back_on_raines", "player_careful"],
        endingSignal: "quiet_victory",
      },
      {
        id: "nik_3_2_object",
        text: `"Using a personal disclosure as a manipulation lever is how you burn an asset and lose a case."`,
        subtext: "Say the professional thing. Mean the human one.",
        nextSceneId: "nik_3_3",
        statDeltas: { trust: 14, attraction: 5, vulnerability: 8, comfort: 6 },
        setsFlags: ["defended_nikolai", "player_sharp"],
        endingSignal: "commitment",
      },
    ],
  },

  "nik_3_3": {
    id: "nik_3_3",
    chapterId: "nik_ch3",
    type: "action",
    title: "The Photograph",
    narrative: `That night, alone, you take out your phone and look at the photograph you took of his mother's painting. The woman at the window, looking at something no one else gets to see.

You should delete it. It's not evidence — it's not even useful. You took it on instinct, the same instinct that made you hesitate over the report, the same instinct that's been wrong before and right before and you have never reliably been able to tell the difference in the moment.

Your thumb hovers over the delete icon.`,
    characterBeat: `You think about what he said. *I don't know why I'm telling you that.* You think about the painting. The woman. The window. The thing she was looking at that the painter chose not to show you.`,
    pulseHint: "A quiet, interior moment. What she does with the photo is a small action with large symbolic weight — the first real choice that's entirely her own.",
    atmosphere: { location: "Her apartment, late night", timeOfDay: "night", mood: "quiet" },
    allowFreeform: false,
    choices: [
      {
        id: "nik_3_3_delete",
        text: "Delete it.",
        subtext: "Clean. Correct. You don't look back.",
        nextSceneId: "nik_4_1",
        statDeltas: { suspicion: -5, comfort: -10, vulnerability: -8 },
        setsFlags: ["deleted_photo"],
        endingSignal: "drift",
      },
      {
        id: "nik_3_3_keep",
        text: "Keep it. Move it to a private folder.",
        subtext: "You'll tell yourself you don't know why.",
        nextSceneId: "nik_4_1",
        statDeltas: { trust: 15, vulnerability: 12, attraction: 8 },
        setsFlags: ["kept_photo", "intimacy_seed"],
        endingSignal: "healing",
      },
      {
        id: "nik_3_3_send",
        text: "Send it to him. No message. Just the photo.",
        subtext: "You have no idea why. That's how you know it's real.",
        nextSceneId: "nik_4_1",
        statDeltas: { trust: 20, attraction: 15, vulnerability: 18, suspicion: -8 },
        setsFlags: ["sent_photo", "player_bold", "intimacy_seed", "secret_trigger_1"],
        endingSignal: "commitment",
        gate: { minTrust: 25 },
      },
    ],
  },
};

const chapter3: Chapter = {
  id: "nik_ch3",
  number: 3,
  title: "The Report",
  synopsis: "Back at the bureau, the paperwork feels like a reckoning. What she files — and what she keeps — begins to define who she is in this story.",
  firstSceneId: "nik_3_1",
};

export { chapter3Scenes, chapter3 };
