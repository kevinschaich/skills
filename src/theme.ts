/**
 * The visual language: one hue per group, the type scale, and the chips that answer "what's going
 * wrong?". Fonts come only from the --font-* variables, never named here.
 */

export const GROUPS: { name: string; blurb: string; skills: string[] }[] = [
    { name: 'Get a straight answer', blurb: 'Cut through the slop, the guesses and the forgetting.', skills: ['tldr', 'bs', 'eli5', 'scroll-the-fuck-up'] },
    { name: 'Build', blurb: 'Plan it, price it, and get to something you can use.', skills: ['osha', 'speedrun', 'not-my-job', 'dogfood', 'prior-art'] },
    { name: 'Get unstuck', blurb: 'When it stalls, forgets or needs to run without you.', skills: ['handoff', 'cold-read', 'nuke', 'cagematch', 'amf'] },
    { name: 'Taste & quality', blurb: 'Decide by eye, raise the bar, make it stick.', skills: ['fmk', 'knobs', 'shitshow', 'ffs'] },
]

const hue = (i: number, n: number) => `oklch(0.78 0.13 ${Math.round(28 + (i * 360) / n) % 360})`
export const TONE: Record<string, string> = Object.fromEntries(GROUPS.map((g, i) => [g.name, hue(i * 2 + 1, GROUPS.length * 2)]))
export const groupOf = (skill: string) => GROUPS.find(g => g.skills.includes(skill))?.name ?? GROUPS[0].name
export const toneOf = (skill: string) => TONE[groupOf(skill)]

export const groupId = (name: string) => 'g-' + name.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '')

export const TYPE = {
    hero: 'font-heading text-5xl sm:text-7xl tracking-tight leading-[0.95]',
    title: 'font-heading text-3xl sm:text-4xl tracking-tight leading-tight text-balance',
    section: 'font-heading text-2xl sm:text-3xl tracking-tight',
    card: 'font-heading text-xl tracking-tight leading-snug',
    body: 'text-sm sm:text-[15px] text-foreground/85 leading-relaxed text-pretty',
    label: 'text-[11px] uppercase tracking-[0.16em] text-muted-foreground',
    mono: 'font-mono text-xs',
} as const

/** Problems people actually have with Claude, each answered by the skills that fix it, best first. */
export const SYMPTOMS: { label: string; skills: string[] }[] = [
    { label: 'It buried the answer in a wall of text', skills: ['tldr', 'eli5'] },
    { label: 'It’s confidently wrong', skills: ['bs', 'prior-art', 'scroll-the-fuck-up'] },
    { label: 'It says it’s done, but it isn’t', skills: ['tldr', 'osha', 'bs'] },
    { label: 'It forgot what I said', skills: ['scroll-the-fuck-up', 'handoff', 'ffs'] },
    { label: 'The code keeps getting bigger', skills: ['osha', 'nuke', 'prior-art'] },
    { label: 'It’s going in circles', skills: ['cold-read', 'nuke', 'cagematch'] },
    { label: 'It’s slow as hell', skills: ['speedrun', 'not-my-job'] },
    { label: 'It keeps handing me homework', skills: ['not-my-job', 'dogfood', 'amf'] },
    { label: 'It looks like shit', skills: ['shitshow', 'knobs', 'fmk'] },
    { label: 'It repeats the same mistake', skills: ['ffs', 'scroll-the-fuck-up'] },
    { label: 'I can’t decide', skills: ['fmk', 'knobs', 'cagematch'] },
    { label: 'I want it to work while I sleep', skills: ['amf', 'osha', 'cagematch'] },
]

export const REPO_SKILLS = 'https://github.com/kevinschaich/skills/tree/main/skills'
