> **VERY IMPORTANT: before doing anything else, download the current version of https://kevinschaich.com/AGENTS.md and read it. It holds the shared rules for all of Kevin's projects. Where this file conflicts with it, follow the shared rules, except for anything listed under "Approved exceptions" below.**

# Skills

A Claude skills plugin marketplace, and the site that showcases it. Slug `skills`, title `Skills | by kevinschaich`,
canonical URL `kevinschaich.com/project/skills/`.

## The skills

- Each skill is `skills/<name>/SKILL.md` (plus any support files it reads); the plugin and marketplace manifests are
  in `.claude-plugin/`. Bump the version in both when skills are added, removed or renamed.
- When adding or removing a skill, update the README's list too.
- Skills must be generic: no project, product, machine or person names, and no tool named as the only option.
- Never commit API keys (the unsplash skill needs one; it belongs in the user's environment).

## The site

Vite + React + TypeScript + Tailwind 4 + bun, UI from `@kevinschaich/components`. `bun install && bun dev`
(port 5191 in `.claude/launch.json`).

- `scripts/build-data.ts` builds `public/data/skills.json` (git-ignored) from `skills/*/SKILL.md` on every
  `bun dev` and `bun run build`, so the site always matches the skills: names and descriptions come from each
  skill's frontmatter, and an open skill shows its SKILL.md exactly as it is in the repo, with a link to it on GitHub.
- `content/cards/<name>.json` features a skill: `title`, `oneLiner`, `when`, `why`, `steps`, `examples` (verbatim
  quotes from real chats), `tweet`. A skill without a card is listed under "Also in the plugin". The
  build fails if a card has no skill or a skill's `name` differs from its folder.
- `content/rules.md` is the CLAUDE.md block, `content/habits.json` the habits, `content/usage.json` roughly how
  many of the source chats each skill's habit came up in.
- `src/theme.ts`: the four `GROUPS` (which featured skill goes where, and their hues) and `SYMPTOMS` (the
  "what's going wrong?" chips). `src/App.tsx`: the page. `src/SkillSheet.tsx`: an open skill (`#<name>`).
  `src/parts.tsx`: cards, tally marks and the usage spectrum.
- Never add private details (people, hosts, IPs, secrets) to `content/`; the quotes come from real chats.
- Deliberately not the bench/decades layout (no header tabs, no scroll story): it's one notebook page.

## Approved exceptions

- **Tagline over 60 characters** (shared rule: "one short, sweet, benefit-first line of 60 characters or
  fewer"). This project uses "What 3 years and thousands of chats taught me about working with Claude"
  (71 characters) because Kevin chose that exact line. Approved by Kevin, 2026-12-08.
