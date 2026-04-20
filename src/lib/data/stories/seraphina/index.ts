import type { CharacterStory } from "@/types/story";

// ─── Seraphina Voss — FMC: The Fallen Idol ───────────────────────────────────
// Former concert pianist turned underground art dealer.
// Trope: Redemption Arc / Morally Grey Love Interest
// Tone: slow_literary with gothic undertones

const seraphinaStory: CharacterStory = {
  characterId: "seraphina",
  defaultTropeId: "redemption_arc",
  defaultWorldId: "dark_thriller",
  defaultTone: "slow_literary",
  chapters: [
    {
      id: "ser_ch1",
      number: 1,
      title: "The Recital",
      synopsis:
        "A private concert for a collector you've been watching for months. She plays like she's confessing. You're there to listen for something else entirely.",
      firstSceneId: "ser_1_1",
    },
  ],
  scenes: {
    ser_1_1: {
      id: "ser_1_1",
      chapterId: "ser_ch1",
      type: "intro",
      title: "The Last Sonata",
      narrative: `You've read the file three times. Seraphina Voss, thirty-one. Wunderkind at seventeen. Scandal at twenty-four — a stolen Klimt, a silenced lawsuit, a career that didn't so much end as vanish mid-note. The press said she retired. The file says otherwise.

The salon is small by design — sixty chairs, candlelit, the kind of intimacy that costs. She's already at the Steinway when you arrive, back to the room, adjusting something on the music stand that doesn't need adjusting. Stalling. Or composing herself.

Then she plays.

It's Schubert, but it isn't — there's something underneath it, running through the changes like a fault line, something she's done to it that turns the beautiful into the unbearable. You've heard recordings. They didn't do this.

Halfway through the second movement, she turns her head just slightly and you understand: she knows someone's watching who shouldn't be.

The music doesn't change. Neither does she.

But she knows.`,
      characterBeat: `When the last note fades, she sits with her hands still on the keys for three full seconds. Then she rises, and her eyes find yours across the room before they find anyone else's.`,
      pulseHint:
        "Seraphina is composed but hyperaware. She's been watched before — by better people than this. She is deciding, very quickly, what you are.",
      atmosphere: {
        location: "Private salon, undisclosed location, Vienna",
        timeOfDay: "night",
        mood: "electric",
      },
      allowFreeform: false,
      choices: [
        {
          id: "ser_1_1_hold",
          text: "Hold her gaze. Don't explain yourself.",
          subtext: "Let her read what she wants into it.",
          nextSceneId: "ser_1_2",
          statDeltas: { trust: 4, attraction: 7, suspicion: 3 },
          setsFlags: ["approach_hold"],
        },
        {
          id: "ser_1_1_applaud",
          text: "Lead the applause.",
          subtext: "The most natural thing in the world.",
          nextSceneId: "ser_1_2",
          statDeltas: { trust: 6, attraction: 4, suspicion: 1 },
          setsFlags: ["approach_applaud"],
        },
        {
          id: "ser_1_1_look_away",
          text: "Look down at your programme.",
          subtext: "You weren't staring. You were reading.",
          nextSceneId: "ser_1_2",
          statDeltas: { trust: 8, attraction: 3, suspicion: -2 },
          setsFlags: ["approach_deflect"],
        },
      ],
    },

    ser_1_2: {
      id: "ser_1_2",
      chapterId: "ser_ch1",
      type: "dialogue",
      title: "After the Room Clears",
      narrative: `The other guests cluster at the champagne table, doing what guests do. She stands alone near the piano, speaking to no one, which is different from being alone — she's chosen this. The distance is hers.

You cross it.

She watches you approach the way you'd watch a chess piece move: working out what it means, not whether to be afraid. She's either not afraid of anything or very good at this.

You suspect both.`,
      characterBeat: `"You weren't here for the Schubert." She says it quietly, and it isn't a question, and her voice has the same quality as her playing — controlled, but with something uncontrolled living inside it.`,
      pulseHint:
        "Direct, slightly adversarial. She's testing the player's honesty. She can tell they're not a collector. What she can't tell is whether that's dangerous.",
      atmosphere: {
        location: "Salon, post-performance",
        timeOfDay: "night",
        mood: "tense",
      },
      allowFreeform: true,
      choices: [
        {
          id: "ser_1_2_honest",
          text: '"No. I was here for you."',
          subtext: "The honest answer, stripped bare.",
          nextSceneId: "ser_1_3",
          statDeltas: { trust: 10, attraction: 6, vulnerability: 4, suspicion: 2 },
          setsFlags: ["player_honest_early"],
        },
        {
          id: "ser_1_2_deflect",
          text: '"The programme said Schumann. Someone updated it at the last minute."',
          subtext: "Deflect with facts.",
          nextSceneId: "ser_1_3",
          statDeltas: { trust: 5, attraction: 4, suspicion: -1 },
          setsFlags: ["player_deflects_early"],
        },
        {
          id: "ser_1_2_match",
          text: '"The Schubert was remarkable. That doesn\'t mean it was all I was there for."',
          subtext: "Both things can be true.",
          nextSceneId: "ser_1_3",
          statDeltas: { trust: 7, attraction: 8, comfort: 3 },
          setsFlags: ["player_matches_tone"],
        },
      ],
    },

    ser_1_3: {
      id: "ser_1_3",
      chapterId: "ser_ch1",
      type: "dialogue",
      title: "The Proposition",
      narrative: `She studies you for a moment that goes on two beats too long. Around you, the room thins. A caterer collects flutes. The piano sits between you like a question.

Then she reaches into the small bag at her side and removes a card. No name. Just an address in the 1st district and a time: Saturday, 11pm.

She sets it on the edge of the piano bench rather than handing it to you.

"If you're looking for the thing I think you're looking for," she says, "bring cash and no agenda." A pause. "If you're something else — don't come."`,
      characterBeat: `She walks away before you can answer. But at the door, she pauses with her back to you: "You have a careful face. Most people think that's a compliment. I can't decide if I find it interesting or exhausting."`,
      pulseHint:
        "Seraphina is extending the thread — but it's a test. She wants to see if the player takes the card or leaves it.",
      atmosphere: {
        location: "Salon, nearly empty",
        timeOfDay: "night",
        mood: "quiet",
      },
      allowFreeform: false,
      choices: [
        {
          id: "ser_1_3_take",
          text: "Take the card.",
          subtext: "Saturday.",
          nextSceneId: "ser_1_4",
          statDeltas: { trust: 5, attraction: 6 },
          setsFlags: ["took_the_card"],
          endingSignal: "commitment",
        },
        {
          id: "ser_1_3_leave",
          text: "Leave it. Walk away without it.",
          subtext: "You'll find another way.",
          nextSceneId: "ser_1_4",
          statDeltas: { trust: 8, suspicion: -3, attraction: 3 },
          setsFlags: ["refused_the_card"],
        },
      ],
    },

    ser_1_4: {
      id: "ser_1_4",
      chapterId: "ser_ch1",
      type: "action",
      title: "The Ride Home",
      narrative: `The night has that particular Viennese quality — cold, beautiful, slightly hostile. You pull your coat and think about the music.

She altered the Schubert. Changed its harmonic language in the second movement — introduced dissonances that weren't on any recording you've heard. Not errors. Choices.

She played music that told you she was hiding something, in front of sixty people who had no idea that's what they were hearing.

That's either very stupid or very brave. Your experience says brave people are rarer and more dangerous.

Your phone buzzes. Your handler: *Status?*

You type: *Contact made.*

You don't mention the card. You don't mention what she said about your face.

Some things you need to think about first.`,
      characterBeat: `Later — much later — you'll understand that the thing that got you wasn't the offer, or the address, or even the music. It was the word *exhausting*. The way she said it like she'd decided something about you she hadn't intended to.`,
      pulseHint:
        "Chapter close. Contemplative. The pull is intellectual first, but something else is underneath it.",
      atmosphere: {
        location: "Vienna — night streets",
        timeOfDay: "night",
        mood: "quiet",
      },
      allowFreeform: false,
      choices: [
        {
          id: "ser_1_4_continue",
          text: "Saturday comes.",
          subtext: "Chapter 2 →",
          nextSceneId: "ser_2_1",
          statDeltas: {},
        },
      ],
    },

    // End-of-content placeholder
    ser_2_1: {
      id: "ser_2_1",
      chapterId: "ser_ch2",
      type: "intro",
      title: "Chapter 2 — Coming Soon",
      narrative: `Saturday. The address in the 1st district. What she's selling — and what it will cost you — are both more complicated than either of you planned.

Seraphina's story is in progress. Chapter 2 arrives soon.`,
      characterBeat: `"You came." Two words. She says them like they surprised her.`,
      pulseHint:
        "End-of-content holding beat. Keep Seraphina's voice present and minimal.",
      atmosphere: {
        location: "1st district, Vienna — night",
        timeOfDay: "night",
        mood: "electric",
      },
      allowFreeform: false,
      choices: [],
    },
  },
  startSceneId: "ser_1_1",
};

export { seraphinaStory };
