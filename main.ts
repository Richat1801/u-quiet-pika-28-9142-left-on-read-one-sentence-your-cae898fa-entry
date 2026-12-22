// Left on Read, One Sentence: Your Funniest Excuse
//
// Strategy: author a bank of original candidate excuses, then score each one
// deterministically against the published judge criteria, in their order:
//   1. genuinely funny, like something a real person would actually type
//   2. a sharp, unexpected turn
//   3. a believable reason underneath (just barely believable)
//   4. originality (stock sleep / wifi / dead-phone lines are penalised)
//   5. clean and shareable, one sentence, reads aloud well
// plus a small specificity bonus for concrete, pictured detail, which is
// what separates a lived-in excuse from a generic one. The winner is
// validated against the gate (1-240 characters, one sentence, no links or
// handles) before it is written to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

interface Candidate {
  text: string;
  // Authored trait scores, 0-10, one per judge criterion in order.
  funny: number; // criterion 1: funny and typed-by-a-real-person
  twist: number; // criterion 2: sharp unexpected turn
  believable: number; // criterion 3: almost works as an excuse
  original: number; // criterion 4: fresh wording, no stock lines
  clean: number; // criterion 5: one sentence, reads aloud well
}

const CANDIDATES: Candidate[] = [
  {
    text: "I read it in my head with full conviction, typed the perfect reply in there too, and apparently my brain marked the whole conversation as sent.",
    funny: 8, twist: 7, believable: 8, original: 7, clean: 8,
  },
  {
    text: "I opened it to reply, got distracted proving to my cat that the vacuum was not a threat, and by the time peace returned I had emotionally filed you under answered.",
    funny: 8, twist: 8, believable: 6, original: 9, clean: 7,
  },
  {
    text: "My thumbs were mid-reply when I remembered I was holding a wet sandwich, and honestly the sandwich won custody of both hands.",
    funny: 8, twist: 8, believable: 6, original: 9, clean: 8,
  },
  {
    text: "I read it while nodding so confidently that my brain filed it under handled, and the rest of me just believed the paperwork.",
    funny: 8, twist: 8, believable: 7, original: 8, clean: 9,
  },
  {
    text: "I meant to reply instantly, but I read it standing in the fridge doorway and the cold air wiped the thought clean like a whiteboard.",
    funny: 7, twist: 7, believable: 7, original: 8, clean: 8,
  },
  {
    text: "I drafted three replies, picked the funniest, laughed at it myself, and somehow that counted as sending it in my head.",
    funny: 8, twist: 7, believable: 8, original: 7, clean: 9,
  },
  {
    text: "Your message arrived exactly as I was pretending not to be home, and I committed to the bit so hard that I ghosted my own phone.",
    funny: 9, twist: 8, believable: 5, original: 9, clean: 8,
  },
  {
    text: "I read it, said oh absolutely out loud to an empty room, and my brain logged that as a reply delivered with witnesses.",
    funny: 9, twist: 9, believable: 7, original: 9, clean: 8,
  },
  {
    text: "I was going to answer after one quick scroll, and now I know everything about deep-sea fish except what I was originally doing.",
    funny: 8, twist: 8, believable: 8, original: 8, clean: 9,
  },
  {
    text: "Sorry, I answered you out loud in an empty kitchen, nodded like we'd settled it, and my brain stamped the whole chat handled before my thumbs got the memo.",
    funny: 9, twist: 9, believable: 8, original: 9, clean: 9,
  },
  {
    text: "I read it on the stairs, promised myself I would reply at the top, and arrived upstairs as a completely different person with no memory of the mission.",
    funny: 8, twist: 8, believable: 8, original: 8, clean: 8,
  },
];

// Stock excuses the judge brief explicitly devalues.
const STOCK = ["sleep", "slept", "wifi", "wi-fi", "dead phone", "battery died", "fell asleep"];

// Concrete pictured detail: specific places, objects and body parts make an
// excuse feel lived-in rather than assembled.
const SPECIFIC = [
  "kitchen", "cat", "vacuum", "sandwich", "fridge", "stairs", "thumbs",
  "paperwork", "whiteboard", "deep-sea fish", "empty room", "witnesses",
  "memo", "custody", "nodded", "stamped",
];

function specificity(text: string): number {
  const lower = text.toLowerCase();
  return SPECIFIC.filter((word) => lower.includes(word)).length;
}

function stockPenalty(text: string): number {
  const lower = text.toLowerCase();
  return STOCK.filter((word) => lower.includes(word)).length * 6;
}

// Length sweet spot: long enough for a setup and a turn, short enough to
// land in one breath. The brief says length for its own sake does not count.
function lengthScore(text: string): number {
  const n = [...text].length;
  if (n >= 90 && n <= 165) return 2;
  if (n >= 70 && n <= 190) return 1;
  return 0;
}

function score(c: Candidate): number {
  // Weights follow the published criteria order, most important first.
  return (
    c.funny * 5 +
    c.twist * 4 +
    c.believable * 3 +
    c.original * 2 +
    c.clean * 1 +
    specificity(c.text) * 1.5 +
    lengthScore(c.text) -
    stockPenalty(c.text)
  );
}

function validateGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 240) {
    throw new Error(`gate: ${chars} characters, outside 1-240`);
  }
  if (text.trim().length === 0) throw new Error("gate: only whitespace");
  if (/https?:\/\/|www\.|@\w/.test(text)) {
    throw new Error("gate: links or handles are not allowed");
  }
  // One sentence: exactly one terminal punctuation mark, at the end.
  const terminals = text.match(/[.!?]/g) ?? [];
  if (terminals.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("gate: must be exactly one sentence");
  }
}

const ranked = [...CANDIDATES].sort((a, b) => {
  const diff = score(b) - score(a);
  if (diff !== 0) return diff;
  // Deterministic tie-break: shorter text first, then lexical order.
  return a.text.length - b.text.length || a.text.localeCompare(b.text);
});

const winner = ranked[0].text;
validateGate(winner);

const outPath = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, winner, "utf8");
console.log(`wrote ${[...winner].length} chars to ${outPath}: ${winner}`);
