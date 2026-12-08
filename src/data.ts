import { useEffect, useState } from 'react'

export type Skill = {
    name: string
    title: string
    oneLiner: string
    when: string
    why: string
    steps: string[]
    examples: { quote: string; context: string }[]
    builtFrom: string[]
    tweet: string
    description: string
    usage: number
}
export type Habit = { title: string; blurb: string; from: string[]; quote: string }
export type Other = { name: string; description: string }
export type Data = { skills: Skill[]; rules: { md: string; html: string }; habits: Habit[]; other: Other[] }

export function useData(): Data | Error | null {
    const [data, setData] = useState<Data | Error | null>(null)
    useEffect(() => {
        fetch('data/skills.json')
            .then(r => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
            .then(setData, (e: unknown) => setData(e instanceof Error ? e : new Error(String(e))))
    }, [])
    return data
}

const stem = (w: string) => w.toLowerCase().replace(/(ing|ed|es|s)$/, '')
const words = (s: string) => s.split(/[^a-z0-9']+/i).filter(w => w.length > 2).map(stem)

/** Skills that match free text, best first: name and one-liner count most, then when-to-use, then the rest. */
export function search(skills: Skill[], query: string): Skill[] {
    const q = words(query)
    if (!q.length) return []
    const scored = skills.map(s => {
        const fields: [string, number][] = [
            [`${s.name} ${s.title}`, 6],
            [s.oneLiner, 4],
            [s.when, 3],
            [s.description, 2],
            [s.why + ' ' + s.steps.join(' '), 1],
            [s.examples.map(e => e.quote).join(' '), 1],
        ]
        let score = 0
        for (const [text, weight] of fields) {
            const bag = new Set(words(text))
            for (const w of q) if (bag.has(w)) score += weight
        }
        return { s, score }
    })
    const best = Math.max(...scored.map(x => x.score))
    return scored
        .filter(x => x.score > 0 && x.score >= best * 0.3)
        .sort((a, b) => b.score - a.score || b.s.usage - a.s.usage)
        .map(x => x.s)
}
