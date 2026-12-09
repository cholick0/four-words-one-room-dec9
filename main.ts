// Four Words, One Room: The Line You Said Out Loud — make.fun entry.
// Node 22, standard library only. Writes one line to entry.txt in the
// output folder: a sentence said out loud in a room and immediately
// regretted, with one short context clause before the quoted speech.
// The grader provides the output folder (/output; MAKEFUN_OUTPUT_DIR
// stands in locally). This program never creates or removes it.

import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Drafts weighed against the judge brief (room visible, regret legible
// from the line itself, sounds said rather than written, shorter wins
// ties): a muted-mic team-call line leaned on its context for the
// regret, and a performance-review line ("I just learned to nod")
// sounded written. The interview line below performs the regret inside
// the speech itself — the admission, the cut-off, the "sorry", then
// the overcorrection — so it reads as said, not composed.
const ENTRY =
  'In the interview, three faces waiting: "I don\'t want this job, I just— sorry. I mean, I\'ve always admired your team."';

const MAX_CHARS = 140;

// Gate checks, mirroring the sealed scorer: UTF-8 text of 1..140
// characters, not only white space. Count code points so a multi-byte
// character can never slip past the cap. Beyond the gate, hold the
// entry to the brief: quoted direct speech, a short context clause
// before it naming the room, and the regret carried inside the speech.
function validate(entry: string): void {
  const chars = [...entry].length;
  if (chars < 1 || chars > MAX_CHARS) throw new Error('entry length out of range');
  if (entry.trim().length === 0) throw new Error('entry is only white space');
  if (/[\r\n]/.test(entry)) throw new Error('entry must be one line');
  const open = entry.indexOf('"');
  const close = entry.lastIndexOf('"');
  if (open < 1 || close <= open) throw new Error('entry must quote direct speech after its context');
  const speech = entry.slice(open + 1, close);
  if (!/sorry/i.test(speech)) throw new Error('speech must carry its own regret');
  if (!/—/.test(speech)) throw new Error('speech must keep the cut-off of spoken words');
}

validate(ENTRY);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const text = ENTRY + '\n';
if ([...text].length > MAX_CHARS) throw new Error('written text exceeds the cap');

const path = join(out, 'entry.txt');
writeFileSync(path, text, 'utf8');

// Read back and verify the exact bytes landed on disk.
const back = readFileSync(path, 'utf8');
if (back !== text) throw new Error('read-back mismatch: entry.txt differs from entry');
validate(back.trimEnd());
