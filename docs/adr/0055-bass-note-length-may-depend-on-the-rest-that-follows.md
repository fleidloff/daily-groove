# 0055. Bass note length may depend on the rest that follows it

- **Status:** ✅ Accepted
- **Date:** 2026-09-15

## Context

Until now a drawn bass note's length came from one per-feel number. The note
holds on to the next onset, bounded below by `BASS_SUSTAIN_FLOOR = 2` and above
by the feel's cap — `BASS_SUSTAIN_DEFAULT = 3`, or its own `bassSustain`.

That shape can only ever *bound* an overrun. It cannot make a note shorter than
the cap in one place and leave it long in another, because the cap is a single
number for the whole feel.

Straight-funk wanted exactly that. A funk bass pop is a note that is short *and*
hard into a rest, against a line that otherwise connects. The only lever
available was the cap, and quick-24 had already measured what pulling it does:
straight-funk shipped at a flat 2.00 on all 332 of its bass notes, and quick-24
retired that as "a fixed gate rather than a decay", raising the cap to 3 on the
argument that the clamp is what gives the idiom its long/short contrast.

So the feel was stuck between two flat answers. A cap of 3 rings every note into
the rests; a cap of 2 is the gate quick-24 threw out. Neither is the
articulation, because the articulation is not a length — it is a length that
depends on what comes next.

## Decision

**A feel may declare `bassRestPop: { gapFrom, sustain }`, and a drawn bass note
whose gap to the next onset is `gapFrom` sixteenths or more rings `sustain`
instead of the clamp, and plays one `VELOCITIES.bass` tier louder.**

Note length is therefore a function of the rest that follows the note, and not
only of a per-feel constant. `straight-funk` declares `{ gapFrom: 6, sustain: 2 }`
and is the only feel that declares it.

Six is the threshold because a popped note ringing 2 leaves exactly four
sixteenths of silence — one full beat. It is the unique value at which the rule
means *this note is followed by a whole beat of rest*.

## Consequences

The articulation is now expressible without a flat gate. Straight-funk goes from
108 short and 224 long to 236 short and 96 long: 128 notes shorten and 40 of them
climb a tier. This does not reverse quick-24 — what quick-24 retired was the
claim that a *flat* 2.00 is the funk articulation, and the contrast it argued for
is what the pop is built on.

**There are now two levers for bass note length, and a reader has to know both.**
`bassSustain` is a cap on every note; `bassRestPop` replaces the ring on some.
They interact: a `gapFrom` at or under the cap would fire on notes the clamp
already shortens and make the cap dead, so the field carries an invariant that
`templates/index.test.ts` holds rather than one the types can express.

**The accent reaches fewer notes than the shortening, and that is the design.** A
note followed by a long rest tends to sit on a strong beat, which already draws
`strong`, so 88 of straight-funk's 128 popped notes get the length and no
promotion — the downbeat stabs. The 40 that climb are the syncopated pushes,
where short *and* hard is the pop.

**Declaring it on a feel re-renders that feel and voids its listening
sign-offs.** Both of straight-funk's `SIGN_OFFS` entries had to be re-pinned
against a fresh approval. This is the ordinary cost of changing what a groove
sounds like and is allowed — the audio is not on *What must never change* — but
it is a person's ear each time, not a regenerated file.

**One groove regressed to a pre-quick-24 render and this was accepted.**
`groove-01` comes out flat 2.00 across its whole line and is byte-identical to
what shipped on 2026-09-08, because all 24 of the notes quick-24 lengthened there
have a gap of six or more and none of its popped notes climbs a tier. It is the
one groove of the six with no long/short contrast left. No threshold between 3
and 6 changes that.

It consumes no randomness: the rule reads the figure already drawn, so
`MUSIC_LABEL`'s draw order, every `uuid` and every committed answer are
untouched, and no other feel's bass moved.

## Alternatives considered

- **`bassSustain: 2` on straight-funk** — the flat gate quick-24 retired, and it
  would have shortened the connecting notes along with the popped ones.
- **Lowering `BASS_SUSTAIN_FLOOR`** — changes every feel to fix one, and the
  floor is what stops the chromatic approach note ringing an off-scale semitone
  under the next chord.
- **`gapFrom: 5`** — 271 short against 56 long, close enough to the flat gate to
  lose the contrast, and it would promote the "&" of 3 in nearly every bar, which
  makes the accent no longer an accent.
- **`gapFrom: 7`** — excludes the downbeat root of the commonest figure, which is
  the most idiomatic place in funk to clip a note. A rule that pops everything
  except The One is not a funk articulation.
- **Ducking the long notes instead of lifting the short ones** — would give the
  contrast without needing headroom, but changes 96 notes nobody asked to change.
- **A compensating `gain.bass` trim** — rejected: the attack sets apparent level
  and the tail sets weight, so trimming would quieten the pop the change exists
  to create. Bass-over-kick fell −4.86 → −5.17 dB and the gate passed untouched.
