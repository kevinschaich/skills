---
name: prior-art
description: "Before inventing something, finds the best of what already exists and builds on it: proven algorithms, methods and papers, well-starred open-source projects, official templates, standards and style guides, vendor docs and exact specs, features already in the current stack, and best-in-class products to use as references. Sets a quality bar (star minimum, official sources), cites every source and number, and recommends adopt, adapt or build, with reasons. /shitshow calls it for UI references. Use for /prior-art, /look-it-up-first, \"look up real algorithms\", \"instead of guessing\", \"where are we reinventing the wheel\", \"find an open-source example\", \">1k stars\", \"don't base ours off crap\", \"find the EXACT…\", \"read the docs/paper/README\", \"what does the best app do\", \"best practice for\", \"break down the repo by lines of code\", or when a hand-tuned approach has failed twice."
---

# prior-art

Purpose: base the work on the best proven source you can find, not on a formula made up and re-tuned from memory.

## When to run it

- A home-made heuristic has failed twice or keeps being re-tuned without converging.
- Before building a component, algorithm, integration, template, process or document structure that probably exists already.
- Before adopting a framework or library.
- When an exact fact is needed (dimensions, limits, protocol fields, API values).
- When another skill needs references, e.g. /shitshow choosing the best products in a category to match.

## Procedure

1. **Stop and state the problem.** If you were tuning, say in one line what was tried and why it isn't converging. Then restate the problem in the field's own terms ("auto-grouping similar items" is clustering; "which variant did better" is A/B testing) so searches find the real vocabulary.
2. **Set the bar and budget.** Use the user's quality bar if given; otherwise, by default: open-source at least about 1k stars and maintained in the last year, official docs and templates over blog posts, primary specs over summaries. Set a read budget and a time limit, and stick to them.
3. **Check what's already in reach.** Features of the stack or tools in use (e.g. built-ins of the framework, cloud provider, database or SaaS app), official templates, starters and skills, and local vendor docs or SDKs. Search them for the exact section you need instead of reading them end to end.
4. **Search outward.** Established algorithms and papers, open-source projects that clear the bar (check stars, last commit, adoption), standards and style guides for the field, and for product, UI, writing or design work the best-in-class examples in the category, using their live pages, docs and real screenshots. Without a web search tool, fetch known seed URLs and follow their links.
5. **Look up exact facts, don't recall them.** Every number, limit or field gets a source.
6. **Read what you'll lean on.** For a framework under consideration, read its README, docs and the relevant code. Break the repo down by lines of code and purpose, and say which parts you would actually use. Don't summarize anything you haven't read.
7. **Check the findings against the facts you know.** Flag anything that conflicts with the user's domain or stack (a missing provider, a different platform, a license problem).
8. **Recommend** one of adopt, adapt (port the proven approach) or build (only the small core, in-house), with reasons, in the shape below.
9. **If asked to proceed, implement from the reference,** keeping the project's architecture rules, and test on the real inputs where the old version failed.

## Output shape

```
**Problem, in standard terms:** <one line>
**Bar:** <stars / official only / time and read budget>

**Found**
1. <name> - <what it is> - <stars, last commit or "official"> - <link>
   Fits: <what it solves> / Doesn't: <gaps>
2. ...

**Exact facts:** <value> - <source link>

**Recommendation:** adopt | adapt | build - <name of the reference followed>
Why: <2-3 reasons, from the evidence above>
Would use: <the parts> / Would skip: <the rest>
```

## Done when

The recommendation traces back to named, credible sources that clear the bar, every exact value has a citation, and the adopt, adapt or build call has reasons. If implemented, it works on the real inputs where the home-made version failed.

## Don'ts

- Don't keep tuning a made-up formula once it has failed twice.
- Don't base work on low-quality repos. Enforce the bar.
- Don't state specs or numbers from memory without a source.
- Don't read a huge spec end to end when a targeted search would do, and don't let research run past its time limit.
- Don't copy a heavy framework when the part you need is a few hundred lines.
- Don't build from scratch when an official template or a feature of the current stack already does it.
- Don't present research suggestions as fact without checking them against what the user knows.
