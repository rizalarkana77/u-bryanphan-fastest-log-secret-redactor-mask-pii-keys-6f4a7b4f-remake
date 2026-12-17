# Fastest Log Secret Redactor: Mask PII & Keys

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/rizalarkana77/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f-remake/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/rizalarkana77/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f-remake/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

Entry for the [make.fun](https://make.fun) bounty
["Fastest Log Secret Redactor: Mask PII & Keys"](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f).

`main.ts` (Node.js 22, standard library only) reads the log from
`/input/<id>.in`, writes the sanitized log to `/output/<id>.out`, and leaves
every non-sensitive byte untouched. It replaces, in the brief's exact order:

1. API tokens `/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g` with `[KEY]`
2. Email addresses `/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g` with `[EMAIL]`
3. Card sequences `/\b(?:\d{4}[- ]?){3}\d{4}\b/g` with `[CARD]`

The trick for speed: the file is read through a latin1 view, where every
byte is exactly one character. All three patterns name only ASCII
characters and JavaScript's `\b`/`\d` without the `u` flag are ASCII-only,
so the latin1 string matches exactly the same spans as the decoded UTF-8
text — while non-ASCII bytes pass through untouched and no UTF-8
decode/encode round-trip is paid for. Each pass runs on the previous
pass's output, so `[KEY]`/`[EMAIL]` markers are visible to later passes
exactly as the rules require.

Sample: `user=alice@example.com token=sk_live_0123456789abcdef card=4532-1111-2222-3333 ok=200`
becomes `user=[EMAIL] token=[KEY] card=[CARD] ok=200`.
