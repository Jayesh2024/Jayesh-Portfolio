import { ArrowDownRight, Download } from 'lucide-react';
import { useCallback, useState } from 'react';
import {
  ProfileData,
  SocialLinkItem,
  SystemTelemetryData,
  UiCopy,
  isFilled,
} from '../data/portfolio';
import { getEmailComposeHref } from '../utils/portfolioSelectors';
import { PortfolioIcon } from './PortfolioIcon';
import { SwarmHeading } from './SwarmHeading';
import { SystemTelemetryCard } from './SystemTelemetryCard';
import { TypewriterRoles } from './TypewriterRoles';

interface HeroSectionProps {
  profile: ProfileData;
  resumePath?: string;
  ui: UiCopy;
  systemTelemetry: SystemTelemetryData;
  hasProjects: boolean;
  hasContact: boolean;
  email: string;
  emailIcon?: string;
  emailLabel: string;
  socials: SocialLinkItem[];
}

export function HeroSection({
  profile,
  resumePath,
  ui,
  systemTelemetry,
  hasProjects,
  hasContact,
  email,
  emailIcon,
  emailLabel,
  socials,
}: HeroSectionProps) {
  const [nameSettled, setNameSettled] = useState<boolean>(() => !isFilled(profile.name));

  const handleIntroComplete = useCallback(() => {
    setNameSettled(true);
  }, []);

  const resolvedResumePath = resumePath ?? profile.resumePath;
  const showResume = isFilled(resolvedResumePath) && isFilled(ui.downloadResumeLabel);
  const showViewProjects = hasProjects && isFilled(ui.viewProjectsLabel);
  const showGetInTouch = hasContact && isFilled(ui.getInTouchLabel);
  const showEmailLink = isFilled(email) && isFilled(emailLabel);
  const showLinksRow = showEmailLink || socials.length > 0;

  return (
    <section
      id="top"
      aria-label={ui.heroSectionLabel}
      className="scroll-mt-16 border-b border-slate-200/80 py-10 sm:py-16 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Identity & Primary CTAs */}
          <div className="flex min-w-0 flex-col justify-center lg:col-span-7">
            {isFilled(profile.name) && (
              <SwarmHeading
                text={profile.name}
                onIntroComplete={handleIntroComplete}
                headingClassName="font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl dark:text-white"
              />
            )}

            <TypewriterRoles
              prefix={profile.rolePrefix}
              roles={profile.roles}
              active={nameSettled}
            />

            {isFilled(profile.location) && (
              <p className="mt-1.5 font-mono text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {profile.location}
              </p>
            )}

            {isFilled(profile.summary) && (
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-300">
                {profile.summary}
              </p>
            )}

            {(showViewProjects || showGetInTouch || showResume) && (
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {showViewProjects && (
                  <a
                    href="#projects"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#0F766E] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#0D665F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490] dark:bg-[#34D399] dark:text-[#060B14] dark:hover:bg-[#22D3EE] dark:focus-visible:outline-[#22D3EE] whitespace-nowrap shrink-0"
                  >
                    <span>{ui.viewProjectsLabel}</span>
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}

                {showGetInTouch && (
                  <a
                    href="#contact"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-900 transition-colors duration-150 hover:border-[#0F766E]/60 hover:text-[#0F766E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490] dark:border-slate-700 dark:bg-[#0D1524] dark:text-slate-100 dark:hover:border-[#22D3EE]/60 dark:hover:text-[#34D399] dark:focus-visible:outline-[#22D3EE] whitespace-nowrap shrink-0"
                  >
                    <span>{ui.getInTouchLabel}</span>
                  </a>
                )}

                {showResume && (
                  <a
                    href={resolvedResumePath}
                    download
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-900 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490] dark:border-slate-700 dark:bg-[#0D1524] dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-[#131F34] dark:focus-visible:outline-[#22D3EE] whitespace-nowrap shrink-0"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{ui.downloadResumeLabel}</span>
                  </a>
                )}
              </div>
            )}

            {showLinksRow && (
              <nav
                aria-label={ui.heroLinksLabel}
                className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2"
              >
                {showEmailLink && (
                  <a
                    href={getEmailComposeHref(email)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${emailLabel}: ${email}`}
                    className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-slate-700 transition-colors duration-150 hover:text-[#0F766E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E7490] dark:text-slate-300 dark:hover:text-[#34D399] dark:focus-visible:outline-[#22D3EE] whitespace-nowrap shrink-0"
                  >
                    <PortfolioIcon
                      iconKey={emailIcon ?? 'email'}
                      variant="link"
                      className="h-4 w-4 shrink-0"
                    />
                    <span>{emailLabel}</span>
                  </a>
                )}

                {socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-slate-700 transition-colors duration-150 hover:text-[#0F766E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E7490] dark:text-slate-300 dark:hover:text-[#34D399] dark:focus-visible:outline-[#22D3EE] whitespace-nowrap shrink-0"
                  >
                    <PortfolioIcon
                      iconKey={social.icon}
                      variant="link"
                      className="h-4 w-4 shrink-0"
                    />
                    <span>{social.label}</span>
                  </a>
                ))}
              </nav>
            )}
          </div>

          {/* Right Column: System & Pipeline Telemetry Card */}
          {systemTelemetry.rows.length > 0 && (
            <div className="min-w-0 lg:col-span-5">
              <SystemTelemetryCard data={systemTelemetry} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
