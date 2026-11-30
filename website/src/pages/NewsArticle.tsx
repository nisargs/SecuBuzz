import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeftIcon, ArrowUpRightIcon, CopyIcon, CheckIcon, Share2Icon, Bookmark } from 'lucide-react';
import { useMyStack } from '../data/useMyStack';
import { useLiveNews } from '../data/useLiveNews';
import { useLiveAdvisories } from '../data/useLiveAdvisories';
import { SeverityBadge } from '../components/SeverityBadge';
import { DueStatus } from '../components/DueStatus';
import { AppCta } from '../components/AppCta';
import { Seo } from '../components/Seo';
import { VulnerabilityIntelPanel } from '../components/VulnerabilityIntelPanel';
import { NotFound } from './NotFound';
import { clockTimeUTC, isValidDate, shortDateUTC, timeAgo } from '../utils/date';
import { wordCount } from '../utils/text';
import { isVendorPsirt } from '../utils/psirt';
import type { AdditionalSource } from '../types/news';

export function NewsArticle() {
  const { slug } = useParams();
  const [copied, setCopied] = useState(false);
  const [copiedSlack, setCopiedSlack] = useState(false);
  const { news, loading } = useLiveNews();
  const { advisories } = useLiveAdvisories();
  const myStack = useMyStack();
  const [archivedBrief, setArchivedBrief] = useState<any | null>(null);
  const [archiveLoading, setArchiveLoading] = useState(false);

  // Match current slug, alias, or trimmed root prefix (resilient to hash variations and truncation)
  const briefFromFeed = news.find((b) => {
    if (!slug) return false;
    const target = slug.toLowerCase();
    const s = b.slug.toLowerCase();
    if (s === target) return true;
    if (b.aliases?.some(a => a.toLowerCase() === target)) return true;
    if (b.sourceUrl && b.sourceUrl.toLowerCase() === target) return true;

    const base = b.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 50).replace(/^-+|-+$/g, '');
    if (base && target === base) return true;

    // Resilient prefix matching: strip trailing 6-8 character hex hash and single trailing character stubs
    const targetClean = target.replace(/-[a-f0-9]{6,8}$/, '').replace(/-[a-z0-9]$/, '').replace(/-+$/, '');
    const sClean = s.replace(/-[a-f0-9]{6,8}$/, '').replace(/-[a-z0-9]$/, '').replace(/-+$/, '');
    const baseClean = base.replace(/-[a-z0-9]$/, '').replace(/-+$/, '');

    if (targetClean && targetClean.length >= 20) {
      if (sClean && (targetClean === sClean || sClean.startsWith(targetClean) || targetClean.startsWith(sClean))) {
        return true;
      }
      if (baseClean && (targetClean === baseClean || baseClean.startsWith(targetClean) || targetClean.startsWith(baseClean))) {
        return true;
      }
    }

    return false;
  });

  // If not found in active feed, fetch from permanent D1 archive
  useEffect(() => {
    if (briefFromFeed || loading || !slug) return;
    let isMounted = true;
    setArchiveLoading(true);

    fetch(`/api/news/${encodeURIComponent(slug)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (isMounted && data?.article) {
          const a = data.article;
          setArchivedBrief({
            slug: a.slug,
            title: a.title || a.headline,
            summary: (a.summary || '')
              .replace(/Microsoft and vendors have released patches;?\s*/gi, 'Security advisories recommend migrating away from the defunct library or applying community patches; ')
              .replace(/Microsoft released patches;?\s*/gi, 'Advisories recommend migrating away from the defunct library; '),
            category: a.category,
            severity: a.severity,
            source: a.source || a.sourceName,
            sourceUrl: a.sourceUrl || a.url,
            publishedAt: a.publishedAt,
            cves: a.cves || [],
            additionalSources: a.additionalSources || [],
            aliases: a.aliases || [],
          });
        }
      })
      .catch((err) => console.error('Failed to load archived article:', err))
      .finally(() => {
        if (isMounted) setArchiveLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [briefFromFeed, loading, slug]);

  const brief = briefFromFeed || archivedBrief;

  // Keep browser address bar in sync with canonical slug if accessed via a legacy or short alias
  useEffect(() => {
    if (!brief || !slug) return;
    const currentSlug = slug.toLowerCase();
    const canonicalSlug = brief.slug.toLowerCase();
    if (currentSlug === canonicalSlug) return;

    window.history.replaceState(null, '', `/news/${brief.slug}`);
  }, [brief, slug]);

  if (!brief) {
    if (loading || archiveLoading) {
      return (
        <div className="mx-auto max-w-site px-5 py-24 text-center">
          <p className="text-sm font-mono text-muted">Retrieving intelligence brief...</p>
        </div>
      );
    }
    return <NotFound />;
  }

  const cveSet = new Set((brief.cves || []).map((c: string) => c.toUpperCase()));
  const linkedAdvisories = advisories.filter((a) => cveSet.has(a.cve.toUpperCase()));
  const linkedKev = linkedAdvisories.filter((a) => a.source !== 'GITHUB' && isValidDate(a.dueDate));
  const kevCveSet = new Set(linkedKev.map((a) => a.cve.toUpperCase()));
  const linkedEcosystem = linkedAdvisories.filter(
    (a) => !kevCveSet.has(a.cve.toUpperCase())
  );
  const related = news.filter((b) => b.category === brief.category && b.slug !== brief.slug).slice(0, 3);

  const canonicalUrl = `https://secubuzz.com/news/${brief.slug}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(canonicalUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleCopySlack = async () => {
    const snippet = [
      `*🚨 SecuBuzz Threat Brief | ${brief.category?.toUpperCase() || 'SECURITY'}*`,
      `*${brief.title}*`,
      '',
      brief.summary,
      '',
      `• *Severity:* ${brief.severity || 'Medium'}`,
      `• *Published:* ${shortDateUTC(brief.publishedAt)}`,
      `• *Source:* ${brief.source || 'SecuBuzz'}`,
      `• *Read 60-word brief:* ${canonicalUrl}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedSlack(true);
      setTimeout(() => setCopiedSlack(false), 2000);
    } catch {
      setCopiedSlack(true);
      setTimeout(() => setCopiedSlack(false), 2000);
    }
  };

  const tweetText = `⚡ [60-Word Security Brief] ${brief.title}\n\nQuick cybersecurity triage without the fluff 👇`;
  const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}&url=${encodeURIComponent(canonicalUrl)}`;
  const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(canonicalUrl)}`;

  return (
    <>
      <Seo
        title={`${brief.title} · 60-Word Security Brief · SecuBuzz`}
        description={`[60-Word Security Brief] ${brief.summary}`}
        canonicalPath={`/news/${brief.slug}`}
        type="article"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'NewsArticle',
          headline: brief.title,
          description: brief.summary,
          datePublished: brief.publishedAt,
          url: canonicalUrl,
          author: {
            '@type': 'Organization',
            name: brief.source || 'SecuBuzz',
          },
          publisher: {
            '@type': 'Organization',
            name: 'SecuBuzz',
            url: 'https://secubuzz.com',
          },
        }}
      />

      <article className="mx-auto max-w-site px-5 pb-16 pt-10 md:px-8">
        <Link
          to="/news"
          className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors duration-150 ease-out hover:text-ink">
          <ArrowLeftIcon className="h-4 w-4" aria-hidden="true" /> All briefs
        </Link>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_320px]">
          <div className="max-w-[720px]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
              <span className="text-accent">{brief.category}</span>
              {brief.severity && (
                <span
                  className={`inline-flex items-center gap-1.5 rounded border px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                    brief.severity === 'CRITICAL'
                      ? 'border-critical/40 bg-critical/10 text-critical'
                      : brief.severity === 'HIGH'
                      ? 'border-high/40 bg-high/10 text-high'
                      : brief.severity === 'MEDIUM'
                      ? 'border-medium/40 bg-medium/10 text-medium'
                      : 'border-low/40 bg-low/10 text-low'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      brief.severity === 'CRITICAL'
                        ? 'bg-critical'
                        : brief.severity === 'HIGH'
                        ? 'bg-high'
                        : brief.severity === 'MEDIUM'
                        ? 'bg-medium'
                        : 'bg-low'
                    }`}
                  />
                  {brief.severity}
                </span>
              )}
              {isVendorPsirt(brief.source) && (
                <span className="inline-flex items-center rounded border border-cyan-500/35 bg-cyan-500/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-400">
                  Vendor PSIRT
                </span>
              )}
              <span className="text-subtle">·</span>
              <time dateTime={brief.publishedAt} className="text-muted">
                {`${shortDateUTC(brief.publishedAt)}, ${clockTimeUTC(brief.publishedAt)} UTC`}
              </time>
            </div>
            <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-ink md:text-[44px]">
              {brief.title}
            </h1>
            <p className="mt-8 text-xl leading-relaxed text-ink/90 md:text-[22px]">{brief.summary}</p>
            <p className="mt-4 font-mono text-xs text-subtle">{wordCount(brief.summary)} words</p>

            {/* CVE Watchlist & Tracking Chips */}
            {brief.cves && brief.cves.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-subtle">CVE Watchlist:</span>
                {brief.cves.map((cve: string) => {
                  const isPinned = myStack.isWatchingCve(cve);
                  return (
                    <div
                      key={cve}
                      className={`inline-flex items-center rounded border font-mono text-xs transition-colors duration-150 ${
                        isPinned
                          ? 'border-accent bg-accent/10 text-accent'
                          : 'border-line text-muted hover:border-accent/60'
                      }`}
                    >
                      <Link
                        to={`/advisories/${cve.toLowerCase()}`}
                        className="px-2.5 py-1 hover:text-ink transition-colors font-medium"
                      >
                        {cve}
                      </Link>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          myStack.toggleWatchCve(cve);
                        }}
                        title={isPinned ? `Remove ${cve} from Watchlist` : `Pin ${cve} to Watchlist`}
                        className={`px-2 py-1 border-l border-inherit transition-colors ${
                          isPinned
                            ? 'text-accent hover:text-critical'
                            : 'text-subtle hover:text-accent'
                        }`}
                      >
                        <Bookmark className={`h-3.5 w-3.5 ${isPinned ? 'fill-accent' : ''}`} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Share bar */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-y border-line py-3.5 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                <Share2Icon className="h-3.5 w-3.5 text-subtle" aria-hidden="true" /> Share:
              </span>
              <a
                href={tweetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded border border-line bg-surface px-2.5 py-1 text-ink transition-colors duration-150 ease-out hover:border-accent hover:text-accent">
                X / Twitter
              </a>
              <a
                href={linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded border border-line bg-surface px-2.5 py-1 text-ink transition-colors duration-150 ease-out hover:border-accent hover:text-accent">
                LinkedIn
              </a>
              <button
                type="button"
                onClick={handleCopySlack}
                className="inline-flex items-center gap-1 rounded border border-line bg-surface px-2.5 py-1 text-ink transition-colors duration-150 ease-out hover:border-accent hover:text-accent">
                {copiedSlack ? (
                  <>
                    <CheckIcon className="h-3.5 w-3.5 text-accent" aria-hidden="true" /> Copied (Slack / Teams)
                  </>
                ) : (
                  <>
                    <CopyIcon className="h-3.5 w-3.5 text-subtle" aria-hidden="true" /> Slack / Teams
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1 rounded border border-line bg-surface px-2.5 py-1 text-ink transition-colors duration-150 ease-out hover:border-accent hover:text-accent">
                {copied ? (
                  <>
                    <CheckIcon className="h-3.5 w-3.5 text-accent" aria-hidden="true" /> Copied link
                  </>
                ) : (
                  <>
                    <CopyIcon className="h-3.5 w-3.5 text-subtle" aria-hidden="true" /> Copy link
                  </>
                )}
              </button>
            </div>

            {/* Primary Source box */}
            <div className="mt-8 flex flex-col gap-4 rounded-lg border border-line bg-surface p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs text-subtle">Original reporting</p>
                <p className="mt-0.5 font-medium text-ink">{brief.source}</p>
              </div>
              <a
                href={brief.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center gap-1.5 whitespace-nowrap rounded-md bg-accent px-4 text-sm font-semibold text-accent-ink transition-colors duration-150 ease-out hover:bg-accent/90">
                {isVendorPsirt(brief.source) ? 'View official vendor advisory' : 'Read original reporting'} <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {brief.cves && brief.cves.length > 0 && (
              <VulnerabilityIntelPanel cves={brief.cves} advisories={advisories} />
            )}

            {/* Additional sources (Deduplicated multi-publisher coverage) */}
            {brief.additionalSources && brief.additionalSources.length > 0 && (
              <div className="mt-6 rounded-lg border border-line p-5">
                <p className="text-xs font-medium uppercase tracking-wider text-subtle">
                  {brief.additionalSources.some((s: AdditionalSource) => s.source.toLowerCase() !== brief.source.toLowerCase())
                    ? 'Also reported by'
                    : 'Related coverage'}
                </p>
                <ul className="mt-3 divide-y divide-line">
                  {brief.additionalSources.map((s: AdditionalSource) => {
                    const isSamePublisher = s.source.toLowerCase() === brief.source.toLowerCase();
                    return (
                      <li key={s.sourceUrl} className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0">
                        <span className="text-sm font-medium text-ink">
                          {isSamePublisher ? `${s.source} (Follow-up)` : s.source}
                        </span>
                        <a
                          href={s.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-accent hover:underline">
                          View source <ArrowUpRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>

          <aside className="space-y-10">
            {linkedKev.length > 0 && (
              <section aria-labelledby="linked-kev">
                <h2 id="linked-kev" className="text-sm font-semibold text-ink">
                  In CISA KEV
                </h2>
                <ul className="mt-3 divide-y divide-line border-y border-line">
                  {linkedKev.map((a) => (
                    <li key={a.cve}>
                      <Link to={`/advisories/${a.slug}`} className="group block py-4">
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-mono text-sm font-medium text-ink transition-colors duration-150 ease-out group-hover:text-accent">
                            {a.cve}
                          </span>
                          <SeverityBadge severity={a.severity} cvss={a.cvss} />
                        </div>
                        <div className="mt-2 flex items-center justify-between font-mono text-xs text-subtle">
                          <span>Due {a.dueDate}</span>
                          <DueStatus dueDate={a.dueDate} />
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {linkedEcosystem.length > 0 && (
              <section aria-labelledby="linked-ecosystem">
                <h2 id="linked-ecosystem" className="text-sm font-semibold text-ink">
                  Ecosystem Advisories
                </h2>
                <ul className="mt-3 divide-y divide-line border-y border-line">
                  {linkedEcosystem.map((a) => (
                    <li key={a.cve}>
                      <Link to={`/advisories/${a.slug}`} className="group block py-4">
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-mono text-sm font-medium text-ink transition-colors duration-150 ease-out group-hover:text-accent">
                            {a.cve}
                          </span>
                          <SeverityBadge severity={a.severity} cvss={a.cvss} />
                        </div>
                        <div className="mt-2 flex items-center justify-between font-mono text-xs text-subtle">
                          <span>{a.source === 'GITHUB' ? 'GitHub Advisory (Non-KEV)' : 'Non-KEV Advisory'}</span>
                          <span className="text-subtle">—</span>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {brief.cves.length > 0 && linkedKev.length === 0 && linkedEcosystem.length === 0 && (
              <section>
                <h2 className="text-sm font-semibold text-ink">Referenced CVEs</h2>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {brief.cves.map((cve: string) => {
                    const isPinned = myStack.isWatchingCve(cve);
                    return (
                      <div
                        key={cve}
                        className={`inline-flex items-center rounded border font-mono text-xs transition-colors duration-150 ${
                          isPinned
                            ? 'border-accent bg-accent/10 text-accent'
                            : 'border-line text-muted hover:border-accent/60'
                        }`}
                      >
                        <Link
                          to={`/advisories/${cve.toLowerCase()}`}
                          className="px-2 py-1 hover:text-ink transition-colors font-medium"
                        >
                          {cve}
                        </Link>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            myStack.toggleWatchCve(cve);
                          }}
                          title={isPinned ? `Remove ${cve} from Watchlist` : `Pin ${cve} to Watchlist`}
                          className={`px-1.5 py-1 border-l border-inherit transition-colors ${
                            isPinned
                              ? 'text-accent hover:text-critical'
                              : 'text-subtle hover:text-accent'
                          }`}
                        >
                          <Bookmark className={`h-3 w-3 ${isPinned ? 'fill-accent' : ''}`} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
            {related.length > 0 && (
              <section aria-labelledby="related">
                <h2 id="related" className="text-sm font-semibold text-ink">
                  More in {brief.category}
                </h2>
                <ul className="mt-3 divide-y divide-line border-y border-line">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link to={`/news/${r.slug}`} className="block py-4">
                        <p className="text-[15px] font-medium leading-snug text-ink transition-colors duration-150 ease-out hover:text-accent">
                          {r.title}
                        </p>
                        <p className="mt-1.5 font-mono text-xs text-subtle">{timeAgo(r.publishedAt)}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </aside>
        </div>
      </article>

      <AppCta
        title="Get critical security briefs on your phone"
        body="Stay ahead of zero-days and active campaigns with concise 60-word briefs and KEV deadline alerts."
      />
    </>
  );
}