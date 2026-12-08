---
name: cagematch
description: "Send the same question or problem (code, design, research, writing, a plan, a decision) to several independent agents or models (subagents, other models, whatever is available) with a neutral brief and a distinct angle each, then judge the results against explicit criteria, disqualify ones with named flaws, merge the best parts and credit what each contributed. Covers bake-offs, parallel exploration and second-model sign-off. Use for /cagematch, or \"we have 3 potential fixes\", \"select the most robust one\", \"best of both worlds\", \"their outputs are in…, incorporate anything we missed\", \"double check this with X\", \"once you both agree\", \"give me 20 options, 1 per agent\", \"fan out\", \"look at it independently\", \"deep research\", \"second opinion\", \"which is best\", \"pit them against each other\", or when one agent keeps finding only the obvious answer. Also: /cage-match."
---

# cage-match

Purpose: get several independent answers to one problem, then pick and merge on the merits so no single model grades its own work.

## Procedure

1. **Fix the problem and the criteria.** Write one neutral brief: the problem, hard constraints, hard filters (numbers, license, price, recency, compatibility), the kill list of options already rejected, and the output shape ("best 3", "one patch"). Leave out chat history, earlier suggestions and the user's preferred answer. Write the judging criteria now, before results arrive: correctness (bugs or errors found), robustness, filter pass/fail, fit to constraints and audience, any strength the user said to keep.
2. **Set the budget.** Default N = 3 for a bake-off, 5 for exploration; use the user's number if given. Use the stated effort level, not max by default. Stop rule: stop when one candidate passes every criterion with no named flaw, when a review round returns no new issues, or after 2 rounds. Don't add agents to break a tie; present the tie.
3. **Assign distinct angles.** Each agent gets the same brief plus one non-overlapping angle: a model, a search term, an approach, a persona or audience, an analog from another field with the same tension, or a different starting point (e.g. open-source projects instead of products). For research, require pass/fail against each filter, numbers from one consistent source, a link for every key claim, and primary sources (code, data, papers, docs) over marketing pages.
4. **Run in parallel.** Launch all at once with access to the real material (files, data, docs), not a summary. If the user adds a cross-cutting question mid-run, send it to every agent so results stay comparable. On long runs, post total % done on a timer.
5. **Collect and label.** Number each candidate with its source. If the user pasted outputs from other tools, those are candidates too. Read every one in full.
6. **Disqualify with reasons.** Check each against the real code, docs or requirements. Name the defect: a factual error or unsupported claim, silent fallback, deprecated API, missing edge case, unhandled error, failed filter, kill-list item. Never disqualify for style alone.
7. **Merge.** Build one version from the strongest piece of each survivor and note where each piece came from. For files, write to a new folder (e.g. `v2`); never overwrite the originals. Keep the strengths the user named.
8. **Final pick.** If several merged versions remain, list only the real differences, judge each on robustness, and pick one. Don't favor your own draft, the longest, or the last one read.
9. **Sign-off (plans).** Send the plan to the named reviewer (another model or agent) with the real material and every hard requirement, including late ones. Revise or argue back point by point until both agree, or loop built work through the reviewer until it returns nothing. List any disagreement left.
10. **Parallel builds.** If the job is a big build rather than a choice, split it by feature (vertical slices), not by layer: a short foundation pass for shared layers first, then one slice per agent that reuses those interfaces, checks its slice end to end on the real target, then reviews and fixes. Afterwards, check for duplicated layers or content and fold duplicates back.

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
- Slices that each rebuild the foundation and bloat the result; testing on mocks when the real target is available.
