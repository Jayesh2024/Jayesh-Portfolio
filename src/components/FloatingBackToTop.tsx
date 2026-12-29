import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { isFilled } from '../data/portfolio';

interface FloatingBackToTopProps {
  label: string;
}

export function FloatingBackToTop({ label }: FloatingBackToTopProps) {
  const [hasScrolled, setHasScrolled] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const footerEl = document.querySelector('footer');
    let frameId = 0;

    const evaluate = () => {
      frameId = 0;
      setHasScrolled(window.scrollY > 260);
      if (footerEl) {
        const rect = footerEl.getBoundingClientRect();
        setFooterVisible(rect.top < window.innerHeight);
      }
    };

    const scheduleEvaluate = () => {
      if (frameId === 0) {
        frameId = window.requestAnimationFrame(evaluate);
      }
    };

    let observer: IntersectionObserver | null = null;
    if (footerEl && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            setFooterVisible(entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight);
          }
        },
        { threshold: 0 },
      );
      observer.observe(footerEl);
    }

    evaluate();
    window.addEventListener('scroll', scheduleEvaluate, { passive: true });
    window.addEventListener('resize', scheduleEvaluate, { passive: true });

    return () => {
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
      }
      observer?.disconnect();
      window.removeEventListener('scroll', scheduleEvaluate);
      window.removeEventListener('resize', scheduleEvaluate);
    };
  }, []);

  if (!isFilled(label)) return null;

  const visible = hasScrolled && !footerVisible;

  return (
    <a
      href="#top"
      aria-label={label}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-5 right-5 z-30 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/80 bg-white/80 text-slate-600 backdrop-blur-sm transition-all duration-200 hover:border-[#0F766E]/60 hover:text-[#0F766E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490] dark:border-slate-700/80 dark:bg-[#0B1220]/80 dark:text-slate-300 dark:hover:border-[#22D3EE]/60 dark:hover:text-[#34D399] dark:focus-visible:outline-[#22D3EE] motion-reduce:transition-none sm:bottom-6 sm:right-6 ${
        visible
          ? 'opacity-70 hover:opacity-100 focus-visible:opacity-100'
          : 'pointer-events-none opacity-0'
      }`}
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}
