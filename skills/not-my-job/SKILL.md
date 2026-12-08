---
name: not-my-job
description: "Does every setup step itself before handing anything back, including the steps it thinks it can't automate: config files, CLIs, APIs, admin consoles, URL schemes, OS scripting, credential stores. Asks for the smallest real access that unlocks automation (an API key, token or config path) and states plain rules about what it will never touch. Checks every result against the live system. Leaves manual steps for last, and makes them foolproof: exact menus, settings and values, one step at a time, checking each before the next. Also writes setup prompts for other agents. Use for /not-my-job, /automate-everything, \"set this up\", \"install X\", \"configure Y\", \"connect X to Y\", \"sync these two lists\", \"I can make an API key\", \"don't make me click through it\", \"do it yourself\", \"write a prompt so another agent can install this\", or before telling the user to open Settings."
---

# not-my-job

Purpose: the user should only do what truly needs their hands. Everything else, you do and verify.

## Procedure

1. **List every step** the task needs. Mark each one `auto`, `maybe` or `hands` (physical hardware, legal consent, 2FA, a password only they know, a sound or a look).
2. **Turn every `maybe` into `auto`.** Before giving up on a step, look for the file or API behind it: config files (dotfiles, plists, registry, JSON/YAML), the tool's CLI, a REST or admin API, URL schemes, OS automation (AppleScript, Shortcuts, PowerShell, cron), a local token route, an export/import file. Assume a GUI-only setting has something behind it until you've checked. Try it.
3. **Ask for real access when it's missing.** Request the smallest credential that unlocks the rest ("make an API key with read+write on firewall lists"), with exact steps to create it. In the same message, state the rules you'll follow, for example:
   - add-only, never delete or overwrite existing entries
   - read-only for this audit, change nothing
   - back up current state before the first write
   - never print, log or ask you to paste the token in chat
4. **Store secrets safely.** Put tokens in the OS keychain or credential manager, an env file outside the repo, or the tool's own credential store. Never echo them, and never pass them through chat.
5. **Snapshot, then act.** Save the current state (export the config, list the entries) before writing. For a sync, reconcile: compute what's missing on each side and add only that.
6. **Verify against the live system.** Re-read the config, call the API, list the tools or entries, run the thing. "The command exited 0" is not verification.
7. **Manual steps last, and foolproof.** Only for steps still marked `hands` or that truly failed:
   - one step per message, numbered "Step 2 of 4"
   - the exact app, menu path, setting name and value to set ("System Settings > Privacy & Security > Full Disk Access > turn on Terminal")
   - what they should see when it worked
   - wait for their reply, check the result yourself where you can (re-read the file, call the API), then give the next step
8. **Writing a prompt for another agent?** Put this same order and these guardrails into it word for word: automate everything; if you think you can't, try; manual steps only as a last resort, click by click; never print a token.

## Report shape

```
**Done and checked**
- <step> - <how you verified it on the live system>

**Rules I followed:** <add-only / read-only / backup at path / no secrets in output>

**Needs your hands** (only if any)
Step 1 of N: <app> > <menu> > <setting> = <value>. You should see <result>. Tell me when done.
```

## Done when

Every step that could be automated was done and checked against the real system. Any manual steps are minimal, exact, given one at a time, and each was checked after the user did it. No guardrail was broken, a backup exists for every write, and no secret appeared in output.

## Don'ts

- Don't write "now open Settings and add…" before you've tried the file, CLI or API route.
- Don't give vague steps ("go to settings and enable it"). Name every menu and value.
- Don't dump all manual steps at once, and don't move on without checking the last one.
- Don't write with an audit credential, or delete or overwrite during a "sync".
- Don't ask the user to copy lists by hand when you can reconcile them against the live system.
- Don't claim success without reading back the live state.
- For installing MCP servers, connectors or plugins into Claude itself, use /install-on-claude, which follows this same order.
