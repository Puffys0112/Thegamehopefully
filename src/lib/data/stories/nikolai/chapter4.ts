import type { Scene, Chapter } from "@/types/story";

// CHAPTER 4: HIS OFFICE
// He summons her — legitimately, on foundation business.
// She sees something she didn't expect. He sees her seeing it.
// Choices here feed: power_couple (mutual respect), healing (genuine connection),
// quiet_victory (slow and safe), sacrifice (she keeps lying), secret_prequel (she finds a clue).

const chapter4Scenes: Record<string, Scene> = {

  "nik_4_1": {
    id: "nik_4_1",
    chapterId: "nik_ch4",
    type: "intro",
    title: "The Summons",
    narrative: `The email comes from his assistant and is perfectly professional: the foundation is expanding its acquisitions committee, he'd value her perspective on Thursday's auction catalogue, would Friday morning suit her schedule.

Your phone received a separate message at 11:47 p.m. — if the flag on the kept-photo flag is set, that's the context — no words, just the image of a different painting. One of his. Not his mother's. His own hand, his own subject: a rain-blurred window, the city beyond it unrecognisable. The message under it: *Yours was better.*

If not, there's just the formal email and the silence of someone who doesn't explain themselves.

Either way, Friday. His actual offices. You tell Raines it's progress.`,
    characterBeat: `You don't know if it is.`,
    pulseHint: "She's walking into his professional world now — not the curated gallery, but where he actually works. The contrast will tell her something.",
    atmosphere: { location: "Her apartment, morning", timeOfDay: "dawn", mood: "quiet" },
    allowFreeform: false,
    choices: [
      {
        id: "nik_4_1_wire",
        text: "Accept. Agree to wear a wire for Raines.",
        subtext: "Do the job. Get the evidence.",
        nextSceneId: "nik_4_2",
        statDeltas: { suspicion: 10, trust: -12, comfort: -6 },
        setsFlags: ["wore_wire"],
        endingSignal: "sacrifice",
      },
      {
        id: "nik_4_1_no_wire",
        text: "Accept. Tell Raines the wire is too risky — he'll scan for them.",
        subtext: "Plausible. Also true. Also not why you said it.",
        nextSceneId: "nik_4_2",
        statDeltas: { trust: 10, vulnerability: 6 },
        setsFlags: ["refused_wire"],
        endingSignal: "commitment",
      },
      {
        id: "nik_4_1_reply_painting",
        text: "Reply to his message with a painting of your own. Something small. Personal.",
        subtext: "Only available if you kept or sent his photo.",
        nextSceneId: "nik_4_2",
        statDeltas: { trust: 18, attraction: 14, vulnerability: 15 },
        setsFlags: ["exchanged_art", "intimacy_seed"],
        endingSignal: "healing",
        gate: { requiredFlag: "kept_photo" },
      },
    ],
  },

  "nik_4_2": {
    id: "nik_4_2",
    chapterId: "nik_ch4",
    type: "dialogue",
    title: "The Real Office",
    narrative: `His operational office is nothing like the gallery. It's a working room — large, ordered with the particular tidiness of someone who thinks in systems. Three monitors, physical files in colour-coded folders, a whiteboard covered in a shorthand you can't immediately decode.

There are also fourteen framed photographs of the same neighbourhood. Different decades. You recognise it eventually: the Pilsen district, south side, Chicago. Working-class. Nothing like the building you're standing in.

He's on a call when you arrive. He holds up one finger — doesn't apologise for it — and finishes the conversation in what you're fairly sure is Czech. Then he hangs up and looks at you looking at the photographs.

"You're trying to figure out what they mean," he says.`,
    characterBeat: `"They're where I grew up." He says it the way people say things they've decided to stop being embarrassed by. "Before my father —" A pause. "Before things changed." He moves to his desk. "Sit down, Miss Delin. We have twenty lots to review."`,
    pulseHint: "He's showing her something real without naming it as such. This is the second crack. The professional setting makes it more significant, not less.",
    atmosphere: { location: "Vasek Group headquarters, executive floor", timeOfDay: "day", mood: "quiet" },
    allowFreeform: true,
    choices: [
      {
        id: "nik_4_2_curious",
        text: `"Pilsen. The murals on 18th Street are still there. I walked through it once for a case."`,
        subtext: "Offer something back. A small piece of your own map.",
        nextSceneId: "nik_4_3",
        statDeltas: { trust: 15, vulnerability: 10, comfort: 12 },
        setsFlags: ["player_opens_early", "shared_geography"],
        endingSignal: "healing",
      },
      {
        id: "nik_4_2_professional",
        text: `"The lots. Yes." You sit. Open the catalogue. "Start with lot four — the provenance on the Modigliani has a gap."`,
        subtext: "Let him have the moment without making it bigger.",
        nextSceneId: "nik_4_3",
        statDeltas: { trust: 8, comfort: 8, suspicion: -5 },
        setsFlags: ["player_careful"],
        endingSignal: "quiet_victory",
      },
      {
        id: "nik_4_2_direct",
        text: `"Why does a man who controls most of the city's private port infrastructure keep photographs of a neighbourhood he left thirty years ago?"`,
        subtext: "Ask the real question. See what he does with it.",
        nextSceneId: "nik_4_3",
        statDeltas: { trust: 12, attraction: 10, suspicion: 5, vulnerability: 8 },
        setsFlags: ["player_challenges_early", "player_sharp"],
        endingSignal: "power_couple",
      },
    ],
  },

  "nik_4_3": {
    id: "nik_4_3",
    chapterId: "nik_ch4",
    type: "revelation",
    title: "The Foundation",
    narrative: `Two hours in, buried in catalogue notes and his precise, considered opinions about mid-century provenance, you find something you weren't looking for.

A folder on the corner of his desk — unmarked, but not hidden. You catch a glimpse as he reaches across you for a reference book: grant applications. Dozens of them. Signed off in his handwriting. Community arts programmes, neighbourhood revitalisation, after-school music in the exact postcode of those photographs.

Millions of dollars. No press. No naming rights.

You think of the file Raines gave you. The crimes, real and alleged. The ledger of harm. You look at the photographs on the wall and the unsigned grant forms and you think: *this is not the whole picture and I was trained to look at whole pictures.*`,
    characterBeat: `He catches you looking. Something passes across his face — not embarrassment. Something closer to bracing. "If you're about to tell me it doesn't balance the ledger," he says quietly, "you don't have to. I know that."`,
    pulseHint: "He already knows the moral arithmetic doesn't work. He's not asking for absolution. That makes this harder, not easier.",
    atmosphere: { location: "His office, late afternoon", timeOfDay: "dusk", mood: "tender" },
    allowFreeform: true,
    choices: [
      {
        id: "nik_4_3_acknowledge",
        text: `"No. I wasn't going to say that." A pause. "I was going to say it complicates things."`,
        subtext: "Honest without being kind. Honest without being cruel.",
        nextSceneId: "nik_5_1",
        statDeltas: { trust: 20, vulnerability: 15, attraction: 10, comfort: 8 },
        setsFlags: ["acknowledged_complexity", "intimacy_seed"],
        endingSignal: "commitment",
      },
      {
        id: "nik_4_3_deflect",
        text: `"The Modigliani." You tap the catalogue page. "Lot four. Provenance gap, 1938 to 1946."`,
        subtext: "You're not ready for this conversation. Maybe you never will be.",
        nextSceneId: "nik_5_1",
        statDeltas: { comfort: 5, trust: -5, vulnerability: -8 },
        setsFlags: ["player_avoids"],
        endingSignal: "drift",
      },
      {
        id: "nik_4_3_ask",
        text: `"Why no press? You'd get coverage, goodwill, a cleaner public profile. Why anonymous?"`,
        subtext: "The strategic question. The personal one underneath it.",
        nextSceneId: "nik_5_1",
        statDeltas: { trust: 18, attraction: 12, vulnerability: 10 },
        setsFlags: ["asked_about_foundation", "player_curious"],
        endingSignal: "power_couple",
      },
      {
        id: "nik_4_3_secret_clue",
        text: `You photograph one of the grant forms on your phone. Reference number 7741-K. Something about it is familiar and you don't know why yet.`,
        subtext: "An instinct. File it away.",
        nextSceneId: "nik_5_1",
        statDeltas: { suspicion: 3, vulnerability: 5 },
        setsFlags: ["found_grant_ref_7741", "secret_trigger_2"],
        endingSignal: "secret_prequel",
        gate: { isSecret: true, minTrust: 30 },
      },
    ],
  },
};

const chapter4: Chapter = {
  id: "nik_ch4",
  number: 4,
  title: "His Office",
  synopsis: "His real workspace. His real city. The man behind the file begins to have dimensions she wasn't issued.",
  firstSceneId: "nik_4_1",
};

export { chapter4Scenes, chapter4 };
