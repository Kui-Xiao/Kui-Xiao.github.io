import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Globe, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { GitHubIcon, OrcidIcon, ScholarIcon } from './Icons'
import Reveal from './Reveal'
import Section from './Section'

function EmailButton({ email }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // 剪贴板不可用时退化为直接跳转 mailto
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <div className="glass glass-interactive flex items-center justify-between gap-3 p-4">
      <a href={`mailto:${email}`} className="flex min-w-0 items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:bg-cyan-400/12 dark:text-cyan-300">
          <Mail className="h-4 w-4" />
        </span>
        <span className="truncate font-mono text-sm text-slate-700 dark:text-slate-200">{email}</span>
      </a>

      <button
        type="button"
        onClick={copy}
        aria-label={copied ? '已复制' : '复制邮箱地址'}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-900/[0.06] hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.08] dark:hover:text-white"
      >
        {copied ? (
          <Check className="h-4 w-4 text-emerald-500" />
        ) : (
          <Copy className="h-4 w-4" />
        )}
      </button>
    </div>
  )
}

export default function Contact() {
  const { links, email } = profile

  const items = [
    { key: 'github', label: 'GitHub', value: `@${profile.github}`, href: links.github, Icon: GitHubIcon },
    links.orcid && { key: 'orcid', label: 'ORCID', value: '学术身份标识', href: links.orcid, Icon: OrcidIcon },
    links.scholar && { key: 'scholar', label: 'Google Scholar', value: '论文与引用', href: links.scholar, Icon: ScholarIcon },
    links.blog && { key: 'blog', label: '博客', value: links.blog.replace(/^https?:\/\//, ''), href: links.blog, Icon: Globe },
    links.twitter && { key: 'twitter', label: 'X / Twitter', value: links.twitter.replace(/^https?:\/\/(www\.)?/, ''), href: links.twitter, Icon: Globe },
  ].filter(Boolean)

  const total = items.length + (email ? 1 : 0)
  const gridClass =
    total <= 1 ? 'grid grid-cols-1 max-w-md' : 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3'

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="联系"
      description="有问题、想交流，或者发现哪个工具可以做得更好，欢迎直接找我。"
    >
      <div className={gridClass}>
        {email && (
          <Reveal>
            <EmailButton email={email} />
          </Reveal>
        )}

        {items.map(({ key, label, value, href, Icon }, i) => (
          <Reveal key={key} delay={(i + (email ? 1 : 0)) * 70}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="glass glass-interactive group flex items-center justify-between gap-3 p-4"
            >
              <span className="flex min-w-0 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:bg-cyan-400/12 dark:text-cyan-300">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-slate-800 dark:text-slate-100">
                    {label}
                  </span>
                  <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
                    {value}
                  </span>
                </span>
              </span>

              <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
