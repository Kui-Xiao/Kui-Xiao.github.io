import Reveal from './Reveal'

export default function Section({ id, eyebrow, title, description, children }) {
  return (
    <section id={id} className="relative mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28">
      <Reveal>
        <div className="mb-10 sm:mb-14">
          {eyebrow && (
            <p className="mb-3 font-mono text-xs tracking-[0.2em] text-cyan-600 uppercase dark:text-cyan-300/90">
              {eyebrow}
            </p>
          )}
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
          {description && (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
              {description}
            </p>
          )}
        </div>
      </Reveal>
      {children}
    </section>
  )
}
