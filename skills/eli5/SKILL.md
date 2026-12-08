---
name: eli5
description: "Explains a plan, design or answer in plain language when the user is lost or checking their understanding: the simple answer first, one concrete analogy, jargon defined in passing, then the one decision the user needs to make. Settles contradictions when the user quotes two of Claude's statements that disagree, marks the user's own playback right or wrong point by point, and keeps their A vs. B framing. Use for /eli5, \"eli5\", \"explain like I'm five\", \"I don't understand\", \"I'm lost\", \"explain simply\", \"dumb it down\", \"plain English\", \"what does that mean\", \"in simple terms\", \"you said X but you also said Y\", \"am I understanding correctly\", \"is that right?\", \"so basically the decision is A or B\", \"why are we doing X\", \"that's not what I meant\". Also use before asking for approval of a large change."
---

# eli5

Purpose: make sure the user can explain the plan back before they approve it.

## Procedure

1. If the user quoted two of your statements that contradict each other, don't defend either. In one or two sentences say which was wrong, or how both are true, then give the corrected model.
2. Give the plain answer first, in 1-3 sentences a non-expert could repeat. No math or notation unless asked.
3. Add one concrete analogy from everyday life that matches how the thing actually works. One only. Drop it if it would mislead.
4. Explain the rest in short numbered steps, 5-8 lines at most. Define each unavoidable term in a few words the first time it appears, e.g. "a token (a password the tool holds)". Don't add a glossary.
5. For every threshold, delay, magic number or extra component, give the reason in one line. If there's no good reason, say so and propose a trigger that isn't arbitrary.
6. If the user wrote out their own model or checklist, answer each line: right, wrong (with the fix), or partly right. Correct only what changes the decision. Skip wording nitpicks.
7. If the user framed the decision as A vs. B, keep their framing. Pick one, or sharpen it (split B into B1 and B2), and give the tradeoff that decides it. Don't reopen the whole question.
8. If feedback seems to have been taken too literally, restate the goal behind it as one user-experience sentence ("the user shouldn't wonder whether it's still working"), and drop work that only served the literal reading.
9. If requirements are spread over many turns, list them and mark the inferred ones "(implied)". If the plan is large, estimate its size (files, lines, pages, hours or cost, whatever fits) and offer a smaller, isolated or opt-in version.
10. End with the decision: one question with its options, then stop. Don't start building or editing in the same turn.

## Output shape

```
<Plain answer, 1-3 sentences.>

It's like <analogy>.

1. <step, with any term defined in passing>
2. ...

<Point-by-point on the user's playback, if they gave one.>

**Decision:** <question>? (A) ... (B) ... I'd pick <X> because <tradeoff>.
```

## Done when

The user confirms the restated model or picks an option. No contradiction or unexplained threshold is left, and the user's playback matches yours on everything that matters.

## Don'ts

- Don't answer confusion with a longer explanation. Shorter, simpler, then stop.
- Don't defend both sides of a contradiction.
- Don't stack analogies or use one that breaks on the key point.
- Don't be pedantic about wording that doesn't change the decision.
- Don't replace the user's A/B framing with your own big option matrix.
- Don't quietly add requirements. Mark them implied.
- Don't pad with caveats, and don't start building before the user confirms.
