import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Rss, Copy, Check, ChevronUp, ChevronDown } from 'lucide-react';

const COLLAPSED_KEY = 'secubuzz_rss_toast_collapsed_v1';

const FEED_OPTIONS = {
  digest: { label: 'Digest', url: 'https://secubuzz.com/digest/rss.xml' },
  news: { label: 'News', url: 'https://secubuzz.com/rss.xml' },
  advisories: { label: 'Advisories', url: 'https://secubuzz.com/advisories/rss.xml' },
} as const;

type FeedKey = keyof typeof FEED_OPTIONS;

const wasPreviouslyCollapsed = (): boolean => {
  try {
    return localStorage.getItem(COLLAPSED_KEY) === '1';
  } catch {
    return false;
  }
};

export function RssToast() {
  const [hasCollapsedOnce, setHasCollapsedOnce] = useState(wasPreviouslyCollapsed);
  const [isExpanded, setIsExpanded] = useState(!hasCollapsedOnce);
  const [feed, setFeed] = useState<FeedKey>('digest');
  const [tab, setTab] = useState<'slack' | 'teams'>('slack');
  const [copied, setCopied] = useState(false);

  const activeUrl = FEED_OPTIONS[feed].url;
  const slackCmd = `/feed subscribe ${activeUrl}`;

  const handleCollapse = () => {
    setIsExpanded(false);
    setHasCollapsedOnce(true);
    try {
      localStorage.setItem(COLLAPSED_KEY, '1');
    } catch {}
  };

  const handleExpand = () => {
    setIsExpanded(true);
  };

  const handleCopy = () => {
    const textToCopy = tab === 'slack' ? slackCmd : activeUrl;
    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopied(true);
      try {
        const payload = JSON.stringify({ feedType: feed, platform: tab, source: 'rss_toast' });
        if (navigator.sendBeacon) {
          navigator.sendBeacon('/api/telemetry/rss-click', payload);
        } else {
          fetch('/api/telemetry/rss-click', { method: 'POST', body: payload, keepalive: true }).catch(() => {});
        }
      } catch {}
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const cardContent = (isModal: boolean) => (
    <div
      className={
        isModal
          ? 'w-full max-w-md rounded-xl border border-line bg-surface p-5 shadow-2xl'
          : 'w-[310px] rounded-xl border border-line bg-surface/95 p-3.5 shadow-2xl backdrop-blur-md'
      }
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Rss className="h-4 w-4 text-accent" />
          <span className="text-sm font-bold tracking-tight text-ink">
            Slack &amp; Teams <span className="text-accent">RSS</span>
          </span>
        </div>
        <button
          type="button"
          onClick={handleCollapse}
          aria-label="Collapse RSS widget"
          className="rounded p-1 text-muted hover:bg-surface-raised hover:text-ink transition-colors cursor-pointer"
          title="Minimize to bottom-left"
        >
          <ChevronDown className="h-4 w-4" />
        </button>
      </div>

      <p className="mt-2 text-xs leading-relaxed text-subtle">
        Pipe weekly digests, news, or advisories into your team channel. Select vendors in <span className="text-ink font-medium">My Stack</span> for a custom vendor-filtered RSS.
      </p>

      {/* Feed Type Selector */}
      <div className="mt-2.5 flex items-center gap-1 rounded-md border border-line bg-canvas/60 p-0.5">
        {(Object.keys(FEED_OPTIONS) as FeedKey[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => { setFeed(key); setCopied(false); }}
            className={`flex-1 rounded py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
              feed === key ? 'bg-accent/20 text-accent' : 'text-muted hover:text-ink'
            }`}
          >
            {FEED_OPTIONS[key].label}
          </button>
        ))}
      </div>

      {/* Platform Toggle */}
      <div className="mt-2 flex items-center gap-1 rounded-md border border-line bg-canvas/60 p-0.5">
        <button
          type="button"
          onClick={() => { setTab('slack'); setCopied(false); }}
          className={`flex-1 rounded py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
            tab === 'slack' ? 'bg-accent/20 text-accent' : 'text-muted hover:text-ink'
          }`}
        >
          Slack
        </button>
        <button
          type="button"
          onClick={() => { setTab('teams'); setCopied(false); }}
          className={`flex-1 rounded py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
            tab === 'teams' ? 'bg-accent/20 text-accent' : 'text-muted hover:text-ink'
          }`}
        >
          Microsoft Teams
        </button>
      </div>

      {tab === 'slack' ? (
        <div className="mt-2.5">
          <p className="mb-1.5 text-[11px] text-muted">
            Paste this command in any Slack channel:
          </p>
          <div className="flex items-center gap-1.5 rounded-md border border-line bg-canvas/70 px-2.5 py-1.5">
            <code title={slackCmd} className="flex-1 truncate font-mono text-[11px] text-ink">
              {slackCmd}
            </code>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex shrink-0 items-center gap-1 rounded bg-accent/15 px-2 py-0.5 text-[11px] font-semibold text-accent hover:bg-accent/25 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-emerald-400" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-2.5">
          <p className="mb-1.5 text-[11px] leading-relaxed text-muted">
            In Teams: <span className="text-ink">... → Workflows → &ldquo;Post to channel when a new RSS item is published&rdquo;</span>, then paste:
          </p>
          <div className="flex items-center gap-1.5 rounded-md border border-line bg-canvas/70 px-2.5 py-1.5">
            <code title={activeUrl} className="flex-1 truncate font-mono text-[11px] text-ink">
              {activeUrl}
            </code>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex shrink-0 items-center gap-1 rounded bg-accent/15 px-2 py-0.5 text-[11px] font-semibold text-accent hover:bg-accent/25 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-emerald-400" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span>Copy URL</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );

  // First-time visit: centered modal until user collapses it
  if (!hasCollapsedOnce && isExpanded) {
    return (
      <div className="hidden lg:flex fixed inset-0 z-50 items-center justify-center bg-black/60 p-4 backdrop-blur-xs pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {cardContent(true)}
        </motion.div>
      </div>
    );
  }

  // Subsequent state: bottom-left pill or bottom-left expanded box above CyberTreat
  return (
    <div className="hidden lg:block pointer-events-auto">
      <AnimatePresence mode="wait">
        {isExpanded ? (
          <motion.div
            key="rss-expanded"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
          >
            {cardContent(false)}
          </motion.div>
        ) : (
          <motion.button
            key="rss-pill"
            type="button"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.15 }}
            onClick={handleExpand}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/95 px-3 py-1.5 text-[11px] font-medium text-ink shadow-lg backdrop-blur-md transition-colors hover:border-accent/40 hover:text-accent cursor-pointer"
          >
            <Rss className="h-3 w-3 text-accent" />
            <span>Slack &amp; Teams RSS</span>
            <ChevronUp className="h-3 w-3 text-muted" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
