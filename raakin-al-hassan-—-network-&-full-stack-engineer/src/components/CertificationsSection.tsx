import {useMemo, useState} from 'react';
import {Award, ShieldCheck} from 'lucide-react';
import {portfolioData} from '../data/portfolio';
import {
  CERTIFICATION_FILTERS,
  type CertificationFilterOption,
  filterCertifications,
} from '../utils/portfolioFilters';

export function CertificationsSection() {
  const [selectedTrack, setSelectedTrack] = useState<CertificationFilterOption>('All');

  const visibleCertifications = useMemo(
    () => filterCertifications(portfolioData.certifications, selectedTrack),
    [selectedTrack],
  );

  return (
    <section
      id="certifications"
      className="border-b border-black/[0.06] bg-[#FAFAFB] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#5F646D]">
              05. Certifications &amp; Tech Stack
            </p>
            <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-[#131517] sm:text-3xl">
              Verified network credentials and production stack.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter certifications by track"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-full bg-[#EEEEF1] p-1"
          >
            {CERTIFICATION_FILTERS.map((track) => {
              const isSelected = selectedTrack === track;
              return (
                <button
                  key={track}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedTrack(track)}
                  className={`min-h-[36px] whitespace-nowrap shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#131517] ${
                    isSelected
                      ? 'bg-[#131517] text-white shadow-sm'
                      : 'text-[#5F646D] hover:text-[#131517]'
                  }`}
                >
                  {track}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCertifications.map((cert) => (
            <article
              key={cert.id}
              className="flex flex-col justify-between rounded-2xl border border-black/[0.08] bg-white p-5 transition-shadow duration-200 hover:shadow-[0_10px_28px_rgba(0,0,0,0.05)]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`font-mono text-sm font-semibold ${
                      cert.featured ? 'text-fuchsia-700' : 'text-rose-700'
                    }`}
                  >
                    {cert.code}
                  </span>
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${
                      cert.featured
                        ? 'border-fuchsia-200/70 bg-fuchsia-50 text-fuchsia-700'
                        : 'border-amber-200/70 bg-amber-50 text-amber-700'
                    }`}
                  >
                    {cert.featured ? (
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Award className="h-4 w-4" aria-hidden="true" />
                    )}
                  </div>
                </div>

                <h3 className="mt-2.5 text-sm font-semibold leading-snug text-[#131517]">
                  {cert.title}
                </h3>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-black/[0.06] pt-3 font-mono text-xs text-[#5F646D]">
                <span>{cert.issuer}</span>
                <span>{cert.level}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12">
          <h3 className="font-mono text-xs font-semibold text-[#5F646D]">
            Categorized Engineering Matrix
          </h3>

          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {portfolioData.techStack.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl border border-black/[0.08] bg-white p-6"
              >
                <h4 className="text-base font-semibold text-[#131517]">
                  {group.title}
                </h4>
                <p className="mt-3 font-mono text-xs leading-relaxed text-[#5F646D]">
                  {group.items.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
