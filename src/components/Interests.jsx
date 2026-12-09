import { useMemo } from 'react'
import { Atom, Brain, Cpu, GraduationCap, Heart, Sparkles, Star, Wrench, ArrowUpRight } from 'lucide-react'
import { interestClusters, languageColors } from '../data/profile'
import { formatCount } from '../lib/format'
import Reveal from './Reveal'
import Section from './Section'

const ICONS = {
  nuclear: Atom,
  bayesian: Brain,
  scientific: Cpu,
  ai: Sparkles,
  academic: GraduationCap,
  tooling: Wrench,
  life: Heart,
}

const ACCENTS = {
  cyan: {
    icon: 'bg-cyan-500/10 text-cyan-600 dark:bg-cyan-400/12 dark:text-cyan-300',
    bar: 'from-cyan-400 to-cyan-500/40',
  },
  indigo: {
    icon: 'bg-indigo-500/10 text-indigo-600 dark:bg-indigo-400/12 dark:text-indigo-300',
    bar: 'from-indigo-400 to-indigo-500/40',
  },
  violet: {
    icon: 'bg-violet-500/10 text-violet-600 dark:bg-violet-400/12 dark:text-violet-300',
    bar: 'from-violet-400 to-violet-500/40',
  },
  fuchsia: {
    icon: 'bg-fuchsia-500/10 text-fuchsia-600 dark:bg-fuchsia-400/12 dark:text-fuchsia-300',
    bar: 'from-fuchsia-400 to-fuchsia-500/40',
  },
  teal: {
    icon: 'bg-teal-500/10 text-teal-600 dark:bg-teal-400/12 dark:text-teal-300',
    bar: 'from-teal-400 to-teal-500/40',
  },
  sky: {
    icon: 'bg-sky-500/10 text-sky-600 dark:bg-sky-400/12 dark:text-sky-300',
    bar: 'from-sky-400 to-sky-500/40',
  },
  amber: {
    icon: 'bg-amber-500/10 text-amber-600 dark:bg-amber-400/12 dark:text-amber-300',
    bar: 'from-amber-400 to-amber-500/40',
  },
}

function LanguageBar({ starred }) {
  const { segments, total } = useMemo(() => {
    const counts = new Map()
    for (const r of starred) {
      const lang = r.language || '未标注'
      counts.set(lang, (counts.get(lang) ?? 0) + 1)
    }
    const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1])
    const top = sorted.slice(0, 6)
    const rest = sorted.slice(6)
    if (rest.length) {
      top.push(['其他', rest.reduce((sum, [, n]) => sum + n, 0)])
    }
    return { segments: top, total: starred.length }
  }, [starred])

  if (!total) return null

  return (
    <div className="glass p-6 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-base font-semibold">Star 仓库的语言分布</h3>
        <span className="text-xs text-slate-500 dark:text-slate-400">共 {total} 个</span>
      </div>

      <div className="mt-5 flex h-3 w-full overflow-hidden rounded-full bg-slate-900/[0.06] dark:bg-white/[0.06]">
        {segments.map(([lang, count]) => (
          <div
            key={lang}
            style={{
              width: `${(count / total) * 100}%`,
              backgroundColor: languageColors[lang] ?? '#94a3b8',
            }}
            title={`${lang} · ${count} 个`}
            className="h-full transition-opacity hover:opacity-80"
          />
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
        {segments.map(([lang, count]) => (
          <span key={lang} className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: languageColors[lang] ?? '#94a3b8' }}
            />
            {lang}
            <span className="text-slate-400 dark:text-slate-500">{count}</span>
          </span>
        ))}
      </div>
    </div>
  )
}

function ClusterCard({ cluster, starred }) {
  const Icon = ICONS[cluster.id] ?? Sparkles
  const accent = ACCENTS[cluster.accent] ?? ACCENTS.cyan

  const repos = cluster.repos.map((fullName) => {
    const found = starred.find((r) => r.full_name === fullName)
    return (
      found ?? {
        full_name: fullName,
        html_url: `https://github.com/${fullName}`,
        language: null,
        stargazers_count: null,
      }
    )
  })

  return (
    <div className="glass glass-interactive flex h-full min-w-0 flex-col p-6">
      <div className="flex items-start gap-3">
        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${accent.icon}`}>
          <Icon className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <h3 className="text-base font-semibold">{cluster.title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {cluster.blurb}
          </p>
        </div>
      </div>

      <ul className="mt-5 space-y-1.5">
        {repos.map((repo) => (
          <li key={repo.full_name}>
            <a
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-slate-900/[0.04] dark:hover:bg-white/[0.05]"
            >
              <span className="flex min-w-0 items-center gap-2">
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{
                    backgroundColor: repo.language
                      ? (languageColors[repo.language] ?? '#94a3b8')
                      : 'transparent',
                  }}
                />
                <span className="truncate font-mono text-xs text-slate-700 group-hover:text-cyan-600 dark:text-slate-300 dark:group-hover:text-cyan-300">
                  {repo.full_name}
                </span>
              </span>

              <span className="flex shrink-0 items-center gap-1 text-xs text-slate-400 dark:text-slate-500">
                {repo.stargazers_count !== null && (
                  <>
                    <Star className="h-3 w-3" />
                    {formatCount(repo.stargazers_count)}
                  </>
                )}
                <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Interests({ starred }) {
  return (
    <Section
      id="interests"
      eyebrow="Interests"
      title="兴趣图谱"
      description="从我在 GitHub 上 Star 的仓库归纳出来的关注方向。分组是我自己整理的，仓库都是真实 Star 过的。"
    >
      <Reveal>
        <LanguageBar starred={starred} />
      </Reveal>

      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {interestClusters.map((cluster, i) => (
          <Reveal key={cluster.id} delay={(i % 3) * 80}>
            <ClusterCard cluster={cluster} starred={starred} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
