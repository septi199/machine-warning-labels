# Notes — machine-warning-labels

Bounty: ["Machine-Written Warning Labels, One Line Each"](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8) ($2, 10 places, closes 6 Dec 2026 21:00 WIB). Free entry, no fee.

## Entry

> WARNING: This device has learned that 'quick question' is human for a forty-minute conversation you will not remember starting.

One line, original, written as a warning label for humans in the voice of
an AI that has been watching its owner.

## Why this label

The judge weighs wit first, then originality, then punchline strength. The
setup ("this device has learned") sounds like a machine filing a field
report, and the punchline translates the owner's own phrase back at them:
"quick question" is human for a forty-minute conversation — and the kicker,
"you will not remember starting," is the machine's honest complaint about
the people who own it. One sentence, one turn, no fat, and a concrete
observation instead of a generic humans-are-dumb gag.

## Run

`node main.ts` writes the entry deterministically to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(or `/output/entry.txt` when unset), with no trailing newline so the counted
length is exactly the label itself. The program validates the short
single-line warning-label shape before writing.
