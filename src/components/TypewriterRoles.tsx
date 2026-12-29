import { useEffect, useState } from 'react';
import { isFilled } from '../data/portfolio';

interface TypewriterRolesProps {
  prefix: string;
  roles: string[];
  active: boolean;
}

export function TypewriterRoles({ prefix, roles, active }: TypewriterRolesProps) {
  const validRoles = roles.filter(isFilled);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handleChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (reducedMotion || !active || validRoles.length === 0) return;

    const currentRole = validRoles[roleIndex % validRoles.length];
    let delay = 55;

    if (!isDeleting && charCount < currentRole.length) {
      delay = 55;
    } else if (!isDeleting && charCount >= currentRole.length) {
      delay = 1600;
    } else if (isDeleting && charCount > 0) {
      delay = 32;
    } else {
      delay = 260;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (charCount < currentRole.length) {
          setCharCount((prev) => prev + 1);
        } else {
          setIsDeleting(true);
        }
      } else if (charCount > 0) {
        setCharCount((prev) => prev - 1);
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % validRoles.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [active, charCount, isDeleting, reducedMotion, roleIndex, validRoles]);

  if (validRoles.length === 0) return null;

  const prefixText = isFilled(prefix) ? `${prefix} ` : '';
  const longestRole = validRoles.reduce(
    (longest, candidate) => (candidate.length > longest.length ? candidate : longest),
    validRoles[0],
  );
  const currentRole = validRoles[roleIndex % validRoles.length];
  const displayedRole = reducedMotion ? validRoles[0] : active ? currentRole.slice(0, charCount) : '';

  return (
    <p className="mt-3 font-mono text-base font-medium text-[#0F766E] sm:text-lg dark:text-[#34D399]">
      <span className="sr-only">
        {prefixText}
        {validRoles[0]}
      </span>

      <span aria-hidden="true" className="inline-grid max-w-full align-top">
        {/* Invisible longest-role spacer prevents horizontal or vertical layout shifts */}
        <span className="invisible col-start-1 row-start-1 select-none pointer-events-none">
          {prefixText}
          {longestRole}
          {'\u00A0'}
        </span>

        <span className="col-start-1 row-start-1">
          <span>{prefixText}</span>
          <span>{displayedRole}</span>
          {!reducedMotion && (
            <span className="typewriter-cursor ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.15em] bg-current align-baseline" />
          )}
        </span>
      </span>
    </p>
  );
}
