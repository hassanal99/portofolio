import {useMemo, useState} from 'react';
import {Briefcase} from 'lucide-react';
import {portfolioData} from '../data/portfolio';
import {
  TIMELINE_FILTERS,
  type TimelineFilterOption,
  filterExperiences,
} from '../utils/portfolioFilters';

export function TimelineSection() {
  const [selectedFilter, setSelectedFilter] = useState<TimelineFilterOption>('All');

  const visibleExperiences = useMemo(
    () => filterExperiences(portfolioData.experiences, selectedFilter),
    [selectedFilter],
  );

  return (
    <section
      id="experience"
      className="border-b border-black/[0.06] bg-[#FAFAFB] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#5F646D]">
              03. Professional Experience
            </p>
            <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-[#131517] sm:text-3xl">
              Multi-campus IT leadership and infrastructure engineering.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5F646D] sm:text-base">
              Roles spanning campus network operations, cloud engineering training, and
              vocational IT mentorship.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter experience timeline"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-full bg-[#EEEEF1] p-1"
          >
            {TIMELINE_FILTERS.map((filterOption) => {
              const isSelected = selectedFilter === filterOption;
              return (
                <button
                  key={filterOption}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedFilter(filterOption)}
                  className={`min-h-[36px] whitespace-nowrap shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#131517] ${
                    isSelected
                      ? 'bg-[#131517] text-white shadow-sm'
                      : 'text-[#5F646D] hover:text-[#131517]'
                  }`}
                >
                  {filterOption}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between border-b border-black/[0.06] pb-4 font-mono text-xs text-[#5F646D]">
          <span className="inline-flex items-center gap-2 font-semibold text-[#131517]">
            <Briefcase className="h-4 w-4 text-fuchsia-700" aria-hidden="true" />
            <span>Career Timeline</span>
          </span>
          <span className="tabular-nums">
            Showing {visibleExperiences.length} of {portfolioData.experiences.length} roles
          </span>
        </div>

        <ol className="relative mt-8 max-w-4xl space-y-6 border-l border-black/10 pl-6">
          {visibleExperiences.map((item) => (
            <li key={item.id} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[29px] top-6 h-2.5 w-2.5 rounded-full border-2 border-[#FAFAFB] ${
                  item.current ? 'bg-rose-600' : 'bg-[#9CA3AF]'
                }`}
              />

              <div className="rounded-2xl border border-black/[0.08] bg-white p-5 transition-shadow duration-200 hover:shadow-[0_10px_28px_rgba(0,0,0,0.05)] sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className={item.current ? 'font-medium text-rose-700' : 'text-[#5F646D]'}>
                    {item.period}
                  </span>
                  <span className="text-[#6E737D]">{item.category}</span>
                </div>

                <h3 className="mt-2 text-base font-semibold text-[#131517] sm:text-lg">
                  {item.role}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-fuchsia-700">
                  {item.organization}
                  <span className="font-normal text-[#5F646D]"> · {item.location}</span>
                </p>

                <ul className="mt-3 space-y-1.5 text-sm text-[#363940]">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <span aria-hidden="true" className="font-mono text-[#6E737D]">
                        -
                      </span>
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
