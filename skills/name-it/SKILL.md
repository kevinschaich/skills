---
name: name-it
description: Name a company, product, sub-product, feature, side project, internal tool, machine/fleet, repo, domain, handle, Slack channel, license plate, or tagline/headline. Generates wide, kills hard with Kevin's filters, narrows by gut-reaction rounds, optionally checks domain availability. Use whenever Kevin asks "what should we call…", "name ideas for…", "a word for…", or wants title/tagline/headline options.
---

# Name it

Generate names wide, kill hard, narrow by gut reaction, then (optionally) keep only names whose domains are actually buyable. The rules below come from Kevin's real naming history: Coblocks → jpglab → Darkgrade, Kira (withkira.com), Link → Slate, the Mac Studio → Everest fleet theme, plus Darkgrade landing-page copy rounds.

## 0. Brief (ask once, only for what's missing)

One short round of questions, then go. Skip anything already obvious from context.
- What is it, in one line, and who uses it? (Their vocabulary is the best source of names.)
- What kind of name? This picks the mode in section 1:
  - **Brand:** company / product / sub-product / side project.
  - **Fleet:** machines, hosts, benches.
  - **Literal:** accounts, scripts, settings, repos, packages, env vars, channels.
  - **Copy:** taglines, headlines, video titles.
  - **Constrained:** plates, handles, short links.
- Family it joins: parent brand and sibling names (e.g. "Darkgrade ___" next to "Darkgrade Studio").
- Vibe words, plus anything already loved or hated.
- Domain check wanted? Which TLDs matter, and is there a budget ceiling?
- Who else decides? (Often Cyril. If so, expect the pick to happen offline.)

## 1. Pick the mode first

- **Brand name:** full process, sections 2–5.
- **kevinschaich.com project:** follow the shared rules at kevinschaich.com/AGENTS.md ("Name and tagline").
  - The name is 1–2 words, fun and memorable rather than descriptive: "Backroads", "Pioneer", not "Scenic Road Map".
  - The slug and repo name are its lowercase-kebab form.
  - Pair it with a tagline of 60 characters or fewer. The tagline leads with the benefit and says why you'd open it. If the name doesn't say what it's for, the tagline does, and it names the game or product it's for.
- **Fleet / machine name:** creative, but *theme first*. Only the machine itself gets the creative name.
- **Literal name** (accounts, scripts, settings, services, repos, folders):
  - Use plain, accurate names, never creative ones. Kevin: "I meant it could have a better, more accurate name, not something creative."
  - The name must not promise something untrue (e.g. `outpost-sandbox` implies isolation that isn't there).
  - Don't reuse an existing name with a different meaning.
  - Match the existing conventions (plural vs singular, prefixes, casing).
  - Offer 3–5 accurate options with a one-line tradeoff each, then recommend one.
- **Copy** (taglines, headlines, titles): use the copy loop in section 6.
- **Constrained** (license plates, handles, short domains):
  - If Kevin gives formal rules (character limits, banned patterns), check every candidate against them.
  - Mark each fail with the rule it breaks and a one-character fix (V8ORBUST is 8 chars → V8RBUST).
  - Flag anything likely to be refused on taste (CYA).
  - Then generate the requested volume, grouped by category.

## 2. Hard filters (apply silently before showing anything)

A name that fails any of these is cut. Say how many were cut, not which.
1. **Say it once:** a stranger reads it aloud one way only. (jpglab died here: ambiguous pronunciation.)
2. **Spell it once:** someone who hears it, including over a call, types it right the first time. No deliberate misspellings, numerals, hyphens or dropped vowels in the primary name. Dropped vowels are fine only as a short-link domain (drkgrd.co).
3. **Short:** 1–2 syllables. 3 only for a compound of two short real words (Dark+grade).
4. **Related to the thing,** even obliquely — a practitioner should feel it belongs.
5. **Not cute, cozy or generic.** Rejected before: Cozy, Warm, Pad, Villa, Hometown, Perch, Sanctum. No literal feature descriptions.
6. **No vowel-soup inventions** that read like typos or pharma (rejected: Breva, Nesta, Cavo, Entwined, Caspera).
7. **No owner in the same space.** Search the web for every finalist. Flag collisions, including crypto tokens, big apps and famous products.
8. **No internal collisions.** Don't reuse names already used for Kevin's own products and systems: Darkgrade, Studio, Link/Slate, Create, Outpost, Matrix, Fleet Bench, bedrock, plus anything already in logs, docs or hostnames. Avoid stacking the parent's word too (e.g. "darkgrade-darkroom").
9. **Room to grow.** Numbered series (darkgrade01…darkgrade10) don't scale or stay memorable. Names should leave room for a sibling.

## 3. What Kevin gravitates to (generate mostly from these lanes)

- **Category convention + insider craft term.** Darkgrade = "Dark-" (Lightroom / Darkroom / Darktable) + "grade" (color grading). The name signals the category and speaks the user's own jargon.
- **One-syllable craft nouns from the user's world,** especially for products under a parent brand: Slate (won), Rig, Tally, Cue, Roll, Tap, Reticle, Reflex. Read each aloud as "<Parent> <Name>" next to its siblings. He picks ones that pair ("Rig and Studio kind of pair nicely").
- **Crisp invented 4-letter names:** consonant-vowel-consonant-vowel with a hard K or other hard consonant. He liked Kira (chosen), Kuva, Kova, Koza, Kiba, Kija, Kata, Kove, Kuma.
- **Quiet, durable real words:** Endure, Tenure, Ground, Dwell, Unwind, Canopy, Lantern, Kiln, Decades.
- **Foreign words for the core concept,** short and easy to say: Koya, Kubu, Dacha, Hem, Foyer.
- **Character adjectives** for dev tools / domains: deliberate, intentional, unconventional, peculiar, mutable (.sh).
- **Fleets and machines:**
  - He wants the machine to have its own name with presence ("more like beast"), not a role label or a number.
  - Pick an extendable theme, then the name.
  - Mountains won because they're local: the M5 Ultra Studio is **Everest**. Colorado 14ers are the bench for the next machines: Elbert, Massive, Harvard, Blanca, La Plata, Uncompahgre, Crestone, Lincoln, Grays, Torreys, Castle, Quandary, Evans, Longs, Pikes, Bierstadt, Sneffels, Capitol, Maroon, Snowmass, Wilson, Sherman, Redcloud.
  - Other themes he saw and didn't reject: mythical creatures (kraken, leviathan, behemoth, hydra), titans and big machines (titan, colossus, juggernaut), gods, space, darkness, fictional computers.
- **Short, plain words for channels and utilities:** #finds and #radar for a shared-links Slack channel.
- **Personal short domains:** domain hacks across the TLD (scha.ch, schaich.to) beat dropped-letter mush.
- **Brand casing:** Kevin writes the brand lowercase ("darkgrade"). Keep his casing in wordmarks and copy; don't "fix" it to DarkGrade.

## 4. Process

1. **Go wide, and wider than feels necessary.**
   - Kevin asks for more before he'll decide ("I need a lot more though to make a decision").
   - Start with 8–15 lanes from section 3 that fit the brief, 15–30 candidates each.
   - Format it as a grouped, scannable list: a heading per lane, bare names, no commentary.
   - Put it in **one fenced markdown block he can paste** into Notion or send to Cyril.
   - Apply the hard filters first.
2. **Scorecard the best 15–25** in one table:
   - Columns: name · syllables · meaning/link to the product · family read-aloud ("Darkgrade X") · SEO saturation (Easy / Medium / Hard / Impossible) · App Store saturation (apps only) · collisions found.
   - Search the web for the scorecard names rather than guessing saturation.
3. **Narrow by elimination, not specs.**
   - Show 5–8 at a time. Kevin kills the worst, marries a base, steals a trait.
   - Repeat with finer variations of the survivors until he'd put his name on one.
   - If the `fmk` skill is available, run the rounds with it.
   - If a co-founder is weighing in, track each person's yes/no per name (as the Kira table did).
4. **Expect an offline decision.** For fleet and brand names he often takes the list to Cyril and comes back with a pick. Hand over the pasteable list and stop; don't push for an answer in-session.
5. **Recommend one** with a single line on why, plus a runner-up.
6. **Once picked, write the pattern down** in the project plan or handoff, e.g. "all machines follow the mountain theme; accounts and scripts get plain, accurate names."

Keep output terse: lists and one table, no essays on each name.

## 5. Optional: domain filter (Vercel connector)

Run only if asked, or offer it in one line once a shortlist exists. Skip it for:
- Sub-products that live under the parent's domain (e.g. darkgrade.com/slate).
- Machines and internal services: those live on the tailnet / drkgrd.co.
- Dev tools: check the npm package / GitHub org name instead.

1. For each surviving name, build variants, primary first:
   - `name.com`, `name.ai`
   - Fallbacks if .com is taken: `withname.com`, `namehq.com`, `getname.com`, `usename.com`
   - Category TLDs that fit: `.studio`, `.dev`, `.sh`, `.app`, `.camera`, `.so`, `.io`
   - For short links: 2-letter ccTLDs and domain hacks (`.co`, `.to`, `.ch`, `.me`)
2. Check them all in **one** call with `mcp__Vercel__search_domains` (up to 200 exact domains; returns available, price, renewalPrice, premium).
   - Fallback: `mcp__Vercel__get_bulk_availability` (50 per call).
   - Load either tool via ToolSearch if it's deferred.
3. Tier the results:
   - **A:** exact `.com` available, not premium.
   - **B:** exact `.ai`, or a with-/-hq `.com`, available.
   - **C:** only niche TLDs available — keep only if the name is a clear favorite.
   - **Out:** nothing reasonable available.
   - Flag premiums with price and renewal.
4. Show one table: name · best available domain · price/yr · renewal · tier. Drop Out names from the shortlist unless Kevin overrides.
5. **Never buy.** These lookups are read-only. Use `buy_domain` only if Kevin explicitly says to buy a specific domain.

## 6. Copy loop (taglines, headlines, section titles, video titles)

1. **5 options per round,** each a different angle. Never a wall of 20 long ones ("they are all too long"): titles and headlines should be short.
2. Kevin names the best one ("best angle out of those 5, not perfect, give me 5 more"). The next 5 stay in that vein.
3. **Apply his tone steers literally, and keep them for later rounds.** His usual direction:
   - Softer, less certain, less authoritative ("models are getting good enough to…", not "AI finally crossed a line").
   - Shorter and sweeter, a bit witty.
4. **Accuracy beats punch.** No claims he can knock down. "Nobody built a modern layer" was rejected because gPhoto exists. Don't over-promise: "local first, not local only"; "you choose what leaves your machine".
5. Endings: he likes a cliffhanger over a tidy imperative ("So make it." got cut). Use a single period, no trailing ellipsis.
6. Don't reuse words from a reference he's shared unless he asks.
7. He often writes the final line himself from the best fragment ("Cameras have spoken a common language for 25 years."). When he does, adopt it as-is.

## 7. Lock-in checklist (after a brand name is picked)

- Buy the primary (.com, else .ai) plus common tech TLDs. 308-redirect all the extras to the primary.
- Grab handles: `@name`, else `@namehq`, on GitHub, X, Instagram, YouTube, TikTok, Bluesky, Reddit and Discord.
- Check the first page of Google for the name, and start a USPTO trademark search.
- If the product has a voice or wake word, test that the name is recognized and that common mishearings or misspellings resolve to it (as with "hey darkgrade" / "Dark Grade").
- For product families, write down the pattern ("Darkgrade <Noun>") so later names follow it.
