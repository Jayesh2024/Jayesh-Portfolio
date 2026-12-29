import { NormalizedSkillGroup } from '../utils/portfolioSelectors';
import { PortfolioIcon, hasOfficialLogo } from './PortfolioIcon';
import { Reveal } from './Reveal';

interface SkillsSectionProps {
  sectionTitle: string;
  groups: NormalizedSkillGroup[];
}

export function SkillsSection({ sectionTitle, groups }: SkillsSectionProps) {
  if (groups.length === 0) return null;

  const seenNames = new Set<string>();
  const stripItems: Array<{ name: string; icon?: string }> = [];
  for (const group of groups) {
    for (const item of group.items) {
      if (hasOfficialLogo(item.icon) && !seenNames.has(item.name)) {
        seenNames.add(item.name);
        stripItems.push(item);
      }
    }
  }

  return (
    <section
      id="skills"
      className="scroll-mt-16 border-b border-slate-200/80 py-10 sm:py-14 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
            {sectionTitle}
          </h2>
        </Reveal>

        <Reveal delayMs={120}>
          <div className="mt-10 overflow-hidden rounded-xl border border-slate-200 bg-white divide-y divide-slate-200/80 dark:border-slate-800/90 dark:bg-[#0B1220] dark:divide-slate-800/80">
            {groups.map((skillGroup) => (
              <div
                key={skillGroup.group}
                className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-start sm:gap-6 sm:px-6 sm:py-5 md:gap-8"
              >
                <h3 className="font-display text-base font-semibold leading-6 text-slate-950 sm:w-56 sm:shrink-0 md:w-64 dark:text-white">
                  {skillGroup.group}
                </h3>

                <ul className="flex min-w-0 flex-1 flex-wrap items-center gap-x-5 gap-y-3 font-mono text-xs leading-6 text-slate-700 dark:text-slate-300">
                  {skillGroup.items.map((item) => (
                    <li key={item.name} className="inline-flex min-h-6 items-center gap-2">
                      <PortfolioIcon
                        iconKey={item.icon}
                        variant="skill"
                        className="h-5 w-5 shrink-0"
                      />
                      <span>{item.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Continuous seamless scrolling logo strip (pauses on hover, disabled under reduced motion) */}
        {stripItems.length > 0 && (
          <Reveal delayMs={120}>
            <div className="marquee-container mt-10 overflow-hidden border-y border-slate-200/80 py-5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:[mask-image:none] dark:border-slate-800/80">
              <div className="marquee-track flex w-max items-center motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-4">
                <ul className="flex shrink-0 items-center gap-10 pr-10 motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-8 motion-reduce:gap-y-4 motion-reduce:pr-0">
                  {stripItems.map((item) => (
                    <li
                      key={`strip-a-${item.name}`}
                      className="inline-flex items-center gap-3 font-mono text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap"
                    >
                      <PortfolioIcon
                        iconKey={item.icon}
                        variant="skill"
                        className="h-8 w-8 shrink-0"
                      />
                      <span>{item.name}</span>
                    </li>
                  ))}
                </ul>

                <ul
                  aria-hidden="true"
                  className="flex shrink-0 items-center gap-10 pr-10 motion-reduce:hidden"
                >
                  {stripItems.map((item) => (
                    <li
                      key={`strip-b-${item.name}`}
                      className="inline-flex items-center gap-3 font-mono text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap"
                    >
                      <PortfolioIcon
                        iconKey={item.icon}
                        variant="skill"
                        className="h-8 w-8 shrink-0"
                      />
                      <span>{item.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
