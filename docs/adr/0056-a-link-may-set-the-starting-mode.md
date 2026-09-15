# 0056. A link may set the starting mode, and it sticks

- **Status:** ✅ Accepted — amends [0036](0036-a-first-time-player-starts-in-simple-mode.md)
- **Date:** 2026-09-15
- **Source:** `/vibe-with-docs` V4 — the folder is deleted; see the *Vibed changes* row in [specs/features.md](../../specs/features.md)

## Context

[0036 — A first-time player starts in Simple mode](0036-a-first-time-player-starts-in-simple-mode.md) makes the app open in Simple
mode for anyone with no stored preference, and says the choice "is remembered
the moment the switch is touched and never overridden after that". That is right
for the player the app is built for, and wrong for the one case the app cannot
see: a link sent by hand to a trained musician, who meets six roots and two
family names and has to find the switch before the puzzle is the puzzle they
were sent.

## Decision

`?advanced=1` on a link starts the full set and **writes `simpleMode: false`**,
so it holds on later visits with no flag. A stored preference still wins, in
both directions — the flag only ever fills the gap 0036 fills, and it is
one-way: it can turn Simple mode off and never on.

The flag belongs to the puzzle, not to a route. `useSimpleMode` reads the query
string at mount, so every page that composes the puzzle takes it for free, and a
page that does not — `/stats` — carries the query onward on its link back
instead of consuming it. Navigations the app performs itself preserve the query
for the same reason: a flag that evaporates on a redirect is worse than no flag,
because the sender cannot see that it did.

## Consequences

- The default is still Simple. Nothing changes for anyone who does not receive
  such a link, and 0036's reasoning is untouched for the player it was written
  for.
- **0036's "never overridden after that" now has one exception**, and it is
  stated here rather than in that record.
- Sam argued against the sticking, and the decision went the other way: *"a link
  deciding it for me isn't [a choice]"*. The cost is real — anyone who follows
  such a link once is in the full set from then on, whoever they are. What holds
  it is that `ModeToggle` is always on screen and one tap reverses it.
- Any future link flag inherits this shape: read at mount, one-way, beaten by a
  stored preference, and preserved across the app's own navigations.
- The app produces no such link. It is typed by hand, so nothing in the UI has
  to explain a second kind of share.

## Alternatives considered

- **One visit only, writing nothing** — Sam's answer, and the safer one. Lost
  because the recipient is a named person the sender chose, and making them
  re-find the switch every day defeats the point of sending it.
- **A second share action producing the link** — lost for adding a control to
  the header that every visitor sees, for a thing done a few times a year.
- **The share button carrying the sharer's own mode** — lost for pushing the
  full set silently onto whoever is sent a groove.
