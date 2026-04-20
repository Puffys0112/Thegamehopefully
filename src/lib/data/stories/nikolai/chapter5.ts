import type { Scene, Chapter } from "@/types/story";

// CHAPTER 5: THE DINNER
// First deliberately social meeting — his invitation, not a pretext.
// The pretense of work falls away. The pretense of neutrality follows.
// Choices here feed: long_game (patience/depth), escape (abandon it all together),
// commitment (choose each other clearly), sacrifice (she keeps lying past the point of return),
// secret_crossover (a name surfaces that links to another route).

const chapter5Scenes: Record<string, Scene> = {

  "nik_5_1": {
    id: "nik_5_1",
    chapterId: "nik_ch5",
    type: "intro",
    title: "The Invitation",
    narrative: `He calls you — not his assistant, him — on a Tuesday afternoon.

"I'm told," he says, without preamble, "that there's a restaurant in River North that doesn't exist on any review site. No social media. No press. The chef trained in Lyon and returned to cook for thirty people a night who find the address by word of mouth only." A pause, measured as everything he does. "I'd like your company Thursday evening, if you're free. Consider it a foundation consultation if you'd prefer a professional justification."

You hear the slight deliberateness of that last sentence. He's giving you an out he doesn't particularly want you to take.`,
    characterBeat: `You hold the phone and think about your handler. Your report. The distance between *Mara Delin, art consultant* and whoever you actually are when no one's watching. "Thursday," you say. "Yes."`,
    pulseHint: "He offered the professional justification because he's nervous — in the specific way controlled people are nervous, which is almost invisible and entirely real.",
    atmosphere: { location: "Her apartment, Tuesday afternoon", timeOfDay: "day", mood: "electric" },
    allowFreeform: false,
    choices: [
      {
        id: "nik_5_1_tell_raines",
        text: "Log it with Raines as an asset development meeting.",
        subtext: "Keep the machinery running. Tell yourself it's fine.",
        nextSceneId: "nik_5_2",
        statDeltas: { suspicion: 8, trust: -6, comfort: -5 },
        setsFlags: ["logged_dinner_with_raines"],
        endingSignal: "sacrifice",
      },
      {
        id: "nik_5_1_dont_tell",
        text: "Don't mention it to Raines.",
        subtext: "The first thing you've kept from the bureau. It won't be the last.",
        nextSceneId: "nik_5_2",
        statDeltas: { trust: 14, vulnerability: 10, attraction: 8 },
        setsFlags: ["hid_dinner_from_raines", "player_goes_rogue"],
        endingSignal: "commitment",
      },
      {
        id: "nik_5_1_professional_frame",
        text: `You call him back. "Professional justification works. Send me the address."`,
        subtext: "Accept on your own terms. Keep the frame you both agreed doesn't fit.",
        nextSceneId: "nik_5_2",
        statDeltas: { trust: 10, attraction: 6, comfort: 8 },
        setsFlags: ["player_careful"],
        endingSignal: "quiet_victory",
      },
    ],
  },

  "nik_5_2": {
    id: "nik_5_2",
    chapterId: "nik_ch5",
    type: "intimate",
    title: "Thirty Covers",
    narrative: `The restaurant is a ground-floor apartment on a side street you've walked past a dozen times. A handwritten card on the door. Inside: linen tablecloths, candlelight without irony, the smell of something slowly braised and deeply serious.

Nikolai is already there. He stands when you enter — not performatively, just as a matter of course — and something about that very small gesture rearranges the room.

You talk. That's the thing you'll remember: you *talk*. About the Calder, about Lyon, about a book you both read in different decades for different reasons and arrived at the same conclusion about. He's funny in a way that arrives like a surprise attack — dry, perfectly timed, directed mostly at himself.

An hour passes. Two.`,
    characterBeat: `He refills your glass and says, without looking up, "You're not what I expected." Then: "I'm not sure what I expected." He puts the bottle down. Meets your eyes. "That's unusual for me."`,
    pulseHint: "This is the first time neither of them is performing. He notices. He's saying so. The rarity of that for him makes it significant.",
    atmosphere: { location: "Private restaurant, River North", timeOfDay: "night", mood: "warm" },
    allowFreeform: true,
    choices: [
      {
        id: "nik_5_2_reciprocate",
        text: `"You're not what I expected either." True. Dangerously, completely true.`,
        subtext: "Say it. Mean it. Let it land.",
        nextSceneId: "nik_5_3",
        statDeltas: { trust: 18, vulnerability: 16, attraction: 14, comfort: 12 },
        setsFlags: ["mutual_admission", "intimacy_seed", "player_opens_early"],
        endingSignal: "commitment",
      },
      {
        id: "nik_5_2_deflect_warm",
        text: `"I'll take that." A smile. "What did you expect?"`,
        subtext: "Turn it into a question. Stay in the conversation without stepping into it.",
        nextSceneId: "nik_5_3",
        statDeltas: { trust: 12, attraction: 10, comfort: 10 },
        setsFlags: ["player_careful"],
        endingSignal: "long_game",
      },
      {
        id: "nik_5_2_challenge",
        text: `"Should I be worried that I've exceeded your expectations? People who surprise you tend to end up in complicated situations."`,
        subtext: "Name the danger. See if he flinches.",
        nextSceneId: "nik_5_3",
        statDeltas: { attraction: 16, trust: 10, vulnerability: 8, suspicion: 5 },
        setsFlags: ["player_sharp", "player_challenges_early"],
        endingSignal: "power_couple",
      },
    ],
  },

  "nik_5_3": {
    id: "nik_5_3",
    chapterId: "nik_ch5",
    type: "confrontation",
    title: "The Name",
    narrative: `Outside, after, waiting for separate cabs in the cold because that much is still agreed on, he says something that stops the night in its tracks.

"I looked into you. Before Thursday." He says it without apology. "Mara Delin. Gallery work in London, private consultancy for the last three years. Clean record. Good reputation." A pause. "There's a reference letter from a Tobias Croft at the Whitmore Institute. He died eighteen months ago."

The air gets very still.

"That's a problem," he says, "if you were worried I was going to find it." Another pause. "I'm not a man who tolerates loose ends. But I am, apparently, a man who made a dinner reservation for one of them." He looks at you. "So. Who are you, actually?"`,
    characterBeat: `He doesn't sound angry. He sounds like someone who has already run every version of this conversation and chosen this one deliberately. He's giving you a chance. He doesn't do that often.`,
    pulseHint: "The cover is cracking — not blown, not yet, but cracked. This is the first point where she could tell the truth and didn't, or could lie and knows what that costs. The player's choice here is a major ending-signal moment.",
    atmosphere: { location: "River North side street, winter night", timeOfDay: "night", mood: "dangerous" },
    allowFreeform: false,
    choices: [
      {
        id: "nik_5_3_partial_truth",
        text: `"The reference was a favour from a man who trusted me. He's gone. That doesn't make the work less real."`,
        subtext: "Not a lie. Not the truth. Enough to walk the wire.",
        nextSceneId: "nik_6_1",
        statDeltas: { trust: 10, suspicion: -5, comfort: 5 },
        setsFlags: ["partial_truth_told", "player_careful"],
        endingSignal: "long_game",
      },
      {
        id: "nik_5_3_deflect_bold",
        text: `"Someone who knows that Tobias Croft is dead and still booked dinner. What does that make you?"`,
        subtext: "Turn it. Make him the subject.",
        nextSceneId: "nik_6_1",
        statDeltas: { attraction: 14, trust: 8, suspicion: 3 },
        setsFlags: ["player_challenges_early", "player_bold"],
        endingSignal: "power_couple",
      },
      {
        id: "nik_5_3_lie",
        text: `"Croft's estate handles referrals posthumously. It's documented. Would you like the contact number?"`,
        subtext: "Full cover. Clean lie. The taste of it is ash.",
        nextSceneId: "nik_6_1",
        statDeltas: { suspicion: 12, trust: -15, vulnerability: -10, comfort: -8 },
        setsFlags: ["full_lie_told", "player_deep_cover"],
        endingSignal: "wrong_choice",
      },
      {
        id: "nik_5_3_almost_truth",
        text: `You open your mouth. Close it. "I can't answer that question tonight." Quietly. "I'm sorry."`,
        subtext: "Not a lie. The closest to an admission you can get and still walk away.",
        nextSceneId: "nik_6_1",
        statDeltas: { trust: 20, vulnerability: 18, attraction: 12 },
        setsFlags: ["almost_told_truth", "intimacy_seed", "player_goes_rogue"],
        endingSignal: "commitment",
        gate: { minTrust: 35 },
      },
    ],
  },
};

const chapter5: Chapter = {
  id: "nik_ch5",
  number: 5,
  title: "The Dinner",
  synopsis: "The first real evening. The last easy one. By the end of it, he's found the crack in her cover — and done something unexpected with it.",
  firstSceneId: "nik_5_1",
};

export { chapter5Scenes, chapter5 };
