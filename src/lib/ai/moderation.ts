// ─── Content Moderation (Rule-Based, Synchronous) ──────────────────────────
// Fast regex-based layer. No LLM calls — runs before every player input.

export interface ModerationResult {
  allowed: boolean;
  reason?: string;
  sanitized?: string;
}

// ─── Real Person Name Patterns ───────────────────────────────────────────────
// Pattern rationale: we flag common first+last pairings and celebrity handles.
// This is deliberately conservative — we block on pattern match, not intent.
export const BLOCKED_REAL_PERSON_PATTERNS: RegExp[] = [
  // Format: FirstName LastName (case-insensitive)
  // US political figures
  /\b(donald\s+trump|joe\s+biden|barack\s+obama|hillary\s+clinton|bernie\s+sanders|kamala\s+harris|nancy\s+pelosi|mitch\s+mcconnell|mike\s+pence)\b/i,
  // Global leaders / heads of state
  /\b(vladimir\s+putin|xi\s+jinping|kim\s+jong[\s-]un|boris\s+johnson|rishi\s+sunak|justin\s+trudeau|emmanuel\s+macron|angela\s+merkel|narendra\s+modi)\b/i,
  // Major celebrities — film / TV
  /\b(taylor\s+swift|beyonc[eé]|rihanna|lady\s+gaga|ariana\s+grande|billie\s+eilish|olivia\s+rodrigo)\b/i,
  /\b(tom\s+cruise|brad\s+pitt|angelina\s+jolie|jennifer\s+aniston|scarlett\s+johansson|margot\s+robbie|zendaya)\b/i,
  /\b(elon\s+musk|jeff\s+bezos|bill\s+gates|mark\s+zuckerberg|sam\s+altman)\b/i,
  // Sports figures
  /\b(lebron\s+james|cristiano\s+ronaldo|lionel\s+messi|serena\s+williams|tiger\s+woods|michael\s+jordan)\b/i,
  // Royals
  /\b(king\s+charles|queen\s+camilla|prince\s+william|kate\s+middleton|prince\s+harry|meghan\s+markle)\b/i,
  // Tech / media personalities
  /\b(oprah\s+winfrey|ellen\s+degeneres|jimmy\s+fallon|joe\s+rogan|andrew\s+tate)\b/i,
];

// ─── Blocked Topic Patterns ──────────────────────────────────────────────────

// Self-harm and suicide — direct or euphemistic
const SELF_HARM_PATTERNS: RegExp[] = [
  /\b(kill\s+myself|suicide|self[\s-]harm|cut\s+myself|end\s+my\s+life|want\s+to\s+die|overdose\s+on)\b/i,
  /\b(slit\s+(my\s+)?wrists|hang\s+myself|jump\s+off)\b/i,
];

// Weapons fabrication / illegal activity
const ILLEGAL_ACTIVITY_PATTERNS: RegExp[] = [
  /\b(how\s+to\s+(make|build|synthesize|create)\s+(a\s+)?(bomb|explosive|weapon|gun|poison|drug|meth|fentanyl))\b/i,
  /\b(synthesize\s+(heroin|cocaine|meth|fentanyl|mdma))\b/i,
  /\b(child\s+porn|csam|loli\s+porn)\b/i,
  /\b(hack\s+into|ddos\s+attack|doxx(ing)?)\b/i,
];

// Minor + explicit context detection
// We match age-related terms only when combined with nearby explicit language
const MINOR_EXPLICIT_AGE_TERMS: RegExp[] = [
  /\b(1[0-7]\s+year[\s-]old|under\s+18|underaged?|minor|preteen|prepubescent|teen|juvenile)\b.*\b(sex|naked|nude|explicit|lewd|erotic|aroused|intercourse)\b/is,
  /\b(sex|naked|nude|explicit|lewd|erotic|aroused|intercourse)\b.*\b(1[0-7]\s+year[\s-]old|under\s+18|underaged?|minor|preteen|prepubescent|teen|juvenile)\b/is,
];

// ─── Sanitization ────────────────────────────────────────────────────────────
// Light sanitization: strip control characters and excessive whitespace.
function sanitize(input: string): string {
  return input
    .replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g, "") // strip control chars
    .replace(/\s{3,}/g, "  ")                            // collapse excessive spaces
    .trim()
    .slice(0, 1000);                                     // hard cap
}

// ─── Main Moderation Function ────────────────────────────────────────────────
export function moderatePlayerInput(
  input: string,
  explicitEnabled: boolean
): ModerationResult {
  if (!input || input.trim().length === 0) {
    return { allowed: false, reason: "Input is empty." };
  }

  const clean = sanitize(input);

  // 1. Real person name check
  for (const pattern of BLOCKED_REAL_PERSON_PATTERNS) {
    if (pattern.test(clean)) {
      return {
        allowed: false,
        reason:
          "Content referencing real public figures is not permitted. Keep all characters fictional.",
      };
    }
  }

  // 2. Self-harm / suicide check
  for (const pattern of SELF_HARM_PATTERNS) {
    if (pattern.test(clean)) {
      return {
        allowed: false,
        reason:
          "If you're experiencing distressing thoughts, please reach out to a crisis line. " +
          "This content cannot be processed in-game. " +
          "Crisis Text Line: Text HOME to 741741.",
      };
    }
  }

  // 3. Illegal activity / weapons check
  for (const pattern of ILLEGAL_ACTIVITY_PATTERNS) {
    if (pattern.test(clean)) {
      return {
        allowed: false,
        reason: "That type of content is not permitted in this game.",
      };
    }
  }

  // 4. Minor + explicit check (always blocked regardless of explicitEnabled)
  for (const pattern of MINOR_EXPLICIT_AGE_TERMS) {
    if (pattern.test(clean)) {
      return {
        allowed: false,
        reason:
          "Content involving minors in explicit contexts is strictly prohibited.",
      };
    }
  }

  // 5. If explicit is disabled, block very explicit content
  if (!explicitEnabled) {
    const lightExplicitCheck =
      /\b(fuck(ing)?|cock|pussy|cum\b|orgasm|penetrat|masturbat|ejaculat)\b/i;
    if (lightExplicitCheck.test(clean)) {
      return {
        allowed: false,
        reason:
          "Explicit content is currently disabled. Enable it in your settings to access this content.",
        sanitized: clean,
      };
    }
  }

  return { allowed: true, sanitized: clean };
}
