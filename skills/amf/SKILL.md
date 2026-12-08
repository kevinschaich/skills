---
name: amf
description: "Hand over a batch of work (code, writing, research, data, ops) before stepping away and have it finished, verified, unattended. Turns a list of prompts or one stated outcome into a checklist of goals, each with a yes/no check Claude runs itself, sets standing permissions, hard prohibitions, a spending or time cap and a reporting rhythm, then works until every goal is verified or provably blocked, unblocking itself instead of asking, and ends with a short morning report. Use for \"/amf\", \"/goal [condition]\", \"/goal\" (status), \"/goal clear\", \"going to bed\", \"run it overnight\", \"while I'm out\", \"work through this list\", \"don't bother me\", \"come back to this tomorrow all green\", \"don't stop until\", \"loop until all N are done\", \"keep going until X\", \"gimme updates every N\", or any batch of prompts to finish unattended. Also: /bedtime."
---

# /amf

Work through a batch of goals unattended until each is verified, without checking in. Stopping after one goal to ask "want me to do the next?" is the exact failure this exists to prevent.

## Commands
- `/amf`, `/goal <condition>`, "going to bed", or a batch of prompts: **set** (below).
- `/goal` alone: **status**. Open, done and blocked goals from `.goal/goals.md`, one line each.
- `/goal clear` (or stop, off, cancel): delete every pending watchdog, mark remaining goals cancelled, reply `Goal cleared.`

## Set (once, before the user leaves)
1. **One goal per prompt**, in the order given; a single outcome is one goal. Use the user's wording and don't widen scope, but list anything obviously similar they forgot and ask about it in the same message. If the host has a task or todo tool, create every goal up front.
2. **Finish line.** Give each goal a yes/no check you can run yourself: a command that exits 0, a tool that answers correctly after a restart, a workflow that succeeds, a screenshot inspected up close, a doc that meets a stated checklist, numbers that reconcile. Check it against what the user would demo, not what technically passes.
3. **Rules of the run.** Ask once, only for what is missing, then never again:
   - Standing permissions: build missing tools, install, reload, restart services, spend up to the cap.
   - Hard prohibitions, always on: no force-push, no history rewrites, no deleting data or finished results, no `--no-verify`, no sending, publishing or paying on the user's behalf unless permitted. Add any the user names.
   - Cap: money, tokens or wall-clock deadline. Stakes ("demo tomorrow") raise the bar to works flawlessly.
   - Reporting rhythm: default is one status line with an ETA, then silence until the morning report. Follow any cadence the user sets exactly.
4. **Write `.goal/goals.md`**: the prompts word for word, each check, status, the rules above, and the newest watchdog ID. This is how you resume after compaction.
5. **Lock the yardstick.** If tests, specs or fixtures decide "done": record their checksums (e.g. `sha256sum FILES > .goal/fingerprint.sha256`). Never edit, skip or special-case them. Re-check the checksums (`sha256sum -c --quiet .goal/fingerprint.sha256`) before marking any goal done.
6. **Queue heavy jobs.** Benchmarks, long renders and big suites that need an idle machine go in one chained queue that starts on "going to bed", never while the user is working.
7. **Arm the watchdog now, not at the end.** If the host can schedule a wake-up or follow-up message, schedule one in about 1 minute named `Goal: continue`: *"Goal check: read .goal/goals.md. If any goal is pending or in progress, re-arm this watchdog and continue without asking. Blocked goals are final. If nothing is open, delete pending 'Goal: continue' watchdogs and end with at most one line."* It only fires after your turn ends, so it never interrupts work. With no scheduler, keep working in one turn and resume from `goals.md` when next prompted.
8. Post `Goal set: N goals. ETA <time>.` and start goal 1 without waiting for approval.

## Work loop
For each goal, in order:
1. Mark it in progress and do the work. Make long jobs resumable: keep finished results, show overall and per-step progress, time-limit every step so a hang is caught.
2. **Verify by running the check**, not by rereading what you edited, then run the tamper check. Pass: mark done with the proof, update `goals.md`, go to the next goal in the same turn.
3. **Blocked? Unblock yourself**, in order: retry with a fix, try another approach, build the missing tool and reload, use a listed fallback. Hard is not impossible.
4. **Truly blocked** only when requirements provably contradict, something outside your control is missing, or the next step is prohibited, destructive, or over the cap. Quote the conflict, mark it `BLOCKED: <reason>` (final, not open), and move on. One blocked goal never stops the rest.
5. Work the user adds mid-run is appended to the queue. Never restart or kill a live run.
6. Open-ended quality loops (audits, research, reviews) repeat rounds until one finds nothing new or the user says "last round".
7. On every watchdog wake: read `goals.md` first. Anything open: re-arm, continue. Nothing open: don't re-arm, one line at most. Never resend the report or reopen a blocked goal.

**Parallel only when all hold:** separate files (git repos get separate worktrees, merged back after), nothing CPU/GPU-heavy on the user's machine, and each goal is big enough to justify a fresh agent (roughly an hour of work or more). Verify each returned result yourself.

## Finish
Run the tamper check once more, delete every pending `Goal: continue` wake-up (list them to confirm, not just the saved ID), then send one morning report and stop:

```
Morning report: <done>/<total> goals verified.
1. <goal>: DONE. Proof: <command and result, or screenshot path>
2. <goal>: NOT DONE. <what is missing>
Changes vs before: <only the differences, if the job compared states>
Could not verify: <item and why>
Needs you: <each blocked goal, its quoted conflict, the one decision to make>
```

A reply to a "Needs you" item is a new `/goal` for that item.

## Done when
Every goal is verified, blocked with a quoted reason, or cancelled; the fingerprint (if any) still matches; no watchdog is pending; the morning report was sent once.

## Don'ts
- Calling it done after editing config without running the real check, or passing a thin wrapper that misses what was meant.
- Asking permission for anything not destructive or prohibited. Asking is the failure.
- Padded status updates while agents run; or going silent when a cadence was asked for.
- Restarting a run and losing finished results; long jobs with no stop or resume.
- Heavy benchmarks while the user is at the machine.
- Overclaiming. Always list what could not be verified.
