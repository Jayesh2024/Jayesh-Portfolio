import { Check, Database, GitBranch, Server, ShieldCheck, Zap } from 'lucide-react';
import { useState } from 'react';
import { SystemTelemetryData, TelemetryRow, isFilled } from '../data/portfolio';

interface SystemTelemetryCardProps {
  data: SystemTelemetryData;
}

function RowIcon({ rowId, active }: { rowId: string; active: boolean }) {
  const iconClass = active
    ? 'h-3.5 w-3.5 shrink-0 text-[#0F766E] transition-colors dark:text-[#22D3EE]'
    : 'h-3.5 w-3.5 shrink-0 text-slate-400 transition-colors dark:text-slate-500';

  switch (rowId.toLowerCase()) {
    case 'cicd':
      return <GitBranch className={iconClass} aria-hidden="true" />;
    case 'security':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'orchestration':
      return <Server className={iconClass} aria-hidden="true" />;
    case 'data':
      return <Database className={iconClass} aria-hidden="true" />;
    default:
      return <Server className={iconClass} aria-hidden="true" />;
  }
}

function StatusIndicator({ tone }: { tone: TelemetryRow['tone'] }) {
  if (tone === 'live') {
    return (
      <span className="relative inline-flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0F766E]/70 opacity-75 motion-reduce:hidden dark:bg-[#34D399]" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#0F766E] dark:bg-[#34D399]" />
      </span>
    );
  }

  if (tone === 'fast') {
    return (
      <Zap
        className="h-3 w-3 shrink-0 text-[#0E7490] dark:text-[#22D3EE]"
        aria-hidden="true"
      />
    );
  }

  return (
    <Check
      className="h-3 w-3 shrink-0 text-[#0F766E] dark:text-[#34D399]"
      aria-hidden="true"
    />
  );
}

export function SystemTelemetryCard({ data }: SystemTelemetryCardProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  if (data.rows.length === 0) return null;

  const activeRow = data.rows.find((row) => row.id === activeId) ?? null;

  return (
    <div className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800/90 dark:bg-[#0B1220]">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-200/80 px-4 py-3 sm:px-5 dark:border-slate-800/80">
        {isFilled(data.headerLeft) && (
          <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {data.headerLeft}
          </p>
        )}

        {isFilled(data.statusBadge) && (
          <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#0F766E]/25 bg-[#0F766E]/[0.06] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide text-[#0F766E] dark:border-[#34D399]/30 dark:bg-[#34D399]/[0.08] dark:text-[#34D399]">
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0F766E]/70 opacity-75 motion-reduce:hidden dark:bg-[#34D399]" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#0F766E] dark:bg-[#34D399]" />
            </span>
            <span>{data.statusBadge}</span>
          </span>
        )}
      </div>

      {/* Status Rows */}
      <div className="flex flex-1 flex-col justify-center space-y-2.5 p-4 sm:p-5">
        {data.rows.map((row) => {
          const isActive = activeId === row.id;
          const clampedProgress = Math.max(0, Math.min(100, row.progress));

          return (
            <div
              key={row.id}
              tabIndex={0}
              onMouseEnter={() => setActiveId(row.id)}
              onMouseLeave={() => setActiveId(null)}
              onFocus={() => setActiveId(row.id)}
              onBlur={() => setActiveId(null)}
              onClick={() => setActiveId((prev) => (prev === row.id ? null : row.id))}
              className={`group rounded-lg border px-3.5 py-2.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490] dark:focus-visible:outline-[#22D3EE] ${
                isActive
                  ? 'border-[#0F766E]/50 bg-[#0F766E]/[0.04] dark:border-[#22D3EE]/50 dark:bg-[#22D3EE]/[0.06]'
                  : 'border-slate-200/80 bg-slate-50/70 hover:border-slate-300 dark:border-slate-800/80 dark:bg-[#080E1A]/80 dark:hover:border-slate-700'
              }`}
            >
              {/* Row Top: Label + Tool Stack */}
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5">
                <div className="flex min-w-0 items-center gap-2">
                  <RowIcon rowId={row.id} active={isActive} />
                  <span className="font-mono text-xs font-medium text-slate-900 dark:text-slate-100">
                    {row.label}
                  </span>
                </div>
                {isFilled(row.stack) && (
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {row.stack}
                  </span>
                )}
              </div>

              {/* Row Middle: Status Readout */}
              <div className="mt-1.5 flex items-center gap-1.5 pl-5.5 font-mono text-[11px] leading-snug text-slate-700 dark:text-slate-300">
                <StatusIndicator tone={row.tone} />
                <span
                  className={
                    row.tone === 'fast'
                      ? 'text-[#0E7490] dark:text-[#22D3EE]'
                      : 'text-[#0F766E] dark:text-[#34D399]'
                  }
                >
                  {row.status}
                </span>
              </div>

              {/* Subtle Activity / Progress Track */}
              <div
                aria-hidden="true"
                className="relative mt-2 h-0.5 w-full overflow-hidden rounded-full bg-slate-200/90 dark:bg-slate-800"
              >
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    row.tone === 'fast'
                      ? 'bg-[#0E7490]/75 dark:bg-[#22D3EE]/70'
                      : 'bg-[#0F766E]/75 dark:bg-[#34D399]/70'
                  }`}
                  style={{ width: `${clampedProgress}%` }}
                />
                {(row.tone === 'live' || isActive) && (
                  <div className="pipeline-beam absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent dark:via-white/50" />
                )}
              </div>
            </div>
          );
        })}

        {/* Fixed-height Hover Detail Readout (zero layout shift) */}
        <p className="min-h-[1.25rem] truncate px-1 pt-0.5 font-mono text-[11px] text-slate-500 transition-colors duration-150 dark:text-slate-400">
          {activeRow && isFilled(activeRow.hoverDetail) ? (
            <>
              <span className="text-[#0F766E] dark:text-[#22D3EE]">→</span>{' '}
              <span className="text-slate-700 dark:text-slate-300">
                {activeRow.hoverDetail}
              </span>
            </>
          ) : (
            <span className="opacity-70">Hover or click any row for details</span>
          )}
        </p>
      </div>

      {/* Card Footer Bar */}
      {(isFilled(data.footerLeft) || isFilled(data.footerRight)) && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 bg-slate-50/70 px-4 py-2.5 font-mono text-[11px] text-slate-600 sm:px-5 dark:border-slate-800/80 dark:bg-[#080E1A] dark:text-slate-400">
          <span>{data.footerLeft}</span>
          <span className="text-slate-700 dark:text-slate-300">{data.footerRight}</span>
        </div>
      )}
    </div>
  );
}
