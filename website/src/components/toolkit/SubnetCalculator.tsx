import React, { useMemo, useState } from 'react';
import { Check, Copy, Trash2 } from 'lucide-react';

function ipToInt(ip: string): number | null {
  const parts = ip.trim().split('.');
  if (parts.length !== 4) return null;
  let num = 0;
  for (const p of parts) {
    if (!/^\d+$/.test(p)) return null;
    const n = Number(p);
    if (n < 0 || n > 255) return null;
    num = (num << 8) | n;
  }
  return num >>> 0;
}

function intToIp(num: number): string {
  return [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255].join('.');
}

function classifyIpScope(ipInt: number): { label: string; isInternal: boolean } {
  const b1 = (ipInt >>> 24) & 255;
  const b2 = (ipInt >>> 16) & 255;
  if (b1 === 10) return { label: 'Internal / Private (RFC 1918)', isInternal: true };
  if (b1 === 172 && b2 >= 16 && b2 <= 31) return { label: 'Internal / Private (RFC 1918)', isInternal: true };
  if (b1 === 192 && b2 === 168) return { label: 'Internal / Private (RFC 1918)', isInternal: true };
  if (b1 === 127) return { label: 'Internal / Loopback', isInternal: true };
  if (b1 === 169 && b2 === 254) return { label: 'Internal / Link-Local', isInternal: true };
  if (b1 === 100 && b2 >= 64 && b2 <= 127) return { label: 'Internal / CGNAT (RFC 6598)', isInternal: true };
  return { label: 'External / Public IP', isInternal: false };
}

export function SubnetCalculator() {
  const [cidrInput, setCidrInput] = useState('10.0.0.0/22');
  const [checkIp, setCheckIp] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const info = useMemo(() => {
    const trimmed = cidrInput.trim();
    if (!trimmed) return null;
    const [ipPart, prefixPart] = trimmed.split('/');
    const ipInt = ipToInt(ipPart || '');
    if (ipInt === null) return { error: 'Invalid IPv4 address.' };
    const prefix = prefixPart === undefined ? 32 : Number(prefixPart);
    if (!Number.isInteger(prefix) || prefix < 0 || prefix > 32) {
      return { error: 'CIDR prefix must be between /0 and /32.' };
    }

    const mask = prefix === 0 ? 0 : (~0 << (32 - prefix)) >>> 0;
    const wildcard = (~mask) >>> 0;
    const network = (ipInt & mask) >>> 0;
    const broadcast = (network | wildcard) >>> 0;
    const totalHosts = 2 ** (32 - prefix);
    const usableHosts = prefix >= 31 ? (prefix === 32 ? 1 : 2) : totalHosts - 2;
    const firstUsable = prefix >= 31 ? network : (network + 1) >>> 0;
    const lastUsable = prefix >= 31 ? broadcast : (broadcast - 1) >>> 0;

    return {
      network,
      broadcast,
      mask,
      wildcard,
      firstUsable,
      lastUsable,
      totalHosts,
      usableHosts,
      prefix,
      scope: classifyIpScope(network),
    };
  }, [cidrInput]);

  const ipMatch = useMemo(() => {
    if (!info || 'error' in info || !checkIp.trim()) return null;
    const target = ipToInt(checkIp);
    if (target === null) return { valid: false, message: 'Invalid IPv4 address' };
    const inRange = target >= info.network && target <= info.broadcast;
    return { valid: true, inRange };
  }, [info, checkIp]);

  const triggerCopy = (key: string, val: string) => {
    navigator.clipboard?.writeText(val);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1500);
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-4 rounded-lg border border-line bg-surface p-4 sm:grid-cols-2">
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="cidr-input" className="text-xs font-medium text-subtle">
              IPv4 / CIDR
            </label>
            {cidrInput && (
              <button
                type="button"
                onClick={() => setCidrInput('')}
                className="inline-flex items-center gap-1 text-xs text-subtle hover:text-ink"
              >
                <Trash2 className="h-3 w-3" /> Clear
              </button>
            )}
          </div>
          <input
            id="cidr-input"
            type="text"
            value={cidrInput}
            onChange={(e) => setCidrInput(e.target.value)}
            placeholder="e.g. 192.168.1.0/24"
            className="w-full rounded border border-line bg-bg px-3 py-2 font-mono text-sm text-ink focus:border-accent focus:outline-none"
          />
          {info && !('error' in info) && (
            <p className={`mt-1.5 text-xs font-medium ${info.scope.isInternal ? 'text-emerald-400' : 'text-amber-400'}`}>
              {info.scope.label}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="check-ip-input" className="mb-1.5 block text-xs font-medium text-subtle">
            Check IP in Subnet (Optional)
          </label>
          <input
            id="check-ip-input"
            type="text"
            value={checkIp}
            onChange={(e) => setCheckIp(e.target.value)}
            placeholder="e.g. 10.0.2.45"
            className="w-full rounded border border-line bg-bg px-3 py-2 font-mono text-sm text-ink focus:border-accent focus:outline-none"
          />
          {ipMatch && (
            <p className={`mt-1.5 text-xs font-medium ${!ipMatch.valid ? 'text-red-400' : ipMatch.inRange ? 'text-emerald-400' : 'text-amber-400'}`}>
              {!ipMatch.valid ? ipMatch.message : ipMatch.inRange ? 'Inside subnet range' : 'Outside subnet range'}
            </p>
          )}
        </div>
      </div>

      {info && 'error' in info && (
        <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-400">
          {info.error}
        </div>
      )}

      {info && !('error' in info) && (
        <div className="rounded-lg border border-line bg-surface p-4">
          <div className="divide-y divide-line">
            {[
              { key: 'net', label: 'Network Address', value: `${intToIp(info.network)}/${info.prefix}` },
              { key: 'bcast', label: 'Broadcast Address', value: intToIp(info.broadcast) },
              { key: 'mask', label: 'Subnet Mask', value: intToIp(info.mask) },
              { key: 'wild', label: 'Wildcard Mask', value: intToIp(info.wildcard) },
              { key: 'range', label: 'Usable Range', value: `${intToIp(info.firstUsable)} - ${intToIp(info.lastUsable)}` },
              { key: 'hosts', label: 'Usable Hosts', value: `${info.usableHosts.toLocaleString()} (${info.totalHosts.toLocaleString()} total)` },
            ].map((row) => (
              <div key={row.key} className="flex items-center justify-between gap-3 py-2.5">
                <span className="w-36 shrink-0 text-xs font-medium text-subtle">{row.label}</span>
                <span className="min-w-0 flex-1 font-mono text-xs text-ink">{row.value}</span>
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
