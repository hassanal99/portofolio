import {useState} from 'react';
import {ArrowRight, Cpu, ExternalLink, Github, Linkedin, MapPin} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {portfolioData} from '../data/portfolio';
import {NetworkParticles} from './NetworkParticles';

const metricTileAccents = [
  'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200/70',
  'bg-rose-50 text-rose-700 border-rose-200/70',
  'bg-amber-50 text-amber-700 border-amber-200/70',
  'bg-sky-50 text-sky-700 border-sky-200/70',
] as const;

export function HeroSection() {
  const {identity, architectureTabs, heroMetrics} = portfolioData;
  const [activeTabId, setActiveTabId] = useState<string>(architectureTabs[0].id);
  const shouldReduceMotion = useReducedMotion();

  const activeTab =
    architectureTabs.find((tab) => tab.id === activeTabId) ?? architectureTabs[0];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-black/[0.06] bg-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:radial-gradient(ellipse_85%_75%_at_50%_40%,#000_55%,transparent_100%)]"
      >
        <div className="absolute inset-0 bg-dot-grid opacity-75" />
        <NetworkParticles />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_32%,rgba(255,255,255,0.88)_0%,rgba(255,255,255,0.48)_55%,transparent_100%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          <motion.div
            initial={shouldReduceMotion ? false : {opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.32, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <div className="mb-5 space-y-1 text-xs font-medium text-[#5F646D]">
                <p className="inline-flex items-center gap-1.5 text-[#131517]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-rose-600" aria-hidden="true" />
                  <span>{identity.location}</span>
                </p>
                <p className="text-[#5F646D]">{identity.availability}</p>
              </div>

              <h1 className="text-balance text-4xl font-bold tracking-[-0.03em] text-[#131517] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
                <span>{identity.name}</span>
                <span className="mt-1.5 block text-2xl font-bold tracking-[-0.025em] luma-gradient-text sm:text-3xl lg:text-[2.25rem]">
                  Network &amp; Infrastructure Engineer.
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-sm font-medium leading-relaxed text-[#5F646D] sm:text-base">
                {identity.roles.join(' · ')}
              </p>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4B5058]">
                {identity.summary}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full bg-[#131517] px-6 py-2.5 text-sm font-medium text-white shadow-sm transition-colors duration-150 hover:bg-[#2A2D32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#131517]"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={identity.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-medium text-[#131517] transition-colors duration-150 hover:border-black/20 hover:bg-[#F5F5F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#131517]"
              >
                <Linkedin className="h-4 w-4 text-fuchsia-700" aria-hidden="true" />
                <span>Connect on LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#7A808A]" aria-hidden="true" />
              </a>

              <a
                href={identity.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-medium text-[#131517] transition-colors duration-150 hover:border-black/20 hover:bg-[#F5F5F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#131517]"
              >
                <Github className="h-4 w-4 text-[#131517]" aria-hidden="true" />
                <span>GitHub</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#7A808A]" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : {opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.36, delay: 0.05, ease: [0.16, 1, 0.3, 1]}}
            className="flex lg:col-span-5"
          >
            <div className="flex w-full flex-col justify-between rounded-2xl border border-black/[0.08] bg-white p-5 shadow-[0_10px_35px_rgba(0,0,0,0.04)] sm:p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] pb-4">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#5F646D]">
                    <Cpu className="h-4 w-4 text-fuchsia-700" aria-hidden="true" />
                    <span>{activeTab.filename}</span>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Engineering stack domains"
                    className="inline-flex items-center gap-1 rounded-full bg-[#F3F4F6] p-1"
                  >
                    {architectureTabs.map((tab) => {
                      const isSelected = tab.id === activeTab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          onClick={() => setActiveTabId(tab.id)}
                          className={`whitespace-nowrap shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#131517] ${
                            isSelected
                              ? 'bg-white text-[#131517] shadow-sm'
                              : 'text-[#5F646D] hover:text-[#131517]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-4">
                  <h2 className="text-sm font-semibold text-[#131517]">
                    {activeTab.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5F646D]">
                    {activeTab.summary}
                  </p>
                </div>

                <dl className="mt-5 space-y-2.5 font-mono text-xs">
                  {activeTab.lines.map((line) => (
                    <div
                      key={line.key}
                      className="flex flex-col gap-0.5 border-b border-black/[0.05] pb-2 last:border-b-0 last:pb-0"
                    >
                      <dt className="text-[#6E737D]">{line.key}</dt>
                      <dd className="text-[#131517]">{line.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-black/[0.06] pt-3.5 text-xs font-medium text-rose-700">
                {activeTab.highlights.map((highlight, idx) => (
                  <span key={highlight} className="inline-flex items-center gap-2">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-black/25">
                        ·
                      </span>
                    )}
                    <span>{highlight}</span>
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {heroMetrics.map((metric, idx) => (
            <div
              key={metric.label}
              className="flex items-start gap-3.5 rounded-2xl border border-black/[0.08] bg-white px-4 py-4 shadow-[0_2px_12px_rgba(0,0,0,0.02)]"
            >
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border font-mono text-base font-bold tabular-nums ${
                  metricTileAccents[idx % metricTileAccents.length]
                }`}
              >
                {metric.value}
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[#131517]">
                  {metric.label}
                </div>
                <div className="mt-0.5 text-xs leading-snug text-[#5F646D]">
                  {metric.detail}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
