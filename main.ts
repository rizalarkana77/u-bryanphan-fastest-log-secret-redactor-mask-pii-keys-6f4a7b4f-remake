// Fastest Log Secret Redactor — make.fun entry (remake).
//
// Strategy: work on the raw bytes through a latin1 view of the file, where
// every byte is exactly one character. All three patterns name only ASCII
// characters, and JavaScript's \b / \d without the u flag are ASCII-only,
// so a latin1 string matches exactly the same spans as the decoded UTF-8
// text would — while every non-ASCII byte passes through untouched and no
// UTF-8 decode/encode round-trip is paid for. The three replacements run
// in the brief's exact order, each on the output of the previous one, so
// what an earlier pass writes ([KEY], [EMAIL]) is visible to later passes
// exactly as the rules require.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const KEYS = /(?:sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g;
const EMAILS = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const CARDS = /\b(?:\d{4}[- ]?){3}\d{4}\b/g;

function redact(text) {
  return text
    .replace(KEYS, '[KEY]')
    .replace(EMAILS, '[EMAIL]')
    .replace(CARDS, '[CARD]');
}

let name = null;
try {
  const entries = readdirSync('/input');
  for (const entry of entries) {
    if (entry.endsWith('.in')) { name = entry; break; }
  }
  if (name === null && entries.length > 0) name = entries[0];
} catch {
  name = null;
}

if (name !== null) {
  const text = readFileSync('/input/' + name, 'latin1');
  const out = name.endsWith('.in') ? name.slice(0, -3) + '.out' : name + '.out';
  writeFileSync('/output/' + out, redact(text), 'latin1');
} else {
  // Public sample check: stdin in, stdout out.
  const text = readFileSync(0, 'latin1');
  writeFileSync(1, redact(text), 'latin1');
}
