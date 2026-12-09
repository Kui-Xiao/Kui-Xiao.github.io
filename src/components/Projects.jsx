import { ArrowUpRight, Check, GitFork, Star, Clock } from 'lucide-react'
import { featuredProjects, languageColors } from '../data/profile'
import { formatCount, formatRelative } from '../lib/format'
import { GitHubIcon } from './Icons'
import Reveal from './Reveal'
import Section from './Section'

function LanguageBadge({ language }) {
  if (!language) return null
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
      <span
        className="h-2.5 w-2.5 rounded-full"
        style={{ backgroundColor: languageColors[language] ?? '#94a3b8' }}
      />
      {language}
    </span>
  )
}

function ProjectMeta({ repo }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
      <LanguageBadge language={repo.language} />
      <span className="inline-flex items-center gap-1">
        <Star className="h-3.5 w-3.5" />
        {formatCount(repo.stargazers_count)}
      </span>
      <span className="inline-flex items-center gap-1">
        <GitFork className="h-3.5 w-3.5" />
        {formatCount(repo.forks_count)}
      </span>
      <span className="inline-flex items-center gap-1">
        <Clock className="h-3.5 w-3.5" />
        更新于 {formatRelative(repo.pushed_at || repo.updated_at)}
      </span>
    </div>
  )
}

function PrimaryProject({ project, repo }) {
  return (
    <div className="glass glass-interactive overflow-hidden p-6 sm:p-9">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="font-mono text-xs tracking-wide text-cyan-600 dark:text-cyan-300/90">
            {project.repo}
          </p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{project.title}</h3>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 via-indigo-400 to-violet-400 px-4 py-2 text-xs font-semibold text-slate-950 shadow-md shadow-indigo-500/20 transition-shadow hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:text-sm"
            >
              在线体验
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          )}
          <a
            href={repo?.html_url ?? `https://github.com/${project.repo}`}
            target="_blank"
            rel="noreferrer"
            aria-label="查看源码"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-900/10 bg-white/60 px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-white/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 sm:text-sm dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:bg-white/[0.12]"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            源码
          </a>
        </div>
      </div>

      <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
        {project.summary}
      </p>

      {project.highlights?.length > 0 && (
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {project.highlights.map((item) => (
            <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-cyan-500/15 text-cyan-600 dark:bg-cyan-400/15 dark:text-cyan-300">
                <Check className="h-2.5 w-2.5 stroke-[3]" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-7 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-lg border border-slate-900/10 bg-white/60 px-2.5 py-1 font-mono text-xs text-slate-600 dark:border-white/12 dark:bg-white/[0.05] dark:text-slate-300"
          >
            {tech}
          </span>
        ))}
      </div>

      {repo && (
        <div className="mt-7 border-t border-slate-900/10 pt-5 dark:border-white/10">
          <ProjectMeta repo={repo} />
        </div>
      )}
    </div>
  )
}

function RepoCard({ repo }) {
  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noreferrer"
      className="glass glass-interactive group flex h-full flex-col p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-mono text-sm font-medium text-slate-800 dark:text-slate-100">
          {repo.name}
        </h3>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5" />
      </div>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {repo.description || '暂无描述'}
      </p>

      <div className="mt-5">
        <ProjectMeta repo={repo} />
      </div>
    </a>
  )
}

export default function Projects({ repos }) {
  const featuredNames = new Set(featuredProjects.map((p) => p.repo))
  const primary = featuredProjects.find((p) => p.primary)
  const secondary = featuredProjects.filter((p) => !p.primary)
  const extraRepos = repos.filter((r) => !featuredNames.has(r.full_name))

  const findRepo = (fullName) => repos.find((r) => r.full_name === fullName)

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="项目"
      description="在 GitHub 上公开的东西。精选项目附了在线地址，可以直接点开用。"
    >
      {primary && (
        <Reveal>
          <PrimaryProject project={primary} repo={findRepo(primary.repo)} />
        </Reveal>
      )}

      {secondary.length > 0 && (
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {secondary.map((project, i) => (
            <Reveal key={project.repo} delay={i * 80}>
              <PrimaryProject project={project} repo={findRepo(project.repo)} />
            </Reveal>
          ))}
        </div>
      )}

      {extraRepos.length > 0 && (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {extraRepos.map((repo, i) => (
            <Reveal key={repo.full_name} delay={(i % 3) * 80}>
              <RepoCard repo={repo} />
            </Reveal>
          ))}
        </div>
      )}
    </Section>
  )
}
