import { ArrowUpRight } from 'lucide-react';
import { EducationItem, isFilled } from '../data/portfolio';
import { Reveal } from './Reveal';

interface EducationSectionProps {
  sectionTitle: string;
  viewCertificateLabel: string;
  items: EducationItem[];
}

export function EducationSection({
  sectionTitle,
  viewCertificateLabel,
  items,
}: EducationSectionProps) {
  if (items.length === 0) return null;

  return (
    <section
      id="education"
      className="scroll-mt-16 border-b border-slate-200/80 py-10 sm:py-14 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
            {sectionTitle}
          </h2>
        </Reveal>

        <div
          className={`mt-10 grid gap-6 ${
            items.length === 1 ? 'grid-cols-1 max-w-2xl' : 'grid-cols-1 md:grid-cols-2'
          }`}
        >
          {items.map((item, index) => {
            const showUrl = isFilled(item.url) && isFilled(viewCertificateLabel);

            return (
              <Reveal key={`${item.title}-${item.period}`} delayMs={index * 120}>
                <div className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800/90 dark:bg-[#0B1220]">
                  <div>
                    {(isFilled(item.kind) || isFilled(item.period)) && (
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                        {isFilled(item.kind) && (
                          <span className="text-[#0F766E] dark:text-[#34D399]">{item.kind}</span>
                        )}
                        {isFilled(item.kind) && isFilled(item.period) && (
                          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                            ·
                          </span>
                        )}
                        {isFilled(item.period) && (
                          <span className="tabular-nums">{item.period}</span>
                        )}
                      </div>
                    )}

                    <h3 className="mt-2.5 font-display text-lg font-semibold text-slate-950 dark:text-white">
                      {item.title}
                    </h3>

                    {isFilled(item.institution) && (
                      <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                        {item.institution}
                      </p>
                    )}
                  </div>

                  {showUrl && (
                    <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${viewCertificateLabel}: ${item.title}`}
                        className="inline-flex min-h-9 items-center gap-1.5 font-mono text-xs font-medium text-[#0F766E] transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490] dark:text-[#22D3EE] dark:focus-visible:outline-[#22D3EE]"
                      >
                        <span>{viewCertificateLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
