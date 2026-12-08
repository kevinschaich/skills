import { Button, Sheet, SheetContent, SheetDescription, SheetTitle } from '@kevinschaich/components'
import { Check, ChevronLeft, ChevronRight, Copy, ExternalLink, Link2 } from 'lucide-react'
import { useState, type CSSProperties, type ReactNode } from 'react'
import type { Skill } from './data'
import { Tally } from './parts'
import { groupOf, REPO_SKILLS, toneOf, TYPE } from './theme'

export function useCopied(): [string | null, (key: string, text: string) => void] {
    const [copied, setCopied] = useState<string | null>(null)
    const copy = (key: string, text: string) => {
        void navigator.clipboard.writeText(text)
        setCopied(key)
        setTimeout(() => setCopied(c => (c === key ? null : c)), 1600)
    }
    return [copied, copy]
}

const Block = ({ label, children }: { label: string; children: ReactNode }) => (
    <section className="flex flex-col gap-3">
        <h3 className={TYPE.label}>{label}</h3>
        {children}
    </section>
)

/** An open skill: a notebook page that slides in over the wall, with everything needed to use it today. */
export function SkillSheet({ skill, skills, onOpen, onClose }: { skill: Skill | null; skills: Skill[]; onOpen: (name: string) => void; onClose: () => void }) {
    const [copied, copy] = useCopied()
    const i = skill ? skills.findIndex(s => s.name === skill.name) : -1
    const prev = i > 0 ? skills[i - 1] : null
    const next = i >= 0 && i < skills.length - 1 ? skills[i + 1] : null
    const tone = skill ? toneOf(skill.name) : undefined
    const link = skill ? `${location.origin}${location.pathname}#${skill.name}` : ''
    const tweetUrl = skill ? `https://x.com/intent/post?text=${encodeURIComponent(skill.tweet)}` : ''
    const github = skill ? `${REPO_SKILLS}/${skill.name}` : ''

    return (
        <Sheet open={!!skill} onOpenChange={open => !open && onClose()}>
            <SheetContent side="right" className="gap-0 overflow-y-auto p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-2xl" style={{ '--tone': tone } as CSSProperties}>
                {skill && (
                    <article key={skill.name} className="ruled margin-rule rise flex min-h-full flex-col gap-8 px-6 pt-10 pb-8 sm:px-10">
                        <header className="flex flex-col gap-3">
                            <span className={TYPE.label} style={{ color: tone }}>
                                {groupOf(skill.name)}
                            </span>
                            <SheetTitle className="flex flex-col gap-1">
                                <span className="font-mono text-2xl font-medium tracking-tight break-all sm:text-3xl" style={{ color: tone }}>
                                    /{skill.name}
                                </span>
                                <span className={TYPE.title}>{skill.title}</span>
                            </SheetTitle>
                            <SheetDescription className="text-base leading-relaxed text-foreground/80 text-pretty">{skill.oneLiner}</SheetDescription>
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
                                <span className="flex items-center gap-2">
                                    <Tally count={skill.usage} tone={tone!} /> came up in ~{skill.usage} chats
                                </span>
                            </div>
                            <div className="mt-2 flex flex-wrap gap-2">
                                <Button size="sm" nativeButton={false} render={<a href={github} target="_blank" rel="noopener" />}>
                                    <ExternalLink /> Open the skill on GitHub
                                </Button>
                                <Button size="sm" variant="ghost" onClick={() => copy('link', link)}>
                                    {copied === 'link' ? <Check /> : <Link2 />} {copied === 'link' ? 'Copied' : 'Link'}
                                </Button>
                            </div>
                        </header>

                        <Block label="Reach for it when">
                            <p className={TYPE.body}>{skill.when}</p>
                        </Block>

                        <Block label="Why it works">
                            <p className={TYPE.body}>{skill.why}</p>
                        </Block>

                        <Block label="What happens">
                            <ol className="flex flex-col gap-2">
                                {skill.steps.map((s, k) => (
                                    <li key={k} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
                                        <span className={`${TYPE.mono} mt-0.5 tabular-nums`} style={{ color: tone }}>
                                            {String(k + 1).padStart(2, '0')}
                                        </span>
                                        <span className="text-pretty">{s}</span>
                                    </li>
                                ))}
                            </ol>
                        </Block>

                        <Block label="In practice">
                            <div className="flex flex-col gap-4">
                                {skill.examples.map((e, k) => (
                                    <figure key={k} className="rounded-lg border border-white/8 bg-background/60 p-4">
                                        <blockquote className="font-heading text-lg leading-snug whitespace-pre-line text-foreground text-pretty">
                                            <span style={{ color: tone }}>“</span>
                                            {e.quote}
                                            <span style={{ color: tone }}>”</span>
                                        </blockquote>
                                        {e.context && <figcaption className="mt-2 text-xs leading-relaxed text-muted-foreground text-pretty">{e.context}</figcaption>}
                                    </figure>
                                ))}
                            </div>
                        </Block>

                        <Block label="The skill">
                            <div className="rounded-lg border border-white/8 bg-background/70">
                                <div className="flex items-center justify-between gap-3 border-b border-white/8 px-4 py-2">
                                    <a href={github} target="_blank" rel="noopener" className={`${TYPE.mono} flex min-w-0 items-center gap-1.5 truncate text-muted-foreground hover:text-foreground`}>
                                        skills/{skill.name}/SKILL.md <ExternalLink className="size-3.5 shrink-0" />
                                    </a>
                                    <button type="button" onClick={() => copy('skill', skill.skillMd)} className="flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
                                        {copied === 'skill' ? <Check className="size-3.5" /> : <Copy className="size-3.5" />} {copied === 'skill' ? 'Copied' : 'Copy'}
                                    </button>
                                </div>
                                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-foreground/80">{skill.skillMd}</pre>
                            </div>
                        </Block>

                        <Block label="Share it">
                            <div className="rounded-lg border border-white/8 bg-background/60 p-4">
                                <p className="text-sm leading-relaxed whitespace-pre-line text-foreground/90">{skill.tweet}</p>
                                <div className="mt-3 flex gap-2">
                                    <Button size="sm" variant="outline" nativeButton={false} render={<a href={tweetUrl} target="_blank" rel="noopener" />}>
                                        Post on X
                                    </Button>
                                    <Button size="sm" variant="ghost" onClick={() => copy('tweet', skill.tweet)}>
                                        {copied === 'tweet' ? <Check /> : <Copy />} {copied === 'tweet' ? 'Copied' : 'Copy'}
                                    </Button>
                                </div>
                            </div>
                        </Block>

                        <nav className="mt-auto flex items-stretch justify-between gap-3 border-t border-white/8 pt-6">
                            {prev ? (
                                <button type="button" onClick={() => onOpen(prev.name)} className="flex min-w-0 items-center gap-2 text-left font-mono text-sm text-muted-foreground hover:text-foreground">
                                    <ChevronLeft className="size-4 shrink-0" />
                                    <span className="truncate">/{prev.name}</span>
                                </button>
                            ) : (
                                <span />
                            )}
                            {next && (
                                <button type="button" onClick={() => onOpen(next.name)} className="flex min-w-0 items-center gap-2 text-right font-mono text-sm text-muted-foreground hover:text-foreground">
                                    <span className="truncate">/{next.name}</span>
                                    <ChevronRight className="size-4 shrink-0" />
                                </button>
                            )}
                        </nav>
                    </article>
                )}
            </SheetContent>
        </Sheet>
    )
}
