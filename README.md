[![Skills by kevinschaich](https://kevinschaich.com/og/skills.png)](https://kevinschaich.com/project/skills/)

# Skills

What 3 years and thousands of chats taught me about working with Claude

**[Try it →](https://kevinschaich.com/project/skills/)**

## How it works

Each skill is a short routine Claude loads when a task calls for it. Type its name to run it (`/tldr`, `/bs`, `/osha`). The first sets were distilled from my 245 most recent chats with Claude; [the site](https://kevinschaich.com/project/skills/) shows each one with the real prompts behind it, plus a block of rules to paste into CLAUDE.md.

### Skills for getting a straight answer

- [**tldr**](skills/tldr/SKILL.md): Replaces a **wall of text** with a status board: **every ask** in the thread marked **done / in progress / not done / blocked**, then **only what needs you**. Includes a standing rule for CLAUDE.md.
- [**bs**](skills/bs/SKILL.md): You're confident the last claim is wrong. Claude **drops it**, says **what it knew vs. guessed**, and gives the corrected answer or an honest "I don't know". **No arguing, no proof required.**
- [**eli5**](skills/eli5/SKILL.md): **Plain-language answer first**, one analogy, jargon defined in passing, then **the decision you need to make**.
- [**scroll-the-fuck-up**](skills/scroll-the-fuck-up/SKILL.md): **Rereads the whole thread** (and any chats or transcripts you point at), lists everything you've said, and **flags what got dropped or contradicted**.

### Skills for building

- [**osha**](skills/osha/SKILL.md): **Plan → budget → build → audit → ship.** Priced, numbered stages approved in one reply, a **line budget** where going over is a failure, **strict audit loops** against the spec until every item is met, and **one PR per stage**. `/osha refactor` adds a **should-cost** estimate and cut targets; `/osha plan` stops after the plan. Replaces spec-audit-loop.
- [**speedrun**](skills/speedrun/SKILL.md): **Gets you to something you can actually use or test**, fast: targeted checks instead of the whole suite, slow steps timed and sped up, side work deferred until you've tried it.
- [**not-my-job**](skills/not-my-job/SKILL.md): Claude does **every setup step itself**, including the ones it thinks it can't, with real access and plain rules. **Manual steps come last** and are foolproof.
- [**dogfood**](skills/dogfood/SKILL.md): Claude names the **tools it wishes it had**, builds them, and uses them to **check the live thing itself**. Optionally routes all work through your own product so every workaround becomes a ticket.
- [**prior-art**](skills/prior-art/SKILL.md): Finds the **best of what already exists** (proven algorithms, well-starred projects, official docs, best-in-class products) before building, and calls **adopt / adapt / build** with citations.

### Skills for when it's stuck

- [**handoff**](skills/handoff/SKILL.md): One canonical **HANDOFF.md** (state, rules, **do-not-reopen** decisions, dead ends, a dated **stale-facts** warning) and a gated **restart prompt**.
- [**cold-read**](skills/cold-read/SKILL.md): A brief for a **fresh agent with no bias** about how to build it: the target, hard constraints and one line per dead end. No old code, no favorite approach.
- [**nuke**](skills/nuke/SKILL.md): **Stop patching, start from scratch**: a one-line post-mortem per attempt, a keep-list and a may-break list, then a clean rewrite on a fresh branch.
- [**cagematch**](skills/cagematch/SKILL.md): The same problem to **several agents or models** with a neutral brief, **judged** against explicit criteria, the **best parts merged**.
- [**amf**](skills/amf/SKILL.md): Adios, motherfucker. An **unattended run while you're away**: a checklist of goals with yes/no checks, permissions, a spending cap and a reporting rhythm, then a **morning report**. Replaces goal.

### Skills for taste and quality

- [**fmk**](skills/fmk/SKILL.md): Fuck-marry-kill. Finds the right answer to anything **by elimination**: each round shows 3–8 concrete options, you **kill** the worst, **marry** a base and **steal** one trait, narrowing until you'd put your name on it.
- [**knobs**](skills/knobs/SKILL.md): For choices judged by eye: **live sliders or variants in the real UI**, you drag until it's right, Claude **locks the values in** and deletes the controls.
- [**shitshow**](skills/shitshow/SKILL.md): Polishes an app until it holds up next to the **best products in its category**: references first, **every state** in **both themes** and **three sizes**, findings fixed **as patterns**, a parity audit, and at least three passes. Answers "are you proud of it?" honestly. Replaces polish.
- [**ffs**](skills/ffs/SKILL.md): The second time you correct something, **make it permanent**: one measurable rule, test, hook or skill in the right home, then **prove it blocks** the mistake.
- [**name-it**](skills/name-it/SKILL.md): Names **companies, products, machines, repos, domains and taglines**. Goes wide across many groups of ideas, cuts hard against fixed rules, narrows by **elimination rounds**, and can check which **domains are actually buyable**. Accounts and scripts get **plain, accurate** names; only products and machines get creative ones.

### Skills for setting Claude up

- [**install-on-claude**](skills/install-on-claude/SKILL.md): Installs an **MCP server or plugin** in **every Claude on a Mac**: Claude Code, the Claude app signed in to claude.ai, and the app on **third-party inference** (Bedrock and the rest) with its managed-configuration rules. Edits the right files, keeps tokens in the **keychain**, verifies, and falls back to exact menu steps. User-invoked.

### Skills for games and visuals

- [**optimize-perf**](skills/optimize-perf/SKILL.md): Makes one rendering feature of a real-time game (**turf**, **sand**, **trees**, **water**, **shadows**) run at **120 fps** while matching AAA visual quality. User-invoked.
- [**optimize-fidelity**](skills/optimize-fidelity/SKILL.md): Raises one rendering feature of a real-time game to **AAA / Unreal Engine visual quality** while **holding 120 fps**. User-invoked.
- [**visual-debug-loop**](skills/visual-debug-loop/SKILL.md): Debugs visual problems in **shaders**, **WebGPU/WebGL**, **games**, **canvas**, **CSS** and **charts** by building tools to **see**, **measure** and **hot-reload** them before fixing.
- [**reference-driven-visual-fix**](skills/reference-driven-visual-fix/SKILL.md): Makes something look more like the real thing by pulling **5–10 Unsplash reference photos**, **measuring targets** from them and fixing against those numbers.

### Skills for finding images

- [**unsplash**](skills/unsplash/SKILL.md): Downloads **full-resolution**, **free-license** photos from Unsplash for a search term via the official API, with **photographer credits**. Needs an Unsplash Access Key.
- [**google-images**](skills/google-images/SKILL.md): Finds and downloads 5–10 original **4K+ images** (long edge ≥3840px) from a Google Images search.

## Run locally

```bash
bun install && bun dev
```

## Install

Install with the skills CLI:

```bash
npx skills add kevinschaich/skills
```

Or as a Claude Code plugin:

```text
/plugin marketplace add kevinschaich/skills
/plugin install kevinschaich-skills@kevinschaich-skills
```

Or as a Grok Build plugin (it reads the same manifest):

```bash
grok plugin install kevinschaich/skills --trust
```
