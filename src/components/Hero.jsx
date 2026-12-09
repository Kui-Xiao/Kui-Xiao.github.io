import { ArrowUpRight, MapPin, Sparkles, Star, UserPlus, Users, BookMarked } from 'lucide-react'
import { featuredProjects, profile } from '../data/profile'
import { formatCount } from '../lib/format'
import { GitHubIcon } from './Icons'
import Reveal from './Reveal'

const STATUS_MAP = {
  live: { label: '实时数据', dot: 'bg-emerald-400' },
  cache: { label: '缓存数据', dot: 'bg-cyan-400' },
  snapshot: { label: '快照数据', dot: 'bg-amber-400' },
}

export default function Hero({ user, starredCount, status }) {
  const statusInfo = STATUS_MAP[status] ?? STATUS_MAP.snapshot
  const primary = featuredProjects.find((p) => p.primary)
  const displayName = profile.name || user.name || user.login

  const stats = [
    { icon: BookMarked, label: '公开仓库', value: user.public_repos, href: `${profile.links.github}?tab=repositories` },
    { icon: Star, label: 'Star 过', value: starredCount, href: `${profile.links.github}?tab=stars` },
    { icon: Users, label: '关注者', value: user.followers, href: `${profile.links.github}?tab=followers` },
    { icon: UserPlus, label: '关注中', value: user.following, href: `${profile.links.github}?tab=following` },
  ]

  return (
    <section id="top" className="relative mx-auto max-w-6xl px-5 pt-32 pb-16 sm:px-6 sm:pt-40 sm:pb-24">
      <div className="flex flex-col items-center text-center">
        {/* 头像 */}
        <Reveal>
          <div className="relative mb-8">
            <div className="avatar-ring absolute -inset-1.5 rounded-full opacity-70 blur-[2px]" />
            <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-white/80 bg-slate-800 shadow-xl sm:h-36 sm:w-36 dark:border-white/15">
              <img
                src={user.avatar_url}
                alt={`${displayName} 的头像`}
                width={144}
                height={144}
                className="h-full w-full object-cover"
                loading="eager"
              />
            </div>
          </div>
        </Reveal>

        {/* 姓名 */}
        <Reveal delay={80}>
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            <span className="text-gradient">{displayName}</span>
            {profile.nameZh && (
              <span className="mt-2 block text-xl font-medium text-slate-600 sm:text-2xl dark:text-slate-400">
                {profile.nameZh}
              </span>
            )}
          </h1>
        </Reveal>

        {/* 头衔 */}
        {profile.role && (
          <Reveal delay={140}>
            <p className="mt-4 text-sm font-medium tracking-wide text-slate-600 sm:text-base dark:text-slate-400">
              {profile.role}
            </p>
          </Reveal>
        )}

        {/* 一句话介绍 */}
        <Reveal delay={200}>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {profile.tagline}
          </p>
        </Reveal>

        {/* 位置 */}
        {profile.location && (
          <Reveal delay={240}>
            <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-cyan-500 dark:text-cyan-400" />
              {profile.location}
            </p>
          </Reveal>
        )}

        {/* 行动按钮 */}
        <Reveal delay={280}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-indigo-400 to-violet-400 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-indigo-500/20 transition-all hover:shadow-xl hover:shadow-indigo-500/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub 主页
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            {primary?.demo && (
              <a
                href={primary.demo}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl border border-slate-900/10 bg-white/60 px-5 py-2.5 text-sm font-medium text-slate-700 backdrop-blur-md transition-colors hover:bg-white/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:bg-white/[0.12]"
              >
                <Sparkles className="h-4 w-4 text-cyan-500 dark:text-cyan-400" />
                {primary.title}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            )}
          </div>
        </Reveal>

        {/* 数据统计 */}
        <Reveal delay={360}>
          <div className="mt-12 grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {stats.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="glass glass-interactive group flex flex-col items-center gap-1.5 px-4 py-5"
              >
                <Icon className="h-4 w-4 text-cyan-500 transition-transform group-hover:scale-110 dark:text-cyan-400" />
                <span className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                  {formatCount(value)}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">{label}</span>
              </a>
            ))}
          </div>
        </Reveal>

        {/* 数据来源 */}
        <Reveal delay={420}>
          <p className="mt-6 inline-flex items-center gap-2 text-xs text-slate-500 dark:text-slate-500">
            <span className={`h-1.5 w-1.5 rounded-full ${statusInfo.dot}`} />
            GitHub {statusInfo.label}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
