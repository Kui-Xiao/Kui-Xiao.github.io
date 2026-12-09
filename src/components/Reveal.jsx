import { useEffect, useRef, useState } from 'react'

/** 滚动进入视口时淡入上移 */
export default function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  // 环境不支持 IntersectionObserver 时直接显示，不做隐藏
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -48px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal min-w-0 ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  )
}
