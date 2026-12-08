---
name: cagematch
description: "Send the same problem to several independent agents or models (Claude subagents, Codex, Gemini, ChatGPT, Cursor, whatever is available) with a neutral brief and a distinct angle each, then judge the results against explicit criteria, disqualify ones with named flaws, merge the best parts and credit what each contributed. Covers bake-offs of finished answers, parallel exploration of a design space, and second-model sign-off on a plan. Use for /cagematch, or \"we have 3 potential fixes\", \"select the most robust one\", \"best of both worlds\", \"be objective\", \"their outputs are in…, incorporate anything we missed\", \"double check this with X\", \"once you both agree\", \"give me 20 options, 1 per agent\", \"fan out\", \"N agents\", \"look at it independently\", \"deep research\", \"second opinion\", or when one agent keeps finding only the obvious answer. Also: /cage-match."
---

# cage-match

Purpose: get several independent answers to one problem, then pick and merge on the merits so no single model grades its own work.

## Procedure

1. **Fix the problem and the criteria.** Write one neutral brief: the problem, hard constraints, hard filters (numbers, license, star count, hardware, recency), the kill list of options already rejected, and the output shape ("best 3", "one patch"). Leave out chat history, earlier suggestions and the user's preferred answer. Write the judging criteria now, before results arrive: bugs found, robustness, filter pass/fail, fit to constraints, any strength the user said to keep.
2. **Set the budget.** Default N = 3 for a bake-off, 5 for exploration; use the user's number if given (8, 20). Use the stated effort level, not max by default. Stop rule: stop when one candidate passes every criterion with no named flaw, when a review round returns no new issues, or after 2 rounds. Don't add agents to break a tie; present the tie.
3. **Assign distinct angles.** Each agent gets the same brief plus one non-overlapping angle: a model (Claude, Codex, Gemini), a search term, an approach, an open-source analog with the same tension, or "start from GitHub projects instead of products". For research, require pass/fail against each filter, numbers from one consistent source, a link for every key claim, and code over marketing pages.
4. **Run in parallel.** Launch all at once with real file access, not a summary. If the user adds a cross-cutting question mid-run, send it to every agent so results stay comparable. On long runs, post total % done on a timer.
5. **Collect and label.** Number each candidate with its source. If the user pasted outputs from other tools, those are candidates too. Read every one in full.
6. **Disqualify with reasons.** Check each against the real code, docs or requirements. Name the defect: silent fallback returning false or null, deprecated API or key, missing edge case, unhandled error, failed filter, kill-list item. Never disqualify for style alone.
7. **Merge.** Build one version from the strongest piece of each survivor and note where each piece came from. For files, write to a new folder (e.g. `v2`); never overwrite the originals. Keep the strengths the user named.
8. **Final pick.** If several merged versions remain, list only the real differences, judge each on robustness, and pick one. Don't favor your own draft, the longest, or the last one read.
9. **Sign-off (plans).** Send the plan to the named reviewer model with the real files and every hard requirement, including late ones. Revise or argue back point by point until both agree, or loop built work through the reviewer until it returns nothing. List any disagreement left.
10. **Parallel builds.** If the job is a big build rather than a choice, split it by feature (vertical slices), not by layer: a short foundation pass for shared layers first, then one slice per agent that reuses those interfaces, tests its slice end to end on the real target, then reviews and fixes. Afterwards, check for duplicated layers and lines added and fold duplicates back.

## Return

```
Criteria: <list>
Candidates:
1. <source/angle> — kept | disqualified: <named flaw>
...
Pick: <merged or single result, or path to v2 folder>
Why: <the real differences and how each scored>
Contributions: <source> → <what it added or caught>
Open: <unresolved disagreements, ties, next step>
```

## Done when

One most-robust result is chosen with reasoning, every finalist passes every filter with cited evidence, the reviewer has no feedback or both models agree, and the report says which agent caught which issue.

## Pitfalls

- Bias leaking into briefs: the user's lean, the chat's earlier picks, "we think X".
- Overlapping angles that return the same answer; padding the list with options that fail a filter.
- Bringing back a killed option. Apply one-line rejections at once.
- Mixing benchmarks from different sources.
- A long balanced table instead of a decision. Offer a one-page decision instead.
- The builder reviewing itself and calling that a second opinion.
- Running past the stop rule, or every agent at max effort.
- Slices that each rebuild the foundation and bloat the code; testing on mocks when real hardware exists.
