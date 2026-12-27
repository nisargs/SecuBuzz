import React, { useMemo, useState } from 'react';
import { Check, Clock, Copy, Trash2 } from 'lucide-react';

function getTimezoneOffsetMs(date: Date, timeZone: string): number {
  const utcStr = date.toLocaleString('en-US', { timeZone: 'UTC' });
  const tzStr = date.toLocaleString('en-US', { timeZone });
  return new Date(tzStr).getTime() - new Date(utcStr).getTime();
}

function parseTimestamp(raw: string, sourceTz: string): { date: Date; detectedFormat: string } | { error: string } | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  // Numeric: Unix s / ms / us / ns or Windows FILETIME (18-digit 100ns since 1601-01-01)
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) {
    const num = Number(trimmed);
    if (!Number.isFinite(num)) return { error: 'Invalid numeric timestamp.' };

    const abs = Math.abs(num);
    if (abs >= 1e17) {
      const ms = num / 10000 - 11644473600000;
      const d = new Date(ms);
      return Number.isNaN(d.getTime()) ? { error: 'Out-of-range FILETIME.' } : { date: d, detectedFormat: 'Windows FILETIME (100ns)' };
    }
    if (abs >= 1e16) {
      const d = new Date(num / 1e6);
      return Number.isNaN(d.getTime()) ? { error: 'Out-of-range nanosecond timestamp.' } : { date: d, detectedFormat: 'Unix Nanoseconds' };
    }
    if (abs >= 1e14) {
      const d = new Date(num / 1e3);
      return Number.isNaN(d.getTime()) ? { error: 'Out-of-range microsecond timestamp.' } : { date: d, detectedFormat: 'Unix Microseconds' };
    }
    if (abs >= 1e11) {
      const d = new Date(num);
      return Number.isNaN(d.getTime()) ? { error: 'Out-of-range millisecond timestamp.' } : { date: d, detectedFormat: 'Unix Milliseconds' };
    }
    const d = new Date(num * 1000);
    return Number.isNaN(d.getTime()) ? { error: 'Out-of-range Unix seconds.' } : { date: d, detectedFormat: 'Unix Seconds' };
  }

  // If the string already has an explicit offset (Z, +HH:MM, -HH:MM, GMT, UTC), parse directly
  const hasExplicitTz = /(?:Z|[+-]\d{2}:?\d{2}|GMT|UTC)\s*$/i.test(trimmed);
  if (hasExplicitTz) {
    const parsed = new Date(trimmed);
    if (Number.isNaN(parsed.getTime())) {
      return { error: 'Unrecognized timestamp format. Try Unix (s/ms/ns), Windows FILETIME, or ISO-8601.' };
    }
    return { date: parsed, detectedFormat: 'ISO-8601 / Explicit Timezone' };
  }

  // Time-only input (e.g. "15:00" or "15:00:00" or "15:00:00.123") -> pair with today's UTC date
  const timeOnlyMatch = trimmed.match(/^(\d{1,2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?$/);
  const effectiveInput = timeOnlyMatch
    ? `${new Date().toISOString().slice(0, 10)}T${timeOnlyMatch[1].padStart(2, '0')}:${timeOnlyMatch[2]}:${timeOnlyMatch[3] ?? '00'}${timeOnlyMatch[4] ? `.${timeOnlyMatch[4]}` : ''}`
    : trimmed;

  // Naive date/time string: interpret in the selected sourceTz
  const normalized = effectiveInput.replace(' ', 'T');
  const asUtc = new Date(`${normalized}Z`);
  if (Number.isNaN(asUtc.getTime())) {
    const fallback = new Date(trimmed);
    if (Number.isNaN(fallback.getTime())) {
      return { error: 'Unrecognized timestamp format. Try Unix (s/ms/ns), Windows FILETIME, or YYYY-MM-DD HH:MM:SS.' };
    }
    return { date: fallback, detectedFormat: `Date String (${sourceTz})` };
  }

  if (sourceTz === 'UTC') {
    return { date: asUtc, detectedFormat: 'Date String (interpreted as UTC)' };
  }

  const offsetMs = getTimezoneOffsetMs(asUtc, sourceTz);
  const adjusted = new Date(asUtc.getTime() - offsetMs);
  return { date: adjusted, detectedFormat: `Date String (interpreted as ${sourceTz})` };
}

function formatRelative(date: Date): string {
  const diffSec = Math.round((date.getTime() - Date.now()) / 1000);
  const abs = Math.abs(diffSec);
  const suffix = diffSec < 0 ? 'ago' : 'from now';
  if (abs < 60) return `${abs}s ${suffix}`;
  if (abs < 3600) return `${Math.floor(abs / 60)}m ${suffix}`;
  if (abs < 86400) return `${Math.floor(abs / 3600)}h ${suffix}`;
  return `${Math.floor(abs / 86400)}d ${suffix}`;
}

const TIMEZONES = [
  { id: 'UTC', label: 'UTC (GMT+0)' },
  { id: 'America/New_York', label: 'US Eastern (ET, GMT-5 / -4)' },
  { id: 'America/Toronto', label: 'Toronto (ET, GMT-5 / -4)' },
  { id: 'America/Chicago', label: 'US Central (CT, GMT-6 / -5)' },
  { id: 'America/Denver', label: 'US Mountain (MT, GMT-7 / -6)' },
  { id: 'America/Los_Angeles', label: 'US Pacific (PT, GMT-8 / -7)' },
  { id: 'Europe/London', label: 'UK (GMT+0 / +1)' },
  { id: 'Europe/Berlin', label: 'Central Europe (CET, GMT+1 / +2)' },
  { id: 'Asia/Dubai', label: 'Dubai (GST, GMT+4)' },
  { id: 'Asia/Kolkata', label: 'India (IST, GMT+5:30)' },
  { id: 'Asia/Singapore', label: 'Singapore (SGT, GMT+8)' },
  { id: 'Asia/Tokyo', label: 'Japan (JST, GMT+9)' },
  { id: 'Australia/Sydney', label: 'Sydney (AEST, GMT+10 / +11)' },
];

function formatInTimezone(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
    timeZoneName: 'short',
  }).format(date);
}

export function TimestampConverter() {
  const [input, setInput] = useState('');
  const [sourceTz, setSourceTz] = useState('UTC');
  const [targetTz, setTargetTz] = useState('America/New_York');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const result = useMemo(() => parseTimestamp(input, sourceTz), [input, sourceTz]);

  const triggerCopy = (key: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1500);
  };

  const rows = useMemo(() => {
    if (!result || 'error' in result) return [];
    const { date } = result;
    const unixSec = Math.floor(date.getTime() / 1000);
    const unixMs = date.getTime();
    const filetime = BigInt(unixMs + 11644473600000) * 10000n;
    return [
      { key: 'utc', label: 'UTC', value: date.toUTCString() },
      { key: 'tz', label: 'Target Timezone', value: formatInTimezone(date, targetTz), highlight: true },
      { key: 'iso', label: 'ISO-8601 (UTC)', value: date.toISOString() },
      { key: 'unix_s', label: 'Unix (Seconds)', value: String(unixSec) },
      { key: 'unix_ms', label: 'Unix (Milliseconds)', value: String(unixMs) },
      { key: 'filetime', label: 'Windows FILETIME', value: filetime.toString() },
      { key: 'relative', label: 'Relative', value: formatRelative(date) },
    ];
  }, [result, targetTz]);

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-line bg-surface p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="ts-input" className="text-xs font-medium text-subtle">
            Unix (s / ms / µs / ns), Windows FILETIME, or ISO-8601 (convert to UTC, local time &amp; other timezones)
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setInput(String(Math.floor(Date.now() / 1000)))}
              className="inline-flex items-center gap-1 rounded border border-line bg-bg px-2.5 py-1 text-xs font-medium text-ink hover:border-accent/50"
            >
              <Clock className="h-3.5 w-3.5 text-accent" /> Now
            </button>
            {input && (
              <button
                type="button"
                onClick={() => setInput('')}
                className="inline-flex items-center gap-1 rounded border border-line bg-bg px-2.5 py-1 text-xs font-medium text-subtle hover:text-ink"
              >
                <Trash2 className="h-3.5 w-3.5" /> Clear
              </button>
            )}
          </div>
        </div>
        <input
          id="ts-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g. 2026-12-27 10:00:00, 1766700000, or 2026-12-27T15:00:00Z"
          className="w-full rounded border border-line bg-bg px-3 py-2 font-mono text-sm text-ink placeholder:text-subtle/60 focus:border-accent focus:outline-none"
        />
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="source-tz" className="mb-1 block text-xs font-medium text-subtle">
              From Timezone (for naive dates)
            </label>
            <select
              id="source-tz"
              value={sourceTz}
              onChange={(e) => setSourceTz(e.target.value)}
              className="w-full rounded border border-line bg-bg px-2.5 py-1.5 text-xs text-ink focus:border-accent focus:outline-none"
            >
              {TIMEZONES.map((tz) => (
                <option key={tz.id} value={tz.id}>
                  {tz.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="target-tz" className="mb-1 block text-xs font-medium text-subtle">
              To Timezone
            </label>
            <select
              id="target-tz"
              value={targetTz}
              onChange={(e) => setTargetTz(e.target.value)}
              className="w-full rounded border border-line bg-bg px-2.5 py-1.5 text-xs text-ink focus:border-accent focus:outline-none"
            >
              {TIMEZONES.map((tz) => (
                <option key={tz.id} value={tz.id}>
                  {tz.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {result && 'error' in result && (
        <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-400">
          {result.error}
        </div>
      )}

      {result && !('error' in result) && (
        <div className="rounded-lg border border-line bg-surface p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-subtle">
              Detected: <span className="font-mono text-accent">{result.detectedFormat}</span>
            </span>
          </div>
          <div className="divide-y divide-line">
            {rows.map((row) => (
              <div key={row.key} className="flex items-center justify-between gap-3 py-2.5">
                <span className={`w-36 shrink-0 text-xs font-medium ${'highlight' in row && row.highlight ? 'text-accent' : 'text-subtle'}`}>{row.label}</span>
                <span className={`min-w-0 flex-1 truncate font-mono text-xs ${'highlight' in row && row.highlight ? 'font-semibold text-accent' : 'text-ink'}`}>{row.value}</span>
                <button
                  type="button"
                  onClick={() => triggerCopy(row.key, row.value)}
                  className="inline-flex shrink-0 items-center gap-1 rounded border border-line bg-bg px-2 py-1 text-xs text-subtle hover:text-ink"
                  aria-label={`Copy ${row.label}`}
                >
                  {copiedKey === row.key ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
