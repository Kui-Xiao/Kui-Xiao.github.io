import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { navItems, profile } from '../data/profile'
import { GitHubIcon } from './Icons'

export default function Navbar({ dark, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // 移动端菜单展开时锁定滚动
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        className={`mx-auto flex max-w-5xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled ? 'glass' : 'border border-transparent'
        }`}
      >
        <a
          href="#top"
          className="group flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 via-indigo-400 to-violet-400 text-xs font-bold text-slate-950 shadow-sm">
            KX
          </span>
          <span className="text-sm font-semibold tracking-tight text-slate-900 dark:text-white">
            {profile.name}
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-1.5 text-sm text-slate-600 transition-colors hover:bg-slate-900/[0.05] hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 dark:text-slate-300 dark:hover:bg-white/[0.07] dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={dark ? '切换到浅色主题' : '切换到深色主题'}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-slate-900/[0.06] hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 dark:text-slate-300 dark:hover:bg-white/[0.08] dark:hover:text-white"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub 主页"
            className="hidden h-9 w-9 items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-slate-900/[0.06] hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 sm:flex dark:text-slate-300 dark:hover:bg-white/[0.08] dark:hover:text-white"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? '关闭菜单' : '打开菜单'}
            aria-expanded={open}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-slate-900/[0.06] md:hidden dark:text-slate-300 dark:hover:bg-white/[0.08]"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="glass mx-auto mt-2 max-w-5xl overflow-hidden rounded-2xl md:hidden">
          <div className="flex flex-col p-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm text-slate-700 transition-colors hover:bg-slate-900/[0.05] dark:text-slate-200 dark:hover:bg-white/[0.07]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm text-slate-700 transition-colors hover:bg-slate-900/[0.05] dark:text-slate-200 dark:hover:bg-white/[0.07]"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
