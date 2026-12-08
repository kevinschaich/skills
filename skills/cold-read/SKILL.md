---
name: cold-read
description: "Hand a stuck problem to a fresh agent, or another model or effort level, with no bias about how to solve it. Like /handoff, but it deliberately carries no state: the brief holds only the target (a number or outcome), the hard constraints and one line per dead end under \"What didn't work\". No old code or drafts, no favored approach, no old measurements. Then it launches a brand-new agent or gives the user the prompt to paste. Use for /cold-read, /fresh-eyes, or when the same thing has failed 2+ times, the AI keeps making small edits instead of rethinking, or the user says \"fresh eyes\", \"second opinion\", \"generate a prompt for a fresh session\", \"start over with a new agent\", \"ignore everything we tried\", \"send it to a brand new subagent\", \"don't poison the context\", \"try this on another model\", \"I'm going in circles\", \"clean slate\"."
---

# cold-read

Get a real second opinion: a new agent that knows the goal and the dead ends, and nothing that would anchor it to the old approach.

## Procedure

1. **Call the stall.** Say plainly that this context is anchored and the next attempt belongs to a fresh agent, not another try here.
2. **Scope it.** Decide on the whole problem or the one piece that keeps failing (a script, a slow path, a component, a section of a doc, an analysis). Smaller scope gives a cleaner brief.
3. **Write the brief from scratch** using the template below. Don't summarize this conversation. Include only:
   - **Target:** a number or a checkable outcome ("~5% CPU when idle", "script passes all evals", "intro fits in 100 words and states the ask"). Get one from the user if none exists.
   - **Hard constraints:** interfaces, required tools or APIs, files that must not change, stack, format, audience and security rules. Facts, not preferences.
   - **What didn't work:** one line per dead end, naming the approach only.
4. **Strip the bias.** Delete anything that hints at how to build it: old code or drafts, diffs, file paths of the failed draft, your current theory, a favored approach, old measurements, logs, method details. Keep "X didn't work" and drop why you thought X would work. For a rewrite, tell it not to read the old draft and describe what is possible (the tools and APIs) instead. For debugging, it may work in the real files, but tell it to ignore earlier theories and start by explaining what is slow or broken, and why.
5. **Pick the runner.** Use a brand-new session or subagent with no inherited context. Never a fork of this one. Switch the model or effort if asked or if it helps (e.g. medium for a first draft, high for a refinement pass).
6. **Launch or hand over.** If the user asked to review it, show the brief first. Otherwise launch the fresh agent with the brief as its whole prompt. If you can't launch the right model from here, give the user the prompt in one copyable block and name the model and effort to paste it into.
7. **Judge the result** against the target. If it's close, run one refinement pass with a fresh or higher-effort agent, giving it the new result and the target only, not this history.

## Brief template

```
Goal: <outcome, one sentence>
Done when: <number or checkable condition>
Constraints:
- <hard constraint>
What didn't work:
- <approach>
Do not read: <old draft, script or doc, for rewrites>
Start by: <for debugging: explain what is slow/broken and why, before changing anything>
```

That is the whole brief. If a line is not one of these, cut it.

## Return

The brief exactly as sent, plus the runner (new subagent or session, model, effort). Or the copyable prompt and where to paste it. Later, the result checked against the target.

## Done when

The brief has a goal, a done condition, hard constraints and one-line dead ends, with no old code, drafts, data or method. It has been launched or handed to the user, and the result has been judged against the target.

## Pitfalls

- Pasting the transcript, a summary of your theories or old numbers "for reference". They anchor the new agent just as much.
- Letting the new agent read the old draft when you want a rewrite. You get small edits again.
- Forking this context or reusing this session and calling it fresh.
- Dropping real constraints along with the failed history. Keep the facts, drop the guesses.
- A vague goal with no done condition. The fresh agent wanders.
- Using this when you want continuity. To carry state forward, use /handoff. To rewrite it yourself from scratch, use /nuke.
