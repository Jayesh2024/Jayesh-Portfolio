import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ContactData, SocialLinkItem, isFilled } from '../data/portfolio';
import { getEmailComposeHref } from '../utils/portfolioSelectors';
import { PortfolioIcon } from './PortfolioIcon';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  contact: ContactData;
  email: string;
  emailIcon?: string;
  socials: SocialLinkItem[];
}

export function ContactSection({ contact, email, emailIcon, socials }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  const hasEmail = isFilled(email);
  const hasSocials = socials.length > 0;

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  if (!hasEmail && !hasSocials) return null;

  const handleCopyEmail = async () => {
    if (!hasEmail) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const helper = document.createElement('textarea');
        helper.value = email;
        helper.setAttribute('readonly', '');
        helper.style.position = 'absolute';
        helper.style.left = '-9999px';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      setCopied(true);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-16 py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-5">
            <Reveal>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                {contact.sectionTitle}
              </h2>
              {isFilled(contact.prompt) && (
                <p className="mt-4 max-w-md text-base leading-relaxed text-slate-700 dark:text-slate-300">
                  {contact.prompt}
                </p>
              )}
            </Reveal>
          </div>

          <div className="min-w-0 space-y-6 lg:col-span-7">
            {hasEmail && (
              <Reveal delayMs={0}>
                <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800/90 dark:bg-[#0B1220]">
                  {isFilled(contact.emailLabel) && (
                    <p className="inline-flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                      <PortfolioIcon
                        iconKey={emailIcon ?? 'email'}
                        variant="link"
                        className="h-4 w-4 shrink-0"
                      />
                      <span>{contact.emailLabel}</span>
                    </p>
                  )}

                  <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <a
                      href={getEmailComposeHref(email)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${contact.emailLabel}: ${email}`}
                      className="font-mono text-sm sm:text-base font-medium text-slate-950 underline-offset-4 hover:text-[#0F766E] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E7490] dark:text-white dark:hover:text-[#34D399] dark:focus-visible:outline-[#22D3EE] break-all"
                    >
                      {email}
                    </a>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      {isFilled(contact.copyEmailLabel) && (
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-800 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490] dark:border-slate-700 dark:bg-[#0F182A] dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-[#162238] dark:focus-visible:outline-[#22D3EE] whitespace-nowrap cursor-pointer"
                        >
                          {copied ? (
                            <Check
                              className="h-3.5 w-3.5 text-[#0F766E] dark:text-[#34D399]"
                              aria-hidden="true"
                            />
                          ) : (
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span aria-live="polite">
                            {copied ? contact.copiedEmailLabel : contact.copyEmailLabel}
                          </span>
                        </button>
                      )}

                      {isFilled(contact.sendEmailLabel) && (
                        <a
                          href={getEmailComposeHref(email)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${contact.sendEmailLabel}: ${email}`}
                          className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#0F766E] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#0D665F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490] dark:bg-[#34D399] dark:text-[#060B14] dark:hover:bg-[#22D3EE] dark:focus-visible:outline-[#22D3EE] whitespace-nowrap"
                        >
                          <PortfolioIcon
                            iconKey={emailIcon ?? 'email'}
                            variant="link"
                            className="h-4 w-4 shrink-0 !text-white dark:!text-[#060B14]"
                          />
                          <span>{contact.sendEmailLabel}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            )}

            {hasSocials && (
              <Reveal delayMs={120}>
                <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800/90 dark:bg-[#0B1220]">
                  {isFilled(contact.linksLabel) && (
                    <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {contact.linksLabel}
                    </p>
                  )}

                  <div
                    className={`mt-3 grid grid-cols-1 gap-3 ${
                      socials.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'
                    }`}
                  >
                    {socials.map((social) => (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="group flex min-h-11 items-center justify-between rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors duration-150 hover:border-[#0F766E]/50 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490] dark:border-slate-800 dark:bg-[#0F182A]/70 dark:text-slate-200 dark:hover:border-[#22D3EE]/50 dark:hover:text-white dark:focus-visible:outline-[#22D3EE]"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <PortfolioIcon
                            iconKey={social.icon}
                            variant="link"
                            className="h-4 w-4 shrink-0"
                          />
                          <span>{social.label}</span>
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-[#0F766E] dark:text-slate-500 dark:group-hover:text-[#22D3EE]"
                          aria-hidden="true"
                        />
                      </a>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
