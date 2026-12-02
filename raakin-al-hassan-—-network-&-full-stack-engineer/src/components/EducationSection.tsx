import {GraduationCap, Languages} from 'lucide-react';
import {portfolioData} from '../data/portfolio';

const degreeTileColors = [
  'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200/70',
  'bg-amber-50 text-amber-700 border-amber-200/70',
] as const;

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-black/[0.06] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-[#5F646D]">
            04. Education &amp; Languages
          </p>
          <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-[#131517] sm:text-3xl">
            Dual undergraduate degrees and multilingual fluency.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5F646D] sm:text-base">
            Pursuing applied network engineering concurrently with honours studies in classical
            Islamic sciences.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {portfolioData.education.map((edu, idx) => (
            <article
              key={edu.id}
              data-testid={`education-card-${edu.id}`}
              className="flex flex-col justify-between rounded-2xl border border-black/[0.08] bg-white p-6 transition-shadow duration-200 hover:shadow-[0_10px_28px_rgba(0,0,0,0.05)]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-medium tabular-nums text-rose-700">
                    {edu.period}
                  </span>
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                      degreeTileColors[idx % degreeTileColors.length]
                    }`}
                  >
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>

                <h3 className="mt-3 text-lg font-semibold tracking-tight text-[#131517]">
                  {edu.institution}
                </h3>
                <p className="mt-1 text-sm font-medium text-fuchsia-700">
                  {edu.degree} · {edu.field}
                </p>
                <p className="mt-1 text-xs text-[#5F646D]">{edu.location}</p>
              </div>

              <p className="mt-4 border-t border-black/[0.06] pt-4 text-sm leading-relaxed text-[#363940]">
                {edu.focus}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#5F646D]">
            <Languages className="h-4 w-4 text-rose-600" aria-hidden="true" />
            <span>Working Languages</span>
          </div>

          <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {portfolioData.languages.map((lang) => (
              <div
                key={lang.name}
                className="rounded-2xl border border-black/[0.08] bg-[#FAFAFB] px-4 py-3.5"
              >
                <dt className="text-sm font-semibold text-[#131517]">{lang.name}</dt>
                <dd className="mt-1 font-mono text-xs text-[#5F646D]">{lang.level}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
