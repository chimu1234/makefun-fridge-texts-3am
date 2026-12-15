# Kale Just Resigned: a 77-Character Fridge Text at 3am

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be)
[![rank](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be/chimu1234/makefun-fridge-texts-3am/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be)
[![reward](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be/chimu1234/makefun-fridge-texts-3am/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be)

Entry for [The Fridge Texts at 3AM](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be) on make.fun.

> 3am update: you hid the cheesecake behind the kale at 11. Kale just resigned.

## Facts

| Item | Value |
|---|---|
| Bounty | [The Fridge Texts at 3AM](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be) |
| Entry | The one line quoted above |
| Length | 77 characters, one line, printable ASCII |
| Gate | `entry.txt` is UTF-8 text of 1 to 160 characters, not only white space |
| Mechanism | The owner hid cheesecake behind the health food; the cover itself resigns |
| Candidates considered | 12 across 12 mechanism families (see `candidates.md`) |
| Runtime | Dependency-free Node; no packages, no network |

## The idea

The judge brief rewards, in order, a text message from the fridge
to its owner at 3am, a real laugh, a kitchen the reader recognises,
a fresh angle, and tightness without self-explanation. So the line
is a staff report from inside the fridge: at 11 the owner hid the
cheesecake behind the kale, using the health food as camouflage,
and by 3am the camouflage has had enough. Kale is the second party,
"just resigned" is the three-word final hit, and the fridge stays
dry and oddly observant, exactly the voice the brief describes.
Twelve candidates across twelve mechanism families were scored for
an external actor, a second-party final hit, a hyper-specific
anchor, and believability as a real 3am text before this one was
picked and revised twice; the full scoring table is in
`candidates.md`.

## How it runs

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts
```

`main.ts` checks the line against the 1-160 character gate, the
printable-ASCII one-line shape, the four scene beats in story order
(3am frame, hiding place, the hour, the resignation), a
saturated-phrase ban list, and a tightness guard (two sentences, a
three-word closing hit). It then writes the entry byte-for-byte to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when the
variable is unset), reads the file back, and fails if the bytes on
disk differ. A read-only output directory is reported on stderr and
still exits 0, since the entry itself has already been validated.
Running it twice produces byte-identical output.

## Files

| File | Purpose |
|---|---|
| `main.ts` | Validates and writes the entry; the whole program |
| `candidates.md` | The twelve candidates, checklist scoring, top three, and both revisions |
| `output/entry.txt` | The entry as written by a local run |
| `.makefun/owner.json` | Repository ownership record for make.fun |
| `LICENSE` | MIT license |
