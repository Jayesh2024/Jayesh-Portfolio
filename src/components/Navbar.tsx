import { Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { isFilled } from '../data/portfolio';
import { NavItem } from '../utils/portfolioSelectors';

interface NavbarProps {
  brandName: string;
  logoPath?: string;
  navItems: NavItem[];
  activeSectionId?: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  lightModeLabel: string;
  darkModeLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
}

export function Navbar({
  brandName,
  logoPath,
  navItems,
  activeSectionId,
  theme,
  onToggleTheme,
  lightModeLabel,
  darkModeLabel,
  openMenuLabel,
  closeMenuLabel,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleLabel = theme === 'dark' ? lightModeLabel : darkModeLabel;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#F8FAFC]/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#060B14]/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:gap-8 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark and single-line wordmark */}
        {isFilled(brandName) && (
          <a
            href="#top"
            className="group inline-flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E7490] dark:focus-visible:outline-[#22D3EE] whitespace-nowrap shrink-0"
          >
            {isFilled(logoPath) && (
              <img
                src={logoPath}
                alt=""
                aria-hidden="true"
                className="h-7 w-7 shrink-0"
              />
            )}
            <span className="bg-gradient-to-r from-[#0F766E] via-[#0E7490] to-[#047857] bg-clip-text text-transparent dark:from-[#34D399] dark:via-[#22D3EE] dark:to-[#6EE7B7]">
              {brandName}
            </span>
          </a>
        )}

        {/* Zone 2: Concise single-line navigation links */}
        {navItems.length > 0 && (
          <nav aria-label={brandName} className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = activeSectionId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`text-sm font-medium underline-offset-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E7490] dark:focus-visible:outline-[#22D3EE] whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#0F766E] underline dark:text-[#34D399]'
                      : 'text-slate-600 hover:text-slate-950 hover:underline dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        )}

        {/* Zone 3: Theme toggle & mobile menu button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={toggleLabel}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490] dark:border-slate-700/80 dark:bg-[#0D1524] dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-[#131F34] dark:focus-visible:outline-[#22D3EE] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
            )}
            <span>{toggleLabel}</span>
          </button>

          {navItems.length > 0 && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? closeMenuLabel : openMenuLabel}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490] dark:border-slate-700/80 dark:bg-[#0D1524] dark:text-slate-200 dark:hover:bg-[#131F34] dark:focus-visible:outline-[#22D3EE] lg:hidden cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && navItems.length > 0 && (
        <nav
          id="mobile-nav-drawer"
          aria-label={brandName}
          className="border-t border-slate-200 bg-[#F8FAFC] px-4 py-3 dark:border-slate-800 dark:bg-[#060B14] lg:hidden"
        >
          <ul className="grid grid-cols-2 gap-1 sm:grid-cols-3">
            {navItems.map((item) => {
              const isActive = activeSectionId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex min-h-11 items-center rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490] dark:focus-visible:outline-[#22D3EE] ${
                      isActive
                        ? 'bg-[#0F766E]/10 text-[#0F766E] dark:bg-[#34D399]/10 dark:text-[#34D399]'
                        : 'text-slate-700 hover:bg-slate-200/60 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
