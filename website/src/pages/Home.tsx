import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, QrCode, CalendarIcon } from 'lucide-react';
import { PlayStoreButton } from '../components/PlayStoreButton';
import { PhoneMockup } from '../components/PhoneMockup';
import { NewsBriefItem } from '../components/NewsBriefItem';
import { AdvisoryListItem } from '../components/AdvisoryListItem';
import { AppCta } from '../components/AppCta';
import { QrModal } from '../components/QrModal';
import { WhatsNewModal } from '../components/WhatsNewModal';
import { homeReasons } from '../data/site';
import { TOTAL_SOURCES_COUNT } from '../data/sources';
import { useLiveNews } from '../data/useLiveNews';
import { useLiveAdvisories } from '../data/useLiveAdvisories';
import { daysSince, daysUntil } from '../utils/date';

import { Seo } from '../components/Seo';

export function Home() {
  const [showHeroQr, setShowHeroQr] = useState(false);
  const [showWhatsNew, setShowWhatsNew] = useState(false);
  const { news } = useLiveNews();
  const { advisories } = useLiveAdvisories();
  const latest = news.slice(0, 4);
  const cisaAdvisories = advisories.filter((a) => a.source !== 'GITHUB' && Boolean(a.dueDate));
  const recentKev = cisaAdvisories.slice(0, 5);
  const addedThisWeek = cisaAdvisories.filter((a) => daysSince(a.dateAdded) <= 7).length;
  const nextDue = [...cisaAdvisories]
    .filter((a) => daysUntil(a.dueDate) >= 0)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))[0];

  return (
    <>
      <Seo
        title="SecuBuzz · Quick Cybersecurity News in 60 Words & CISA KEV Radar"
        description="Real-time cybersecurity news in 60 words, live vendor outage status, and CISA KEV zero-day radar across 50 security publications & vendor PSIRTs, 33 outage radars, and FIRST EPSS."
        canonicalPath="/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'SecuBuzz',
          url: 'https://secubuzz.com/',
          description: 'Real-time cybersecurity news in 60 words, live vendor outage status, and CISA KEV zero-day radar across 50 security publications & vendor PSIRTs, 33 outage radars, and FIRST EPSS.',
          publisher: {
            '@type': 'Organization',
            name: 'MiSo Labs',
            url: 'https://secubuzz.com',
          },
        }}
      />
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-site items-center gap-14 px-5 py-16 md:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
          <div>
            {/* What's New Pill */}
            <div className="mb-5">
              <button
                type="button"
                onClick={() => setShowWhatsNew(true)}
                className="group inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1.5 font-mono text-xs text-accent transition-all duration-150 ease-out hover:border-accent hover:bg-accent/20 cursor-pointer">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span className="font-semibold">What's New</span>
                <span className="text-subtle">·</span>
                <span className="text-ink transition-colors group-hover:text-accent">Analyst Toolkit (IOC Defanger)</span>
                <ArrowRightIcon className="h-3 w-3 text-subtle transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden="true" />
              </button>
            </div>

            <h1 className="text-[44px] font-semibold leading-[1.05] tracking-tight text-ink md:text-6xl">
              Security news in 60 words.
              <span className="block text-muted">Zero-days within hours of CISA listing them.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              SecuBuzz condenses the day’s cybersecurity reporting, live vendor outage status, and official vendor PSIRT advisories across Red Hat, Cisco, Microsoft, Palo Alto, Oracle, and AWS into source-linked 60-word briefs, pushing new Known Exploited Vulnerabilities to your Android phone with remediation deadlines.
            </p>
            <div className="mt-2.5">
              <Link
                to="/sources"
                className="group inline-flex items-center gap-1 font-mono text-xs text-accent transition-colors hover:text-accent/80"
              >
                <span>See all {TOTAL_SOURCES_COUNT} monitored sources, vendor PSIRTs &amp; outage radars</span>
                <span className="transition-transform duration-150 group-hover:translate-x-0.5">→</span>
              </Link>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <PlayStoreButton size="lg" source="home_hero" />
              <Link
                to="/news"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors duration-150 ease-out hover:text-accent">
                
                Read today’s briefs <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-4 hidden sm:flex items-center gap-2 text-xs text-muted">
              <button
                type="button"
                onClick={() => setShowHeroQr(true)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap text-accent hover:underline cursor-pointer"
              >
                <QrCode className="h-3.5 w-3.5 shrink-0" />
                <span className="whitespace-nowrap">On a work computer? Scan QR code to install directly on Android</span>
              </button>
            </div>
            <dl className="mt-12 grid max-w-lg grid-cols-2 gap-6 border-t border-line pt-6">
              <div>
                <dt className="text-xs text-subtle">KEVs added, last 7 days</dt>
                <dd className="mt-1 font-mono text-2xl font-medium text-ink">{addedThisWeek}</dd>
              </div>
              {nextDue && (
                <div>
                  <dt className="text-xs text-subtle">Next federal deadline</dt>
                  <dd className="mt-1 flex items-baseline gap-2.5">
                    <Link
                      to={`/advisories/${nextDue.slug}`}
                      className="font-mono text-2xl font-medium text-accent hover:underline">
                      {nextDue.dueDate.slice(5)}
                    </Link>
                    <span className="font-mono text-xs text-muted">({nextDue.cve})</span>
                  </dd>
                </div>
              )}
            </dl>
          </div>
          <PhoneMockup />
        </div>
      </section>

      <section className="mx-auto grid max-w-site gap-12 px-5 py-16 md:px-8 lg:grid-cols-[1fr_360px]">
        <div>
          {/* Weekly Digest Banner */}
          <div className="mb-6 rounded-lg border border-line bg-surface/70 p-4 transition-colors hover:border-accent/40">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent/10 text-accent">
                  <CalendarIcon className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                      Weekly Threat Intelligence Digest
                    </span>
                    <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-medium text-emerald-400">
                      Active
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-muted">
                    7-day deterministic rollup: {addedThisWeek} new CISA KEV directives, critical flaws, and vendor PSIRT advisories.
                  </p>
                </div>
              </div>
              <Link
                to="/digest"
                className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-accent hover:underline self-start sm:self-auto"
              >
                <span>Read Digest</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="flex items-end justify-between border-b border-line pb-4">
            <h2 className="text-2xl font-semibold tracking-tight text-ink">Latest briefs</h2>
            <Link to="/news" className="text-sm text-muted transition-colors duration-150 ease-out hover:text-ink">
              All news →
            </Link>
          </div>
          <div className="divide-y divide-line">
            {latest.map((b) =>
              <NewsBriefItem key={b.slug} brief={b} />
            )}
          </div>
        </div>

        <aside aria-labelledby="kev-heading" className="lg:pt-0">
          <div className="overflow-hidden rounded-lg border border-line bg-surface lg:sticky lg:top-24">
            <div className="border-b border-line px-5 py-4">
              <h2 id="kev-heading" className="font-semibold text-ink">
                Added to CISA KEV
              </h2>
              <p className="mt-0.5 text-sm text-muted">Actively exploited, with federal due dates</p>
            </div>
            <ul className="divide-y divide-line">
              {recentKev.map((a) =>
                <AdvisoryListItem key={a.cve} advisory={a} />
              )}
            </ul>
            <Link
              to="/advisories"
              className="block border-t border-line px-5 py-3.5 text-sm font-medium text-accent transition-colors duration-150 ease-out hover:bg-raised">
              
              View all advisories →
            </Link>
          </div>
        </aside>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto grid max-w-site gap-12 px-5 py-20 md:px-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="max-w-md text-3xl font-semibold leading-tight tracking-tight text-ink md:text-4xl">
              Built for the ten minutes before your first ticket.
            </h2>
            <p className="mt-5 text-xs font-mono text-muted">
              49 curated sources &bull; Recently added: <span className="text-ink">WakeWill</span> &bull;{' '}
              <Link to="/publishers" className="text-accent hover:underline">
                Submit your RSS feed →
              </Link>
            </p>
          </div>
          <dl className="divide-y divide-line border-y border-line">
            {homeReasons.map((r) =>
              <div key={r.title} className="grid gap-2 py-6 md:grid-cols-[220px_1fr] md:gap-8">
                <dt className="font-medium text-ink">{r.title}</dt>
                <dd className="text-[15px] leading-relaxed text-muted">{r.body}</dd>
              </div>
            )}
          </dl>
        </div>
      </section>

      <AppCta />
      <QrModal isOpen={showHeroQr} onClose={() => setShowHeroQr(false)} source="home_hero_qr" />
      <WhatsNewModal isOpen={showWhatsNew} onClose={() => setShowWhatsNew(false)} />
    </>
  );
}
