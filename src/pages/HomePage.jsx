import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <main className="overflow-x-hidden">
      {/* Header */}
      <header className="flex min-h-[55vh] items-center px-6 pb-10 pt-12 sm:min-h-[72vh] sm:pb-16 sm:pt-24">
        <div className="mx-auto w-full max-w-2xl">
          {/* Logo area */}
          <div className="mb-6 flex items-center gap-4 sm:mb-10">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-indigo text-3xl font-black text-paper font-serif">
              N
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border bg-white/70 px-3 py-1.5 text-xs sm:text-sm"
              style={{ borderColor: 'color-mix(in srgb, #1F3A5F 35%, transparent)', color: '#1F3A5F' }}>
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-indigo" />
              NYC · 个人项目
            </div>
          </div>

          {/* Title */}
          <h1 className="font-serif text-4xl font-bold leading-tight text-ink sm:text-5xl">
            NYC乐园
          </h1>

          {/* Subtitle */}
          <p className="mt-5 text-base leading-relaxed text-ink/75 sm:mt-8 sm:text-lg">
            四六级词汇复习工具集合——用对方法，背词更高效。
          </p>

          {/* CTA buttons */}
          <div className="mt-7 flex flex-col gap-3 sm:mt-10 sm:flex-row">
            <Link
              to="/app"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-indigo px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 sm:text-base"
            >
              开始刷词
              <span aria-hidden="true">→</span>
            </Link>
            <a
              href="#tools"
              className="inline-flex items-center justify-center gap-2 rounded-sm border bg-white/70 px-5 py-3 text-sm font-semibold transition hover:bg-indigo hover:text-white sm:text-base"
              style={{ borderColor: 'color-mix(in srgb, #1F3A5F 45%, transparent)', color: '#1F3A5F' }}
            >
              了解更多
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </header>

      {/* Tools section */}
      <section id="tools" className="mx-auto w-full max-w-2xl border-t border-ink/15 px-6 py-16 sm:py-20">
        <div className="mb-8 flex items-baseline gap-3">
          <span className="font-serif text-sm font-bold tracking-widest text-indigo">01</span>
          <h2 className="font-serif text-2xl font-bold leading-snug text-ink sm:text-3xl">复习工具</h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* CET Vocabulary card */}
          <li className="h-full list-none">
            <Link to="/app" className="group block h-full">
              <div className="flex h-full flex-col gap-3 border border-ink/15 border-l-2 border-l-indigo bg-white/50 p-5 transition-colors group-hover:border-indigo/60 group-hover:border-l-indigo group-hover:bg-white/80 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <h3 className="font-serif text-lg font-bold leading-snug text-ink">四六级词汇闯关</h3>
                  <span className="inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[11px] tracking-wide sm:text-xs"
                    style={{ color: '#2F6F4E', borderColor: 'color-mix(in srgb, #2F6F4E 45%, transparent)', background: 'color-mix(in srgb, #2F6F4E 8%, transparent)' }}>
                    已上线
                  </span>
                </div>
                <p className="flex-1 text-sm leading-relaxed text-ink/85 sm:text-base">
                  四级+六级核心词汇全覆盖，支持闪卡翻转、选择题测验和快速刷词三种模式，搭配错题本功能，高效备考四六级。
                </p>
                <span className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-indigo transition-opacity group-hover:opacity-80">
                  打开使用
                  <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          </li>
        </div>
      </section>

      {/* Footer */}
      <footer className="mx-auto w-full max-w-2xl border-t border-ink/15 px-6 py-12 text-center">
        <p className="text-xs text-ink-soft">
          NYC乐园 · 个人学习项目 · 词汇数据来源于开源词库
        </p>
      </footer>
    </main>
  )
}
