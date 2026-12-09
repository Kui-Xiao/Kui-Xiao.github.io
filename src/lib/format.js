/** 相对时间，例如「3 天前」「2 个月前」 */
export function formatRelative(iso, now = Date.now()) {
  if (!iso) return ''
  const diff = now - new Date(iso).getTime()
  const minute = 60_000
  const hour = 60 * minute
  const day = 24 * hour

  if (diff < minute) return '刚刚'
  if (diff < hour) return `${Math.floor(diff / minute)} 分钟前`
  if (diff < day) return `${Math.floor(diff / hour)} 小时前`
  if (diff < 30 * day) return `${Math.floor(diff / day)} 天前`
  if (diff < 365 * day) return `${Math.floor(diff / (30 * day))} 个月前`
  return `${Math.floor(diff / (365 * day))} 年前`
}

/** 数字千分位 */
export function formatCount(n) {
  if (n === null || n === undefined) return '0'
  if (n < 1000) return String(n)
  if (n < 1_000_000) return `${(n / 1000).toFixed(n < 10_000 ? 1 : 0)}k`
  return `${(n / 1_000_000).toFixed(1)}M`
}

/** 2026-10-16 → 2026年10月 */
export function formatYearMonth(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  return `${d.getFullYear()} 年 ${d.getMonth() + 1} 月`
}

/** 紧凑数字，用于语言占比等 */
export function percent(part, total) {
  if (!total) return 0
  return Math.round((part / total) * 100)
}
