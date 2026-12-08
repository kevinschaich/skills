import { Byline, DataSources, Input, Kbd, type DataSource } from '@kevinschaich/components'
import { Check, Copy, Search, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { search, useData, type Data, type Skill } from './data'
import { Card, Spectrum } from './parts'
import { SkillSheet, useCopied } from './SkillSheet'
import { GROUPS, REPO_SKILLS, SYMPTOMS, TONE, TYPE, groupId } from './theme'

export const NAME = 'Skills'
export const TAGLINE = 'What 3 years and thousands of chats taught me about working with Claude'
export const REPO = 'kevinschaich/skills'

const SOURCES: DataSource[] = [
    {
        what: 'The skills, quotes and rules',
        from: 'My 245 most recent chats with Claude (Claude Code, Cowork and claude.ai), read and written up with Claude',
        href: 'https://github.com/kevinschaich/skills',
        license: 'MIT',
    },
]

const INSTALL = [
    { label: 'Claude Code', cmd: '/plugin marketplace add kevinschaich/skills\n/plugin install kevinschaich-skills@kevinschaich-skills' },
    { label: 'Any agent, with the skills CLI', cmd: 'npx skills add kevinschaich/skills' },
]

const hashName = () => decodeURIComponent(location.hash.replace(/^#\/?/, ''))

export function App() {
    const data = useData()
    if (data instanceof Error) return <Center>Couldn’t load the notes. Reload to try again.</Center>
    if (!data)
        return (
            <Center>
                <span className="size-2 animate-ping rounded-full bg-foreground/60" />
            </Center>
        )
    return <Notebook data={data} />
}

const Center = ({ children }: { children: ReactNode }) => <div className="flex h-dvh items-center justify-center text-sm text-muted-foreground">{children}</div>

function SectionHead({ mark, title, blurb, tone }: { mark: string; title: string; blurb: string; tone?: string }) {
    return (
        <header className="flex items-baseline gap-4 border-b border-white/8 pb-3">
            <span className={`${TYPE.mono} text-sm tabular-nums`} style={{ color: tone }}>
                {mark}
            </span>
            <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                <h2 className={TYPE.section}>{title}</h2>
                <p className="text-sm text-muted-foreground">{blurb}</p>
            </div>
        </header>
    )
}

function CopyBlock({ id, text, copied, copy, children }: { id: string; text: string; copied: string | null; copy: (k: string, t: string) => void; children: ReactNode }) {
    return (
        <div className="relative rounded-lg border border-white/8 bg-card/50">
            <button
                type="button"
                onClick={() => copy(id, text)}
                className="absolute top-3 right-3 flex items-center gap-1.5 rounded-md border border-white/10 bg-background/80 px-2.5 py-1 text-xs text-muted-foreground hover:text-foreground"
            >
                {copied === id ? <Check className="size-3.5" /> : <Copy className="size-3.5" />} {copied === id ? 'Copied' : 'Copy'}
            </button>
            {children}
        </div>
    )
}

function Notebook({ data }: { data: Data }) {
    const { skills } = data
    const byName = useMemo(() => new Map(skills.map(s => [s.name, s])), [skills])
    const [open, setOpen] = useState<Skill | null>(() => byName.get(hashName()) ?? null)
    const [query, setQuery] = useState('')
    const [symptom, setSymptom] = useState<number | null>(null)
    const [copied, copy] = useCopied()
    const input = useRef<HTMLInputElement>(null)

    // The open skill lives in the address bar, so any skill can be linked and back closes it.
    useEffect(() => {
        const onHash = () => setOpen(byName.get(hashName()) ?? null)
        window.addEventListener('hashchange', onHash)
        return () => window.removeEventListener('hashchange', onHash)
    }, [byName])
    const openSkill = (name: string) => {
        if (hashName() !== name) history.pushState(null, '', `#${name}`)
        setOpen(byName.get(name) ?? null)
    }
    const closeSkill = () => {
        if (byName.has(hashName())) history.pushState(null, '', location.pathname + location.search)
        setOpen(null)
    }

    // "/" jumps to the question.
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && !open) {
                e.preventDefault()
                input.current?.focus()
            }
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [open])

    const groups = GROUPS.map(g => ({ ...g, list: g.skills.map(n => byName.get(n)!).filter(Boolean) }))
    const ordered = groups.flatMap(g => g.list)
    const results: Skill[] | null =
        symptom !== null ? SYMPTOMS[symptom].skills.map(n => byName.get(n)!).filter(Boolean) : query.trim() ? search(skills, query) : null
    const highlight = results ? new Set(results.map(s => s.name)) : null
    const asked = symptom !== null ? SYMPTOMS[symptom].label : query.trim()
    const clear = () => {
        setQuery('')
        setSymptom(null)
    }

    const index = [
        ...groups.map(g => ({ id: groupId(g.name), mark: '', label: g.name, count: g.list.length, tone: TONE[g.name] })),
        { id: 'rules', mark: '§', label: 'Rules for CLAUDE.md', count: 0, tone: undefined },
        { id: 'habits', mark: '✎', label: 'Habits', count: data.habits.length, tone: undefined },
        { id: 'install', mark: '↓', label: 'Install them all', count: 0, tone: undefined },
    ]

    return (
        <div className="min-h-dvh bg-background text-foreground lg:grid lg:grid-cols-[300px_1fr]">
            <aside className="flex flex-col gap-8 border-white/8 px-5 pt-8 pb-6 sm:px-8 lg:sticky lg:top-0 lg:h-dvh lg:overflow-y-auto lg:border-r lg:px-7">
                <div className="flex flex-col gap-3">
                    <h1 className={TYPE.hero}>{NAME}</h1>
                    <p className="text-[15px] leading-snug text-foreground/80 text-balance">{TAGLINE}</p>
                    <p className="text-xs leading-relaxed text-muted-foreground text-pretty">
                        Skills for Claude, distilled from my 245 most recent chats across Claude Code, Cowork and claude.ai. Each one is a habit that changed what I got back, with real prompts and a link to the skill itself.
                    </p>
                </div>
                <nav aria-label="Sections" className="-mx-1 flex gap-1 overflow-x-auto pb-1 [scrollbar-width:none] lg:flex-col lg:overflow-visible">
                    {index.map((item, k) => (
                        <a
                            key={item.id}
                            href={`#${item.id}`}
                            onClick={e => {
                                e.preventDefault()
                                document.getElementById(item.id)?.scrollIntoView()
                            }}
                            className="flex shrink-0 items-center gap-3 rounded-md px-2 py-1.5 text-sm text-muted-foreground transition hover:bg-white/5 hover:text-foreground"
                        >
                            <span className={`${TYPE.mono} w-5 tabular-nums`} style={{ color: item.tone }}>
                                {item.mark || String(k + 1).padStart(2, '0')}
                            </span>
                            <span className="whitespace-nowrap lg:flex-1">{item.label}</span>
                            {item.count > 0 && <span className={`${TYPE.mono} hidden opacity-60 lg:inline`}>{item.count}</span>}
                        </a>
                    ))}
                </nav>
                <div className="mt-auto hidden items-center justify-between gap-3 lg:flex">
                    <Byline repo={REPO} />
                    <DataSources sources={SOURCES} />
                </div>
            </aside>

            <main className="flex min-w-0 flex-col gap-14 px-5 pt-4 pb-16 sm:px-8 lg:px-12 lg:pt-10">
                <section className="flex flex-col gap-5" aria-label="Find a skill">
                    <label htmlFor="ask" className={TYPE.section}>
                        What’s going wrong?
                    </label>
                    <div className="relative max-w-3xl">
                        <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            id="ask"
                            ref={input}
                            value={symptom !== null ? SYMPTOMS[symptom].label : query}
                            onChange={e => {
                                setSymptom(null)
                                setQuery(e.target.value)
                            }}
                            onKeyDown={e => e.key === 'Escape' && clear()}
                            placeholder="Describe it, or pick one below"
                            className="h-14 rounded-xl pr-14 pl-12 text-base md:text-base"
                        />
                        {asked ? (
                            <button type="button" aria-label="Clear" onClick={clear} className="absolute top-1/2 right-4 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground">
                                <X className="size-4" />
                            </button>
                        ) : (
                            <Kbd className="absolute top-1/2 right-4 -translate-y-1/2">/</Kbd>
                        )}
                    </div>
                    <div className="-mx-5 flex max-w-4xl gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
                        {SYMPTOMS.map((s, k) => (
                            <button
                                key={s.label}
                                type="button"
                                aria-pressed={symptom === k}
                                onClick={() => {
                                    setSymptom(symptom === k ? null : k)
                                    setQuery('')
                                }}
                                className="shrink-0 whitespace-nowrap rounded-full border border-white/10 px-3.5 py-1.5 text-sm text-muted-foreground transition hover:border-white/25 hover:text-foreground aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background"
                            >
                                {s.label}
                            </button>
                        ))}
                    </div>

                    {results && (
                        <div className="flex flex-col gap-4 pt-2">
                            <p className="text-sm text-muted-foreground">
                                {results.length ? (
                                    <>
                                        Try these for <span className="text-foreground">“{asked}”</span>, best first
                                    </>
                                ) : (
                                    <>Nothing matches “{asked}” yet. Try fewer words, or pick one of the problems above.</>
                                )}
                            </p>
                            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                                {results.map((s, k) => (
                                    <Card key={`${asked}-${s.name}`} skill={s} onOpen={openSkill} index={k} showGroup />
                                ))}
                            </div>
                        </div>
                    )}
                </section>

                <section className="flex flex-col gap-3" aria-label="How often each came up">
                    <h2 className={TYPE.label}>How often each one came up, most first</h2>
                    <Spectrum skills={skills} onOpen={openSkill} highlight={highlight} />
                </section>

                {groups.map((g, k) => (
                    <section key={g.name} id={groupId(g.name)} className="flex scroll-mt-6 flex-col gap-5" style={{ '--tone': TONE[g.name] } as CSSProperties}>
                        <SectionHead mark={String(k + 1).padStart(2, '0')} title={g.name} blurb={g.blurb} tone={TONE[g.name]} />
                        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                            {g.list.map((s, i) => (
                                <Card key={s.name} skill={s} onOpen={openSkill} index={i} />
                            ))}
                        </div>
                    </section>
                ))}

                <section id="rules" className="flex scroll-mt-6 flex-col gap-5">
                    <SectionHead mark="§" title="Rules for CLAUDE.md" blurb="The one-liners that don’t need a skill. Paste them once and every session follows them." />
                    <div className="max-w-4xl">
                        <CopyBlock id="rules" text={data.rules.md} copied={copied} copy={copy}>
                            <div className={`note-prose ruled px-5 py-5 pr-24 text-sm leading-relaxed text-foreground/85 [&_h2]:mt-5 [&_h2]:mb-2 [&_h2]:font-heading [&_h2]:text-lg [&_h2]:text-foreground [&_h2:first-child]:mt-0`} dangerouslySetInnerHTML={{ __html: data.rules.html }} />
                        </CopyBlock>
                        <p className="mt-2 text-xs text-muted-foreground">
                            Paste into <span className="font-mono">~/.claude/CLAUDE.md</span> for every project, or a repo’s <span className="font-mono">AGENTS.md</span>.
                        </p>
                    </div>
                </section>

                <section id="habits" className="flex scroll-mt-6 flex-col gap-5">
                    <SectionHead mark="✎" title="Habits" blurb="Things I do, not commands. They change what comes back as much as any skill." />
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {data.habits.map(h => (
                            <figure key={h.title} className="ruled flex flex-col gap-2 rounded-lg border border-white/8 bg-card/40 p-5">
                                <span className={TYPE.card}>{h.title}</span>
                                <span className="text-sm leading-relaxed text-muted-foreground text-pretty">{h.blurb}</span>
                                {h.quote && (
                                    <blockquote className="mt-auto border-l-2 border-white/15 pt-1 pl-3 font-heading text-[15px] leading-snug text-foreground/85 text-pretty">“{h.quote}”</blockquote>
                                )}
                            </figure>
                        ))}
                    </div>
                </section>

                <section id="install" className="flex scroll-mt-6 flex-col gap-5">
                    <SectionHead mark="↓" title="Install them all" blurb="Every skill here, plus the rest of my toolkit, in one plugin." />
                    <div className="grid max-w-4xl gap-4 md:grid-cols-2">
                        {INSTALL.map(i => (
                            <div key={i.label} className="flex flex-col gap-2">
                                <span className={TYPE.label}>{i.label}</span>
                                <CopyBlock id={i.label} text={i.cmd} copied={copied} copy={copy}>
                                    <pre className="overflow-x-auto px-4 py-4 pr-24 font-mono text-xs leading-relaxed text-foreground/85">{i.cmd}</pre>
                                </CopyBlock>
                            </div>
                        ))}
                    </div>
                    <div className="flex max-w-4xl flex-col gap-3 pt-2">
                        <span className={TYPE.label}>Also in the plugin</span>
                        <ul className="grid gap-x-8 gap-y-3 md:grid-cols-2">
                            {data.other.map(o => (
                                <li key={o.name} className="flex flex-col gap-0.5 text-sm leading-relaxed">
                                    <a href={`${REPO_SKILLS}/${o.name}`} target="_blank" rel="noopener" className="font-mono text-foreground hover:underline">
                                        /{o.name}
                                    </a>
                                    <span className="line-clamp-2 text-muted-foreground">{o.description}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <footer className="flex items-center justify-between gap-3 lg:hidden">
                    <Byline repo={REPO} />
                    <DataSources sources={SOURCES} />
                </footer>
            </main>

            <SkillSheet skill={open} skills={ordered} onOpen={openSkill} onClose={closeSkill} />
        </div>
    )
}
