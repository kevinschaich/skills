---
name: scroll-the-fuck-up
description: "Reset on what the user already said. Reread the entire conversation, plus any past chats, meeting transcripts, emails, docs, tickets or logs they point at, list every requirement, decision and preference they stated, flag what was dropped, contradicted or asked twice, then continue in line with it. Also gap-checks a result against the original source, and mines many chats or feedback logs for recurring friction. Use for /scroll-the-fuck-up, /scroll-up, \"read what I already said\", \"scroll up\", \"I already told you\", \"I said this earlier\", \"we already went through this\", \"did you even read\", \"find the chat\", \"read the entire chat\", \"from our call today\", \"read the transcript\", \"what are we missing\", \"you forgot\", \"stop asking me again\", \"read all chats for all users\", or before redoing research or a redesign that may repeat earlier work."
---

# scroll-the-fuck-up

Replace guesses about intent with what the user actually said, then keep going.

## Procedure

1. **Gather every source.** The whole current conversation from the first message, not just the last few turns. Plus anything the user points at: an earlier chat (search past sessions; if unsure, show the top 2-3 matches and pick with the user), a pasted or linked meeting transcript, emails, docs, tickets, notes, code. Read each one in full, messages only, not tool output. An excerpt keeps the conclusion and loses the reason.
2. **Extract, in order, with quotes.** Every requirement, constraint, decision (with its reason), preference (tone, tools, format, things to never do), name, and anything already done or ruled out. Quote exact wording when names, numbers or rules matter. Note where each came from (message number or source).
3. **Check the current state against that list.** For each item mark it: kept, dropped, weakened, contradicted, or re-asked (you asked the user something they already answered). Compare against the original source, not against the last draft; long loops drift one round at a time.
4. **Report** in the format below. Keep it tight.
5. **Continue the work** in line with the list. Fix what was dropped or contradicted. Don't ask anything already answered. Say what you reused and what you are not redoing.
6. **Respect exceptions.** If the user is deliberately revisiting an old decision, the newest statement wins; say which one you are following. If a source point belongs elsewhere (another doc, a later phase), propose it as out of scope and let the user cut it; apply only approved fixes.

## At scale: many chats or logs

When the source is "all chats for all users" or any large set of conversations, tickets or feedback:
1. Set up bulk read access to the messages (and tool calls or results, if any) on every surface in scope (chat apps, team messaging, support tickets, others), so you can read the evidence without a prompt per item.
2. Read every chat in scope, not a sample. Pull out frustrating moments (retries, corrections, errors, complaints) and group them by root cause, with links to example chats.
3. Save the ranked list where later sessions can find it. Let the user set priorities, fix the top ones, then reread everything to confirm nothing was missed.
4. Keep private user content out of places it shouldn't go.

## Output

```
Sources read: <current chat (N messages)>, <other sources>

What you've told me:
1. <requirement / decision / preference> - "<quote>" (msg N / source)
2. ...

Dropped or off-track:
- <item> - <dropped | contradicted | weakened> - <where> - fix: <what I'll do>
Asked again (sorry):
- <question I re-asked> - you answered: "<quote>"

Continuing: <one line on the next step, in line with the above>
```

If nothing was missed, say so in one line and carry on.

## Done when

Every stated requirement is either in the result or an approved exception, no earlier decision is contradicted without the user choosing it, nothing already answered is asked again, and the work has resumed. For log mining: a saved, ranked list of frustrations with root causes and evidence, and a second full read found nothing new.

## Don'ts

- Don't skim the last few turns and call it a reread. Start from message one.
- Don't stop at the first matching excerpt or pick a similar but wrong session.
- Don't paraphrase rules or names that need exact wording.
- Don't gap-check against your own latest draft instead of the original source.
- Don't re-ask, re-research or re-decide things already settled.
- Don't treat old decisions as fixed when the user is clearly revisiting them.
- Don't generalize from anecdotes when the transcripts are available.
