---
name: osha
description: "Safety inspection for big changes: a priced plan of numbered end-to-end stages approved before any edit, a size budget per stage plus a hard cap (over is a FAIL, measured by a no-exclusions counter checked against an independent tool, e.g. tokei or cloc), then build one stage at a time, audit it with a fresh read-only agent (MET / NOT MET with evidence in AUDIT.md) until clean, and ship one PR per stage behind a human test gate. Refactor mode first estimates what each part should cost given the platform, then cuts toward it. Use for /osha, /osha plan, /osha refactor, /osha <doc>, /spec-audit-loop, /dry-run, /bite-size, /diet, or \"propose first\", \"don't make changes yet\", \"one PR per stage\", \"steps 1-7 of spec.md\", \"audit against the spec\", \"fresh audit pass\", \"stay under X lines\", \"stop sugarcoating\", \"is this over-engineered\", \"what should this cost\"."
---

# osha

Inspect a big change like a safety inspector: nothing is built before the plan is priced and approved, nothing grows past its budget, and nothing is done until a fresh auditor finds every item MET and a human has tested it. Templates live in `reference.md` beside this file.

## Modes (combinable, e.g. `/osha refactor plan`)
- `/osha <request>`: **new build** (default). Plan, budget, build, audit, ship. The budget is a ceiling against bloat.
- `/osha refactor <scope>`: the plan opens with a should-cost per component; budgets are cut targets, with old vs new size reported after every stage.
- `/osha <doc> [steps N-M] [on branch B]`: the doc is the only definition of done. Read it in full, plus neighbouring steps for dependencies. Stages come from its numbered steps; items quote its exact words (`S3.2: "Agents must write logs to ./logs"`). Nothing inferred, nothing outside the range. If the doc or range can't be found, ask once.
- `/osha plan` (or `/dry-run`): phases 1-2 only. Edit nothing, then stop.
- `/osha audit` or "fresh audit pass": phase 4 on the current stage or doc, no building. "Anything I asked for not done": the completeness sweep only.

## 1. Plan (read-only)
1. Questions and diagnoses are read-only: no edits, commits, pushes or long jobs. Pull the latest code. If a key term is ambiguous, offer 2-4 concrete readings.
2. Map the current state with file:line refs. Settle every fact the work depends on by inspection, as a numbered if-then with a branch per outcome, including what to delete: "Q1: Is the old harness still reachable? If yes: keep it, document how to switch. If no: don't port it, delete its dead code."
3. **Refactor mode: should-cost first.** Per component, list what the platforms underneath already do (container runtime, git, SDK, vendor features, connectors) *before* reading how the code works. Estimate the smallest glue on top as a number with one line of reasoning. Never start from the current code and propose trims. For every big gap propose a much simpler form: a scheduled job, an existing service, connector or standard tool, config instead of code, one process instead of several. Ask why it needs a credential, server, service or extra agent at all. Check platform claims against current docs and recent release notes, not memory. Red-team keeping vs replacing for each, and the user's own plan too. Give a verdict (keep / shrink / replace / delete) and the smallest safe first step.
4. Cut the work into numbered vertical stages: after stage N the system builds, starts and does something real ("you can sign in"). Reject plans whose early stages are scaffolding that can't run.
5. Price every stage: lines added/removed, files, arch impact (none / local / cross-cutting), one plain sentence on what it buys, quick (isolated, under ~10 lines by default, touches nothing shared) or big. Flag anything that sounds small but is a rewrite and offer a smaller version. Order by payoff against effort, quick first. Say plainly when a stage isn't worth doing.
6. Give each stage numbered acceptance items (1.1, 1.2...): atomic, checkable against code, files or behavior. Add a Delete list wherever something is replaced, and a manual test.
7. Batch every blocking question, numbered, in this one reply. Make the design calls the code lets you make. For structure or flow that would run past a screen, add a self-contained HTML page, now on the left, proposed on the right.

## 2. Budget (part of the same approval)
1. Baseline the scope with an independent counter (e.g. tokei, cloc for code; or words, pages, bytes, triangles, ms for other work). Find where the size actually lives.
2. Write one counter script (e.g. `loc.sh`) with **no exclusions**: "core we optimize" and "left alone", each sorted descending with bars and totals, plus a grand total. If a boundary is unclear, move code so the folders match the split; never add an exclusion.
3. Run it beside the independent tool and explain every difference before anyone relies on it. An unexplained gap means the counter is wrong.
4. Set a target per stage (summing to the overall target) and a hard cap. New build: ceilings from the plan's estimates. Refactor: cut targets from the should-cost. State the rule: **a stage over its target is a failure.**
5. Return the plan and budget (template in reference.md) and stop. Read replies item by item ("do 1-3", "2 change to X"); re-explain only what wasn't understood; keep numbers stable across rounds; never re-ask for approval already given. Once approved, write the checklist, budget, failure rule, quality bar (what can't be traded: tests pass, no visual artifacts) and priority order into `AUDIT.md`.

## 3. Build one stage
Work on one long-lived branch (agreed or created; note pre-existing changes). Build only the approved stage, in commits that cite item numbers, with a short progress note after each. Before adding anything, say how many lines it adds and where. Prefer reuse or deletion; cut what duplicates the platform before cutting features. Use parallel subagents only for independent pieces. Fix tests that were failing before you started. Typecheck and the full suite must be green. Poll real signals, never sleep arbitrary durations, and don't stop mid-stage to ask whether to continue. After compaction, resume from `AUDIT.md`, not from memory.

## 4. Audit the stage
1. Spawn a fresh read-only auditor (a subagent with no build context; /cold-read if installed) so the builder never grades its own work; split by area if large. Give it the items, the source doc and these rules. It re-reads every file each round, edits nothing, and reports `file:line: what, and what else must change with it`. No praise, no style nits.
2. Judge the exact words of each item, not what the author might have wanted. No speculation about what could break. No improvement work once an item ticks its box. Anything not traceable to an item goes in an Out-of-scope list and is ignored.
3. The budget is an item. Report the counter, the independent tool and the diff stat (e.g. `git diff --shortstat`) against target and cap. Every figure says what it covers; never quote a subset as the total. PASS or FAIL only.
4. Verify every finding yourself (open the line, grep callers). Partial counts as NOT MET. Append the round to `AUDIT.md` with a timestamp and counts.
5. Fix NOT MET items, fixes that clear several first. On a budget FAIL, cut dead code, one-off scripts, compat shims, oversized tests and snapshots; never move the target or break the quality bar. Then re-audit **every** item from scratch, not just the fixed ones. Loop until all are MET and a fresh pass finds nothing new.
6. Stop rules (defaults, adjust to the job): an item failing 3 rounds running becomes BLOCKED with the blocker recorded (a budget miss: report the gap plainly and ask). If 3 consecutive rounds each surface more than 5 new items never in the plan or a prior round, the auditor is too harsh: stop and say so.

## 5. Ship and gate
Open exactly one PR (or one reviewable deliverable, for non-code work) for the stage. Report the audit table, the budget table (refactor: old vs new size), actual lines next to the estimate, exact rebuild/run commands and the manual test checklist. Do not start the next stage. When the user pastes real errors, debug against that output on the same PR and hand back.
- "Merge PR #N and start stage N+1" / "merge and continue": merge, then phase 3 for the next stage.
- "merge, don't continue yet": merge and stop. "I'll test first": wait.
Start nice-to-haves only after the budget is met, sized from measured headroom.

## Done when
Every approved stage is merged in order with all items MET (or BLOCKED with a reason and unblock path), every stage at or under target, the total under the cap, net removal shown where removal was the goal, the quality bar holding and a user test passed. Then run the completeness sweep and final report (reference.md). No list of suggested improvements.

## Don'ts
- Treat a question as an order to edit, or edit during plan or audit.
- Vague items ("improve X"), optimistic line counts, several fixes bundled in one row.
- Rewrite the plan, spec or target to match what got built. Mark BLOCKED or ask.
- Add exclusions, count only some modules, or quote a number that disagrees with the independent tool without saying why.
- Count whitespace, formatting, or docs- and tests-only cuts as wins; let generated files or snapshots hide the diff; say "stage done" while a refactor diff shows net additions.
- Soften results: no "nearly", "roughly on track", "good progress".
- Batch stages into one PR, call a stage done because it compiles, or auto-advance past the gate.
- Defend existing design or accept the user's plan unchallenged. Build a custom fix where a standard tool exists (if you can't use it, give the user the steps). Pick self-managed infrastructure (proxies, certs, servers) where a managed option fits. Ignore lock-in or surprise bills.
- Invent scope in the sweep, or ignore the user's scope cuts ("it boots is enough": stop there and record that bar).
