import React, { useMemo, useState } from 'react';
import { Check, Copy, Trash2 } from 'lucide-react';

const MAX_CODEC_CHARS = 500_000;

type CodecMode = 'base64-decode' | 'base64-encode' | 'ps-decode' | 'ps-encode' | 'url-decode' | 'url-encode' | 'hex-decode' | 'jwt-decode';

function decodeBase64Utf8(b64: string): string {
  const bin = atob(b64.replace(/\s+/g, ''));
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function encodeBase64Utf8(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let bin = '';
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin);
}

function decodePowerShellUtf16(b64: string): string {
  const bin = atob(b64.replace(/\s+/g, ''));
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder('utf-16le').decode(bytes);
}

function encodePowerShellUtf16(text: string): string {
  let bin = '';
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    bin += String.fromCharCode(code & 0xff, (code >> 8) & 0xff);
  }
  return btoa(bin);
}

function decodeHex(hex: string): string {
  const clean = hex.replace(/[^0-9a-fA-F]/g, '');
  if (clean.length % 2 !== 0) throw new Error('Hex string must have an even number of characters.');
  const bytes = new Uint8Array(clean.length / 2);
  for (let i = 0; i < clean.length; i += 2) {
    bytes[i / 2] = parseInt(clean.slice(i, i + 2), 16);
  }
  return new TextDecoder().decode(bytes);
}

function decodeJwt(token: string): string {
  const parts = token.trim().split('.');
  if (parts.length < 2) throw new Error('Invalid JWT format (expected header.payload[.signature]).');
  const pad = (s: string) => s.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (s.length % 4)) % 4);
  const header = JSON.parse(decodeBase64Utf8(pad(parts[0])));
  const payload = JSON.parse(decodeBase64Utf8(pad(parts[1])));
  return JSON.stringify({ header, payload }, null, 2);
}

export function EncodingToolkit() {
  const [mode, setMode] = useState<CodecMode>('base64-decode');
  const [input, setInput] = useState('');
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => {
    const trimmed = input.trim();
    if (!trimmed) return null;
    if (input.length > MAX_CODEC_CHARS) {
      return { ok: false as const, error: `Input exceeds ${MAX_CODEC_CHARS.toLocaleString()} characters.` };
    }
    try {
      let text = '';
      switch (mode) {
        case 'base64-decode': text = decodeBase64Utf8(trimmed); break;
        case 'base64-encode': text = encodeBase64Utf8(input); break;
        case 'ps-decode': text = decodePowerShellUtf16(trimmed); break;
        case 'ps-encode': text = encodePowerShellUtf16(input); break;
        case 'url-decode': text = decodeURIComponent(trimmed); break;
        case 'url-encode': text = encodeURIComponent(input); break;
        case 'hex-decode': text = decodeHex(trimmed); break;
        case 'jwt-decode': text = decodeJwt(trimmed); break;
      }
      return { ok: true as const, text };
    } catch (err) {
      return { ok: false as const, error: err instanceof Error ? err.message : 'Decoding failed.' };
    }
  }, [input, mode]);

  const handleCopy = () => {
    if (!output || !output.ok) return;
    navigator.clipboard?.writeText(output.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-line bg-surface p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'base64-decode', label: 'Base64 Decode' },
              { id: 'base64-encode', label: 'Base64 Encode' },
              { id: 'ps-decode', label: 'PS -Enc Decode' },
              { id: 'ps-encode', label: 'PS -Enc Encode' },
              { id: 'url-decode', label: 'URL Decode' },
              { id: 'url-encode', label: 'URL Encode' },
              { id: 'hex-decode', label: 'Hex Decode' },
              { id: 'jwt-decode', label: 'JWT Inspect' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id as CodecMode)}
                className={`rounded border px-2.5 py-1 text-xs font-medium transition-colors ${
                  mode === m.id
                    ? 'border-accent bg-accent/15 text-accent'
                    : 'border-line bg-bg text-subtle hover:text-ink'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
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
        <textarea
          rows={5}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste encoded payload, PowerShell -EncodedCommand, URL string, Hex, or JWT..."
          className="w-full rounded border border-line bg-bg p-3 font-mono text-xs text-ink placeholder:text-subtle/60 focus:border-accent focus:outline-none"
        />
      </div>

      {output && !output.ok && (
        <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 font-mono text-xs text-red-400">
          {output.error}
        </div>
      )}

      {output && output.ok && (
        <div className="rounded-lg border border-line bg-surface p-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-medium text-subtle">Output (Plain Text)</span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded border border-line bg-bg px-2.5 py-1 text-xs font-medium text-ink hover:border-accent/50"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <pre className="max-h-80 overflow-auto whitespace-pre-wrap break-all rounded border border-line bg-bg p-3 font-mono text-xs text-ink">
            {output.text}
          </pre>
        </div>
      )}
    </div>
  );
}
