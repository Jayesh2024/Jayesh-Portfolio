import { ArrowUpRight } from 'lucide-react';
import { WritingVideoItem, isFilled } from '../data/portfolio';
import { Reveal } from './Reveal';

interface WritingSectionProps {
  sectionTitle: string;
  intro?: string;
  openLinkLabel: string;
  items: WritingVideoItem[];
}

export function WritingSection({
  sectionTitle,
  intro,
  openLinkLabel,
  items,
}: WritingSectionProps) {
  if (items.length === 0) return null;

  const renderCard = (item: WritingVideoItem, index: number) => {
    const linkLabel = isFilled(item.ctaLabel) ? item.ctaLabel : openLinkLabel;

    return (
      <Reveal key={`${item.platform}-${item.url}`} delayMs={index * 120}>
        <article className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800/90 dark:bg-[#0B1220]">
          <div className="min-w-0">
            <span className="font-mono text-xs font-medium text-[#0F766E] dark:text-[#22D3EE]">
              {item.platform}
            </span>

            <h3 className="mt-2.5 break-words font-display text-xl font-semibold text-slate-950 dark:text-white">
              {item.title}
            </h3>

            {isFilled(item.description) && (
              <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {item.description}
              </p>
            )}
          </div>

          {isFilled(linkLabel) && (
            <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-1.5 font-mono text-xs font-medium text-[#0F766E] transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490] dark:text-[#22D3EE] dark:focus-visible:outline-[#22D3EE]"
              >
                <span>{linkLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </article>
      </Reveal>
    );
  };

  return (
    <section
      id="writing"
      className="scroll-mt-16 border-b border-slate-200/80 py-10 sm:py-14 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
            {sectionTitle}
          </h2>
          {isFilled(intro) && (
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
              {intro}
            </p>
          )}
        </Reveal>

        <div
          className={`mt-10 grid grid-cols-1 gap-6 ${
            items.length === 1 ? '' : 'md:grid-cols-2'
          }`.trim()}
        >
          {items.map((item, index) => renderCard(item, index))}
        </div>
      </div>
    </section>
  );
}
