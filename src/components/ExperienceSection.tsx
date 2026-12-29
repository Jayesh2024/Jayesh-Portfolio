import { ExperienceCompany, isFilled } from '../data/portfolio';
import { Reveal } from './Reveal';

interface ExperienceSectionProps {
  sectionTitle: string;
  items: ExperienceCompany[];
}

export function ExperienceSection({ sectionTitle, items }: ExperienceSectionProps) {
  if (items.length === 0) return null;

  return (
    <section
      id="experience"
      className="scroll-mt-16 border-b border-slate-200/80 py-10 sm:py-14 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
            {sectionTitle}
          </h2>
        </Reveal>

        <div className="mt-10 space-y-12">
          {items.map((company) => (
            <div key={`${company.company}-${company.period}`} className="relative">
              {/* Company Header */}
              <Reveal>
                <div className="flex flex-col gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4 dark:border-slate-800">
                  <div className="min-w-0">
                    <h3 className="break-words font-display text-xl font-semibold text-slate-950 dark:text-white">
                      {company.company}
                    </h3>
                    {isFilled(company.roleSummary) && (
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                        {company.roleSummary}
                      </p>
                    )}
                  </div>
                  {isFilled(company.period) && (
                    <span className="font-mono text-xs tabular-nums text-[#0F766E] dark:text-[#34D399] whitespace-nowrap shrink-0">
                      {company.period}
                    </span>
                  )}
                </div>
              </Reveal>

              {/* Timeline of Engagements */}
              {company.engagements.length > 0 && (
                <ol className="relative mt-8 space-y-8 border-l border-slate-200 pl-6 sm:pl-8 dark:border-slate-800">
                  {company.engagements.map((engagement, idx) => (
                    <li
                      key={`${engagement.project}-${engagement.period}`}
                      className="relative"
                    >
                      {/* Clean geometric timeline node */}
                      <span
                        aria-hidden="true"
                        className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-xs border border-[#0F766E] bg-[#F8FAFC] sm:-left-[37px] dark:border-[#22D3EE] dark:bg-[#060B14]"
                      />

                      <Reveal delayMs={idx * 120}>
                        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800/90 dark:bg-[#0B1220]">
                          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                            <div className="min-w-0 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                              <h4 className="break-words font-display text-lg font-semibold text-slate-950 dark:text-white">
                                {engagement.project}
                              </h4>
                              {isFilled(engagement.domain) && (
                                <>
                                  <span
                                    aria-hidden="true"
                                    className="text-slate-400 dark:text-slate-600"
                                  >
                                    ·
                                  </span>
                                  <span className="text-sm text-slate-600 dark:text-slate-300">
                                    {engagement.domain}
                                  </span>
                                </>
                              )}
                            </div>

                            {isFilled(engagement.period) && (
                              <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
                                {engagement.period}
                              </span>
                            )}
                          </div>

                          {engagement.highlights.length > 0 && (
                            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                              {engagement.highlights.map((bullet, bulletIdx) => (
                                <li key={bulletIdx} className="flex items-start gap-2.5">
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#0F766E] dark:bg-[#34D399]"
                                  />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          )}

                          {engagement.stack.length > 0 && (
                            <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-slate-200/80 pt-3.5 font-mono text-xs text-slate-600 dark:border-slate-800/80 dark:text-slate-400">
                              {engagement.stack.map((tech, techIdx) => (
                                <span key={tech} className="inline-flex items-center gap-2">
                                  <span>{tech}</span>
                                  {techIdx < engagement.stack.length - 1 && (
                                    <span
                                      aria-hidden="true"
                                      className="text-slate-300 dark:text-slate-700"
                                    >
                                      ·
                                    </span>
                                  )}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </Reveal>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
