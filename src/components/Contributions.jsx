import { useMemo } from 'react'
import Reveal from './Reveal'
import Section from './Section'

const LEVEL_CLASSES = [
  'bg-slate-900/[0.06] dark:bg-white/[0.06]',
  'bg-cyan-200 dark:bg-cyan-900/70',
  'bg-cyan-300 dark:bg-cyan-700/80',
  'bg-cyan-400 dark:bg-cyan-500/85',
  'bg-cyan-500 dark:bg-cyan-400',
]

const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六']

export default function Contributions({ contributions }) {
  const total = contributions?.total ?? 0

  const { weeks, monthLabels, range } = useMemo(() => {
    const days = contributions?.days ?? []
    if (!days.length) return { weeks: [], monthLabels: [], range: '' }

    const cols = []
    let current = []

    days.forEach((day, i) => {
      const dow = new Date(`${day.date}T00:00:00`).getDay()
      if (i === 0) {
        for (let k = 0; k < dow; k++) current.push(null)
      }
      current.push(day)
      if (dow === 6) {
        cols.push(current)
        current = []
      }
    })
    if (current.length) cols.push(current)

    const labels = []
    let lastMonth = -1
    cols.forEach((week, wi) => {
      const first = week.find(Boolean)
      if (!first) return
      const d = new Date(`${first.date}T00:00:00`)
      if (d.getMonth() !== lastMonth) {
        labels.push({ index: wi, label: `${d.getMonth() + 1} 月` })
        lastMonth = d.getMonth()
      }
    })

    return {
      weeks: cols,
      monthLabels: labels,
      range: `${days[0].date} ~ ${days[days.length - 1].date}`,
    }
  }, [contributions])

  if (!weeks.length) return null

  return (
    <Section
      id="contributions"
      eyebrow="Contributions"
      title="贡献"
      description="近一年在 GitHub 上的提交与活动记录。"
    >
      <Reveal>
        <div className="glass p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              近一年共 <span className="font-semibold text-slate-900 dark:text-white">{total}</span> 次贡献
            </p>
            <span className="font-mono text-xs text-slate-400 dark:text-slate-500">{range}</span>
          </div>

          <div className="mt-6 overflow-x-auto pb-2">
            <div className="inline-block min-w-full">
              {/* 月份标签 */}
              <div className="relative mb-2 ml-7 h-4">
                {monthLabels.map(({ index, label }) => (
                  <span
                    key={`${label}-${index}`}
                    style={{ left: `${index * 15}px` }}
                    className="absolute text-[11px] whitespace-nowrap text-slate-400 dark:text-slate-500"
                  >
                    {label}
                  </span>
                ))}
              </div>

              <div className="flex gap-2">
                {/* 星期标签 */}
                <div className="grid grid-rows-7 gap-[3px] pt-0.5">
                  {WEEKDAYS.map((d, i) => (
                    <span
                      key={d}
                      className={`text-[10px] leading-[12px] text-slate-400 dark:text-slate-500 ${
                        i % 2 === 0 ? 'opacity-0' : ''
                      }`}
                    >
                      {d}
                    </span>
                  ))}
                </div>

                {/* 热力图 */}
                <div className="flex gap-[3px]">
                  {weeks.map((week, wi) => (
                    <div key={wi} className="grid grid-rows-7 gap-[3px]">
                      {week.map((day, di) =>
                        day ? (
                          <span
                            key={day.date}
                            title={`${day.date} · ${day.count} 次贡献`}
                            className={`h-[12px] w-[12px] rounded-[3px] transition-transform hover:scale-125 ${
                              LEVEL_CLASSES[day.level] ?? LEVEL_CLASSES[0]
                            }`}
                          />
                        ) : (
                          <span key={`pad-${wi}-${di}`} className="h-[12px] w-[12px]" />
                        ),
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 图例 */}
          <div className="mt-4 flex items-center justify-end gap-2 text-xs text-slate-400 dark:text-slate-500">
            <span>少</span>
            <div className="flex gap-[3px]">
              {LEVEL_CLASSES.map((cls, i) => (
                <span key={i} className={`h-[12px] w-[12px] rounded-[3px] ${cls}`} />
              ))}
            </div>
            <span>多</span>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
