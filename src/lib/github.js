import snapshot from '../data/snapshot.json'
import { profile } from '../data/profile'

const API = 'https://api.github.com'
const CONTRIBUTIONS_API = 'https://github-contributions-api.jogruber.de/v4'
const CACHE_KEY = 'kx-github-cache-v1'
const TTL = 1000 * 60 * 60 * 6 // 6 小时

const slimRepo = (r) => ({
  name: r.name,
  full_name: r.full_name,
  html_url: r.html_url,
  description: r.description ?? null,
  language: r.language ?? null,
  stargazers_count: r.stargazers_count ?? 0,
  forks_count: r.forks_count ?? 0,
  topics: r.topics ?? [],
  homepage: r.homepage || null,
  fork: Boolean(r.fork),
  updated_at: r.updated_at,
  pushed_at: r.pushed_at,
  created_at: r.created_at,
})

const slimUser = (u) => ({
  login: u.login,
  name: u.name,
  avatar_url: u.avatar_url,
  html_url: u.html_url,
  bio: u.bio ?? null,
  company: u.company ?? null,
  location: u.location ?? null,
  blog: u.blog || null,
  twitter_username: u.twitter_username ?? null,
  public_repos: u.public_repos ?? 0,
  followers: u.followers ?? 0,
  following: u.following ?? 0,
  created_at: u.created_at,
})

async function getJSON(url, signal) {
  const res = await fetch(url, {
    signal,
    headers: { Accept: 'application/vnd.github+json' },
  })
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  return res.json()
}

/** 从 GitHub 拉取最新数据；任何一项失败都会抛出，由调用方决定降级 */
export async function fetchLive(signal) {
  const login = profile.github
  const [user, repos, starred] = await Promise.all([
    getJSON(`${API}/users/${login}`, signal),
    getJSON(`${API}/users/${login}/repos?per_page=100&sort=updated`, signal),
    getJSON(`${API}/users/${login}/starred?per_page=100`, signal),
  ])

  // 贡献数据来自第三方服务，失败不影响主流程
  let contributions = null
  try {
    const c = await getJSON(`${CONTRIBUTIONS_API}/${login}?y=last`, signal)
    contributions = {
      total: c?.total?.lastYear ?? 0,
      days: (c?.contributions ?? []).map((d) => ({
        date: d.date,
        count: d.count,
        level: d.level,
      })),
    }
  } catch {
    contributions = null
  }

  return {
    fetchedAt: new Date().toISOString(),
    user: slimUser(user),
    repos: repos.filter((r) => !r.fork).map(slimRepo),
    starred: starred.map(slimRepo),
    contributions,
  }
}

function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed?.user || !parsed?.repos) return null
    return parsed
  } catch {
    return null
  }
}

function writeCache(data) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(data))
  } catch {
    // 隐私模式或存储已满时忽略
  }
}

/**
 * 加载流程：
 * 1. 立刻返回内置快照（首屏零等待）
 * 2. 若本地缓存未过期，用缓存刷新
 * 3. 否则请求 GitHub，成功则写缓存
 *
 * status: 'live' 实时 | 'cache' 缓存 | 'snapshot' 快照兜底
 */
export async function loadGitHubData({ signal, onUpdate }) {
  const base = {
    user: snapshot.user,
    repos: snapshot.repos,
    starred: snapshot.starred,
    contributions: snapshot.contributions,
    fetchedAt: snapshot.fetchedAt,
  }

  const cached = readCache()
  const fresh = cached && Date.now() - new Date(cached.fetchedAt).getTime() < TTL

  if (fresh) {
    onUpdate?.({ data: { ...base, ...cached }, status: 'cache' })
    return { data: { ...base, ...cached }, status: 'cache' }
  }

  try {
    const live = await fetchLive(signal)
    writeCache(live)
    onUpdate?.({ data: { ...base, ...live }, status: 'live' })
    return { data: { ...base, ...live }, status: 'live' }
  } catch (err) {
    if (cached) {
      onUpdate?.({ data: { ...base, ...cached }, status: 'cache' })
      return { data: { ...base, ...cached }, status: 'cache' }
    }
    onUpdate?.({ data: base, status: 'snapshot' })
    return { data: base, status: 'snapshot', error: err }
  }
}

/** 清除本地缓存（主题切换等场景不需要，仅供调试） */
export function clearCache() {
  try {
    localStorage.removeItem(CACHE_KEY)
  } catch {
    // ignore
  }
}
