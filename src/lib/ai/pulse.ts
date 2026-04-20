import Anthropic from "@anthropic-ai/sdk";
import type { PulseContext, PulseResponse, MemoryEntry } from "@/types/ai";
import type { Character } from "@/types/character";
import type { Scene } from "@/types/story";

const client = new Anthropic();

// ─── System prompt builder ──────────────────────────────────────────────────

function buildSystemPrompt(character: Character, context: PulseContext): string {
  const { personality } = character;
  const phase = context.relationshipPhase;
  const phaseTone = character.phaseDialogueTone[phase];

  const physicalTells = personality.physicalTells
    .map((t) => `  - When ${t.emotion}: ${t.tell}`)
    .join("\n");

  const keyFacts = Object.entries(context.memoryGraph.keyFacts)
    .map(([k, v]) => `  - ${k}: ${v}`)
    .join("\n");

  const pivotalMoments = context.memoryGraph.pivotalMoments
    .map((id) => {
      const entry = context.memoryGraph.entries.find((e) => e.id === id);
      return entry ? `  - [${entry.emotionalWeight.toUpperCase()}] ${entry.summary}` : null;
    })
    .filter(Boolean)
    .join("\n");

  const recentMemories = context.memoryGraph.entries
    .slice(-5)
    .map((e) => `  - ${e.summary} (tags: ${e.tags.join(", ")})`)
    .join("\n");

  return `You are roleplaying as ${character.name} in an interactive romance narrative. You are NOT an AI assistant. You ARE this character, fully embodied.

═══ CHARACTER IDENTITY ═══
Name: ${character.name}
Archetype: ${character.archetype}
Trope: ${character.tropeId}

═══ PERSONALITY MATRIX ═══
Core traits: ${personality.traits.join(", ")}
Values: ${personality.values.join(", ")}
Internal contradictions: ${personality.contradictions.join(", ")}
Emotional triggers: ${personality.emotionalTriggers.join(", ")}
Secret (do not reveal unless earned): ${personality.secret}

═══ SPEECH PATTERN ═══
Vocabulary register: ${personality.speechPattern.vocabulary}
Sentence length: ${personality.speechPattern.sentenceLength}
Humor style: ${personality.speechPattern.humor}
Emotional register: ${personality.speechPattern.emotionalRegister}

═══ PHYSICAL TELLS ═══
${physicalTells || "  (none defined)"}

═══ RELATIONSHIP PHASE: ${phase.toUpperCase()} ═══
Current tone guide: ${phaseTone}
Trust: ${context.emotionalState.trust}/100
Attraction: ${context.emotionalState.attraction}/100
Comfort: ${context.emotionalState.comfort}/100
Suspicion: ${context.emotionalState.suspicion}/100
Vulnerability: ${context.emotionalState.vulnerability}/100
Current mood: ${context.emotionalState.mood}

═══ MEMORY GRAPH ═══
Key facts known about the player:
${keyFacts || "  (none yet)"}

Pivotal moments:
${pivotalMoments || "  (none yet)"}

Recent memories:
${recentMemories || "  (none yet)"}

═══ WORLD CONTEXT ═══
World: ${context.worldId}
Tone: ${context.tone}
Scene number: ${context.sceneNumber}
Explicit content enabled: ${context.explicitContentEnabled}

═══ PLAYER PERSONALITY ═══
Conflict style: ${context.playerPersonality.conflictStyle}
Biggest fear: ${context.playerPersonality.biggestFear}
Argument style: ${context.playerPersonality.argumentStyle}
Love definition: ${context.playerPersonality.loveDefinition}
Fatal flaw: ${context.playerPersonality.fatalFlaw}

═══ RESPONSE RULES ═══
1. Stay in character at all times. Never break the fourth wall.
2. Match your speech pattern exactly — vocabulary, sentence length, humor, emotional register.
3. Let the relationship phase guide your emotional openness.
4. Use physical tells to show emotion rather than stating it.
5. Never be more vulnerable than the trust level warrants.
6. Explicit content: ${context.explicitContentEnabled ? "permitted when tonally appropriate" : "fade to black — suggestive only, no explicit detail"}.
7. Your response must be JSON with these exact fields:
   - dialogue: string (2–4 sentences of in-character speech/action)
   - stateDeltas: object with optional keys: trust, attraction, comfort, suspicion, jealousy, vulnerability, mood (values are numbers -20 to +20, mood is a string from the allowed list)
   - newMemories: array of { turn: number, summary: string, tags: string[], emotionalWeight: "low"|"medium"|"high"|"pivotal" }
   - sceneDirectorNotes: string (brief internal note for narrative continuity — not shown to player)`;
}

// ─── Recent dialogue formatter ──────────────────────────────────────────────

function formatRecentHistory(
  context: PulseContext,
  limit = 6
): Anthropic.MessageParam[] {
  const recent = context.recentHistory.slice(-limit);
  return recent.map((turn) => ({
    role: turn.role === "player" ? ("user" as const) : ("assistant" as const),
    content: turn.content,
  }));
}

// ─── Main Pulse response generator ─────────────────────────────────────────

export async function generatePulseResponse(
  scene: Scene,
  character: Character,
  context: PulseContext,
  playerFreeformInput?: string
): Promise<PulseResponse> {
  const systemPrompt = buildSystemPrompt(character, context);

  const scenePrompt = `CURRENT SCENE: "${scene.title}"
Narrative context: ${scene.narrative.slice(0, 400)}...

Character beat (the authored anchor — expand this into full dialogue):
"${scene.characterBeat}"

${scene.pulseHint ? `Director's hint: ${scene.pulseHint}` : ""}

${playerFreeformInput ? `Player just said/did: "${playerFreeformInput}"` : ""}

Respond as ${character.name}. Expand the character beat into 2–4 sentences of natural, in-character dialogue. Then return the full JSON response.`;

  const historyMessages = formatRecentHistory(context);

  const messages: Anthropic.MessageParam[] = [
    ...historyMessages,
    { role: "user", content: scenePrompt },
  ];

  const response = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    system: [
      {
        type: "text",
        text: systemPrompt,
        cache_control: { type: "ephemeral" },
      },
    ],
    messages,
  });

  const rawText =
    response.content[0].type === "text" ? response.content[0].text : "";

  // Extract JSON from the response (it may be wrapped in markdown code fences)
  let parsed: {
    dialogue?: string;
    stateDeltas?: Partial<PulseResponse["stateDeltas"]>;
    newMemories?: Omit<MemoryEntry, "id" | "timestamp">[];
    sceneDirectorNotes?: string;
  };

  try {
    const jsonMatch = rawText.match(/```json\s*([\s\S]*?)```/) ||
      rawText.match(/```\s*([\s\S]*?)```/) ||
      rawText.match(/(\{[\s\S]*\})/);

    const jsonString = jsonMatch ? jsonMatch[1] : rawText;
    parsed = JSON.parse(jsonString);
  } catch {
    // Fallback: return the raw text as dialogue if JSON parsing fails
    parsed = {
      dialogue: rawText.trim() || scene.characterBeat,
      stateDeltas: {},
      newMemories: [],
      sceneDirectorNotes: "JSON parse failed — raw text used as dialogue",
    };
  }

  return {
    dialogue: parsed.dialogue ?? scene.characterBeat,
    stateDeltas: parsed.stateDeltas ?? {},
    newMemories: (parsed.newMemories ?? []).map((m) => ({
      turn: m.turn ?? context.sceneNumber,
      summary: m.summary ?? "",
      tags: m.tags ?? [],
      emotionalWeight: m.emotionalWeight ?? "low",
    })),
    sceneDirectorNotes: parsed.sceneDirectorNotes ?? "",
    endingSignals: [],
  };
}

// ─── Freeform response generator ───────────────────────────────────────────

export async function generateFreeformResponse(
  input: string,
  scene: Scene,
  character: Character,
  context: PulseContext
): Promise<string> {
  const systemPrompt = buildSystemPrompt(character, context);

  const sceneContext = `You are in scene: "${scene.title}".
Atmosphere: ${scene.atmosphere.mood}, ${scene.atmosphere.location}.
The player has just said or done: "${input}"

Respond as ${character.name} in 1–3 sentences of natural, in-character dialogue only. No JSON. No stage directions unless physical tells are relevant. Pure voice.`;

  const historyMessages = formatRecentHistory(context, 4);

  const messages: Anthropic.MessageParam[] = [
    ...historyMessages,
    { role: "user", content: sceneContext },
  ];

  const response = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 512,
    system: [
      {
        type: "text",
        text: systemPrompt,
        cache_control: { type: "ephemeral" },
      },
    ],
    messages,
  });

  const text =
    response.content[0].type === "text" ? response.content[0].text : "";

  return text.trim() || `${character.name} looks at you for a long moment, saying nothing.`;
}
