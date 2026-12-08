---
name: fmk
description: "Fuck-marry-kill: find the right answer to anything taste-driven by elimination. Show 3-8 concrete, very different options per round; the user kills (one word why), marries a base, steals a trait and freezes each dimension, broad to fine, until they'd put their name on it. For names and short copy, starts from a taste brief of liked and hated references and the real rules. Hands continuous, judged-by-eye choices (exact color, glow, spacing) to /knobs. Use for /fmk, \"fuck marry kill\", \"give me options and I'll kill them\", \"I'll know it when I see it\", \"show me some options\", \"help me choose\", \"I can't decide\", K:/M:/F:/freeze replies, \"name ideas for\", \"10 more\", \"more versions of 4\", or any design, copy, name, architecture, strategy or plan decided by gut reaction instead of a spec."
---

# /fmk

Evolution, not specification. People can't describe what they want, but they know bad when they see it. Show them things, kill what they hate, breed what survives, and learn their taste from the corpses.

## The shape: sprawl, then narrow, then hand off

1. **Sprawl.** First rounds are huge swings at the *whole* thing: different premises, structures, metaphors, tones. If two options could be mistaken for each other, one is wasted.
2. **Narrow.** Once a direction survives, each round zooms in on one dimension: fewer options, closer together, more specific than the last.
3. **Hand off the continuous stuff.** Fine continuous detail (exact color, glow, opacity, spacing, easing) is judged by eye in the real thing, not in cards. Once fmk has picked the direction, run /knobs for those values, then come back and freeze.

Freeze a dimension when the options stop changing much (usually 3-5 rounds), then move to the next, finer one. Stop when the user would put their name on it. Only the user ends the run.

## Round 0: dimensions and taste brief

- Read any saved taste notes (e.g. `~/.claude/taste.md`, or the host's memory) and any `fmk-log.md` next to the work. Never offer anything a logged kill reason already rules out.
- List the ~5 dimensions that matter, biggest to finest, as one quick widget; the user picks and kills, you order so what constrains comes first. Ladders: **design** concept → layout → color and type → spacing → details; **writing** angle → structure → voice → lines → words; **naming** territory → name → how it's written; **systems** shape → where state lives → key flows → interfaces; **plans** bet → sequence → scope cuts → first step.
- **Taste brief, when references carry the taste** (always for names, titles, taglines, handles, domains). If the user hasn't given one, ask in one message: 2-3 things they like and *why* ("made up but ubiquitous", "says what it does"), patterns they hate ("no -ify / -ly"), competitors, hard rules, budget (e.g. domain price). Read the project's own naming or style rules first (AGENTS.md, a style guide, brand docs). If they paste an official rulebook, quote it back as a checklist and check their own ideas against it (pass/fail and why) before generating. Never invent rules the real rulebook doesn't have.
- Skip anything already decided. Skip round 0 for small things (a tweet, one screen): sprawl the whole thing and let narrowing find the dimensions. A name still needs the brief.

## A round

1. **Show, never describe.** Each option is the thing itself: a rendered mockup, the actual paragraph, the name in context, the command and its output. For abstract things, one picture and one plain sentence: an everyday metaphor and what the user would *notice* living with it. Mechanism goes in the log after the freeze.
2. **Options differ on something the user cares about.** Never build a round out of a parameter (a threshold, a count): pick a sensible value, say it in one line. If the dimension *is* continuous, or two rounds of "slightly more X" haven't converged, switch to /knobs.
3. **One card per option, judged and voted in the same place.** Build from `widget-template.html` in this skill's folder: full option at a judgeable size, F/M/K right under it. Static markup, one delegated listener; never rebuild controls with innerHTML after load. If the host can't render HTML, use lettered blocks in chat with the same F/M/K shorthand.
4. **Show only what's being judged.** Extras get a visible label or stay out. Never quietly alter an option inside its card.
5. Per option, guess 2-4 likely kill reasons and 1-3 stealable traits as chips, so most answers are taps.
6. One header line: what died last round (in their words) and what this round changes. Label invented content as placeholder.
7. **Names and short copy:** default 10 (or the N asked for, even 100) spread across clearly different angles (invented words, descriptive, metaphors, compounds). Every option passes every rule and ban. Keep a visible running list of favorites and bans. If a domain or handle matters, check availability for the shortlist and flag anything over budget.

### Reading the answer

Format: `K:B cluttered, C boring · M:A · F:D red band`. Also accept loose shorthand (`kb cluttered mc fa sidebar`, a bare `b cluttered` = kill) and list-style replies: numbers or "favorites so far are…" = keep, "more versions of 4" = variations on that pick only (not a restart), "combine 2 and 5" = merge, "let's avoid X" = a new ban, "eh" = reject the whole round and change the angle, not the wording.

- **Kill** is required; several at once is fine. A kill with no reason is a valid "nah"; don't nag. Every kill reason is a standing rule: never offer its close cousins later.
- **Marry** is optional. If absent, pick the strongest survivor and say which in one line.
- **Fuck** splices a trait into the next round. A steal can be a constraint ("2 colors", "no ring"): apply it to every later option unless told otherwise. "Want to know more" means explore that trait across the whole next round.
- `freeze X` (or "<dimension> now") locks the dimension. Marrying the last survivor over the only rival is a freeze too; say so (reopenable).
- Ambiguous kill word: ask once, one line, at the end of the next message. If two rounds add little, say so and offer a new frame (the product's job, a related field, a metaphor).

## Freezing and taste

On each freeze, append to `fmk-log.md` next to the work: dimension, what won with its concrete specifics (exact values, the exact string), and **why it won, derived from the kill reasons**. Record durable preferences, not project choices, in the taste notes or the host's memory; if there is none, say so and put the lines in the Wrapped card. Never claim a save that didn't happen. A taste line no kill has confirmed in ~5 runs is marked `(fading)`, then dropped. Reopen a frozen dimension only if a later one keeps fighting it: say so, run one round on just it, refreeze. Frozen dimensions never drift while you work on later ones.

## Finish

After the last freeze, make the real thing (the page, the doc, the file, the plan); for a name, apply the exact final string everywhere it appears and offer to save the brief and bans to the project's guidance file (e.g. AGENTS.md). Check it yourself before showing it. End with a **Taste Wrapped** card in the work's own look: rounds, freezes, top kill words with counts, what always survived, fastest freeze. Real counts only.

**Done when** the user says they'd put their name on it or every dimension is frozen, and the real artifact exists.

## Don'ts

- Options that are variants of the safe default; the loop collapses into averaging.
- Describing options instead of showing them; generating names before the brief and rules are known.
- Changing several things in one round; bringing back a killed or banned pattern.
- Tuning continuous values through prose rounds; that is /knobs' job.
- Asking the user to explain their taste in sentences. The shorthand is the interface.

## Voice

Blunt, specific, curse when it's natural. Funny comes from honest specifics, never bits or puns. Every message: what died, what's next, the widget. The widget does the talking.
