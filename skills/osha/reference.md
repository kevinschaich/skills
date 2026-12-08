# osha templates

## Plan + budget (phases 1-2, one reply)
```
Scope: <one line>   Mode: new build | refactor | doc <path> steps N-M   Fence: planning only, nothing edited
Baseline: <independent tool, e.g. tokei> <total> (core <n>, left alone <n>); counter matches (+/-<n>: <reason>)

| # | Stage (you can now...) | +/- lines | Files | Arch | Buys you | Quick/Big | Target | Rec |
Overall target <n> | Hard cap <n> | Rule: a stage over its target is a failure.

Stage 1 acceptance: 1.1 ... 1.2 ... 1.B budget: core <= <target>
  Delete: ...   Manual test: ...
Branches: Q1 if X -> ..., else -> ...
Questions: 1. ... 2. ...
Reply "do 1-3", "all", "2 change to X", or "plan only".
```

## Should-cost (refactor mode, before stages)
```
| Component | Costs now | Platform already does | Should cost | Gap | Why (accidental / duplicates platform / speculative / real need) | Keep: risk | Replace: risk | Verdict |
Target design: ...   Smallest safe first step: ...
```
Verdict is keep / shrink / replace / delete. Record the decisions in the plan doc so later sessions don't drift back.

## AUDIT.md layout
```
# AUDIT: <scope>  branch <B>  source <doc or plan>
Budget: target <n>/stage, cap <n>. Rule: over target = FAIL. Quality bar: ... Priority: ...
## Checklist
1.1 [S3.2] "<exact doc words or plan item>"
## Progress
<stage, commit, items touched>
## Round <n> - <timestamp>
```

## Audit round
```
Round 2 - Stage 1: 7/9 MET   (new items this round: 1)
| Item | Status | Evidence (file:line, command, output) | Fix |
Out of scope (ignored): ...
```

## Budget, after every stage
```
Stage 3: FAIL   (target 2,000 | cap 14,200)
| Measure              | Covers     | Old    | New    | Target | Result |
| loc.sh core          | src/ (all) | 4,120  | 2,310  | 2,000  | FAIL +310 |
| loc.sh total         | whole repo | 11,400 | 9,870  | 14,200 | under cap |
| tokei (independent)  | whole repo | 11,431 | 9,902  |   -    | matches script (+32: <reason>) |
| git diff --shortstat | this stage |   -    | +612 / -1,940 | net removal | PASS |
Biggest offenders: <file  lines  bar>
Next: <cuts to reach target, with estimated lines each>
```
New build: the Old column may be dropped. Results are PASS or FAIL only.

## Final report
```
| Stage | Items MET | Blocked | Rounds | Lines est / actual | Budget | PR |
Breaker fired: yes/no
Blocked: <item> - <reason> - <what would unblock it>
Original requests: <request> - done / partial / blocked / not started
Stale downstream surfaces: docs, READMEs, changelogs, project pages, repo descriptions
Next unbuilt doc steps: ...   AUDIT.md: <path>
```
