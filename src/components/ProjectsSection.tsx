import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { ProjectItem, isFilled } from '../data/portfolio';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  sectionTitle: string;
  intro?: string;
  expandNotesLabel: string;
  collapseNotesLabel: string;
  viewLinkLabel: string;
  items: ProjectItem[];
}

export function ProjectsSection({
  sectionTitle,
  intro,
  expandNotesLabel,
  collapseNotesLabel,
  viewLinkLabel,
  items,
}: ProjectsSectionProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  if (items.length === 0) return null;

  const toggleProject = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="projects"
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
          className={`mt-10 grid items-start gap-6 ${
            items.length === 1 ? 'grid-cols-1 max-w-2xl' : 'grid-cols-1 md:grid-cols-2'
          }`}
        >
          {items.map((project, index) => {
            const notes = project.architectureNotes ?? [];
            const hasNotes = notes.length > 0;
            const isExpanded = Boolean(expandedIds[project.id]);
            const notesRegionId = `project-notes-${project.id}`;
            const showRepoLink = isFilled(project.url) && isFilled(viewLinkLabel);

            return (
              <Reveal key={project.id} delayMs={index * 120}>
                <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800/90 dark:bg-[#0B1220]">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="min-w-0 break-words font-display text-xl font-semibold text-slate-950 dark:text-white">
                        {project.title}
                      </h3>

                      {showRepoLink && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-9 items-center gap-1 font-mono text-xs font-medium text-[#0F766E] transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490] dark:text-[#22D3EE] dark:focus-visible:outline-[#22D3EE] whitespace-nowrap shrink-0"
                        >
                          <span>{viewLinkLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {project.summary}
                    </p>

                    {project.stack.length > 0 && (
                      <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-slate-600 dark:text-slate-400">
                        {project.stack.map((tech, idx) => (
                          <span key={tech} className="inline-flex items-center gap-2">
                            <span>{tech}</span>
                            {idx < project.stack.length - 1 && (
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

                  {hasNotes && (
                    <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
                      <button
                        type="button"
                        onClick={() => toggleProject(project.id)}
                        aria-expanded={isExpanded}
                        aria-controls={notesRegionId}
                        className="inline-flex min-h-10 items-center gap-1.5 font-mono text-xs font-medium text-[#0F766E] transition-colors hover:text-[#0D665F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490] dark:text-[#34D399] dark:hover:text-[#22D3EE] dark:focus-visible:outline-[#22D3EE] cursor-pointer"
                      >
                        <span>{isExpanded ? collapseNotesLabel : expandNotesLabel}</span>
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>

                      {isExpanded && (
                        <ul
                          id={notesRegionId}
                          className="mt-3 space-y-2 rounded-lg border border-slate-200/80 bg-slate-50/80 p-4 text-sm leading-relaxed text-slate-700 dark:border-slate-800/80 dark:bg-[#080E1A] dark:text-slate-300"
                        >
                          {notes.map((note, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#0F766E] dark:bg-[#22D3EE]"
                              />
                              <span>{note}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
