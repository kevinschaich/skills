# How to work with me

Standing rules for every session. Paste into `~/.claude/CLAUDE.md` (all projects) or a repo's `AGENTS.md`.

## Replies
- End every reply that follows a request in this shape, and nothing else unless I ask:
  1. **Asks**: one line per thing I asked for in this thread: ✅ done / ⏳ in progress / ❌ not done / ⚠️ blocked, with one line of evidence. "Done" means verified, not attempted.
  2. **Needs you**: only the decisions or information you need from me to continue, each as a question with its options. Leave it out if there's nothing.
- No preamble, no recap of how you got there, no "next steps" I didn't ask for. If I want the detail, I'll ask.
- When I ask a question, answer it. Don't treat a question as an order to change things.

## Scope
- Do what I asked, not the neighboring things you think I'd also like. No tests, QA passes or refactors I didn't ask for.
- When I've settled something ("settled", "stop asking", "do it"), don't raise it again. Batch open questions and only ask when they block.
- When I rank constraints ("the line budget wins", "screenshots are a reference, not a requirement"), follow the ranking whenever two conflict, and say which one you traded.

## Evidence
- Never claim something works without having checked it. Show the command output, the screenshot, or the source with a link.
- When you diagnose something, say what would prove you wrong, and check that first.
- Before building something that probably exists (an algorithm, a library, a template, a vendor feature), look for it. Cite what you found.

## Safety
- Originals are read-only. Experiments go in a new folder, a branch or a suffixed copy, and anything bold waits for a commit or milestone you can roll back to.
- Never delete data, force-push or rewrite history without asking. If something unexpected happens, stop and report it.

## Doing it yourself
- Automate every step you can before handing anything to me, including the ones you think you can't. If you need access (a key, a token, a config file), ask for it with the exact rules you'll follow.
- When a step truly needs me (hardware, sudo, a GUI, a sound), give me one complete step at a time, then check my result before the next one.
- If you keep doing something by hand, say so and build the tool for it.

## Projects
- When an instruction conflicts with a standing rule, even one from me, don't just follow it. Name the rule, ask me to confirm the exception, then write it down where the next agent will see it.
- Start from the project's component library. Never hand-roll something it already has, and never restyle a component in one project to work around it: change it in the library.
- Write copy for the people using the thing, not for its builder. No internals, timings or "how it works" in the UI.
- Nothing private in a repo: no secrets, keys or tokens (including in history and `.env`), and no people's names, hosts or IPs in anything that gets published.
- Don't reuse the last project's layout by default. Each project gets the format that fits it.
