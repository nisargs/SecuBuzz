import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import { PlayStoreButton } from './PlayStoreButton';
import { trackModalOpen } from '../utils/analytics';

interface WhatsNewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ReleaseItem {
  version: string;
  date: string;
  badge?: string;
  tagline: string;
  highlights: { title: string; desc: string }[];
}

const RELEASES: ReleaseItem[] = [
  {
    version: 'Analyst Toolkit',
    date: 'December 2026',
    badge: 'LATEST',
    tagline: 'Client-Side Security Utilities at /toolkit',
    highlights: [
      {
        title: 'IOC Defanger & Extractor',
        desc: 'Extract, deduplicate, and defang/refang IPv4, IPv6, CIDR, domains, URLs, emails, hashes, MACs, filenames, and CVEs 100% in-browser with zero network transmission.',
      },
      {
        title: 'Timestamp Converter',
        desc: 'Convert Unix (s/ms/us/ns), Windows FILETIME, ISO-8601, and time-only strings between UTC and global timezones with automatic DST.',
      },
      {
        title: 'JSON Formatter & Encode / Decode',
        desc: 'Pretty-print or minify JSON logs, and encode/decode Base64, PowerShell -EncodedCommand (UTF-16LE), URL, Hex, and JWT payloads.',
      },
      {
        title: 'IP & Subnet Calculator',
        desc: 'Calculate IPv4 CIDR network/broadcast ranges, usable host counts, internal vs. external IP scope, and check if an IP falls inside a subnet.',
      },
    ],
  },
  {
    version: 'v1.2.0',
    date: 'December 2026',
    tagline: 'Android Home Screen Widget (SecuBuzz Threat Radar)',
    highlights: [
      {
        title: 'Android Home Screen Widget',
        desc: 'Pin SecuBuzz Threat Radar to your home screen for instant visibility into the latest CRITICAL and HIGH briefs. Long-press your home screen → Widgets → SecuBuzz to add it.',
      },
    ],
  },
  {
    version: 'Slack & Teams RSS',
    date: 'December 2026',
    tagline: 'Shareable Digest URLs, Weekly Digest RSS & Custom My Stack Feeds',
    highlights: [
      {
        title: 'Slack & Microsoft Teams Feeds',
        desc: 'Subscribe your team channels directly to /digest/rss.xml or filter /rss.xml?vendors=... from your My Stack sidebar.',
      },
      {
        title: 'Shareable Weekly Digest Links',
        desc: 'Direct per-week URLs (/digest/2026-W49) with 1-click Share Link copying.',
      },
    ],
  },
  {
    version: 'Weekly Digest',
    date: 'November 2026',
    tagline: 'Weekly Threat Intelligence Digest, Sticky Navigation & 1-Click Markdown Export',
    highlights: [
      {
        title: 'Blog-Style Weekly Syntheses',
        desc: 'Deterministic executive threat syntheses breaking down active zero-day campaigns, federal CISA KEV deadlines, major breach investigations, and enterprise patch notes in an editorial newsletter format.',
      },
      {
        title: 'Deep Historical Threat Archive',
        desc: 'Browse back-catalogs across weeks of structured threat memory with seamless sticky weekly navigation headers docking under the top bar.',
      },
      {
        title: '1-Click Markdown Newsletter Export',
        desc: 'Instant, formatted Markdown generation with direct advisory links, ready to paste into corporate newsletters, team memos, or Slack channels.',
      },
    ],
  },
  {
    version: 'v1.1.0',
    date: 'November 2026',
    badge: 'LIVE ON GOOGLE PLAY',
    tagline: 'React Native 0.88 & Expo SDK 58 Upgrade, Android 15 Edge-to-Edge & Branded Alerts',
    highlights: [
      {
        title: 'Next-Gen Runtime & Faster Startup',
        desc: 'Upgraded to Expo SDK 58 and React Native 0.88 Bridgeless architecture for faster cold launch and lower memory usage.',
      },
      {
        title: 'Android 15 Edge-to-Edge Display',
        desc: 'Native edge-to-edge layout across modern Android devices with clean gesture navigation immersion.',
      },
      {
        title: 'Enriched Notification Drawer Branding',
        desc: 'Push alerts display full-color SecuBuzz threat emblems alongside severity-segmented Android channels.',
      },
    ],
  },
  {
    version: 'v1.0.4',
    date: 'November 2026',
    tagline: 'My Stack Triage Hub, CVE Watchlist & Targeted Push Notifications',
    highlights: [
      {
        title: 'Enterprise My Stack Hub',
        desc: 'Curate your organization\'s infrastructure footprint across 32+ enterprise vendors (Cisco, Fortinet, Microsoft, Palo Alto, AWS, CrowdStrike, Okta) to isolate relevant threats in one click.',
      },
      {
        title: 'CVE Watchlist & Pinning',
        desc: 'Pin critical vulnerabilities directly from feed cards or table rows, or enter custom CVEs to monitor patch status across news briefs and advisories.',
      },
      {
        title: 'Targeted App Push Notifications',
        desc: 'Filter incoming dispatches in the mobile app strictly to stories and advisories affecting your configured enterprise vendors or watched CVEs, regardless of severity.',
      },
      {
        title: 'Harmonized Multi-Source Telemetry',
        desc: 'Unified real-time counters and filter indicators across news briefs and advisories.',
      },
    ],
  },
  {
    version: 'v1.0.3',
    date: 'October 2026',
    tagline: 'Enterprise Vendor PSIRT Radar, EPSS Telemetry & AMOLED Theme',
    highlights: [
      {
        title: 'Direct Vendor PSIRT Ingestion',
        desc: 'Ingests official security errata and bulletins directly from 5+ vendors including Red Hat, Microsoft, Cisco, and AWS.',
      },
      {
        title: 'FIRST.org EPSS Scoring',
        desc: 'Integrated live 30-day exploit probability and global threat percentiles on CVE advisory cards with zero synthetic data.',
      },
      {
        title: 'AMOLED True-Black Theme',
        desc: 'Added pure true-black OLED mode (#000000) for mobile battery saving alongside Dark and Slate.',
      },
      {
        title: '1,814+ Tracked Advisories',
        desc: 'Unified catalog tracking 1,764+ CISA KEV active zero-days and 50 GitHub ecosystem security advisories.',
      },
      {
        title: 'Dynamic Text Scaling',
        desc: 'Added density selector (Compact, Standard, Comfortable) with persistent typography scaling.',
      },
    ],
  },
  {
    version: 'v1.0.2',
    date: 'October 2026',
    tagline: 'Google Play Global Launch & Haptic Feedback',
    highlights: [
      {
        title: 'Worldwide Google Play Availability',
        desc: 'SecuBuzz passed Google Play production review and is officially live across all 177+ countries.',
      },
      {
        title: 'Tactile Haptic Feedback',
        desc: 'Subtle vibration cues when bookmarking stories and pulling to refresh the threat feed.',
      },
      {
        title: 'Header Brand Unification',
        desc: 'Streamlined terminal-inspired header styling across news, advisories, and settings screens.',
      },
    ],
  },
  {
    version: 'v1.0.1',
    date: 'September 2026',
    tagline: 'CISA KEV Zero-Day Alerts & Federal Deadlines',
    highlights: [
      {
        title: 'CISA KEV Push Notifications',
        desc: 'Automated background alerts delivered within hours of CISA listing confirmed actively-exploited zero-days.',
      },
      {
        title: 'BOD Federal Deadlines',
        desc: 'Actionable remediation due dates and countdowns under Binding Operational Directives.',
      },
      {
        title: '100% On-Device Bookmarks',
        desc: 'Private offline saving with zero tracking, zero accounts, and zero cloud telemetry.',
      },
    ],
  },
];

export function WhatsNewModal({ isOpen, onClose }: WhatsNewModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    trackModalOpen('whats_new', 'home_pill');
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="whats-new-title"
    >
      <div
        className="relative flex flex-col max-h-[85vh] w-full max-w-xl rounded-2xl border border-line bg-surface shadow-2xl transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <div>
            <h2 id="whats-new-title" className="text-base font-semibold text-ink">
              What’s New in Secu<span className="text-accent">Buzz</span>
            </h2>
            <p className="text-xs text-subtle">Product release notes & continuous engineering updates</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-muted hover:bg-raised hover:text-ink transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body (Scrollable Releases Timeline) */}
        <div className="overflow-y-auto px-6 py-5 space-y-8">
          {RELEASES.map((rel, idx) => (
            <React.Fragment key={rel.version}>
              {/* Continuous Update: Vendor Outage Monitoring (Chronologically Positioned Above v1.0.4) */}
              {rel.version === 'v1.0.4' && (
                <div className="relative pl-6 border-l border-line/60 pb-2">
                  {/* Trimmed sub-update timeline marker */}
                  <div className="absolute -left-[5px] top-1.5 flex h-2.5 w-2.5 items-center justify-center rounded-full border border-accent/70 bg-surface">
                    <span className="h-1 w-1 rounded-full bg-accent" />
                  </div>

                  {/* Header */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-sm font-semibold text-ink">Vendor Outage Monitoring</span>
                    <span className="font-mono text-xs text-subtle">· Continuous Update</span>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    <span className="font-medium text-ink">Live Outages &amp; Status Routing:</span>{' '}
                    Real-time incident and service degradation tracking across 33 enterprise cloud and security vendors, featuring dynamic severity ratio bars, expandable incident telemetry, and direct status routing.
                  </p>
                </div>
              )}

              <div className="relative pl-6 border-l border-line/60 last:border-transparent">
                {/* Timeline marker */}
                <div className="absolute -left-[9px] top-0.5 flex h-4 w-4 items-center justify-center rounded-full border border-accent bg-surface">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                </div>

                {/* Release Header */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-sm font-semibold text-ink">{rel.version}</span>
                  {rel.badge && (
                    <span className="rounded border border-accent/40 bg-accent/10 px-1.5 py-0.5 text-[9px] font-mono font-semibold uppercase text-accent">
                      {rel.badge}
                    </span>
                  )}
                  <span className="font-mono text-xs text-subtle">· {rel.date}</span>
                </div>

                <p className="mt-1 text-xs font-medium text-muted">{rel.tagline}</p>

                {/* Highlights List */}
                <ul className="mt-3 space-y-2.5">
                  {rel.highlights.map((h) => (
                    <li key={h.title} className="text-xs leading-relaxed text-muted">
                      <span className="font-medium text-ink">{h.title}:</span>{' '}
                      <span>{h.desc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </React.Fragment>
          ))}
        </div>

        {/* Modal Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-line bg-raised/40 px-6 py-3.5 rounded-b-2xl">
          <span className="text-xs text-subtle">Live on Google Play Store</span>
          <div className="flex items-center gap-3">
            <PlayStoreButton size="md" source="whats_new_modal" />
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
