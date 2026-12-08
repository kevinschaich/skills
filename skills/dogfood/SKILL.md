---
name: dogfood
description: "Partway through work, reviews what the agent keeps doing by hand and which tools it wishes it had, builds those tools, and uses them to check the live thing itself instead of asking the user to look, capturing the exact moment something breaks. Optionally the user removes its direct access (shell or SSH on the target), so all work goes through the user's own product or tools and every workaround becomes a ticket. Ends with an honest review of the tools as a backlog. Use for /dogfood, /build-your-tools, \"what tools are you missing\", \"build the tools you need\", \"dogfood <product>\", \"eat your own dog food\", \"check it yourself\", \"you're not allowed to touch X directly\", \"why aren't you using the new tool\", \"you look at them\", \"there's a screenshot tool\", \"use mine\", \"screenshot it when…\", \"look again\", or before asking the user to check something."
---

# dogfood

Purpose: turn the agent's own friction into tools, then make it look at the real thing itself.

## Procedure

1. **Audit the session.** List every action done by hand repeatedly (default: 3 or more times): raw shell, curl, ssh, browser capture, one-off scripts, copy-paste between tools. Give each a count.
2. **Name the missing tools.** Also ask: "what tool would have made the last hour easier?" For each, write a name (what it does, not where it lives), its arguments, what it returns and how it fails. Put it where it belongs: the product's MCP server or CLI, a dev-only API route, or a project script.
3. **Build, reload, call each one once** with a real input and check its output. From here on the standing rule is: if a tool is missing, create it, reload, use it. Don't fall back to the raw shell.
4. **Dogfood mode (when the user asks, or when direct access is removed).** Stop all direct access to the target (shell, SSH, direct DB, editing files on the host). Do everything through the user's product or tools. When you struggle, work too hard or lack a tool, that's a product gap: write it as a ticket (what you tried to do, what was missing, the workaround you'd have used), and fix it now if it blocks.
5. **Check it yourself before asking.** Before asking the user to open, look at or test anything, list the access you have (screenshot, browser, logs, the product's own tools). If any of them can answer the question, use it.
6. **Use the real target.** Test the running app, device or pipeline, not a harness, mock, stale image or your own stand-in. If you were using a stand-in, say so and switch. For first-run flows, reset the relevant state, but ask before deleting anything the user owns.
7. **Capture the failing moment.** Reproduce the exact moment (the corner of an animation, the state change, the slow frame) and capture it with a screenshot, frame sequence, log or measurement. Describe what the capture shows, not what the code is supposed to do.
8. **Fix, then capture the same moment again.** Repeat until that capture looks right.
9. **Catch old habits.** If you reach for the old tool instead of the new one, stop and write exactly what the new one lacks ("no scroll argument", "drops the timeout"), then fix it.
10. **Review the tools** at the end, in the shape below.

## Report shape

```
**Tools built:** <name> - <what it does> - <times used this session>
**Checked myself:** <what you verified with them, with the capture or measurement>
**Gaps / tickets** (prioritized)
1. <what I tried to do> - <what was missing> - <workaround used, if any>
**Unused or awkward:** <tool> - <why>
```

## Done when

Every repeated manual action has a tool or a stated reason not to. The last stretch of work used no raw shell or old-capture fallbacks (and no direct target access in dogfood mode). A capture of the exact failure moment on the real target shows the defect is gone. Nothing was handed to the user that your own tools could have checked. The tool review is written.

## Don'ts

- Don't build tools and then never call them.
- Don't write vague gap reports ("it didn't work"). Name the missing argument or action.
- Don't quietly use the banned escape hatch in dogfood mode. If you must, say so and file it as a ticket.
- Don't ask the user to be your eyes when you have a screenshot or browser tool.
- Don't screenshot an idle frame of an animation, or benchmark a stand-in instead of the real pipeline.
- Don't explain away a visible difference. Look again.
- Don't delete user state or make destructive changes on a live system without explicit approval.
- For a visual or rendering bug specifically, /visual-debug-loop goes deeper on capture and hot-reload tooling.
