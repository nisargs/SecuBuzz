import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckIcon,
  CopyIcon,
} from 'lucide-react';
import { Seo } from '../components/Seo';
import { useLiveNews } from '../data/useLiveNews';
import { useLiveAdvisories } from '../data/useLiveAdvisories';
import { archivedDigests } from '../data/archivedDigests';
import { trackDigestEvent } from '../utils/analytics';
import {
  getAvailableWeeks,
  buildWeeklyDigest,
  formatDigestMarkdown,
  type WeeklyDigestData,
} from '../utils/digestEngine';

interface WeeklyDigestBoxProps {
  digest: WeeklyDigestData;
}

function WeeklyDigestBox({ digest }: WeeklyDigestBoxProps) {
  const { period, narrative, cisaKevs } = digest;
  const { cveItems, newsItems } = narrative;
  const [copied, setCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const handleCopy = () => {
    const md = formatDigestMarkdown(digest);
    navigator.clipboard.writeText(md).then(() => {
      setCopied(true);
      trackDigestEvent('copy_markdown', digest.period.id, 'button');
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleCopyLink = () => {
    const shareUrl = `https://secubuzz.com/digest/${period.id}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      setLinkCopied(true);
      trackDigestEvent('copy_link', digest.period.id, 'button');
      setTimeout(() => setLinkCopied(false), 2000);
    });
  };

  return (
    <article className="relative w-full rounded-xl border border-line bg-surface/50 p-6 md:p-10 transition-all hover:border-line-strong">
      {/* Sticky Box Header: docks smoothly at top-16 beneath the main navbar */}
      <div className="sticky top-16 z-20 -mx-6 -mt-6 mb-6 flex flex-wrap items-start justify-between gap-3 rounded-t-xl border-b border-line/60 bg-surface/95 px-6 pt-6 pb-5 backdrop-blur-md shadow-sm transition-all md:-mx-10 md:-mt-10 md:px-10 md:pt-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded bg-accent/15 px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-accent">
              {period.id}
            </span>
            {period.isCurrent && (
              <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-400">
                Current Week
              </span>
            )}
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink md:text-3xl">
            {period.label}
          </h2>
          <p className="mt-1 text-xs text-subtle font-mono">
            Covering cybersecurity intelligence from {period.shortLabel.replace(/.*\((.*)\)/, '$1')}, {period.year}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Copy Shareable Week Link */}
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-surface px-3 text-xs font-medium text-ink transition-colors hover:border-accent/40 hover:text-accent cursor-pointer"
            title={`Copy direct link to ${period.id}`}
          >
            {linkCopied ? (
              <>
                <CheckIcon className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-400 font-semibold">Link Copied!</span>
              </>
            ) : (
              <span>Share Link</span>
            )}
          </button>

          {/* Copy Markdown Button */}
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-surface px-3 text-xs font-medium text-ink transition-colors hover:border-accent/40 hover:text-accent cursor-pointer"
            title="Copy formatted newsletter markdown for Slack, Teams, or Substack"
          >
            {copied ? (
              <>
                <CheckIcon className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-400 font-semibold">Copied Summary!</span>
              </>
            ) : (
              <>
                <CopyIcon className="h-3.5 w-3.5 text-muted" />
                <span>Copy Markdown</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Week Intro / Tempo Sentence */}
      <p className="text-[15px] font-medium leading-relaxed text-ink mb-6">
        {narrative.introParagraph}
      </p>

      {/* Section 1: Critical Zero-Days & Patch Deadlines */}
      <div className="border-t border-line/50 pt-6 pb-6">
        <h3 className="font-semibold text-lg text-ink mb-3">
          {narrative.cveHeading}
        </h3>

        {cveItems.length >= 2 ? (
          <>
            <p className="text-[15px] leading-relaxed text-muted mb-4">
              It was an active week on the federal zero-day front, with CISA adding {cisaKevs.length} actively exploited flaws to the Known Exploited Vulnerabilities catalog. The most urgent threats centered on unauthenticated remote code execution and perimeter bypasses, notably{' '}
              <Link
                to={`/advisories/${cveItems[0].slug}`}
                className="font-mono font-bold text-accent hover:underline"
              >
                {cveItems[0].cve}
              </Link>{' '}
              in <strong className="text-ink">{cveItems[0].vendorProduct}</strong> ({cveItems[0].flawImpact}), and{' '}
              <Link
                to={`/advisories/${cveItems[1].slug}`}
                className="font-mono font-bold text-accent hover:underline"
              >
                {cveItems[1].cve}
              </Link>{' '}
              in <strong className="text-ink">{cveItems[1].vendorProduct}</strong> ({cveItems[1].flawImpact}).
              {cveItems[0].dueDate === cveItems[1].dueDate ? (
                <> Both carry federal compliance deadlines of {cveItems[0].dueDate}{cveItems[0].isOverdue ? ' (now overdue)' : ''}.</>
              ) : (
                <> Federal compliance deadlines are {cveItems[0].dueDate}{cveItems[0].isOverdue ? ' (overdue)' : ''} and {cveItems[1].dueDate}{cveItems[1].isOverdue ? ' (overdue)' : ''} respectively.</>
              )}
            </p>

            {cveItems.length >= 3 && (
              <p className="text-[15px] leading-relaxed text-muted mb-4">
                Admins managing enterprise infrastructure also need to prioritize{' '}
                <Link
                  to={`/advisories/${cveItems[2].slug}`}
                  className="font-mono font-bold text-accent hover:underline"
                >
                  {cveItems[2].cve}
                </Link>{' '}
                affecting <strong className="text-ink">{cveItems[2].vendorProduct}</strong>{' '}
                {cveItems[2].isOverdue ? (
                  <>against the {cveItems[2].dueDate} federal compliance deadline (now overdue)</>
                ) : (
                  <>before the {cveItems[2].dueDate} deadline</>
                )}{' '}
                to address {/^(?:a|an|the)\b/i.test(cveItems[2].vulnType) || /s$/i.test(cveItems[2].vulnType) ? cveItems[2].vulnType : `${/^[aeiou]/i.test(cveItems[2].vulnType) ? 'an' : 'a'} ${cveItems[2].vulnType}`}.
                {cveItems.length > 3 && (
                  <>
                    {' '}Other newly listed targets under active surveillance include{' '}
                    {cveItems.slice(3).map((item, idx, arr) => (
                      <React.Fragment key={item.cve}>
                        <Link
                          to={`/advisories/${item.slug}`}
                          className="font-mono font-bold text-accent hover:underline"
                        >
                          {item.cve}
                        </Link>{' '}
                        in <strong className="text-ink">{item.vendorProduct}</strong> ({item.flawImpact})
                        {idx < arr.length - 1 ? ' and ' : ''}
                      </React.Fragment>
                    ))}.
                  </>
                )}{' '}
                Make sure to audit your external exposure and patch vulnerable appliances immediately.
              </p>
            )}

            {narrative.remainingKevGroups && narrative.remainingKevGroups.length > 0 && (
              <p className="text-[15px] leading-relaxed text-muted mb-4">
                CISA also mandated urgent remediation for{' '}
                <strong className="text-ink font-semibold">
                  {(() => {
                    const count = narrative.remainingKevGroups.reduce((sum, g) => sum + g.items.length, 0);
                    return `${count} additional zero-day flaw${count === 1 ? '' : 's'}`;
                  })()}
                </strong>{' '}
                added to the KEV catalog this week across{' '}
                {narrative.remainingKevGroups.map((g, gIdx, gArr) => (
                  <React.Fragment key={g.vendor}>
                    <strong className="text-ink">{g.vendor}</strong> (
                    {g.items.length > 1 ? `${g.items.length} flaws: ` : ''}
                    {g.items.map((it, itIdx, itArr) => (
                      <React.Fragment key={it.cve}>
                        <Link
                          to={`/advisories/${it.slug}`}
                          className="font-mono font-bold text-accent hover:underline"
                        >
                          {it.cve}
                        </Link>
                        {itIdx < itArr.length - 1 ? ', ' : ''}
                      </React.Fragment>
                    ))}
                    ){gIdx < gArr.length - 1 ? '; ' : ''}
                  </React.Fragment>
                ))}.
              </p>
            )}
          </>
        ) : cveItems.length === 1 ? (
          <p className="text-[15px] leading-relaxed text-muted mb-4">
            On the federal zero-day front, CISA added{' '}
            <Link
              to={`/advisories/${cveItems[0].slug}`}
              className="font-mono font-bold text-accent hover:underline"
            >
              {cveItems[0].cve}
            </Link>{' '}
            in <strong className="text-ink">{cveItems[0].vendorProduct}</strong> to the Known Exploited Vulnerabilities catalog ({cveItems[0].flawImpact}). Compliance deadline: {cveItems[0].dueDate}{cveItems[0].isOverdue ? ' (now overdue)' : ''}. Make sure to audit your external exposure and patch vulnerable appliances immediately.
          </p>
        ) : (
          <p className="text-[15px] leading-relaxed text-muted mb-4">
            On the federal zero-day front, CISA did not add any new vulnerabilities to the Known Exploited Vulnerabilities catalog during this 7-day window. Continue monitoring your software stack and applying scheduled vendor security updates.
          </p>
        )}
      </div>

      {/* Section 2: On the News Front: Breaches & Incident Reports */}
      <div className="border-t border-line/50 pt-6 pb-6">
        <h3 className="font-semibold text-lg text-ink mb-3">
          {narrative.newsHeading}
        </h3>

        {newsItems.length >= 2 ? (
          <>
            <p className="text-[15px] leading-relaxed text-muted mb-4">
              Major threat and vulnerability reporting across security newsrooms this week centered on{' '}
              <Link
                to={`/news/${newsItems[0].slug}`}
                className="font-semibold text-accent hover:underline"
              >
                {newsItems[0].title}
              </Link>{' '}
              [{newsItems[0].source}]. {newsItems[0].summary}.
            </p>

            <p className="text-[15px] leading-relaxed text-muted mb-4">
              In enterprise incident and vulnerability disclosures,{' '}
              <Link
                to={`/news/${newsItems[1].slug}`}
                className="font-semibold text-accent hover:underline"
              >
                {newsItems[1].title}
              </Link>{' '}
              [{newsItems[1].source}] reported that {newsItems[1].summary.replace(/^(A|An|The)\s+/, (m) => m.toLowerCase())}.
              {newsItems.length >= 3 && (
                <>
                  {' '}Meanwhile, on the broader threat horizon,{' '}
                  <Link
                    to={`/news/${newsItems[2].slug}`}
                    className="font-semibold text-accent hover:underline"
                  >
                    {newsItems[2].title}
                  </Link>{' '}
                  [{newsItems[2].source}] detailed {newsItems[2].summary}.
                </>
              )}
            </p>

            {newsItems.length >= 4 && (
              <p className="text-[15px] leading-relaxed text-muted mb-4">
                Additional critical security disclosures included{' '}
                <Link
                  to={`/news/${newsItems[3].slug}`}
                  className="font-semibold text-accent hover:underline"
                >
                  {newsItems[3].title}
                </Link>{' '}
                [{newsItems[3].source}]
                {newsItems.length >= 5 ? (
                  <>
                    {' '}and{' '}
                    <Link
                      to={`/news/${newsItems[4].slug}`}
                      className="font-semibold text-accent hover:underline"
                    >
                      {newsItems[4].title}
                    </Link>{' '}
                    [{newsItems[4].source}], highlighting {newsItems[4].summary}.
                  </>
                ) : (
                  <>, detailing {newsItems[3].summary}.</>
                )}
              </p>
            )}
          </>
        ) : newsItems.length === 1 ? (
          <p className="text-[15px] leading-relaxed text-muted mb-4">
            On the news front, notable reporting focused on{' '}
            <Link
              to={`/news/${newsItems[0].slug}`}
              className="font-semibold text-accent hover:underline"
            >
              {newsItems[0].title}
            </Link>{' '}
            [{newsItems[0].source}], where {newsItems[0].summary}.
          </p>
        ) : (
          <p className="text-[15px] leading-relaxed text-muted mb-4">
            On the news front, no major enterprise breaches or widespread incident campaigns were reported during this window.
          </p>
        )}
      </div>

      {/* Section 3: Enterprise Patch Notes & Vendor Outages */}
      <div className="border-t border-line/50 pt-6 pb-2">
        <h3 className="font-semibold text-lg text-ink mb-2.5">
          {narrative.vendorHeading}
        </h3>
        {narrative.outageItems && narrative.outageItems.length > 0 && (
          <p className="text-[15px] leading-relaxed text-muted mb-3">
            On the operational availability front, enterprise cloud disruptions and service outages impacted{' '}
            {narrative.outageItems.map((o, idx, arr) => (
              <React.Fragment key={o.slug}>
                <Link
                  to={`/news/${o.slug}`}
                  className="font-semibold text-accent hover:underline"
                >
                  {o.title}
                </Link>{' '}
                [{o.source}]
                {idx < arr.length - 1 ? ' and ' : ''}
              </React.Fragment>
            ))}.
          </p>
        )}
        <p className="text-[15px] leading-relaxed text-muted">
          {narrative.vendorParagraph}
        </p>
        <div className="mt-5 pt-3 border-t border-line/30 flex justify-end text-xs">
          <Link to="/news" className="text-accent hover:underline font-semibold">
            Explore Full Live Intelligence Feed →
          </Link>
        </div>
      </div>
    </article>
  );
}

export function Digest() {
  const { news } = useLiveNews();
  const { advisories } = useLiveAdvisories();

  // Anchor to newest intelligence timestamp so current week is always active
  const latestNewsDate = useMemo(() => {
    if (!news.length) return new Date();
    const timestamps = news.map((n) => Date.parse(n.publishedAt || '') || 0).filter((t) => t > 0);
    return timestamps.length ? new Date(Math.max(...timestamps)) : new Date();
  }, [news]);

  // Generate 8 recent weekly periods (Week 48 down to Week 41)
  const recentWeeks = useMemo(() => getAvailableWeeks(8, latestNewsDate), [latestNewsDate]);

  // Build digest data for each week: use frozen archive if available, otherwise compute live
  const digests = useMemo(() => {
    return recentWeeks.map((week) => {
      if (archivedDigests[week.id]) {
        return archivedDigests[week.id];
      }
      return buildWeeklyDigest(week, news, advisories);
    });
  }, [recentWeeks, news, advisories]);

  // Track digest page view telemetry
  useEffect(() => {
    trackDigestEvent('view', recentWeeks[0]?.id, 'digest_page');
  }, [recentWeeks]);

  return (
    <>
      <Seo
        title="Weekly Digest · Executive Cybersecurity Summaries"
        description="Executive weekly threat intelligence summaries covering critical zero-day CVEs, CISA KEV deadlines, and major data breach dispatches from SecuBuzz."
        canonicalPath="/digest"
        type="website"
      />

      <main className="mx-auto max-w-site px-5 py-12 md:px-8 md:py-16">
        {/* Simple Page Header */}
        <header className="mb-10 text-center sm:text-left">
          <h1 className="text-3xl font-bold tracking-tight text-ink md:text-5xl">
            Weekly Digest
          </h1>
          <p className="mt-2.5 text-base text-muted max-w-2xl leading-relaxed">
            Executive weekly threat intelligence summaries covering critical zero-day CVEs, CISA KEV deadlines, and major data breach dispatches.
          </p>
        </header>

        {/* Stream of Weekly Boxes: Exactly 1 Wide Box per Week */}
        <section aria-label="Weekly Threat Digests" className="space-y-10">
          {digests.map((digest) => (
            <WeeklyDigestBox key={digest.period.id} digest={digest} />
          ))}
        </section>
      </main>
    </>
  );
}
