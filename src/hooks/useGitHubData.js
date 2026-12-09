import { useEffect, useRef, useState } from 'react'
import { loadGitHubData } from '../lib/github'
import snapshot from '../data/snapshot.json'

/**
 * 首屏直接用内置快照渲染，随后在后台尝试用缓存 / 实时数据刷新。
 * status: 'live' | 'cache' | 'snapshot'
 */
export function useGitHubData() {
  const [state, setState] = useState(() => ({
    data: {
      user: snapshot.user,
      repos: snapshot.repos,
      starred: snapshot.starred,
      contributions: snapshot.contributions,
      fetchedAt: snapshot.fetchedAt,
    },
    status: 'snapshot',
    loading: true,
  }))

  const mounted = useRef(true)

  useEffect(() => {
    mounted.current = true
    const controller = new AbortController()

    loadGitHubData({
      signal: controller.signal,
      onUpdate: ({ data, status }) => {
        if (mounted.current) setState({ data, status, loading: false })
      },
    })
      .then(({ data, status }) => {
        if (mounted.current) setState({ data, status, loading: false })
      })
      .catch(() => {
        if (mounted.current) setState((s) => ({ ...s, loading: false }))
      })

    return () => {
      mounted.current = false
      controller.abort()
    }
  }, [])

  return state
}
