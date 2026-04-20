import type { CharacterStory, Scene, Chapter } from "@/types/story";

// ─── CHAPTER 1 SCENES ────────────────────────────────────────────────────────

const chapter1Scenes: Record<string, Scene> = {
  // ── Opening ───────────────────────────────────────────────────────────────
  "nik_1_1": {
    id: "nik_1_1",
    chapterId: "nik_ch1",
    type: "intro",
    title: "The Gala",
    narrative: `The Vasek Foundation Charity Gala is exactly what the file said it would be: beautiful, cold, and expensive in a way that makes your teeth ache.

You've been briefed. Memorised. Coached into someone you're not — a gallery curator named Mara Delin, here on behalf of a private collector. The dress is borrowed. The earrings are not. You touch the left one on instinct, the one that doubles as a panic transmitter.

You won't need it. That's what you keep telling yourself.

He's across the room before you find him — which means he was never lost, only waiting to be found. Nikolai Vasek. Thirty-four. Head of the Vasek crime network since his father's "retirement" seven years ago. Six-one, dark suit, the kind of stillness that makes everyone nearby seem to fidget.

He isn't smiling. He doesn't have to.

His eyes move across the room like he owns everything in it — which, you suspect, is not entirely untrue. Then they land on you.

He doesn't look away.

You have maybe thirty seconds before this window closes.`,
    characterBeat: `He raises his glass — not quite a toast, not quite a threat. A question, maybe. The corner of his mouth does something that isn't a smile but is aware of what a smile is.`,
    pulseHint: "Nikolai is guarded but intrigued. He clocked her the moment she walked in. He's testing whether she'll break first.",
    atmosphere: {
      location: "Grand ballroom, Hotel Vasek, Chicago",
      timeOfDay: "night",
      mood: "electric",
    },
    allowFreeform: false,
    choices: [
      {
        id: "nik_1_1_bold",
        text: "Walk straight to him.",
        subtext: "You don't wait for permission.",
        nextSceneId: "nik_1_2a",
        statDeltas: { trust: 3, attraction: 6, suspicion: 4 },
        setsFlags: ["approach_bold"],
      },
      {
        id: "nik_1_1_patient",
        text: "Hold his gaze. Don't move.",
        subtext: "Let him come to you.",
        nextSceneId: "nik_1_2b",
        statDeltas: { trust: 5, attraction: 8, suspicion: 2 },
        setsFlags: ["approach_patient"],
      },
      {
        id: "nik_1_1_deflect",
        text: "Look away. Reach for a drink.",
        subtext: "Pretend you didn't see him watching.",
        nextSceneId: "nik_1_2c",
        statDeltas: { trust: 7, attraction: 4, suspicion: 1 },
        setsFlags: ["approach_deflect"],
      },
    ],
  },

  // ── Branch A: Bold approach ───────────────────────────────────────────────
  "nik_1_2a": {
    id: "nik_1_2a",
    chapterId: "nik_ch1",
    type: "dialogue",
    title: "The Walk",
    narrative: `You cross the room like you belong in it. Heads turn. You ignore them. The crowd parts — not for you, exactly, but because of where you're headed, and no one with any sense steps between Nikolai Vasek and something he's watching.

You stop close enough to be deliberate. Far enough to keep the power balance intact.

"Mr Vasek." Your voice comes out exactly right. Calm. A little amused.

He looks at you for a long moment. Not undressing you — cataloguing. Like you're a document he's trying to find the discrepancy in.

"You walked across a room full of people who want things from me," he says, "and somehow you managed to look like you don't."

He sounds almost approving.`,
    characterBeat: `"That's either very good training or a very convincing lie. I haven't decided which." He takes a slow sip of his drink. "Nikolai. Since we're skipping the preamble."`,
    pulseHint: "He's impressed but suspicious. The boldness caught him off guard and he doesn't like being caught off guard. He'll probe.",
    atmosphere: {
      location: "Grand ballroom — near the far window",
      timeOfDay: "night",
      mood: "tense",
    },
    allowFreeform: true,
    choices: [
      {
        id: "nik_1_2a_honest",
        text: '"Mara. And I\'m not here to want things. I\'m here to look at your art collection."',
        subtext: "Stick to the cover. Keep it clean.",
        nextSceneId: "nik_1_3",
        statDeltas: { trust: 4, suspicion: -1 },
      },
      {
        id: "nik_1_2a_deflect",
        text: '"Everyone wants something. I just happen to be honest about it."',
        subtext: "Lean into the tension.",
        nextSceneId: "nik_1_3",
        statDeltas: { attraction: 7, suspicion: 3 },
        setsFlags: ["player_flirty_opener"],
      },
      {
        id: "nik_1_2a_challenge",
        text: '"Which is it — training or a lie? Take your time. I\'m not going anywhere."',
        subtext: "Turn the question back on him.",
        nextSceneId: "nik_1_3",
        statDeltas: { attraction: 9, trust: -2, suspicion: 5 },
        setsFlags: ["player_challenges_early"],
      },
    ],
  },

  // ── Branch B: Patient hold ────────────────────────────────────────────────
  "nik_1_2b": {
    id: "nik_1_2b",
    chapterId: "nik_ch1",
    type: "dialogue",
    title: "He Moves First",
    narrative: `You don't move.

That, apparently, is interesting enough. Because two minutes later — two minutes in which you've managed to accept a glass of champagne from a passing tray and develop an apparently deep interest in the painting behind his left shoulder — he crosses the room.

He moves like someone who knows exactly how much space he takes up and has decided the room can accommodate him. People step aside without being asked.

He stops beside you. Not in front. Beside. Like you're both looking at the painting.

"The Carravaggio," he says. "Not one of his better ones."

You glance at him. He's still looking at the painting.

"You've been staring at it for four minutes," he adds. "Either you love it or you're using it as an excuse not to look at something else."`,
    characterBeat: `He turns his head then. Unhurried. Those grey eyes find yours and stay there. "Nikolai Vasek." A pause. "You already knew that."`,
    pulseHint: "He came to her, which means she won the first round. He's acknowledging it — obliquely — which is as close to impressed as he gets. He wants to know if she knows she won.",
    atmosphere: {
      location: "Grand ballroom — the art wall",
      timeOfDay: "night",
      mood: "electric",
    },
    allowFreeform: true,
    choices: [
      {
        id: "nik_1_2b_admit",
        text: '"Both, if I\'m honest. The painting is dull. The room is not."',
        subtext: "Concede the game gracefully.",
        nextSceneId: "nik_1_3",
        statDeltas: { trust: 8, attraction: 6 },
        setsFlags: ["player_honest_opener"],
      },
      {
        id: "nik_1_2b_play_dumb",
        text: '"I did know that. Should I pretend I didn\'t?"',
        subtext: "Acknowledge the obvious.",
        nextSceneId: "nik_1_3",
        statDeltas: { attraction: 8, trust: 5, suspicion: 2 },
      },
      {
        id: "nik_1_2b_cold",
        text: '"Mara Delin. Art consultancy." You offer your hand. Nothing else."',
        subtext: "Keep it professional.",
        nextSceneId: "nik_1_3",
        statDeltas: { trust: 10, attraction: 2, comfort: 5 },
        setsFlags: ["approach_professional"],
      },
    ],
  },

  // ── Branch C: Deflect / look away ────────────────────────────────────────
  "nik_1_2c": {
    id: "nik_1_2c",
    chapterId: "nik_ch1",
    type: "dialogue",
    title: "Tactical Retreat",
    narrative: `You look away. Reach for a glass of champagne from a passing tray with the practiced ease of someone who belongs here. Take a sip. Let your eyes drift to the Caravaggio on the far wall like it's the most interesting thing in the room.

It isn't.

You give it four minutes. Five. The room does what it always does — moves, laughs, clinks. You work it carefully, speaking to a curator you vaguely recognise, laughing at the right moments.

You don't look for him.

Which is why you feel it like a drop in temperature when he appears at your shoulder.

"You saw me looking," he says. Not a question. His voice is lower than you expected. Quieter. Like someone who knows that making people lean in is its own kind of power. "And you looked away."`,
    characterBeat: `He's holding a glass of something darker than champagne. He hasn't looked at you directly yet. "Most people don't." Another pause. "It's either confidence or a very specific kind of caution." He considers. "I find both worth understanding."`,
    pulseHint: "He's intrigued by the deflection — it's not what he's used to. He came to her precisely because she didn't come to him. He wants to figure out her angle.",
    atmosphere: {
      location: "Grand ballroom — the east bar",
      timeOfDay: "night",
      mood: "tense",
    },
    allowFreeform: true,
    choices: [
      {
        id: "nik_1_2c_confidence",
        text: '"Confidence. I don\'t chase things that might come to me."',
        subtext: "Own the move.",
        nextSceneId: "nik_1_3",
        statDeltas: { attraction: 10, trust: 3, suspicion: 3 },
        setsFlags: ["player_confident"],
      },
      {
        id: "nik_1_2c_caution",
        text: '"Caution, then. Your reputation precedes you, Mr Vasek."',
        subtext: "Let him think you're wary.",
        nextSceneId: "nik_1_3",
        statDeltas: { trust: 8, suspicion: -2, comfort: 4 },
      },
      {
        id: "nik_1_2c_evasive",
        text: `"Maybe I just didn't want to interrupt your evening." A small smile. "Mara Delin."`,
        subtext: "Sidestep the question entirely.",
        nextSceneId: "nik_1_3",
        statDeltas: { trust: 5, attraction: 5, suspicion: 4 },
      },
    ],
  },

  // ── Convergence: The Offer ────────────────────────────────────────────────
  "nik_1_3": {
    id: "nik_1_3",
    chapterId: "nik_ch1",
    type: "dialogue",
    title: "The Offer",
    narrative: `The conversation has the texture of a chess match played in the dark. He's good — better than the file suggested. Every question is a test. Every pause a reading.

You hold. You're better at this than he knows.

Then, at the moment when the gala's noise peaks and no one nearby could possibly hear:

"My foundation is acquiring new pieces next month. Private viewing — Thursday, closed to the public." He sets his glass down on the bar with a small, deliberate sound. "I'd like a second opinion from someone with an actual eye. Most of the people in this room wouldn't know a forgery from a Flemish master."

He looks at you then. Fully. Not cataloguing anymore.

"Say yes, Miss Delin. I'll make it worth your evening."`,
    characterBeat: `Something in the stillness of him shifts — not a smile, but the possibility of one. He's waiting. He's not used to waiting. And somehow that makes it feel like the most dangerous thing in the room.`,
    pulseHint: "This is not really about art. He knows it. She knows it. Neither is saying so. The attraction is real on his end — but the suspicion hasn't left.",
    atmosphere: {
      location: "Grand ballroom — the bar",
      timeOfDay: "night",
      mood: "dangerous",
    },
    allowFreeform: false,
    choices: [
      {
        id: "nik_1_3_yes",
        text: '"Thursday. Text me the address."',
        subtext: "You walk into the lion's den.",
        nextSceneId: "nik_1_4",
        statDeltas: { trust: 5, attraction: 5 },
        setsFlags: ["accepted_invitation"],
        endingSignal: "commitment",
      },
      {
        id: "nik_1_3_conditional",
        text: '"I\'ll need to check my schedule." A beat. "I\'m sure I can make it work."',
        subtext: "Yes, but on your terms.",
        nextSceneId: "nik_1_4",
        statDeltas: { trust: 8, attraction: 3, suspicion: -2 },
        setsFlags: ["accepted_invitation", "player_careful"],
      },
      {
        id: "nik_1_3_probe",
        text: '"What kind of pieces?"',
        subtext: "Make him work a little harder.",
        nextSceneId: "nik_1_4",
        statDeltas: { trust: 10, attraction: 4, suspicion: -3 },
        setsFlags: ["accepted_invitation", "player_probes_early"],
        endingSignal: "power_couple",
      },
    ],
  },

  // ── Chapter close ─────────────────────────────────────────────────────────
  "nik_1_4": {
    id: "nik_1_4",
    chapterId: "nik_ch1",
    type: "action",
    title: "After",
    narrative: `He leaves before you do. Of course he does.

You watch him move back into the room — watched, deferring, dangerous — and you feel the shape of what just happened settle over you. You said yes. You have a contact. Thursday.

Your earring stays silent.

In the cab home, your handler picks up on the first ring.

"Vasek. Thursday. Private viewing," you say. "I'm in."

A pause on the other end. Then: "Good. Don't get close."

You look out at the city going dark around you and don't say anything.

You already are.`,
    characterBeat: `Later, you'll think about the way he looked at you when he said *make it worth your evening.* Like he already knew you would. Like he was looking forward to finding out if he was right.`,
    pulseHint: "Close the chapter on uncertainty. She's in. The pull is there — and she's aware enough to know it's a problem.",
    atmosphere: {
      location: "Cab — city at night",
      timeOfDay: "night",
      mood: "quiet",
    },
    allowFreeform: false,
    choices: [
      {
        id: "nik_1_4_continue",
        text: "Thursday can't come soon enough.",
        subtext: "",
        nextSceneId: "nik_2_1",
        statDeltas: {},
      },
    ],
  },
};

const chapter1: Chapter = {
  id: "nik_ch1",
  number: 1,
  title: "The Invitation",
  synopsis: "A charity gala. A target across the room. Thirty seconds to make a choice that sets everything in motion.",
  firstSceneId: "nik_1_1",
};

export { chapter1Scenes, chapter1 };
