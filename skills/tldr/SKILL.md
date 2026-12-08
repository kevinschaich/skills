---
name: tldr
description: "Replaces a wall-of-text reply with a status board: every ask the user made in the thread (or since the last /tldr) marked done, in progress, not done or blocked with one line of evidence, then only the decisions or info needed to continue, as questions with options. Nothing else. Also restates the full backlog before work starts so dropped asks surface early, and includes a standing rule to paste into project instructions (e.g. CLAUDE.md) so every reply takes this shape. Use for /tldr, \"tldr\", \"too long\", \"what needs my attention\", \"is it done\", \"what's left\", \"status?\", \"where are we\", \"quick recap\", \"bottom line?\", \"did you do all 5 things\", \"what else did I ask you for, before you begin\", \"list everything I asked for\", \"give me a full list of what I'm requesting\", \"got everything you need?\", \"don't make me repeat myself\"."
---

# tldr

Purpose: show the user what they asked for, whether each is really done, and what you need from them, in the fewest lines.

## Modes

- **Rewrite** (default, after work has happened): restate the last reply, or the whole thread if asked, in the shape below.
- **Before you begin** ("what else did I ask you for", "before you begin", "got everything you need?"): same checklist, but do no work in this turn. End with "What's missing or wrong?" and wait. Start only after the user confirms.
- **Condense** (asked to turn the list into a spec, a message to someone else, a ticket or a checklist): cut one step at a time, and after each cut check the meaning survived.

## Procedure

1. Find the window: every user message since the last /tldr, or since the start of the thread. Include turns from before any compaction or summary, plus notes, todo lists and plans from the session.
2. Pull out every ask from the user's messages only: direct requests, corrections ("no, I meant..."), constraints, and preferences stated in passing. Your own ideas and suggested next steps are not asks.
3. Add asks that only show up in reactions or complaints. Mark each one `(inferred)`.
4. Merge duplicates. If a later ask replaced an earlier one, keep the later one and say what it replaced. Don't drop it silently.
5. Give each ask one status, and only on evidence:
   - ✅ done: verified this session (test output, command result, screenshot, file or doc read back, message confirmed sent). Being written is not being done.
   - ⏳ in progress: started, not finished or not yet verified.
   - ❌ not done: not started, or skipped. Say which.
   - ⚠️ blocked: can't continue without something from the user or the outside world.
   If something was claimed but never checked, mark it ⏳ and write "unverified".
6. Write "Needs you": only the decisions or info without which work can't continue. Phrase each as a question with its concrete options, and put your pick first if you have one. If nothing is needed, write "Nothing."
7. Send the reply and stop.

## Output shape

```
**Asks**
1. ✅ <ask in the user's words, short> - <evidence: test passed / file or doc path / command result>
2. ⏳ <ask> - <what's left, or "unverified">
3. ❌ <ask> - <not started / skipped because...>
4. ⚠️ <ask> (inferred) - <what it's waiting on>

**Needs you**
- <question>? (a) <option>, recommended (b) <option> (c) <option>
```

Group by project or area only when there are more than about 8 asks. Number every ask so the user can answer "3: b".

## Done when

Every ask in the window is listed once, numbered, with a status and one line of evidence. Inferred asks are marked. Every open question has options. The reply has nothing outside the two sections.

## Don'ts

- No preamble, no recap of how you did it, no "next steps", no closing offer, unless the user asks.
- Don't mark ✅ on intent, on "should work", or on a step you didn't check.
- Don't list only the last few turns or only what survived compaction.
- Don't present a guess as something the user said. Mark it inferred.
- Don't pad the list with your own ideas, or "Needs you" with questions you could answer yourself by checking.
- Don't start work in the same turn as a before-you-begin list.
- When condensing, don't drop the one detail that changes the meaning.

## Standing rule (paste into project instructions, e.g. CLAUDE.md)

End every reply with a status board and nothing after it: a numbered list of every ask I've made since the last board, each marked ✅ done (verified this session, with one line of evidence), ⏳ in progress, ❌ not done or ⚠️ blocked, with inferred asks marked "(inferred)" and only my asks, not your ideas; then "Needs you", listing only the decisions or info you need to continue, each as a question with its options. Cut the preamble, the account of how you did it, and next-step suggestions unless I ask for them. Before starting a batch of asks in a long session, show the list first and wait for me to confirm it.
