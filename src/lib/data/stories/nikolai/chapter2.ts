import type { Scene, Chapter } from "@/types/story";

// ─── CHAPTER 2: THE PRIVATE VIEWING ─────────────────────────────────────────
// Thursday. She walks into his world for the first time.
// He's watching to see if she flinches.

const chapter2Scenes: Record<string, Scene> = {

  "nik_2_1": {
    id: "nik_2_1",
    chapterId: "nik_ch2",
    type: "intro",
    title: "Forty-Third Floor",
    narrative: `The Vasek building doesn't look like what it is. That's the point, you think, as the elevator doors open on the forty-third floor and the city spreads itself below you like a gift you didn't ask for.

No reception desk. No branding on the walls. Just a long corridor of pale stone, lit from beneath, lined with art that costs more than most people's lifetimes. The kind of collection that doesn't need to announce itself.

A woman in a dark suit meets you at the elevator. She doesn't smile. She takes your coat, your bag — pausing just long enough at your bag that your pulse spikes — and then returns it without comment. You are shown down the corridor.

He's at the far end.

He has his back to you, hands clasped loosely at the base of his spine, standing before a massive canvas — dark ochres and black, something violent and gorgeous. He's in shirtsleeves. No jacket. That detail registers somewhere inconvenient.

He doesn't turn around when you enter, but he says:

"You're two minutes early."`,
    characterBeat: `He turns then, and there's something quietly different about him in this space. Less performed. Like the building is the only place he doesn't have to be anything. "Most people are late on purpose," he says. "They think it gives them an advantage." A pause. "What does two minutes early give you?"`,
    pulseHint: "He's more relaxed here than at the gala — this is his real territory. He's testing her from the first breath but there's genuine curiosity underneath it.",
    atmosphere: {
      location: "Private gallery, Vasek Building, 43rd floor",
      timeOfDay: "day",
      mood: "tense",
    },
    allowFreeform: true,
    choices: [
      {
        id: "nik_2_1_honest",
        text: `"A head start on the art before you fill the room with yourself."`,
        subtext: "You didn't come here to flatter him.",
        nextSceneId: "nik_2_2",
        statDeltas: { attraction: 8, trust: 6, suspicion: 2 },
        setsFlags: ["player_sharp"],
      },
      {
        id: "nik_2_1_practical",
        text: `"It gives me two minutes. I try not to read more into punctuality than that."`,
        subtext: "Deflect the game entirely.",
        nextSceneId: "nik_2_2",
        statDeltas: { trust: 9, suspicion: -2 },
        setsFlags: ["player_careful"],
      },
      {
        id: "nik_2_1_mirror",
        text: `"The same thing it gives you, I imagine. I just got here first."`,
        subtext: "Return the volley.",
        nextSceneId: "nik_2_2",
        statDeltas: { attraction: 10, trust: 4, suspicion: 4 },
        setsFlags: ["player_challenges_early", "player_sharp"],
      },
    ],
  },

  "nik_2_2": {
    id: "nik_2_2",
    chapterId: "nik_ch2",
    type: "dialogue",
    title: "The Collection",
    narrative: `He walks you through the gallery the way other men give tours of their houses — without real pride, but with the specific authority of someone who knows everything in the room belongs to them.

The collection is extraordinary. You knew it from the file. Seeing it is different.

A Klimt study. A brutalist bronze you don't recognise but should. Three photographs from an artist you've actually written about, in a former life, in a master's thesis no one read. You keep your face professionally interested and nothing else.

He watches you more than he watches the art.

"The Calder," he says, when you linger a half-second too long in front of a mobile suspended from the ceiling. It turns slowly in the air conditioning, throwing small shadows. "You recognise it."

Not a question.

"Most consultants I've dealt with look at price," he says. "You're looking at the piece."`,
    characterBeat: `He stops beside you. Close — not inappropriate, but deliberate. "Tell me what you see." It's not a test of her expertise. It's a test of whether she'll perform one or just speak.`,
    pulseHint: "He's starting to genuinely engage. The art is real to him — it's one of the few things that is. Her response here matters more than she knows.",
    atmosphere: {
      location: "Private gallery — Calder room",
      timeOfDay: "day",
      mood: "quiet",
    },
    allowFreeform: true,
    choices: [
      {
        id: "nik_2_2_expert",
        text: `"Late period. The balance is deceptive — it looks effortless from here. It isn't. Nothing that moves like that is."`,
        subtext: "Speak as someone who actually knows.",
        nextSceneId: "nik_2_3",
        statDeltas: { trust: 12, attraction: 7 },
        setsFlags: ["player_expert_moment"],
      },
      {
        id: "nik_2_2_personal",
        text: `"I see something that took years to understand how to make look simple." You pause. "That always gets me."`,
        subtext: "Let something real slip through.",
        nextSceneId: "nik_2_3",
        statDeltas: { vulnerability: 8, trust: 10, attraction: 9 },
        setsFlags: ["player_opens_early"],
      },
      {
        id: "nik_2_2_deflect",
        text: `"I see approximately four hundred thousand dollars that's appreciated thirty percent since acquisition." A beat. "Was that the right answer?"`,
        subtext: "Dodge behind professionalism.",
        nextSceneId: "nik_2_3",
        statDeltas: { suspicion: -5, trust: 6, attraction: 4 },
      },
    ],
  },

  "nik_2_3": {
    id: "nik_2_3",
    chapterId: "nik_ch2",
    type: "revelation",
    title: "The Shard",
    narrative: `You move deeper into the gallery. The light changes here — warmer, amber-tinted, coming from sources you can't quite locate. The city below disappears behind frosted glass.

He shows you a piece he hasn't displayed publicly. A small oil painting, barely thirty centimetres across. A woman at a window, seen from behind, looking at something the painter chose not to show you.

It's very good. It's also very sad, in the specific way of things made by someone who knew what they were losing while they were losing it.

"This one isn't in the catalogue," you say.

"No."

"Who painted it?"

A silence. Not uncomfortable — loaded, like a sentence that's been started and then reconsidered.

"My mother," he says. Just that. The word sits in the room differently from everything else he's said today — without armour on it.`,
    characterBeat: `He doesn't look at you. He looks at the painting. "She died when I was eleven. I found this in a storage unit seven years ago — everything else in it had been sold." His jaw tightens, then releases. "I don't know why I'm telling you that."`,
    pulseHint: "This is the first real crack. It surprised him as much as her. He's not embarrassed exactly — more watchful, waiting to see if she does something wrong with it.",
    atmosphere: {
      location: "Private gallery — the inner room",
      timeOfDay: "day",
      mood: "tender",
    },
    allowFreeform: true,
    choices: [
      {
        id: "nik_2_3_quiet",
        text: `You say nothing. You look at the painting with him for a moment. That's all.`,
        subtext: "Give him the silence he's actually asking for.",
        nextSceneId: "nik_2_4",
        statDeltas: { trust: 15, vulnerability: 10, comfort: 12 },
        setsFlags: ["player_reads_silence", "intimacy_seed"],
      },
      {
        id: "nik_2_3_acknowledge",
        text: `"Maybe because it's the first true thing in a room full of things that cost a lot of money."`,
        subtext: "Name what just happened without making it smaller.",
        nextSceneId: "nik_2_4",
        statDeltas: { trust: 18, attraction: 10, vulnerability: 8 },
        setsFlags: ["player_sharp", "intimacy_seed"],
      },
      {
        id: "nik_2_3_deflect_kindly",
        text: `"She was talented." Gently. Nothing else added.`,
        subtext: "Don't push. Don't pry. Just receive.",
        nextSceneId: "nik_2_4",
        statDeltas: { trust: 12, comfort: 10, suspicion: -4 },
        setsFlags: ["player_careful"],
      },
      {
        id: "nik_2_3_probe",
        text: `"What was she like?"`,
        subtext: "Ask. Risk the wrong answer.",
        nextSceneId: "nik_2_4",
        statDeltas: { trust: 8, vulnerability: 5, suspicion: 3 },
        setsFlags: ["player_curious"],
        gate: { minTrust: 20 },
      },
    ],
  },

  "nik_2_4": {
    id: "nik_2_4",
    chapterId: "nik_ch2",
    type: "dialogue",
    title: "Before You Go",
    narrative: `The rest of the viewing is professionally perfect. He shows you three more acquisitions — a Hockney print, a piece of contemporary sculpture, a textile from a Ghanaian artist whose work you've actually admired for years. You give your assessments. He listens with the focused attention of someone who doesn't waste that quality often.

It should feel like work. It almost does.

At the elevator, he hands you a folder. Inside: high-resolution images of a further six pieces he's considering for acquisition. A brief note in handwriting that is not what you expected — precise, angular, without flourish.

*Your opinion by Friday, if you have time.*

"If I have time," you say.

"You'll make time." Not arrogant. Certain, which is different.

The elevator opens. You step in. He stays in the corridor, hands back in his pockets, watching you with an expression you don't yet have a word for.

"Miss Delin." His voice is even. "You didn't ask a single question you already knew the answer to."

The doors begin to close.

"Neither did you," you say.`,
    characterBeat: `The last thing you see before the doors seal shut is the slight change in his expression. Not a smile. But the landscape that smiles come from.`,
    pulseHint: "Chapter close. They're both doing something more than they came here to do. Neither is naming it yet. The silence between them now has a shape.",
    atmosphere: {
      location: "Elevator lobby, 43rd floor",
      timeOfDay: "day",
      mood: "electric",
    },
    allowFreeform: false,
    choices: [
      {
        id: "nik_2_4_continue",
        text: "In the cab, you open the folder.",
        subtext: "Chapter 3 →",
        nextSceneId: "nik_3_1",
        statDeltas: {},
      },
    ],
  },
};

const chapter2: Chapter = {
  id: "nik_ch2",
  number: 2,
  title: "The Private Viewing",
  synopsis: "His gallery. His rules. But something in the inner room changes both of them — and neither planned for it.",
  firstSceneId: "nik_2_1",
};

export { chapter2Scenes, chapter2 };
