import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ShieldAlertIcon, XIcon, CopyIcon, CheckIcon } from 'lucide-react';
import { parseCvssVector } from '../utils/advisory';
import type { CvssMetrics } from '../utils/cveTelemetry';

interface CvssVectorDialogProps {
  isOpen: boolean;
  onClose: () => void;
  cve: string;
  vectorString: string;
  score?: number;
  severity?: string;
  metrics?: CvssMetrics | null;
}

const METRIC_DESCRIPTIONS: Record<string, Record<string, string>> = {
  AV: {
    NETWORK: 'Remotely exploitable across the network (Internet or LAN).',
    ADJACENT: 'Requires attacker presence on the same local/broadcast network.',
    LOCAL: 'Requires local shell/file access on the target machine.',
    PHYSICAL: 'Requires physical hardware access to the device.',
  },
  AC: {
    LOW: 'No special conditions required; reliably repeatable.',
    HIGH: 'Requires specific target configuration, race window, or conditions.',
  },
  PR: {
    NONE: 'No authentication or user credentials required.',
    LOW: 'Requires basic non-privileged user authentication.',
    HIGH: 'Requires administrative or elevated privileges.',
  },
  UI: {
    NONE: 'Exploitable automatically with zero victim interaction.',
    REQUIRED: 'Requires a user to open a file, click a link, or perform an action.',
    PASSIVE: 'Victim observes content without active interaction.',
    ACTIVE: 'Requires active confirmation or interaction from a victim.',
  },
  S: {
    UNCHANGED: 'Exploit impact stays strictly inside the vulnerable software.',
    CHANGED: 'Exploit can escape into other components, hosts, or privileges.',
  },
  C: {
    HIGH: 'Total confidentiality loss; all data readable by attacker.',
    LOW: 'Restricted or partial sensitive data exposure.',
    NONE: 'No confidentiality impact.',
  },
  I: {
    HIGH: 'Total integrity loss; attacker can modify protected files/state.',
    LOW: 'Limited modification capability.',
    NONE: 'No integrity impact.',
  },
  A: {
    HIGH: 'Complete denial of service or resource exhaustion.',
    LOW: 'Degraded performance or intermittent availability loss.',
    NONE: 'No availability impact.',
  },
};

export function CvssVectorDialog({
  isOpen,
  onClose,
  cve,
  vectorString,
  score,
  severity,
  metrics,
}: CvssVectorDialogProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const parsed = parseCvssVector(vectorString);
  const version = metrics?.version || vectorString.match(/^CVSS:([0-9.]+)/i)?.[1] || '3.1';
  const sevUpper = (severity || metrics?.severity || metrics?.baseSeverity || '').toUpperCase();
  const baseScore = score ?? metrics?.score ?? metrics?.baseScore;

  const rows = [
    { key: 'AV', label: 'Attack Vector (AV)', value: (metrics?.attackVector || parsed.attackVector || '').toUpperCase() },
    { key: 'AC', label: 'Attack Complexity (AC)', value: (metrics?.attackComplexity || parsed.attackComplexity || '').toUpperCase() },
    { key: 'PR', label: 'Privileges Required (PR)', value: (metrics?.privilegesRequired || parsed.privilegesRequired || '').toUpperCase() },
    { key: 'UI', label: 'User Interaction (UI)', value: (metrics?.userInteraction || parsed.userInteraction || '').toUpperCase() },
    { key: 'S', label: 'Scope (S)', value: (metrics?.scope || parsed.scope || '').toUpperCase() },
    { key: 'C', label: 'Confidentiality (C)', value: (metrics?.confidentialityImpact || parsed.confidentialityImpact || '').toUpperCase() },
    { key: 'I', label: 'Integrity (I)', value: (metrics?.integrityImpact || parsed.integrityImpact || '').toUpperCase() },
    { key: 'A', label: 'Availability (A)', value: (metrics?.availabilityImpact || parsed.availabilityImpact || '').toUpperCase() },
  ].filter((r) => Boolean(r.value));

  const sevColor =
    sevUpper === 'CRITICAL'
      ? 'border-critical/40 bg-critical/10 text-critical'
      : sevUpper === 'HIGH'
        ? 'border-high/40 bg-high/10 text-high'
        : sevUpper === 'MEDIUM'
          ? 'border-medium/40 bg-medium/10 text-medium'
          : sevUpper === 'LOW'
            ? 'border-low/40 bg-low/10 text-low'
            : 'border-line bg-raised/40 text-subtle';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(vectorString);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cvss-dialog-title"
    >
      <div
        className="relative flex max-h-[88vh] w-full max-w-xl flex-col rounded-2xl border border-line bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <ShieldAlertIcon className="h-4 w-4 text-accent" aria-hidden="true" />
              <h3 id="cvss-dialog-title" className="text-base font-semibold text-ink">
                CVSS v{version} Severity &amp; Metrics
              </h3>
              {typeof baseScore === 'number' && (
                <span className={`rounded border px-2 py-0.5 font-mono text-xs font-semibold ${sevColor}`}>
                  {baseScore.toFixed(1)} {sevUpper}
                </span>
              )}
            </div>
            <p className="mt-1 font-mono text-xs text-muted">
              {cve}
              {metrics?.metricSource
                ? metrics.metricType === 'Primary'
                  ? ' · NIST NVD'
                  : /^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(metrics.metricSource)
                    ? ' · CNA (CVE Program)'
                    : ` · CNA (${metrics.metricSource})`
                : ' · NIST NVD Telemetry'}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close CVSS breakdown dialog"
            className="rounded-lg p-1.5 text-muted transition-colors hover:bg-raised hover:text-ink cursor-pointer"
          >
            <XIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-5 py-4 sm:px-6 space-y-4">
          {/* Full Vector String + Copy */}
          <div className="flex items-center justify-between gap-2 rounded-lg border border-line bg-raised/60 px-3 py-2.5">
            <code className="font-mono text-xs text-ink break-all">{vectorString}</code>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex shrink-0 items-center gap-1 rounded border border-line bg-surface px-2 py-1 text-xs text-ink transition-colors hover:border-accent hover:text-accent cursor-pointer"
            >
              {copied ? <CheckIcon className="h-3.5 w-3.5 text-accent" /> : <CopyIcon className="h-3.5 w-3.5 text-muted" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          {/* Subscores (Impact / Exploitability) when provided by NVD */}
          {(typeof metrics?.impactScore === 'number' || typeof metrics?.exploitabilityScore === 'number') && (
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-line bg-bg/50 px-3.5 py-2.5">
                <p className="text-xs text-muted">Impact Score</p>
                <p className="mt-0.5 font-mono text-lg font-semibold text-ink">
                  {typeof metrics?.impactScore === 'number' ? metrics.impactScore.toFixed(1) : 'Not available'}
                </p>
              </div>
              <div className="rounded-lg border border-line bg-bg/50 px-3.5 py-2.5">
                <p className="text-xs text-muted">Exploitability Score</p>
                <p className="mt-0.5 font-mono text-lg font-semibold text-ink">
                  {typeof metrics?.exploitabilityScore === 'number' ? metrics.exploitabilityScore.toFixed(1) : 'Not available'}
                </p>
              </div>
            </div>
          )}

          {/* Metric Breakdown Table */}
          <div className="divide-y divide-line rounded-lg border border-line bg-bg/40">
            {rows.map((row) => {
              const desc = METRIC_DESCRIPTIONS[row.key]?.[row.value];
              return (
                <div key={row.key} className="grid gap-1 px-3.5 py-2.5 sm:grid-cols-[185px_100px_1fr] sm:items-center sm:gap-3">
                  <span className="text-xs font-medium text-ink/90">{row.label}</span>
                  <span className="font-mono text-xs font-semibold text-ink">
                    {row.value}
                  </span>
                  <span className="text-xs text-muted">{desc || '—'}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
