import type { CharacterStory, Scene, Choice, RouteState, StatDelta } from "@/types/story";
import { ENDINGS } from "@/lib/data/endings";

const DEFAULT_STATS: RouteState["stats"] = {
  trust: 30,
  attraction: 20,
  comfort: 25,
  suspicion: 15,
  jealousy: 0,
  vulnerability: 10,
};

function clamp(value: number): number {
  return Math.max(0, Math.min(100, value));
}

export class StoryEngine {
  private story: CharacterStory;
  private state: RouteState;

  constructor(story: CharacterStory, savedState?: Partial<RouteState>) {
    this.story = story;

    this.state = {
      characterId: story.characterId,
      currentSceneId: story.startSceneId,
      stats: { ...DEFAULT_STATS },
      flags: new Set<string>(),
      endingSignalCounts: {},
      choiceHistory: [],
      sceneHistory: [story.startSceneId],
      unlockedEndings: [],
      ...savedState,
      // Re-hydrate Set if it came in as an array (from JSON serialization)
      flags:
        savedState?.flags instanceof Set
          ? savedState.flags
          : new Set<string>(savedState?.flags as Iterable<string> | undefined),
      stats: {
        ...DEFAULT_STATS,
        ...(savedState?.stats ?? {}),
      },
    };
  }

  getCurrentScene(): Scene {
    const scene = this.story.scenes[this.state.currentSceneId];
    if (!scene) {
      throw new Error(
        `Scene "${this.state.currentSceneId}" not found in story "${this.story.characterId}"`
      );
    }
    return scene;
  }

  getAvailableChoices(): Choice[] {
    const scene = this.getCurrentScene();
    const stats = this.state.stats;
    const flags = this.state.flags;

    return scene.choices.filter((choice) => {
      const gate = choice.gate;
      if (!gate) return true;

      // Secret choices: only shown when isSecret is explicitly true AND all gate conditions met
      if (gate.isSecret === true) {
        // isSecret must be true, and all other conditions must also pass
        // (we fall through to the stat/flag checks below)
      }

      if (gate.minTrust !== undefined && stats.trust < gate.minTrust) return false;
      if (gate.maxTrust !== undefined && stats.trust > gate.maxTrust) return false;
      if (gate.minAttraction !== undefined && stats.attraction < gate.minAttraction) return false;
      if (gate.minVulnerability !== undefined && stats.vulnerability < gate.minVulnerability)
        return false;
      if (gate.maxSuspicion !== undefined && stats.suspicion > gate.maxSuspicion) return false;
      if (gate.requiredFlag && !flags.has(gate.requiredFlag)) return false;
      if (gate.forbiddenFlag && flags.has(gate.forbiddenFlag)) return false;

      return true;
    });
  }

  makeChoice(choiceId: string): {
    nextScene: Scene;
    statChanges: StatDelta;
    newFlags: string[];
    endingSignal?: string;
  } {
    const availableChoices = this.getAvailableChoices();
    const choice = availableChoices.find((c) => c.id === choiceId);

    if (!choice) {
      throw new Error(`Choice "${choiceId}" is not available in scene "${this.state.currentSceneId}"`);
    }

    // Apply stat deltas (clamped 0–100)
    const statChanges: StatDelta = choice.statDeltas ?? {};
    if (choice.statDeltas) {
      const deltas = choice.statDeltas;
      if (deltas.trust !== undefined)
        this.state.stats.trust = clamp(this.state.stats.trust + deltas.trust);
      if (deltas.attraction !== undefined)
        this.state.stats.attraction = clamp(this.state.stats.attraction + deltas.attraction);
      if (deltas.comfort !== undefined)
        this.state.stats.comfort = clamp(this.state.stats.comfort + deltas.comfort);
      if (deltas.suspicion !== undefined)
        this.state.stats.suspicion = clamp(this.state.stats.suspicion + deltas.suspicion);
      if (deltas.jealousy !== undefined)
        this.state.stats.jealousy = clamp(this.state.stats.jealousy + deltas.jealousy);
      if (deltas.vulnerability !== undefined)
        this.state.stats.vulnerability = clamp(this.state.stats.vulnerability + deltas.vulnerability);
    }

    // Set flags
    const newFlags: string[] = choice.setsFlags ?? [];
    for (const flag of newFlags) {
      this.state.flags.add(flag);
    }

    // Record in history
    this.state.choiceHistory.push(choiceId);

    // Increment ending signal count
    if (choice.endingSignal) {
      const signal = choice.endingSignal;
      this.state.endingSignalCounts[signal] =
        (this.state.endingSignalCounts[signal] ?? 0) + 1;
    }

    // Advance scene
    this.state.currentSceneId = choice.nextSceneId;
    this.state.sceneHistory.push(choice.nextSceneId);

    // Check for newly unlocked endings
    const justUnlocked = this.checkEndingUnlock();
    if (justUnlocked && !this.state.unlockedEndings.includes(justUnlocked)) {
      this.state.unlockedEndings.push(justUnlocked);
    }

    const nextScene = this.story.scenes[choice.nextSceneId];
    if (!nextScene) {
      throw new Error(`Next scene "${choice.nextSceneId}" not found`);
    }

    return {
      nextScene,
      statChanges,
      newFlags,
      endingSignal: choice.endingSignal,
    };
  }

  checkEndingUnlock(): string | null {
    for (const [signal, count] of Object.entries(this.state.endingSignalCounts)) {
      // Find the ending definition that matches this signal id
      const ending = ENDINGS.find((e) => e.id === signal);
      if (!ending) continue;

      const threshold = ending.isSecret ? 5 : 3;
      if (count >= threshold && !this.state.unlockedEndings.includes(signal)) {
        return signal;
      }
    }
    return null;
  }

  getRelationshipPhase(): "walls_up" | "cracking" | "vulnerable" {
    const trust = this.state.stats.trust;
    if (trust < 40) return "walls_up";
    if (trust < 70) return "cracking";
    return "vulnerable";
  }

  serializeState(): RouteState {
    return {
      ...this.state,
      // Convert Set to a plain object that survives JSON round-trips
      // Callers that need to send over the wire should use JSON.stringify which
      // will lose the Set prototype; we re-hydrate in the constructor.
      flags: this.state.flags,
    };
  }

  static deserialize(story: CharacterStory, state: RouteState): StoryEngine {
    return new StoryEngine(story, state);
  }
}
