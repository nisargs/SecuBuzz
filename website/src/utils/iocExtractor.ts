export type IocType =
  | 'IPv4'
  | 'IPv6'
  | 'CIDR'
  | 'DOMAIN'
  | 'URL'
  | 'EMAIL'
  | 'SHA256'
  | 'SHA1'
  | 'MD5'
  | 'FILENAME'
  | 'MAC'
  | 'CVE';

export interface ExtractedIoc {
  id: string;
  type: IocType;
  value: string;
}

export interface DerivedComponent {
  id: string;
  type: 'DOMAIN' | 'IPv4' | 'IPv6' | 'FILENAME';
  value: string;
  sourceIocIds: string[];
  alsoObserved: boolean;
}

export interface ExtractionResult {
  iocs: ExtractedIoc[];
  derived: DerivedComponent[];
  unrecognized: string[];
}

const FILE_EXTS = new Set([
  'exe', 'dll', 'ps1', 'bat', 'sh', 'vbs', 'js', 'msi', 'hta', 'lnk', 'iso', 'img', 'zip', 'rar', '7z',
  'pdf', 'doc', 'docx', 'docm', 'xls', 'xlsx', 'xlsm', 'pptm', 'txt', 'csv', 'json', 'xml', 'log', 'html', 'png', 'jpg',
]);

export function defangValue(val: string, type: IocType): string {
  if (type === 'IPv4' || type === 'CIDR' || type === 'DOMAIN') {
    return val.replace(/\./g, '[.]');
  }
  if (type === 'IPv6') {
    return val.replace(/:/g, '[:]').replace(/\./g, '[.]');
  }
  if (type === 'EMAIL') {
    return val.replace(/@/g, '[at]').replace(/\./g, '[.]');
  }
  if (type === 'URL') {
    return val.replace(/^(https?:\/\/)(\[[^\]]+\]|[^/:]+)(.*)$/i, (_m, proto, host, rest) => {
      const defProto = proto.replace(/t/gi, 'x');
      const defHost = host.replace(/\./g, '[.]').replace(/:/g, '[:]');
      return `${defProto}${defHost}${rest}`;
    });
  }
  return val;
}

function isValidIPv4(ip: string): boolean {
  const parts = ip.split('.');
  if (parts.length !== 4) return false;
  return parts.every((p) => /^(?:0|[1-9]\d{0,2})$/.test(p) && Number(p) <= 255);
}

function isValidIPv6(addr: string): boolean {
  if (!addr.includes(':') || addr.includes(':::')) return false;
  const halves = addr.split('::');
  if (halves.length > 2) return false;

  const parseSide = (side: string, allowIpv4Tail: boolean): number | null => {
    if (!side) return 0;
    const parts = side.split(':');
    let count = 0;
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (allowIpv4Tail && i === parts.length - 1 && part.includes('.')) {
        if (!isValidIPv4(part)) return null;
        count += 2;
      } else if (/^[0-9a-fA-F]{1,4}$/.test(part)) {
        count += 1;
      } else {
        return null;
      }
    }
    return count;
  };

  const left = parseSide(halves[0], halves.length === 1);
  if (left === null) return false;
  if (halves.length === 1) return left === 8;

  const right = parseSide(halves[1], true);
  if (right === null) return false;
  return left + right < 8;
}

function isValidMac(token: string): boolean {
  return (
    /^(?:[0-9a-fA-F]{2}[:-]){5}[0-9a-fA-F]{2}$/.test(token) ||
    /^(?:[0-9a-fA-F]{4}\.){2}[0-9a-fA-F]{4}$/.test(token)
  );
}

function isValidEmail(token: string): boolean {
  const parts = token.split('@');
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  if (!local || !domain) return false;
  if (local.startsWith('.') || local.endsWith('.') || local.includes('..')) return false;
  if (!/^[a-zA-Z0-9._%+-]+$/.test(local)) return false;
  return isValidDomain(domain);
}

function isValidDomain(token: string): boolean {
  if (!token.includes('.') || token.includes('..')) return false;
  if (/^\d+(?:\.\d+)+$/.test(token)) return false;
  const labels = token.split('.');
  if (labels.length < 2) return false;
  const tld = labels[labels.length - 1];
  if (!/^[a-zA-Z]{2,15}$/.test(tld)) return false;
  if (FILE_EXTS.has(tld.toLowerCase())) return false;
  return labels.every((l) => /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/.test(l));
}

function isFilenameOrPath(token: string): boolean {
  // Windows path (e.g. C:\Windows\Temp\evil.exe)
  if (/^[a-zA-Z]:\\(?:[^\\/:*?"<>|\r\n]+\\)*[^\\/:*?"<>|\r\n]+$/.test(token)) return true;
  // Unix path with extension (e.g. /tmp/evil.sh)
  if (/^\/(?:[^/\s]+\/)*[^/\s]+\.[a-zA-Z0-9]{1,10}$/.test(token)) return true;
  // Standalone filename with known extension
  if (/^[a-zA-Z0-9._-]+\.[a-zA-Z0-9]{1,10}$/.test(token)) {
    const ext = token.split('.').pop()?.toLowerCase() || '';
    return FILE_EXTS.has(ext);
  }
  return false;
}

export function extractIocs(raw: string): ExtractionResult {
  const tokens = raw
    .split(/[\s,;]+/)
    .map((t) => t.trim().replace(/^["'<(]+|[)"'>]+$/g, ''))
    .filter(Boolean);

  const iocs: ExtractedIoc[] = [];
  const derivedMap = new Map<string, DerivedComponent>();
  const unrecognized: string[] = [];
  const seen = new Set<string>();
  const seenUnrec = new Set<string>();

  const push = (type: IocType, value: string): string | null => {
    const key = `${type}:${value.toLowerCase()}`;
    if (seen.has(key)) return null;
    seen.add(key);
    const id = `${type}-${iocs.length}-${value.slice(0, 8)}`;
    iocs.push({ id, type, value });
    return id;
  };

  const addDerived = (type: DerivedComponent['type'], value: string, sourceIocId: string) => {
    const key = `${type}:${value.toLowerCase()}`;
    const existing = derivedMap.get(key);
    if (existing) {
      if (!existing.sourceIocIds.includes(sourceIocId)) {
        existing.sourceIocIds.push(sourceIocId);
      }
      return;
    }
    derivedMap.set(key, {
      id: `derived-${type}-${derivedMap.size}-${value.slice(0, 8)}`,
      type,
      value,
      sourceIocIds: [sourceIocId],
      alsoObserved: false,
    });
  };

  for (const original of tokens) {
    const token = original
      .replace(/\[\.\]/g, '.')
      .replace(/\[:\]/g, ':')
      .replace(/\[at\]|\[@\]/gi, '@')
      .replace(/^hxxps?:\/\//gi, (m) => m.replace(/x/gi, 't'));

    if (/^https?:\/\//i.test(token)) {
      try {
        const parsed = new URL(token);
        if (parsed.hostname) {
          const urlId = push('URL', token);
          if (urlId) {
            const host = parsed.hostname.replace(/^\[|\]$/g, '');
            if (isValidIPv4(host)) {
              addDerived('IPv4', host, urlId);
            } else if (isValidIPv6(host)) {
              addDerived('IPv6', host.toLowerCase(), urlId);
            } else if (isValidDomain(host)) {
              addDerived('DOMAIN', host.toLowerCase(), urlId);
            }

            const lastSeg = parsed.pathname.split('/').filter(Boolean).pop() || '';
            if (lastSeg) {
              let decodedSeg = lastSeg;
              try {
                decodedSeg = decodeURIComponent(lastSeg);
              } catch {
                // Keep raw segment if percent-encoding is malformed
              }
              const trimmedSeg = decodedSeg.trim();
              if (/^[a-zA-Z0-9._ -]+\.[a-zA-Z0-9]{1,10}$/.test(trimmedSeg)) {
                const ext = trimmedSeg.split('.').pop()?.toLowerCase() || '';
                if (FILE_EXTS.has(ext)) {
                  addDerived('FILENAME', trimmedSeg, urlId);
                }
              }
            }
          }
          continue;
        }
      } catch {
        // Fall through to unrecognized
      }
      if (!seenUnrec.has(original)) {
        seenUnrec.add(original);
        unrecognized.push(original);
      }
      continue;
    }

    if (/^CVE-\d{4}-\d{4,7}$/i.test(token)) {
      push('CVE', token.toUpperCase());
      continue;
    }
    if (/^[a-fA-F0-9]{64}$/.test(token)) {
      push('SHA256', token.toLowerCase());
      continue;
    }
    if (/^[a-fA-F0-9]{40}$/.test(token)) {
      push('SHA1', token.toLowerCase());
      continue;
    }
    if (/^[a-fA-F0-9]{32}$/.test(token)) {
      push('MD5', token.toLowerCase());
      continue;
    }
    if (isValidMac(token)) {
      push('MAC', token.toUpperCase());
      continue;
    }
    if (token.includes('/')) {
      const [ip, mask] = token.split('/');
      if (isValidIPv4(ip) && /^(?:[0-9]|[12][0-9]|3[0-2])$/.test(mask)) {
        push('CIDR', token);
        continue;
      }
    }
    if (isValidIPv4(token)) {
      push('IPv4', token);
      continue;
    }
    if (isValidIPv6(token)) {
      push('IPv6', token.toLowerCase());
      continue;
    }
    if (token.includes('@')) {
      if (isValidEmail(token)) {
        const emailId = push('EMAIL', token.toLowerCase());
        if (emailId) {
          const domain = token.split('@')[1].toLowerCase();
          addDerived('DOMAIN', domain, emailId);
        }
      } else if (!seenUnrec.has(original)) {
        seenUnrec.add(original);
        unrecognized.push(original);
      }
      continue;
    }
    if (isFilenameOrPath(token)) {
      push('FILENAME', token);
      continue;
    }
    if (isValidDomain(token)) {
      push('DOMAIN', token.toLowerCase());
      continue;
    }

    if (!seenUnrec.has(original)) {
      seenUnrec.add(original);
      unrecognized.push(original);
    }
  }

  const derived = Array.from(derivedMap.values()).map((comp) => ({
    ...comp,
    alsoObserved: seen.has(`${comp.type}:${comp.value.toLowerCase()}`),
  }));

  return { iocs, derived, unrecognized };
}
