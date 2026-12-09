import { profile } from '../data/profile'
import { formatRelative } from '../lib/format'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer({ fetchedAt, status }) {
  const year = CURRENT_YEAR

  return (
    <footer className="relative mx-auto max-w-6xl px-5 pt-8 pb-14 sm:px-6">
      <div className="border-t border-slate-900/10 pt-8 dark:border-white/10">
        <div className="flex flex-col items-start justify-between gap-4 text-xs text-slate-500 sm:flex-row sm:items-center dark:text-slate-500">
          <p>
            © {year} {profile.name}. 由 React + Tailwind CSS 构建，部署在 GitHub Pages。
          </p>

          <p className="flex items-center gap-2">
            {fetchedAt && <span>数据更新于 {formatRelative(fetchedAt)}</span>}
            {status === 'snapshot' && <span className="text-amber-600 dark:text-amber-400/90">（离线快照）</span>}
          </p>
        </div>
      </div>
    </footer>
  )
}
