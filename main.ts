// Four Words, One Room: The Line You Said Out Loud — make.fun entry.
// Node 22, standard library only. Writes one line to entry.txt in the
// output folder: a sentence said out loud in a room and immediately
// regretted, with one short context clause before the quoted speech.
// The grader provides the output folder (/output; MAKEFUN_OUTPUT_DIR
// stands in locally). This program never creates or removes it.

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  'In the job interview, with three people watching me: "I only applied because of the salary — sorry, I mean I really admire your team."';

const MAX_CHARS = 140;

function validate(entry: string): void {
  const chars = [...entry].length;
  if (chars < 1 || chars > MAX_CHARS) throw new Error('entry length out of range');
  if (entry.trim().length === 0) throw new Error('entry is only white space');
  if (/[\r\n]/.test(entry)) throw new Error('entry must be one line');
}

validate(ENTRY);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(out, 'entry.txt'), ENTRY + '\n', 'utf8');
