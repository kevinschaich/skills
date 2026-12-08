import { useState, type CSSProperties } from 'react'
import type { Skill } from './data'
import { groupOf, toneOf, TYPE } from './theme'

/** How often a skill's habit came up, as tally marks in groups of five, the way you'd count in a notebook. */
export function Tally({ count, tone, className = '' }: { count: number; tone: string; className?: string }) {
    const groups = Math.floor(count / 5)
    const rest = count % 5
    const items: React.ReactNode[] = []
    let x = 1
    for (let g = 0; g < groups; g++) {
        for (let i = 0; i < 4; i++) items.push(<line key={`${g}-${i}`} x1={x + i * 3} y1={2} x2={x + i * 3} y2={12} />)
        items.push(<line key={`${g}-x`} x1={x - 1} y1={10} x2={x + 10} y2={4} />)
        x += 16
    }
    for (let i = 0; i < rest; i++) items.push(<line key={`r-${i}`} x1={x + i * 3} y1={2} x2={x + i * 3} y2={12} />)
    const width = Math.max(x + rest * 3 + 1, 4)
    return (
        <svg width={width} height={14} viewBox={`0 0 ${width} 14`} className={className} aria-label={`came up in about ${count} chats`} role="img">
            <g stroke={tone} strokeWidth={1.4} strokeLinecap="round" opacity={0.9}>
                {items}
            </g>
        </svg>
    )
}

/** One skill on the wall: an index card with its command, what it's for, and how often it came up. */
export function Card({ skill, onOpen, index, showGroup = false }: { skill: Skill; onOpen: (name: string) => void; index: number; showGroup?: boolean }) {
    const tone = toneOf(skill.name)
    return (
        <button
            type="button"
            onClick={() => onOpen(skill.name)}
            style={{ '--tone': tone, animationDelay: `${Math.min(index, 12) * 25}ms` } as CSSProperties}
            className="ruled margin-rule rise group flex min-h-52 flex-col rounded-lg border border-white/8 bg-card/60 p-5 pl-6 text-left transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-card focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
            {showGroup && (
                <span className={`${TYPE.label} mb-2`} style={{ color: tone }}>
                    {groupOf(skill.name)}
                </span>
            )}
            <span className="font-mono text-lg font-medium tracking-tight break-all" style={{ color: tone }}>
                /{skill.name}
            </span>
            <span className={`${TYPE.card} mt-1`}>{skill.title}</span>
            <span className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">{skill.oneLiner}</span>
            <span className="mt-auto flex items-center justify-between gap-3 pt-5 text-xs text-muted-foreground">
                <span>came up in ~{skill.usage} chats</span>
                <Tally count={skill.usage} tone={tone} />
            </span>
        </button>
    )
}

/**
 * Every skill as one bar, tallest first: roughly how many chats its habit came up in. Hover names it,
 * click opens it. Bars are colored by group.
 */
export function Spectrum({ skills, onOpen, highlight }: { skills: Skill[]; onOpen: (name: string) => void; highlight: Set<string> | null }) {
    const sorted = [...skills].sort((a, b) => b.usage - a.usage)
    const max = sorted[0]?.usage || 1
    const [hover, setHover] = useState<Skill | null>(null)
    const shown = hover ?? sorted[0]
    return (
        <div className="w-full">
            <div className="flex h-28 items-end gap-1.5 sm:gap-2" onMouseLeave={() => setHover(null)}>
                {sorted.map(s => {
                    const dim = highlight && !highlight.has(s.name)
                    return (
                        <button
                            key={s.name}
                            type="button"
                            aria-label={`/${s.name}`}
                            onMouseEnter={() => setHover(s)}
                            onFocus={() => setHover(s)}
                            onClick={() => onOpen(s.name)}
                            className="min-w-0 flex-1 rounded-t-[3px] transition-[opacity,transform] duration-200 hover:scale-y-105 focus-visible:outline-2 focus-visible:outline-ring"
                            style={{
                                height: `${10 + (90 * s.usage) / max}%`,
                                background: toneOf(s.name),
                                opacity: dim ? 0.12 : hover && hover.name !== s.name ? 0.45 : 0.85,
                                transformOrigin: 'bottom',
                            }}
                        />
                    )
                })}
            </div>
            <div className="mt-2 flex items-baseline justify-between gap-4 text-xs text-muted-foreground">
                <span className="truncate">
                    <span className="font-mono text-foreground">/{shown?.name}</span>
                    <span> · {shown?.title}</span>
                </span>
                <span className="shrink-0">came up in ~{shown?.usage} chats</span>
            </div>
        </div>
    )
}
