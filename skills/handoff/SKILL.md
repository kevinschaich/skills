---
name: handoff
description: "Merge every scattered plan, prompt and handoff note into one canonical HANDOFF.md in the project: where things stand, standing rules, \"do not reopen\" decisions with reasons, dead ends, things that will bite you, next steps and a dated stale-facts warning. Deletes or points away from stale docs, commits if versioned, and outputs a short restart prompt, gated for takeovers so the next agent replies with file:line evidence it read the plan and waits for a go before acting. Use when context is filling up, before compaction, at the end of a day, before switching models, tools or surfaces, handing off to a teammate or launching a side session, or on \"/handoff\", \"update handoff.md\", \"give me a prompt for after compaction\", \"handoff prompt for tomorrow\", \"we're at N% context\", \"write a brief for another agent\", \"save where we are\", \"wrap up for today\"."
---

# Handoff

Turn everything this session knows into one file in the project (repo, docs folder or shared drive) and a restart prompt, so the next session continues instead of re-arguing.

## Procedure

1. **Act early.** Run with room to spare (around 60-80% context), not at 95%. If already near full, write the doc first and polish later.
2. **Gather.** Find every plan, prompt, notes and handoff doc in the project (`*plan*`, `*handoff*`, `*prompt*`, `docs/`, AGENTS.md / CLAUDE.md). Check working state: for code, branch, uncommitted changes per repo, open PRs, other checkouts or chats pushing to the same branch; otherwise, which drafts and files are current and who else is editing them. Note how to reach each machine, environment or account.
3. **Rewrite one canonical doc** (default `HANDOFF.md` at the project root, or the existing canonical name). Write it from scratch; never append to an old one. Use the sections in the template below.
4. **Retire stale docs.** Delete or archive docs whose content is now in HANDOFF.md. If one must stay, replace its body with one line: "Superseded by HANDOFF.md." List what you removed.
5. **Self-check as a fresh agent.** Re-read the doc with no memory of this chat. Could you start without asking what the goal is? Look for missing budgets, method, what to keep or remove, access, how to run or check things. Fix the gaps.
6. **Commit** the doc and the cleanup if the project is versioned (branch first if on the default branch and the repo requires it); otherwise save it next to the work.
7. **Output the restart prompt** (template below): one line for a simple resume, the gated brief for a takeover by a new day, model, surface or agent.

## HANDOFF.md template

```
# Handoff: <project> — updated YYYY-MM-DD
> These facts were true on YYYY-MM-DD. Sizes, versions and what is running will drift,
> and another checkout, chat or person may be ahead. Pull `<branch>` (or reopen the latest files) and re-check before you act.
## Files to read first
## Where things stand        (done / in progress, with file paths; how to reach each machine or account)
## Goal and success measure  (numbers)
## Standing rules            (budgets, how changes ship, checks to run, what not to touch)
## Do not reopen these       (- decision — reason)
## Dead ends                 (- what was tried — why it failed)
## Things that will bite you
## Uncommitted changes       (per repo or file)
## Open questions
## Next steps                (numbered; first step concrete enough to start now)
```

## Restart prompts

Simple resume:
```
Read HANDOFF.md and continue with <next step>. <The one or two rules that matter most.>
```

Takeover (the gate):
```
Read HANDOFF.md and follow it exactly. Pull <branch> (or reopen the latest files) first; others may have changed it.
"Do not reopen these" items are settled; their reasons are in the doc.
Before changing anything, reply with:
1. A few lines on what you understand the work to be, and anything that looks wrong, stale or contradictory.
2. file:line evidence that you read the plan, and for the first step's claims (e.g. each item to delete is unused).
3. How you will verify against the live system before acting.
Then wait for my go.
```

## Return to the user

The path of HANDOFF.md (and commit, if versioned), the list of stale docs removed or redirected, and the restart prompt in a code block ready to paste.

## Done when

- One saved canonical doc with every section and the dated warning.
- No stale plan doc left that could mislead the next agent.
- A fresh agent could start, prove it read the plan with file:line evidence, and stop at the gate.

## Don'ts

- Don't append to an old handoff; outdated plans survive that way.
- Don't list a decision without its reason, or it gets reopened.
- Don't state facts without a date.
- Don't capture only the work's state; include ops, access and how to run or check things.
- Don't put secret values in the doc. Name the keys and where they live.
- Don't let the next agent change anything before the evidence reply and the user's go.
