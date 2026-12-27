import React, { useMemo, useState } from 'react';
import { Check, Copy, Trash2 } from 'lucide-react';

const MAX_JSON_CHARS = 500_000;

const SAMPLE_JSON = JSON.stringify({
  alert: 'Suspicious PowerShell Execution',
  severity: 'HIGH',
  host: 'ws-fin-042',
  indicators: ['192.0.2.10', 'hxxps://malicious[.]example/payload.exe'],
});

export function JsonFormatter() {
  const [input, setInput] = useState('');
  const [minified, setMinified] = useState(false);
  const [copied, setCopied] = useState(false);

  const parsed = useMemo(() => {
    const trimmed = input.trim();
    if (!trimmed) return null;
    if (input.length > MAX_JSON_CHARS) {
      return { ok: false as const, error: `Input exceeds ${MAX_JSON_CHARS.toLocaleString()} characters.` };
    }
    try {
      const value = JSON.parse(trimmed);
      const formatted = JSON.stringify(value, null, minified ? 0 : 2);
      const keyCount = typeof value === 'object' && value !== null ? Object.keys(value).length : 0;
      return { ok: true as const, formatted, keyCount, bytes: new Blob([formatted]).size };
    } catch (err) {
      return { ok: false as const, error: err instanceof Error ? err.message : 'Invalid JSON' };
    }
  }, [input, minified]);

  const handleCopy = () => {
    if (!parsed || !parsed.ok) return;
    navigator.clipboard?.writeText(parsed.formatted);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-line bg-surface p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="json-input" className="text-xs font-medium text-subtle">
            Raw JSON Input
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setInput(SAMPLE_JSON)}
              className="rounded border border-line bg-bg px-2.5 py-1 text-xs font-medium text-ink hover:border-accent/50"
            >
              Sample
            </button>
            <button
              type="button"
              onClick={() => setMinified((m) => !m)}
              className="rounded border border-line bg-bg px-2.5 py-1 text-xs font-medium text-ink hover:border-accent/50"
            >
              {minified ? 'Pretty (2-space)' : 'Minify'}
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
        <textarea
          id="json-input"
          rows={7}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='Paste raw JSON log, alert payload, or API response...'
          className="w-full rounded border border-line bg-bg p-3 font-mono text-xs text-ink placeholder:text-subtle/60 focus:border-accent focus:outline-none"
        />
      </div>

      {parsed && !parsed.ok && (
        <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 font-mono text-xs text-red-400">
          Syntax Error: {parsed.error}
        </div>
      )}

      {parsed && parsed.ok && (
        <div className="rounded-lg border border-line bg-surface p-4">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="font-mono text-xs text-subtle">
              Valid JSON &bull; {parsed.keyCount} top-level keys &bull; {parsed.bytes} bytes
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded border border-line bg-bg px-2.5 py-1 text-xs font-medium text-ink hover:border-accent/50"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <pre className="max-h-96 overflow-auto rounded border border-line bg-bg p-3 font-mono text-xs text-ink">
            {parsed.formatted}
          </pre>
        </div>
      )}
    </div>
  );
}
