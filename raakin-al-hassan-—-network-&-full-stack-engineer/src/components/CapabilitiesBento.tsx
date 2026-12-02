import {useMemo, useState} from 'react';
import {Network, Users} from 'lucide-react';
import {portfolioData} from '../data/portfolio';
import {
  CAPABILITY_FILTERS,
  type CapabilityFilterOption,
  countCapabilitiesByCategory,
  filterCapabilities,
} from '../utils/portfolioFilters';

const pillarStyles = {
  'cap-network': {
    Icon: Network,
    tileClass: 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200/70',
    accentText: 'text-fuchsia-700',
  },
  'cap-leadership': {
    Icon: Users,
    tileClass: 'bg-amber-50 text-amber-700 border-amber-200/70',
    accentText: 'text-amber-700',
  },
} as const;

export function CapabilitiesBento() {
  const [selectedCategory, setSelectedCategory] =
    useState<CapabilityFilterOption>('All');

  const counts = useMemo(
    () => countCapabilitiesByCategory(portfolioData.capabilities),
    [],
  );

  const visibleCapabilities = useMemo(
    () => filterCapabilities(portfolioData.capabilities, selectedCategory),
    [selectedCategory],
  );

  return (
    <section id="about" className="border-b border-black/[0.06] bg-[#FAFAFB] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-[#5F646D]">
            01. Core Capabilities
          </p>
          <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-[#131517] sm:text-3xl">
            Two core disciplines, unified in production.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5F646D] sm:text-base">
            From physical campus switching and multi-site overlay tunnels to IT division
            leadership and technical mentorship.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.06] pb-5">
          <div
            role="tablist"
            aria-label="Filter core capabilities by discipline"
            className="flex flex-wrap items-center gap-1 rounded-full bg-[#EEEEF1] p-1"
          >
            {CAPABILITY_FILTERS.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex min-h-[36px] items-center gap-2 whitespace-nowrap shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#131517] ${
                    isSelected
                      ? 'bg-[#131517] text-white shadow-sm'
                      : 'text-[#5F646D] hover:text-[#131517]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono tabular-nums text-[11px] ${
                      isSelected ? 'text-white/75' : 'text-[#6E737D]'
                    }`}
                  >
                    {counts[category]}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs tabular-nums text-[#5F646D]">
            Showing {visibleCapabilities.length} of {portfolioData.capabilities.length} disciplines
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {visibleCapabilities.map((pillar) => {
            const style =
              pillarStyles[pillar.id as keyof typeof pillarStyles] ??
              pillarStyles['cap-network'];
            const Icon = style.Icon;
            const isExpandedRow = selectedCategory !== 'All';
            const cardSpanClass =
              selectedCategory !== 'All' ? 'lg:col-span-12' : pillar.spanClass;

            return (
              <article
                key={pillar.id}
                data-testid={`capability-card-${pillar.id}`}
                className={`${cardSpanClass} rounded-2xl border border-black/[0.08] bg-white p-6 transition-shadow duration-200 hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)] sm:p-7`}
              >
                <div
                  className={
                    isExpandedRow
                      ? 'grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start'
                      : 'flex h-full flex-col justify-between'
                  }
                >
                  <div className={isExpandedRow ? 'lg:col-span-6' : ''}>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs text-[#5F646D]">
                        {pillar.index} · {pillar.subtitle}
                      </span>
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${style.tileClass}`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                    </div>

                    <p className={`mt-3 font-mono text-xs font-medium ${style.accentText}`}>
                      {pillar.category}
                    </p>

                    <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-[#131517]">
                      {pillar.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#5F646D]">
                      {pillar.description}
                    </p>
                  </div>

                  <div className={isExpandedRow ? 'lg:col-span-6' : 'mt-6'}>
                    <ul className="space-y-2 border-t border-black/[0.06] pt-4 text-sm text-[#363940] lg:border-t-0 lg:pt-0">
                      {pillar.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span aria-hidden="true" className={`font-mono ${style.accentText}`}>
                            -
                          </span>
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-5 border-t border-black/[0.06] pt-4 font-mono text-xs leading-relaxed text-[#5F646D]">
                      {pillar.technologies.join(' · ')}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
