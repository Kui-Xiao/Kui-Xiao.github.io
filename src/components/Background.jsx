export default function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* 极光光晕 */}
      <div className="aurora-blob absolute -top-48 -left-40 h-[36rem] w-[36rem] rounded-full bg-cyan-300/45 blur-[120px] dark:bg-cyan-500/20" />
      <div className="aurora-blob absolute top-1/4 -right-32 h-[34rem] w-[34rem] rounded-full bg-indigo-300/45 blur-[130px] dark:bg-indigo-500/25" />
      <div className="aurora-blob absolute -bottom-40 left-1/4 h-[38rem] w-[38rem] rounded-full bg-violet-300/40 blur-[140px] dark:bg-violet-500/20" />
      <div className="aurora-blob absolute bottom-1/3 -left-24 h-[28rem] w-[28rem] rounded-full bg-fuchsia-200/40 blur-[130px] dark:bg-fuchsia-500/12" />

      {/* 细点阵，让玻璃的模糊效果有可感知的背景 */}
      <div className="bg-dots absolute inset-0 text-slate-900/[0.055] dark:text-white/[0.05]" />

      {/* 底部渐隐，保证内容区可读性 */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#f3f5fb]/70 dark:to-[#060916]/75" />
    </div>
  )
}
