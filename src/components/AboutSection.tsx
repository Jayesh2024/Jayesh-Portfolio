import { AboutFact } from '../data/portfolio';
import { Reveal } from './Reveal';

interface AboutSectionProps {
  sectionTitle: string;
  paragraphs: string[];
  facts: AboutFact[];
}

export function AboutSection({ sectionTitle, paragraphs, facts }: AboutSectionProps) {
  if (paragraphs.length === 0 && facts.length === 0) return null;

  return (
    <section
      id="about"
      className="scroll-mt-16 border-b border-slate-200/80 py-10 sm:py-14 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                {sectionTitle}
              </h2>
            </div>

            <div className="lg:col-span-8">
              {paragraphs.length > 0 && (
                <div className="space-y-4 text-base leading-relaxed text-slate-700 dark:text-slate-300">
                  {paragraphs.map((paragraph, index) => (
                    <p key={index} className="max-w-3xl">
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}

              {facts.length > 0 && (
                <dl
                  className={`mt-8 grid grid-cols-1 gap-x-5 gap-y-6 border-t border-slate-200 pt-6 dark:border-slate-800 ${
                    facts.length >= 4 ? 'sm:grid-cols-2 md:grid-cols-4' : 'sm:grid-cols-3'
                  }`}
                >
                  {facts.map((fact) => (
                    <div key={fact.label}>
                      <dt className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {fact.label}
                      </dt>
                      <dd className="mt-1.5 text-sm font-medium text-slate-900 dark:text-slate-100">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
