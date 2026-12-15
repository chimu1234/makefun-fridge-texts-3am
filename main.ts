// The fridge texts its owner at 3am: one short line, written once.
//
// Three jobs, in order: hold the line against the competition gate
// and the little scene that makes it funny, write it byte-for-byte
// to the output directory, then read it back and compare bytes so a
// silent short write can never pass as the entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "3am update: you hid the cheesecake behind the kale at 11. Kale just resigned.";

// Official kit gate: /output/entry.txt is UTF-8 text of 1 to 160
// characters, not only white space. This entry holds itself tighter:
// one line of printable ASCII with no padding, so the byte count and
// the character count are the same number and nothing can drift.
const GATE_MIN = 1;
const GATE_MAX = 160;

// The scene in story order: the 3am text-message frame, the hiding
// place, the hour it happened, and the second party walking out.
// Remove any one and the joke collapses into a food complaint.
const SCENE_BEATS = [
  "3am update:",
  "hid the cheesecake behind the kale",
  "at 11.",
  "Kale just resigned.",
];

// Saturated premises for this brief, banned outright: the door left
// open, the expired-milk complaint on its own, the hungry-owner
// stare, the ice-maker-as-snitch scene a previous fridge winner
// already owns, and any seductive-appliance meme wording.
const BANNED_PHRASES = [
  "left me open",
  "close my door",
  "expired milk",
  "milk went bad",
  "staring into me",
  "ice maker",
  "snitch",
  "sexy",
  "come back to bed",
];

function reject(reason: string): never {
  throw new Error(`fridge text rejected: ${reason}`);
}

function checkGate(text: string): void {
  if (text.length < GATE_MIN || text.length > GATE_MAX) {
    reject(`length ${text.length} outside ${GATE_MIN}-${GATE_MAX}`);
  }
  if (!/^[\x20-\x7e]+$/.test(text)) {
    reject("not one line of printable ASCII");
  }
  if (text !== text.trim() || text.includes("  ")) {
    reject("padding or doubled space crept in");
  }
}

function checkScene(text: string): void {
  let cursor = 0;
  for (const beat of SCENE_BEATS) {
    const found = text.indexOf(beat, cursor);
    if (found === -1) {
      reject(`scene beat missing or out of order: ${beat}`);
    }
    cursor = found + beat.length;
  }
  const lowered = text.toLowerCase();
  for (const phrase of BANNED_PHRASES) {
    if (lowered.includes(phrase)) {
      reject(`saturated phrase present: ${phrase}`);
    }
  }
  // Tightness guards: two sentences only, the closing hit is three
  // words, and the hiding keeps its clock time, so the line stays a
  // text message rather than swelling into an explanation.
  if (text.split(". ").length !== 2) {
    reject("the text must stay at two sentences");
  }
  const closing = text.slice(text.indexOf(". ") + 2);
  if (closing.split(" ").length !== 3) {
    reject(`closing hit is not three words: ${closing}`);
  }
  if (!/behind the kale at \d{1,2}\./.test(text)) {
    reject("the hiding lost its hour");
  }
  // The second party must act, not complain: a resignation verb in
  // the closing hit is what turns the fridge's report into a scene
  // with another character in it, so it is guarded separately.
  if (!/\b(resigned|quit|walked out)\.$/.test(text)) {
    reject("the kale must resign, not merely object");
  }
}

function nowhereToWrite(error: unknown): boolean {
  const code = (error as NodeJS.ErrnoException)?.code;
  // A read-only mount answers EROFS or EACCES; a read-only
  // pseudo-filesystem may answer a mkdir with ENOENT or ENOTDIR.
  // All four mean the same thing here: validated, nowhere to write.
  return (
    code === "EACCES" ||
    code === "EPERM" ||
    code === "EROFS" ||
    code === "ENOENT" ||
    code === "ENOTDIR"
  );
}

function deliver(text: string): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const path = join(dir, "entry.txt");
  const bytes = Buffer.from(text, "utf8");
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(path, bytes);
  } catch (error) {
    if (nowhereToWrite(error)) {
      console.error(
        `note: ${dir} is read-only; the text validated but was not written`,
      );
      return;
    }
    throw error;
  }
  if (!readFileSync(path).equals(bytes)) {
    reject("bytes on disk differ from the intended text");
  }
  console.log(`wrote ${bytes.length} bytes to ${path}`);
}

checkGate(TEXT);
checkScene(TEXT);
console.log(`entry (${TEXT.length} chars): ${TEXT}`);
deliver(TEXT);
