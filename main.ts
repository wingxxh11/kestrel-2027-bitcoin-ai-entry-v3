// One Line for 2027: Bitcoin and AI
// Bounty: u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0
//
// Final-heat revision lane (2026-12-12). The counted incumbent K-A
// ("agents run the mine") sits at R2 196/3,919 @630,304, inside the
// 500-seat final-heat cut but 186 places from paid-10. Honest re-cap
// of K-A: [3,3,2,3,3]. Its first weak criterion is C3: a coinbase
// tag settles "pool X found a block" but not "an AI agent operated
// pool X", and a one-block threshold is trivially satisfiable.
//
// This entry changes mechanism family to timelock inheritance:
// agents persist beyond their owners, and Bitcoin's bearer property
// plus timelocks let value pass to a non-person without probate.
// The settling records carry their attribution: the timelock script
// terms and a payout transaction to the agent's published key.
//
// Gate (CAP-23 recalibrated): clause (a) mechanism-family change +
// crowding evidence (437-title census and R2 neighbors 191-201 show
// no inheritance family). CAP-44 blind two-way duel vs K-A decides
// the ship; see the lane gate sheet for raw duel files.
//
// Gate: /output/entry.txt UTF-8, 1-200 chars, not whitespace-only.

import { writeFileSync } from "node:fs";

const line: string =
  "45% by Dec 2027: a Bitcoin timelock will pay an inheritance to an AI agent's published key after its owner's year of silence — agents inherit by code, not by probate.";

const anchors: string[] = [
  "45%",
  "Dec 2027",
  "Bitcoin timelock",
  "published key",
  "year of silence",
  "inherit by code, not by probate",
];

function checkSurface(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry length ${text.length} outside 1..200`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is whitespace-only");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be one line");
  }
  for (const a of anchors) {
    if (!text.includes(a)) {
      throw new Error(`missing anchor: ${a}`);
    }
  }
}

checkSurface(line);
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`wrote ${line.length} chars to /output/entry.txt`);
