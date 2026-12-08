/**
 * Builds the site's data straight from the skills in this repo, so the site can never drift from them.
 * Every folder in skills/ is a skill; its name and description come from its SKILL.md frontmatter. Skills with
 * a card in content/cards/<name>.json are featured (the card adds the title, when-to-use, steps and real
 * quotes); the rest are listed as "also in the plugin". Also reads the CLAUDE.md rules and the habits.
 * Runs before every `bun dev` and `bun run build`, and fails loudly on a mismatch.
 */
import { existsSync, readdirSync } from 'node:fs'
import { marked } from 'marked'

const OUT = 'public/data/skills.json'

type Card = {
    name: string
    title: string
    oneLiner: string
    when: string
    why: string
    steps: string[]
    examples: { quote: string; context: string }[]
    tweet: string
}

function frontmatter(md: string, file: string): { name: string; description: string } {
    const fm = md.match(/^---\n([\s\S]*?)\n---/)?.[1]
    if (!fm) throw new Error(`No frontmatter in ${file}`)
    const field = (k: string) => {
        const raw = fm.match(new RegExp(`^${k}:\\s*(.+)$`, 'm'))?.[1]?.trim()
        if (!raw) throw new Error(`No ${k} in ${file}`)
        return raw.startsWith('"') ? (JSON.parse(raw) as string) : raw
    }
    return { name: field('name'), description: field('description') }
}

const usage: Record<string, number> = await Bun.file('content/usage.json').json()
const html = (s: string) => (marked.parse(s, { async: false }) as string).trim()

const featured = []
const other = []
for (const dir of readdirSync('skills').sort()) {
    const file = `skills/${dir}/SKILL.md`
    if (!existsSync(file)) continue
    const skillMd = await Bun.file(file).text()
    const { name, description } = frontmatter(skillMd, file)
    if (name !== dir) throw new Error(`${file} is named "${name}", not "${dir}"`)
    const cardFile = `content/cards/${name}.json`
    if (!existsSync(cardFile)) {
        other.push({ name, description })
        continue
    }
    const card: Card = await Bun.file(cardFile).json()
    if (card.name !== name) throw new Error(`${cardFile} is for "${card.name}", not "${name}"`)
    if (!card.examples?.length || !card.steps?.length) throw new Error(`${cardFile} needs examples and steps`)
    featured.push({ ...card, description, skillMd, usage: usage[name] ?? 0 })
}
for (const card of readdirSync('content/cards')) {
    if (!existsSync(`skills/${card.replace(/\.json$/, '')}/SKILL.md`)) throw new Error(`content/cards/${card} has no skill in skills/`)
}

const rulesMd = await Bun.file('content/rules.md').text()
const rulesBody = rulesMd.replace(/^# .*\n+(.*\n+)?/, '').trim()

await Bun.write(
    OUT,
    JSON.stringify({
        skills: featured,
        other,
        rules: { md: rulesBody, html: html(rulesBody) },
        habits: await Bun.file('content/habits.json').json(),
    }),
)
console.log(`skills.json: ${featured.length} featured skills, ${other.length} more`)
