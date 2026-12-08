---
name: shitshow
description: "Polish an app or interface until it is genuinely good, with the best real product in its category as the spec: references first, every state seeded, every page and overlay screenshotted in both themes and at several sizes, critiqued against a fixed checklist, findings grouped into patterns and fixed once in shared components, every \"matches X\" claim audited against the real reference, re-shot until a round finds nothing. Works unattended and answers \"are you proud of it?\" honestly. Use for /shitshow, /polish, \"this is a shitshow\", \"do a polish pass\", \"are you proud of this?\", \"would you ship this?\", \"fine-toothed comb\", \"make it feel native / pro / like <best app>\", \"it looks cheap\", \"make it look professional\", \"mirror what X does\", \"make it consistent\", \"fix the whole class\", or whenever the user wants UI they'd pay for, not UI that merely works."
---

# /shitshow

Make the interface hold up next to the best product in its category, judged the way a buyer does: every element, every page, every state, at a glance. The usual failure is one redesign pass, one screenshot per page, a patch on the one instance pointed at, a "matches <reference>" nobody checked, a confident summary and "want me to fix these?". This skill is the real work, done in one go.

**Work unattended.** Don't stop to offer, ask "want me to…?", or report issues you haven't fixed. Stop only for a decision that is genuinely the user's: product scope, a destructive change, or taste no reference settles. **Be honest about the bar.** Answer "are you proud of it?" from evidence; never claim parity you can't show.

## 1. Make the reference the spec

- State the bar in one line: the 2-3 best products in the category (the user's, or yours, named: e.g. Final Cut Pro, DaVinci Resolve, Premiere Pro for a video editor; Linear, Things, Figma for productivity; the platform's own apps for "native"), the audience, and "would someone pay for this next to them?"
- If the bar isn't obvious, or the category's best-in-class is in doubt, research and rank the references first (e.g. with /prior-art, if installed).
- Get ground truth from the real thing, not memory: the live product, its docs, its live markup and styles, real screenshots (web image search, vendor docs, review sites), or the stock version if one exists. If you run inside the reference (e.g. Claude Code), your own observed behavior counts. Your own checklist, earlier output or a stale screenshot does not.
- Download 3-6 images to a scratch folder, look at each, and **send them to the user** with one line on what they share.
- Write down the shared conventions per area before touching code: layout and navigation, toolbars, lists and rows, the core object (e.g. a timeline clip), selection, status, empty states, motion, icons, type, density. Benchmark, don't clone: adapt where the environment really differs, and keep only house rules the user chose on purpose.

## 2. Make every state visible

- **Run the real UI with its real theme.** If it renders inside a host (app frame, desktop shell, embedding app), run it with the host's real theme variables, fonts, light and dark, and stub its background services so nothing mutates test data. Never judge fallback colours.
- **Seed one item in every state the product has:** e.g. empty, loading, in progress (each stage), partly failed, waiting, done (with real output), failed (each kind), stopped, plus edge content (very long, many items, missing fields). Real-looking content, never "test 1".
- **List the matrix:** every page/tab × every state, plus every overlay (popovers, dialogs, modals, toasts, tooltips, menus), in dark and light (if both exist), at three sizes by default. Keep a checklist and tick it off.
- Pitfalls: the stand-in must serve the latest code and keep seeded states after restarts; re-shoot anything faded or half-drawn before "fixing" it and check computed styles; after a failed edit, confirm each intended change is really in the file.

## 3. Critique against the checklist

Zoom into each screenshot and write every finding down.

- **Truth and state:** every status says what is really happening (no spinner or progress when nothing runs, no stale data). The one next action is obvious and primary; the rest sits behind a disclosure or menu. Problems surface where the user works. Selection is unmistakable and choices stick while loading. Empty states get an icon plus one useful line, never a blank pane or live-looking controls with nothing to control.
- **Feedback patterns:** toast for passing status (errors stay until dismissed); tooltip for a few words and shortcuts; popover for detail on demand; dialog for a blocking question (destructive actions confirm); modal for a separate window. A slow action opens its window at once and fills it.
- **Content and copy:** no raw codes, selectors, stack traces or JSON (a sentence, raw text in details). No duplicate messages or buttons. Numbers for people (minutes, MB, localized dates). Sentence case; the domain's own words.
- **Craft:** one real icon set, never hand-drawn paths. The core object looks like the category's, not a generic web card. One type scale, consistent spacing, aligned edges, no clipped text, graceful truncation. Contrast holds in every theme; translucent surfaces have a solid base. Motion transitions by updating in place, respects reduced motion, avoids costly effects. The category's standard shortcuts work and show in tooltips.
- **Health:** no console errors, request loops or polling for things that can't exist, nothing that freezes input.

## 4. Fix the class, not the instance

1. Group the round's findings across the whole matrix into a small set of patterns (aim for under ~10): "some tables in a card, some out" is one pattern, not six tickets. For a recurring bug, list every form it can take and say whether the list is exhaustive.
2. Per pattern, pick one canonical approach: the reference's, else the best existing one, with one line why. For conflicting spacing, colour or borders, measure, settle on one value, make it a token.
3. Put it in the shared layer, whatever the project already uses: its own components, styles or tokens, a shared package, the app's own error handling. A few small pieces, not one giant one; don't introduce a new UI library to do it. Missing feature? Add a prop there; don't fork locally.
4. Move every instance over, delete the duplicate code and CSS, and write the rule in one line in the repo's guidance so future work follows it. Name any legitimate one-offs.

## 5. Re-shoot, grade, repeat

- Re-shoot the full matrix, not just touched screens. Run the project's checks and tests; keep them green.
- Grade honestly (A-F) against the references; the gap to A, as concrete items, is the next to-do list. A plain B+ beats a fake A.
- At least three full fine-toothed-comb passes, each as deep as the first, and repeat until a full pass finds nothing.

## 6. Audit parity

Before claiming any "matches X", build one row per behavior or convention you changed toward the reference:

```
| Area | Reference does | We do | Same / Different | Evidence (screenshot, doc link, observed) |
```

A claim with no evidence is Different. Revert invented behavior dressed as parity unless the user approves it; if their written spec conflicts with what the reference really does, follow the reference and flag it. Put your own improvements in a separate section labeled as yours.

## 7. Checkpoints and finish

Post 2-4 lines at each step, led by a status word: `Referencing`, `Seeding`, `Round N`, `Unifying`, `Auditing`, `Done`. Silence for more than ~15 tool calls is a bug. Finish with: what changed (by area and shared component), what you looked at (states × pages × overlays × themes × sizes), the parity table, what is unverified (e.g. never seen in the real host, never used by someone else), the grade, and the remaining gap split into polish you'd keep doing and features or decisions that are the user's. Then answer in writing: "Every element, every state: would I ship this next to [reference]?" If no and the gap is polish, go back to step 3 without asking. Ship the way the project ships (commit, PR) if that is how the user works.

**Done when** three passes are done, the latest full pass found nothing, every instance in scope uses the shared pieces, every parity row is Same or an approved Different with evidence, the grade is A- or better, and "proud?" is a plain yes backed by screenshots.

## Don'ts

- Don't say "proud" after checking only the happy path or default view, or judge UI from code instead of screenshots.
- Don't fix only the instance you were shown, or quietly shrink scope (checking a component is used, not used properly).
- Don't claim parity from memory, use dated or mediocre references, or quietly "improve" on the reference.
- Don't assume a particular component library or framework; work with what the project already uses.
- Don't add complexity by default; hide depth behind disclosure and introspection.
- Don't stop to ask "want me to continue?" while the bar isn't met.
