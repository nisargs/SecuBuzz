import React, { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Check, ChevronDown, ChevronRight, Copy, Download, Eye, EyeOff, ShieldCheck, Trash2 } from 'lucide-react';
import { defangValue, extractIocs, type ExtractedIoc, type IocType } from '../utils/iocExtractor';
import { trackModalOpen } from '../utils/analytics';

function sanitizeCsvCell(val: string): string {
  const str = String(val ?? '');
  const neutralized = /^\s*[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${neutralized.replace(/"/g, '""')}"`;
}

export function IncidentScratchpad() {
  useEffect(() => {
    trackModalOpen('analyst_toolkit');
  }, []);

  const [rawInput, setRawInput] = useState('');
  const [defanged, setDefanged] = useState(true);
  const [copiedAll, setCopiedAll] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});

  const triggerCopy = (key: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1500);
  };

  const { iocs, unrecognized } = useMemo(() => extractIocs(rawInput), [rawInput]);

  const grouped = useMemo(() => {
    const map: Partial<Record<IocType, ExtractedIoc[]>> = {};
    for (const item of iocs) {
      if (!map[item.type]) map[item.type] = [];
      map[item.type]!.push(item);
    }
    return map;
  }, [iocs]);

  const handleCopyAll = () => {
    if (iocs.length === 0) return;
    const text = iocs.map((i) => (defanged ? defangValue(i.value, i.type) : i.value)).join('\n');
    navigator.clipboard?.writeText(text);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  const handleExportCsv = () => {
    if (iocs.length === 0) return;
    const rows = [
      ['Type', 'Value'].map(sanitizeCsvCell).join(','),
      ...iocs.map((i) => [i.type, defanged ? defangValue(i.value, i.type) : i.value].map(sanitizeCsvCell).join(',')),
    ];
    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `secubuzz-iocs-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 text-ink">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-accent" />
            <h1 className="text-xl font-bold tracking-tight">SecuBuzz Analyst Toolkit</h1>
          </div>
          <p className="mt-1 text-xs font-medium text-subtle">IOC Defanger &amp; Extractor</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setDefanged((d) => !d)}
            className={`flex items-center gap-1.5 rounded border px-2.5 py-1.5 text-xs font-medium ${
              defanged ? 'border-accent/50 bg-accent/10 text-accent' : 'border-line bg-surface text-subtle'
            }`}
          >
            {defanged ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {defanged ? 'Defanged' : 'Raw'}
          </button>
          <button
            onClick={handleCopyAll}
            disabled={iocs.length === 0}
            className="flex items-center gap-1.5 rounded border border-line bg-surface px-2.5 py-1.5 text-xs text-ink hover:border-accent/50 disabled:opacity-40"
          >
            {copiedAll ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            {copiedAll ? 'Copied!' : `Copy All (${iocs.length})`}
          </button>
          <button
            onClick={handleExportCsv}
            disabled={iocs.length === 0}
            className="flex items-center gap-1.5 rounded border border-line bg-surface px-2.5 py-1.5 text-xs text-ink hover:border-accent/50 disabled:opacity-40"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>
          <button
            onClick={() => setRawInput('')}
            disabled={!rawInput}
            className="flex items-center gap-1.5 rounded border border-red-500/40 bg-red-500/10 px-2.5 py-1.5 text-xs font-medium text-red-400 hover:bg-red-500/20 disabled:opacity-40"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </button>
        </div>
      </div>

      <div className="mb-4 flex items-center gap-2 rounded border border-emerald-500/30 bg-emerald-500/5 px-3 py-2 text-xs text-emerald-300">
        <ShieldCheck className="h-4 w-4 shrink-0" />
        <span>Processed locally in browser memory. Pasted indicators are never stored or transmitted.</span>
      </div>

      <div className="mb-6 rounded border border-line bg-surface p-4">
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-subtle">
          Paste Indicators
        </label>
        <textarea
          rows={5}
          value={rawInput}
          onChange={(e) => setRawInput(e.target.value)}
          placeholder="Paste IPv4/IPv6, CIDRs, domains, URLs, emails, MD5/SHA1/SHA256, filenames, MACs, or CVEs..."
          className="w-full rounded border border-line bg-[#0B0F14] p-3 font-mono text-xs text-ink placeholder:text-subtle/60 focus:border-accent focus:outline-none"
        />
      </div>

      {Object.keys(grouped).length === 0 && unrecognized.length === 0 ? (
        <div className="rounded border border-line bg-surface p-8 text-center text-xs text-subtle">
          Paste any indicators above — they will be extracted, deduplicated, and {defanged ? 'defanged' : 'refanged'} automatically.
        </div>
      ) : (
        <div className="space-y-3">
          {(Object.entries(grouped) as [IocType, ExtractedIoc[]][]).map(([type, items]) => {
            const isCollapsed = !!collapsedGroups[type];
            const groupKey = `group-${type}`;
            return (
              <div key={type} className="rounded border border-line bg-surface">
                <div className="flex items-center justify-between px-3 py-2 text-xs font-semibold">
                  <button
                    onClick={() => setCollapsedGroups((p) => ({ ...p, [type]: !p[type] }))}
                    className="flex items-center gap-1.5 text-ink hover:text-accent"
                  >
                    {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    <span>{type}</span>
                    <span className="text-accent">{items.length}</span>
                  </button>
                  <button
                    onClick={() => {
                      const text = items.map((i) => (defanged ? defangValue(i.value, i.type) : i.value)).join('\n');
                      triggerCopy(groupKey, text);
                    }}
                    className="flex items-center gap-1 text-[11px] font-normal text-subtle hover:text-accent"
                  >
                    {copiedKey === groupKey ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    {copiedKey === groupKey ? 'Copied!' : `Copy ${type}`}
                  </button>
                </div>
                {!isCollapsed && (
                  <div className="divide-y divide-line border-t border-line">
                    {items.map((item) => {
                      const displayVal = defanged ? defangValue(item.value, item.type) : item.value;
                      return (
                        <div key={item.id} className="flex items-center justify-between gap-2 px-3 py-2">
                          <span className="truncate font-mono text-xs text-ink">{displayVal}</span>
                          <button
                            onClick={() => triggerCopy(item.id, displayVal)}
                            className="shrink-0 text-subtle hover:text-accent"
                            title="Copy"
                          >
                            {copiedKey === item.id ? (
                              <Check className="h-3.5 w-3.5 text-emerald-400" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
          {unrecognized.length > 0 && (
            <div className="rounded border border-amber-500/30 bg-amber-500/5">
              <div className="flex items-center gap-1.5 border-b border-amber-500/20 px-3 py-2 text-xs font-semibold text-amber-300">
                <AlertTriangle className="h-3.5 w-3.5" />
                <span>Unrecognized / Invalid</span>
                <span>{unrecognized.length}</span>
              </div>
              <div className="divide-y divide-amber-500/10">
                {unrecognized.map((entry, idx) => (
                  <div key={`unrec-${idx}`} className="px-3 py-1.5 font-mono text-xs text-subtle">
                    {entry}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
