---
name: speedrun
description: "Gets the user to something they can actually use, run or test (an app, script, draft, dashboard, setup), as fast as possible, and unblocks them first. Takes the shortest path and cuts whatever slows it down: unrelated test runs after a small change, repeated full verification, side work, scope creep, slow gates, long explanations. Times slow steps and makes them faster, hands over exactly how to try it, then lists what was deferred. Settled decisions stay closed. Use for /speedrun, /stay-in-scope, \"just get it working\", \"I want to try it\", \"unblock me\", \"ship something\", \"i didn't ask you to test it\", \"again no tests\", \"all I wanted was…\", \"how did we get here\", \"stop asking\", \"settled\", \"ask me when it blocks you\", \"not all at once\", \"no updates till it's done\", \"why is this taking so long\", \"speed up the tests\", \"it takes like a minute and a half\"."
---

# speedrun

Purpose: get the user to something they can run, click or test themselves, as fast as possible. Everything else waits until they've tried it.

## Procedure

1. **Name the usable state.** In one line: what the user will be able to do when you hand it over ("open the app and sign in", "run the script on their file", "read the draft end to end"). That line is the finish line. Anything that doesn't move toward it is deferred.
2. **Write the limits.** The goal line, things the user said they don't care about, checks they waived (tests, browser QA, screenshots, references), and "everything else stays the same" as a hard limit.
3. **Take the shortest path.** Make the smallest change that reaches the usable state. No refactors, no cleanups, no fixing neighbouring problems, no new abstractions. If you find a side problem, note it for the deferred list and keep going.
4. **Verify only what's needed to hand over.** After a small change, run only the tests that touch it, never the whole suite. Run one quick check that the usable state really works (it starts, the page loads, the command returns, the doc opens and renders). Don't repeat full verification you already did. If the user waived tests, skip them and say so in one line.
5. **Make slow steps fast.** If any step takes more than about 10 seconds by default (tests, build, typecheck, push hook, deploy, export), time each stage and attack the slowest: set a short per-test timeout (e.g. about 5 seconds) so a hang fails fast, run only targeted tests, parallelize, cache, drop duplicate steps. Keep a guarded gate, but make it fast. Report before and after times.
6. **Catch drift.** If you're deep in something the user never mentioned, stop, restate the goal line, and go back to the simplest baseline that reaches it. Don't settle for a weaker result without the user agreeing.
7. **Don't interrupt.** Decide anything within the limits yourself. Keep open questions in a queue and raise one only when it blocks the usable state. If several block at once, ask them as a short numbered list the user can answer one line per item. If they say "don't understand N", explain item N plainly instead of guessing.
8. **Keep settled things settled.** When the user answers firmly or says "settled" / "stop asking", record the decision in their exact words wherever this setup keeps notes (memory, a handoff or notes file), and never raise it again, not even as "just confirming". It must survive compaction.
9. **Hand it over** in the shape below, then stop. Do deferred work only after the user has tried it and says to.

## Output shape

```
**Try it**
1. <exact command, URL or click path>
2. <what to do there>
3. <what you should see if it works>

**Checked:** <the one or two checks you ran, with result>
**Not checked:** <what you skipped on purpose, one line>
**Deferred until you've tested:** <side fixes, full test run, cleanup, docs, open questions that don't block>
```

Keep any explanation to one or two lines. If the user wants detail, they'll ask.

## Done when

The user has exact steps to try a working thing, and nothing they didn't need ran before that. Slow steps you hit have before and after times. Deferred items are listed. No settled decision was reopened. Nothing is left running unless the handover needs it (say so if it does).

## Don'ts

- Don't run the full suite, a browser QA pass or a second round of verification after a small change.
- Don't argue for skipped checks. One line is enough.
- Don't turn your own ideas into questions for the user. Decide within the limits or defer them.
- Don't dump the whole open-questions list up front.
- Don't remove a guarded gate (push hook, CI check) to go faster. Make it fast instead.
- Don't wait on a slow job when you could hand over what already works.
- "No updates till done" still means one report at the end.
- "Brainstorm" means ideas only, no code.
- For long multi-phase work, ship one PR per phase without approval stops in between, and write the goal, limits and settled decisions into the handoff file before compacting.
