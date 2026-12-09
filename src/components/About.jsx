import { Calendar, Code2, GitFork, Star, Users } from 'lucide-react'
import { profile } from '../data/profile'
import { formatCount, formatYearMonth } from '../lib/format'
import Reveal from './Reveal'
import Section from './Section'

export default function About({ user, starredCount }) {
  const hasBio = profile.bio.length > 0

  const facts = [
    { icon: Calendar, label: '加入 GitHub', value: formatYearMonth(user.created_at) },
    { icon: Code2, label: '公开仓库', value: formatCount(user.public_repos) },
    { icon: Star, label: 'Star 过', value: formatCount(starredCount) },
    { icon: Users, label: '关注者 / 关注中', value: `${formatCount(user.followers)} / ${formatCount(user.following)}` },
  ]

  return (
    <Section
      id="about"
      eyebrow="About"
      title="关于"
      description="一点自我介绍，以及 GitHub 上的基本档案。"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {hasBio && (
          <Reveal className="lg:col-span-7">
            <div className="glass h-full p-6 sm:p-8">
              <div className="space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {profile.bio.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              {profile.role && (
                <p className="mt-6 border-t border-slate-900/10 pt-5 text-sm text-slate-500 dark:border-white/10 dark:text-slate-400">
                  {profile.role}
                </p>
              )}
            </div>
          </Reveal>
        )}

        <Reveal delay={120} className={hasBio ? 'lg:col-span-5' : 'lg:col-span-12'}>
          <div className="glass h-full p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-600 dark:bg-cyan-400/10 dark:text-cyan-300">
                <GitFork className="h-4 w-4" />
              </span>
              <h3 className="text-base font-semibold">GitHub 档案</h3>
            </div>

            <dl className="space-y-3.5">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center justify-between gap-4">
                  <dt className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <Icon className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
                    {label}
                  </dt>
                  <dd className="text-sm font-medium text-slate-800 dark:text-slate-200">{value}</dd>
                </div>
              ))}
            </dl>

            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center rounded-xl border border-slate-900/10 bg-white/50 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-white/80 dark:border-white/12 dark:bg-white/[0.05] dark:text-slate-200 dark:hover:bg-white/[0.1]"
            >
              在 GitHub 上查看完整档案
            </a>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
