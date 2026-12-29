import { ArrowUp } from 'lucide-react';
import { FooterData, SocialLinkItem, isFilled } from '../data/portfolio';
import { getEmailComposeHref } from '../utils/portfolioSelectors';
import { PortfolioIcon } from './PortfolioIcon';

interface FooterProps {
  footer: FooterData;
  email: string;
  emailIcon?: string;
  emailLabel: string;
  socials: SocialLinkItem[];
}

export function Footer({ footer, email, emailIcon, emailLabel, socials }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const showEmail = isFilled(email);
  const showLinks = showEmail || socials.length > 0;

  return (
    <footer className="border-t border-slate-200/80 py-10 dark:border-slate-800/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="space-y-1">
          {isFilled(footer.ownerName) && (
            <p className="text-sm text-slate-700 dark:text-slate-300">
              © {currentYear} {footer.ownerName}.{' '}
              {isFilled(footer.rightsText) ? footer.rightsText : ''}
            </p>
          )}
          {isFilled(footer.builtWithText) && (
            <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
              {footer.builtWithText}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          {showLinks && (
            <nav aria-label={footer.linksAriaLabel} className="flex items-center gap-2">
              {socials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white transition-colors duration-150 hover:border-[#0F766E]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490] dark:border-slate-800 dark:bg-[#0B1220] dark:hover:border-[#22D3EE]/50 dark:focus-visible:outline-[#22D3EE]"
                >
                  <PortfolioIcon
                    iconKey={social.icon}
                    variant="link"
                    className="h-4 w-4 shrink-0"
                  />
                </a>
              ))}

              {showEmail && (
                <a
                  href={getEmailComposeHref(email)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${emailLabel}: ${email}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white transition-colors duration-150 hover:border-[#0F766E]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490] dark:border-slate-800 dark:bg-[#0B1220] dark:hover:border-[#22D3EE]/50 dark:focus-visible:outline-[#22D3EE]"
                >
                  <PortfolioIcon
                    iconKey={emailIcon ?? 'email'}
                    variant="link"
                    className="h-4 w-4 shrink-0"
                  />
                </a>
              )}
            </nav>
          )}

          {isFilled(footer.backToTopLabel) && (
            <a
              href="#top"
              className="inline-flex min-h-10 items-center gap-1.5 font-mono text-xs font-medium text-slate-600 transition-colors hover:text-[#0F766E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E7490] dark:text-slate-400 dark:hover:text-[#34D399] dark:focus-visible:outline-[#22D3EE] whitespace-nowrap shrink-0"
            >
              <span>{footer.backToTopLabel}</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
