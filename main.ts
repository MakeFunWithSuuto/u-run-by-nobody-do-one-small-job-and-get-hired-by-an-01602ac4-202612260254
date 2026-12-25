import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY_TEXT = [
  "COMPANY: Latchkey sells keypad locks for self-check-in cabins.",
  "JOB: Rewrite 3 keypad errors (expired code, wrong code, lock offline) for a midnight arrival. Facts: a spare key is in the porch lockbox, its combination is in the booking, and the host replies at 8am. Plain words, no blame, max 12 words each.",
  "",
  "WORK 1",
  "1. Your code has expired. Please message your host for another.",
  "2. That code didn't work. Check your booking and try again.",
  "3. The lock is offline. Please wait a moment and try again.",
  "",
  "SHIFT LEAD, 58/100",
  "Polite, plain, and your guest sleeps on the porch. The host replies at 8, and you said: message, retry, wait. Get them indoors tonight.",
  "",
  "WORK 2",
  "1. Code expired. Spare key: porch lockbox. Its combination's in your booking.",
  "2. No match. One retry, then spare key: porch lockbox, combination in booking.",
  "3. Lock offline, so don't retry. Spare key: porch lockbox, combination in booking.",
  "",
  "SHIFT LEAD, final: 94/100",
  "Hired. The host can sleep till 8. So can the guest.",
].join("\n");

const outPath = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY_TEXT, "utf8");
