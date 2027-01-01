import type { NewsBrief } from '../types/news';
import type { Advisory } from '../types/advisory';
import { isVendorPsirt, getVendorFromSource } from './psirt';

export interface WeekPeriod {
  id: string; // e.g. "2026-W48"
  year: number;
  weekNumber: number;
  label: string; // e.g. "Week 48 · Nov 23 – Nov 29, 2026"
  shortLabel: string; // e.g. "Week 48 (Nov 23–29)"
  start: Date;
  end: Date;
  isCurrent: boolean;
}

export interface CorroboratedIncident {
  leadBrief: NewsBrief;
  allSources: string[];
  sourceUrls: { source: string; url: string }[];
  cves: string[];
}

export interface VendorPsirtGroup {
  vendor: string;
  bulletins: NewsBrief[];
}

export interface NewsletterCveItem {
  cve: string;
  slug: string;
  vendor: string;
  product: string;
  vendorProduct: string;
  vulnType: string;
  flawImpact: string;
  dueDate: string;
  isOverdue: boolean;
  ransomware: boolean;
}

export interface NewsletterNewsItem {
  title: string;
  slug: string;
  source: string;
  category: string;
  summary: string;
}

export interface NewsletterOutageItem {
  title: string;
  slug: string;
  source: string;
  summary: string;
}

export interface RemainingKevGroup {
  vendor: string;
  items: Array<{ cve: string; slug: string; product: string }>;
}

export interface NewsletterNarrative {
  introParagraph: string;
  cveHeading: string;
  cveLeadSentence: string;
  cveItems: NewsletterCveItem[];
  remainingKevGroups?: RemainingKevGroup[];
  remainingKevSummary?: string;
  cveAdvice: string;
  newsHeading: string;
  newsLeadSentence: string;
  newsItems: NewsletterNewsItem[];
  vendorHeading: string;
  vendorParagraph: string;
  outageItems?: NewsletterOutageItem[];
}

export interface WeeklyDigestData {
  period: WeekPeriod;
  kpis: {
    newKevCount: number;
    criticalCount: number;
    vendorPsirtCount: number;
    corroboratedCount: number;
    ransomwareKevCount: number;
  };
  cisaKevs: Advisory[];
  corroboratedIncidents: CorroboratedIncident[];
  vendorGroups: VendorPsirtGroup[];
  allCriticalBriefs: NewsBrief[];
  watchlistCves: Array<{
    cve: string;
    advisory?: Advisory;
    briefs: NewsBrief[];
  }>;
  narrative: NewsletterNarrative;
}

/**
 * Returns ISO 8601 week number and year for a given date.
 */
function getIsoWeekDetails(d: Date): { year: number; weekNumber: number } {
  const target = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const dayNr = (target.getUTCDay() + 6) % 7;
  target.setUTCDate(target.getUTCDate() - dayNr + 3);
  const firstThursday = target.getTime();
  target.setUTCMonth(0, 1);
  if (target.getUTCDay() !== 4) {
    target.setUTCMonth(0, 1 + ((4 - target.getUTCDay() + 7) % 7));
  }
  const weekNumber = 1 + Math.ceil((firstThursday - target.getTime()) / 604800000);
  const year = new Date(firstThursday).getUTCFullYear();
  return { year, weekNumber };
}

/**
 * Given a year and ISO week number, returns the UTC start (Monday 00:00:00) and end (Sunday 23:59:59.999).
 */
function getWeekRange(year: number, weekNumber: number): { start: Date; end: Date } {
  const jan4 = new Date(Date.UTC(year, 0, 4));
  const day = (jan4.getUTCDay() + 6) % 7;
  const monWeek1 = new Date(jan4.getTime() - day * 86400000);
  const start = new Date(monWeek1.getTime() + (weekNumber - 1) * 7 * 86400000);
  start.setUTCHours(0, 0, 0, 0);

  const end = new Date(start.getTime() + 7 * 86400000 - 1);
  return { start, end };
}

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatRangeLabel(start: Date, end: Date, weekNumber: number, year: number): { label: string; shortLabel: string } {
  const sMonth = MONTH_NAMES[start.getUTCMonth()];
  const sDay = start.getUTCDate();
  const eMonth = MONTH_NAMES[end.getUTCMonth()];
  const eDay = end.getUTCDate();

  const sYear = start.getUTCFullYear();
  const eYear = end.getUTCFullYear();

  let dateSpan = '';
  if (sYear !== eYear) {
    dateSpan = `${sMonth} ${sDay}, ${sYear} – ${eMonth} ${eDay}, ${eYear}`;
  } else if (sMonth === eMonth) {
    dateSpan = `${sMonth} ${sDay} – ${eDay}, ${year}`;
  } else {
    dateSpan = `${sMonth} ${sDay} – ${eMonth} ${eDay}, ${year}`;
  }

  return {
    label: `Week ${weekNumber} · ${dateSpan}`,
    shortLabel: sMonth === eMonth
      ? `Week ${weekNumber} (${sMonth} ${sDay}–${eDay})`
      : `Week ${weekNumber} (${sMonth} ${sDay} – ${eMonth} ${eDay})`,
  };
}

export function getCleanVendorProduct(vendor: string = '', product: string = ''): string {
  const v = (vendor || '').trim();
  const p = (product || '').trim();
  if (!v) return p || 'Enterprise Infrastructure';
  if (!p) return v;
  if (p.toLowerCase().startsWith(v.toLowerCase())) return p;
  return `${v} ${p}`;
}

export function cleanFlawDescription(desc: string = ''): { vulnType: string; impact: string } {
  let clean = (desc || '').replace(/\s+/g, ' ').trim();
  clean = clean.replace(/^[A-Za-z0-9\s()\-–—.,]+?\s+contains?\s+(?:an?\s+)?/i, '');
  clean = clean.replace(/^(?:a|an)\s+/i, '');

  let vulnType = 'security vulnerability';
  const typeMatch = clean.match(/^([A-Za-z0-9\s\-_/]+?\b(?:vulnerability|flaw|weakness|condition)\b)/i);
  if (typeMatch) {
    vulnType = typeMatch[1].trim();
  } else if (/command injection/i.test(clean)) {
    vulnType = 'OS command injection vulnerability';
  } else if (/path traversal/i.test(clean)) {
    vulnType = 'path traversal vulnerability';
  } else if (/remote code execution|RCE/i.test(clean)) {
    vulnType = 'remote code execution vulnerability';
  } else if (/cross-site scripting|XSS/i.test(clean)) {
    vulnType = 'cross-site scripting vulnerability';
  } else if (/deserialization/i.test(clean)) {
    vulnType = 'deserialization flaw';
  } else if (/authentication bypass|improper authentication/i.test(clean)) {
    vulnType = 'authentication bypass flaw';
  }

  let impact = 'gain unauthorized access or execute arbitrary commands';
  const toMatch = clean.match(/\bto\s+((?:execute|take over|exploit|read|write|bypass|gain|cause|obtain|access|discover|run|inject|modify|escalate|overwrite|delete|crash|hijack|perform|leak|exfiltrate|impersonate|conduct|compromise|disrupt|view|elevate|control)\b[^.]+)/i);
  const allowForMatch = clean.match(/\ballow\s+(?:for\s+)?(?:an?\s+)?(?:unauthenticated\s+|remote\s+|local\s+|authenticated\s+)*((?:administrative\s+access|arbitrary\s+code\s+execution|remote\s+code\s+execution|privilege\s+escalation|denial\s+of\s+service|root\s+access|full\s+control|authentication\s+bypass|unintended\s+modification)[^.]*)/i);

  if (toMatch && toMatch[1]) {
    impact = toMatch[1].trim();
  } else if (allowForMatch && allowForMatch[1]) {
    const rawTarget = allowForMatch[1].trim();
    if (/^authentication\s+bypass/i.test(rawTarget)) {
      impact = 'bypass authentication';
    } else if (/^(?:remote\s+code\s+execution|arbitrary\s+code\s+execution)/i.test(rawTarget)) {
      impact = 'execute arbitrary code on affected systems';
    } else if (/^unintended\s+modification\s+of\s+/i.test(rawTarget)) {
      impact = rawTarget.replace(/^unintended\s+modification\s+of\s+/i, 'modify ');
    } else {
      impact = 'gain ' + rawTarget;
    }
  } else {
    const fallbackMatch = clean.match(/(?:which|that)?\s*(?:could|may|can)?\s*allow\s+(?:an?\s+)?(?:unauthenticated\s+)?(?:remote\s+)?(?:admin(?:istrator)?\s+)?(?:attackers?|users?|administrators?|admin)?\s*(?:to\s+)?([^.]+)/i);
    if (fallbackMatch && fallbackMatch[1]) {
      impact = fallbackMatch[1].trim().replace(/^[a-z]\s+to\s+/i, '').replace(/^to\s+/i, '');
    }
  }

  // Ensure impact never starts with prepositions
  impact = impact.replace(/^(?:for|to|of|with|in|by)\s+/i, '');

  // Strip trailing "due to ..." explanations
  impact = impact.replace(/,\s*due\s+to\s+[^.]+$/i, '');
  impact = impact.replace(/\s+due\s+to\s+[^.]+$/i, '');

  if (impact.length > 140) {
    const commaIndex = impact.lastIndexOf(',', 130);
    if (commaIndex > 50) {
      impact = impact.slice(0, commaIndex);
    } else {
      impact = impact.slice(0, 130).replace(/\s+\S*$/, '');
    }
  }
  impact = impact.replace(/[,;:\s]+$/, '');
  impact = impact.replace(/\s+(?:via|in|by|for|with|to|from|the|a|an|on|of|at|and|or|due)$/i, '');

  return { vulnType, impact };
}

/**
 * Generates the list of recent available weekly periods (e.g. last 8 weeks).
 * Anchors to anchorDate (e.g. latest article date) if provided.
 */
export function getAvailableWeeks(count = 8, anchorDate?: Date): WeekPeriod[] {
  const targetDate = anchorDate || new Date();
  const currentWeek = getIsoWeekDetails(targetDate);
  const weeks: WeekPeriod[] = [];

  for (let i = 0; i < count; i++) {
    let weekNum = currentWeek.weekNumber - i;
    let year = currentWeek.year;
    if (weekNum <= 0) {
      year -= 1;
      const lastWeekPrevYear = getIsoWeekDetails(new Date(Date.UTC(year, 11, 28))).weekNumber;
      weekNum = lastWeekPrevYear + weekNum;
    }

    const { start, end } = getWeekRange(year, weekNum);
    const { label, shortLabel } = formatRangeLabel(start, end, weekNum, year);
    const id = `${year}-W${String(weekNum).padStart(2, '0')}`;

    weeks.push({
      id,
      year,
      weekNumber: weekNum,
      label,
      shortLabel,
      start,
      end,
      isCurrent: i === 0,
    });
  }

  return weeks;
}

function cleanVulnerabilityImpact(desc: string): string {
  if (!desc) return 'arbitrary code execution';
  const clean = desc.replace(/\s+/g, ' ');
  // Look for "allows an? (unauthenticated )?(remote )?attacker to ..."
  const match = clean.match(/allows an? (?:unauthenticated )?(?:remote )?attacker to ([^.]+)/i);
  if (match && match[1]) {
    return match[1].trim();
  }
  const match2 = clean.match(/could allow an? (?:remote )?attacker to ([^.]+)/i);
  if (match2 && match2[1]) {
    return match2[1].trim();
  }
  const match3 = clean.match(/contains a ([^.]+)/i);
  if (match3 && match3[1]) {
    return match3[1].trim();
  }
  return clean.slice(0, 110).replace(/\s+\S*$/, '');
}

function cleanBriefSummary(summary: string): string {
  if (!summary) return '';
  let clean = summary
    .replace(/Microsoft and vendors have released patches;?\s*/gi, 'Security advisories recommend migrating away from the defunct library; ')
    .replace(/Microsoft released patches;?\s*/gi, 'Advisories recommend migrating away from the defunct library; ');
  const firstSentence = clean.split(/\.\s+/)[0];
  return (firstSentence || clean).trim().replace(/\.$/, '');
}

/**
 * Builds the complete deterministic intelligence dataset for a selected week.
 */
export function buildWeeklyDigest(
  targetPeriod: WeekPeriod,
  news: NewsBrief[],
  advisories: Advisory[]
): WeeklyDigestData {
  const startMs = targetPeriod.start.getTime();
  const endMs = targetPeriod.end.getTime();

  // 1. Filter CISA KEV additions within the week window
  const cisaKevs = advisories.filter((adv) => {
    if (adv.source === 'GITHUB') return false;
    const dateStr = adv.dateAdded;
    if (!dateStr) return false;
    const time = Date.parse(`${dateStr}T00:00:00Z`);
    return time >= startMs && time <= endMs;
  }).sort((a, b) => {
    const dueA = Date.parse(`${a.dueDate}T00:00:00Z`) || Infinity;
    const dueB = Date.parse(`${b.dueDate}T00:00:00Z`) || Infinity;
    if (dueA !== dueB) return dueA - dueB;
    if (a.ransomware && !b.ransomware) return -1;
    if (!a.ransomware && b.ransomware) return 1;
    return 0;
  });

  // 2. Filter news briefs within the week window
  const weekBriefs = news.filter((b) => {
    const time = Date.parse(b.publishedAt || '') || 0;
    return time >= startMs && time <= endMs;
  });

  // 3. Extract critical briefs
  const allCriticalBriefs = weekBriefs.filter((b) => b.severity === 'CRITICAL');

  // 4. Group multi-source corroborated incidents
  const seenIncidentKeys = new Set<string>();
  const corroboratedIncidents: CorroboratedIncident[] = [];

  for (const b of weekBriefs) {
    const hasAdditional = Array.isArray(b.additionalSources) && b.additionalSources.length > 0;
    const primaryCve = b.cves?.[0];
    const incidentKey = primaryCve || b.slug;

    if (seenIncidentKeys.has(incidentKey)) continue;

    if (hasAdditional && b.additionalSources && b.additionalSources.length > 0) {
      seenIncidentKeys.add(incidentKey);
      const addSources = b.additionalSources;
      const allSources = [b.source, ...addSources.map((s) => s.source)];
      const sourceUrls = [
        { source: b.source, url: b.sourceUrl || '' },
        ...addSources.map((s) => ({ source: s.source, url: s.sourceUrl || '' })),
      ];
      corroboratedIncidents.push({
        leadBrief: b,
        allSources: Array.from(new Set(allSources)),
        sourceUrls,
        cves: b.cves || [],
      });
    } else if (primaryCve) {
      const matching = weekBriefs.filter((other) => other.cves?.includes(primaryCve));
      if (matching.length > 1) {
        seenIncidentKeys.add(incidentKey);
        const allSources = matching.map((m) => m.source);
        const sourceUrls = matching.map((m) => ({ source: m.source, url: m.sourceUrl || '' }));
        const lead = matching.sort((x, y) => {
          if (x.severity === 'CRITICAL' && y.severity !== 'CRITICAL') return -1;
          if (y.severity === 'CRITICAL' && x.severity !== 'CRITICAL') return 1;
          return Date.parse(x.publishedAt || '') - Date.parse(y.publishedAt || '');
        })[0];

        corroboratedIncidents.push({
          leadBrief: lead,
          allSources: Array.from(new Set(allSources)),
          sourceUrls,
          cves: Array.from(new Set(matching.flatMap((m) => m.cves || []))),
        });
      }
    }
  }

  corroboratedIncidents.sort((a, b) => {
    const aCrit = a.leadBrief.severity === 'CRITICAL' ? 1 : 0;
    const bCrit = b.leadBrief.severity === 'CRITICAL' ? 1 : 0;
    if (aCrit !== bCrit) return bCrit - aCrit;
    return b.allSources.length - a.allSources.length;
  });

  // 5. Vendor PSIRT rollup
  const vendorMap = new Map<string, NewsBrief[]>();
  for (const b of weekBriefs) {
    if (isVendorPsirt(b.source)) {
      const vendorName = getVendorFromSource(b.source);
      if (!vendorMap.has(vendorName)) {
        vendorMap.set(vendorName, []);
      }
      vendorMap.get(vendorName)!.push(b);
    }
  }

  const vendorGroups: VendorPsirtGroup[] = Array.from(vendorMap.entries())
    .map(([vendor, bulletins]) => ({
      vendor,
      bulletins: bulletins.sort(
        (x, y) => (Date.parse(y.publishedAt || '') || 0) - (Date.parse(x.publishedAt || '') || 0)
      ),
    }))
    .sort((a, b) => b.bulletins.length - a.bulletins.length);

  // 6. Top Watchlist CVEs mentioned this week
  const cveMentionMap = new Map<string, NewsBrief[]>();
  for (const b of weekBriefs) {
    for (const cve of b.cves || []) {
      const clean = cve.toUpperCase();
      if (!cveMentionMap.has(clean)) {
        cveMentionMap.set(clean, []);
      }
      cveMentionMap.get(clean)!.push(b);
    }
  }

  const advisoryMap = new Map<string, Advisory>();
  for (const adv of advisories) {
    advisoryMap.set(adv.cve.toUpperCase(), adv);
  }

  const watchlistCves = Array.from(cveMentionMap.entries())
    .map(([cve, briefs]) => ({
      cve,
      advisory: advisoryMap.get(cve),
      briefs,
    }))
    .sort((a, b) => {
      const aKev = a.advisory && a.advisory.source !== 'GITHUB' ? 1 : 0;
      const bKev = b.advisory && b.advisory.source !== 'GITHUB' ? 1 : 0;
      if (aKev !== bKev) return bKev - aKev;
      return b.briefs.length - a.briefs.length;
    })
    .slice(0, 10);

  const ransomwareKevCount = cisaKevs.filter((a) => a.ransomware).length;
  const vendorPsirtCount = Array.from(vendorMap.values()).reduce((sum, list) => sum + list.length, 0);

  // 7. Deterministic Newsletter Narrative Construction
  const affectedVendors = Array.from(new Set(cisaKevs.map((k) => k.vendor).filter(Boolean))).slice(0, 3);
  const vendorStr = affectedVendors.length > 1
    ? `${affectedVendors.slice(0, -1).join(', ')} and ${affectedVendors[affectedVendors.length - 1]}`
    : affectedVendors[0] || 'enterprise software';

  let introParagraph = '';
  if (cisaKevs.length >= 8) {
    introParagraph = `Week ${targetPeriod.weekNumber} was an exceptionally busy threat cycle, marked by ${cisaKevs.length} CISA KEV zero-day directives and active exploitation campaigns targeting ${vendorStr} infrastructure.`;
  } else if (cisaKevs.length >= 3) {
    introParagraph = `Week ${targetPeriod.weekNumber} saw heightened threat activity, driven by ${cisaKevs.length} new federal zero-day mandates affecting ${vendorStr} and multiple high-severity disclosures.`;
  } else if (cisaKevs.length >= 1) {
    introParagraph = `Week ${targetPeriod.weekNumber} featured targeted zero-day activity, with CISA adding ${cisaKevs.length} new flaw${cisaKevs.length > 1 ? 's' : ''} to the KEV catalog alongside routine defensive patch cycles.`;
  } else if (allCriticalBriefs.length >= 3) {
    introParagraph = `Week ${targetPeriod.weekNumber} was driven primarily by major enterprise breach and supply chain disclosures, while zero new vulnerabilities were listed on the CISA KEV catalog.`;
  } else {
    introParagraph = `Week ${targetPeriod.weekNumber} was mostly quiet across the threat landscape, with zero new CISA KEV zero-days and steady defensive maintenance across enterprise software stacks.`;
  }

  const cveHeading = 'Critical Zero-Days, Advisories & Patch Deadlines';
  const cveLeadSentence = cisaKevs.length > 0
    ? `It was an aggressive week on the federal zero-day front, with CISA adding ${cisaKevs.length} actively exploited flaws to the Known Exploited Vulnerabilities catalog. The most urgent threats centered on unauthenticated remote code execution and perimeter bypasses:`
    : 'On the federal zero-day front, CISA did not add any new vulnerabilities to the Known Exploited Vulnerabilities catalog during this 7-day window.';

  const cveItems: NewsletterCveItem[] = cisaKevs.slice(0, 5).map((k) => {
    const dueTime = Date.parse(`${k.dueDate}T00:00:00Z`);
    const isOverdue = !isNaN(dueTime) && dueTime < Date.now();
    const { vulnType, impact } = cleanFlawDescription(k.description || k.name || '');
    return {
      cve: k.cve,
      slug: k.slug,
      vendor: k.vendor,
      product: k.product,
      vendorProduct: getCleanVendorProduct(k.vendor, k.product),
      vulnType,
      flawImpact: `${vulnType} allowing attackers to ${impact}`,
      dueDate: k.dueDate || 'Immediate',
      isOverdue,
      ransomware: k.ransomware,
    };
  });

  let remainingKevGroups: RemainingKevGroup[] = [];
  let remainingKevSummary = '';
  if (cisaKevs.length > 5) {
    const remaining = cisaKevs.slice(5);
    const byVendor = new Map<string, Array<{ cve: string; slug: string; product: string }>>();
    for (const r of remaining) {
      const v = r.vendor || 'Enterprise Vendor';
      if (!byVendor.has(v)) byVendor.set(v, []);
      byVendor.get(v)!.push({
        cve: r.cve,
        slug: r.slug,
        product: r.product,
      });
    }

    remainingKevGroups = Array.from(byVendor.entries()).map(([vendor, items]) => ({
      vendor,
      items,
    }));

    const vendorSummaries = remainingKevGroups.map((g) => {
      const links = g.items.map((it) => `[${it.cve}](https://secubuzz.com/advisories/${it.slug})`).join(', ');
      return `${g.vendor} (${g.items.length > 1 ? `${g.items.length} flaws: ` : ''}${links})`;
    });

    remainingKevSummary = `CISA also mandated urgent remediation for ${remaining.length} additional zero-day flaw${remaining.length > 1 ? 's' : ''} added to the KEV catalog this week across ${vendorSummaries.join('; ')}.`;
  }

  const cveAdvice = cisaKevs.length > 0
    ? 'Make sure to audit your external attack surface, isolate unpatched management interfaces, and apply vendor security updates immediately.'
    : 'Continue monitoring your software stack and applying scheduled vendor security updates.';

  // Select top news stories: prioritize corroborated multi-source events, then critical briefs, then breaches
  const candidateNews: NewsBrief[] = [];
  const seenSlugs = new Set<string>();

  for (const inc of corroboratedIncidents) {
    if (!seenSlugs.has(inc.leadBrief.slug)) {
      seenSlugs.add(inc.leadBrief.slug);
      candidateNews.push(inc.leadBrief);
    }
  }
  for (const b of allCriticalBriefs) {
    if (!seenSlugs.has(b.slug)) {
      seenSlugs.add(b.slug);
      candidateNews.push(b);
    }
  }
  for (const b of weekBriefs) {
    if (!seenSlugs.has(b.slug) && (b.category === 'Breach' || b.category === 'Ransomware')) {
      seenSlugs.add(b.slug);
      candidateNews.push(b);
    }
  }

  const newsHeading = 'On the News Front: Breaches & Incident Reports';

  // Dynamic news count based on week threat level
  let dynamicNewsLimit = 3;
  if (allCriticalBriefs.length >= 8 || cisaKevs.length >= 8) {
    // High-severity zero-day / breach cycle: show top 5
    dynamicNewsLimit = 5;
  } else if (allCriticalBriefs.length >= 4 || cisaKevs.length >= 4) {
    // Busy cycle: show top 4
    dynamicNewsLimit = 4;
  } else if (allCriticalBriefs.length >= 1 || cisaKevs.length >= 1) {
    // Moderate cycle: show 3
    dynamicNewsLimit = 3;
  } else {
    // Quiet cycle: show 2
    dynamicNewsLimit = 2;
  }

  const selectedNews = candidateNews.slice(0, dynamicNewsLimit);

  const newsLeadSentence = selectedNews.length > 0
    ? 'Supply chain tampering, active data breaches, and enterprise infrastructure intrusions dominated reporting across security newsrooms this week.'
    : 'On the news front, no major enterprise breaches or widespread incident campaigns were reported during this window.';

  const newsItems: NewsletterNewsItem[] = selectedNews.map((b) => ({
    title: b.title,
    slug: b.slug,
    category: b.category,
    source: b.source,
    summary: cleanBriefSummary(b.summary),
  }));

  const vendorHeading = 'Enterprise Patch Notes & Vendor Outages';
  let vendorParagraph = '';
  if (vendorGroups.length > 0) {
    const vendorSummaries = vendorGroups.slice(0, 4).map((vg) => {
      const topTitle = vg.bulletins[0]?.title ? ` addressing "${vg.bulletins[0].title}"` : '';
      return `${vg.vendor} (${vg.bulletins.length} bulletin${vg.bulletins.length > 1 ? 's' : ''}${topTitle})`;
    });
    vendorParagraph = `On the vendor front, several major infrastructure providers rolled out scheduled security advisories, including ${vendorSummaries.join(', ')}. Enterprise vendor status radars monitored real-time operational health and incident resolutions across cloud and identity providers.`;
  } else {
    vendorParagraph = 'No critical out-of-band enterprise vendor security bulletins or major vendor outages were recorded during this 7-day period.';
  }

  // Detect major enterprise cloud/vendor outages & service disruptions
  const OUTAGE_REGEX = /\b(outage|outages|offline|downtime|service disruption|major disruption|system crash)\b/i;
  const VENDOR_TARGET_REGEX = /\b(microsoft|azure|m365|aws|amazon|cloudflare|google cloud|gcp|crowdstrike|okta|n-able|cisco|salesforce|github|atlassian|slack)\b/i;
  const NON_CYBER_FILTER = /\b(economic factors|stock market|shares|revenue|quarterly earnings|ceo resignation|market cap|financial results|no downtime|zero downtime|without downtime)\b/i;

  const outageBriefs = weekBriefs.filter((b) => {
    const text = `${b.title} ${b.summary}`;
    return OUTAGE_REGEX.test(text) && VENDOR_TARGET_REGEX.test(text) && !NON_CYBER_FILTER.test(text);
  });

  const outageItems: NewsletterOutageItem[] = outageBriefs.slice(0, 2).map((b) => ({
    title: b.title,
    slug: b.slug,
    source: b.source,
    summary: cleanBriefSummary(b.summary),
  }));

  const narrative: NewsletterNarrative = {
    introParagraph,
    cveHeading,
    cveLeadSentence,
    cveItems,
    remainingKevGroups,
    remainingKevSummary,
    cveAdvice,
    newsHeading,
    newsLeadSentence,
    newsItems,
    vendorHeading,
    vendorParagraph,
    outageItems,
  };

  return {
    period: targetPeriod,
    kpis: {
      newKevCount: cisaKevs.length,
      criticalCount: allCriticalBriefs.length,
      vendorPsirtCount,
      corroboratedCount: corroboratedIncidents.length,
      ransomwareKevCount,
    },
    cisaKevs,
    corroboratedIncidents,
    vendorGroups,
    allCriticalBriefs,
    watchlistCves,
    narrative,
  };
}

/**
 * Formats the digest into ready-to-copy Markdown for Slack, Microsoft Teams, or Substack newsletters.
 * Uses pure prose paragraphs with natural inline hyperlinks (zero bullet points).
 */
export function formatDigestMarkdown(digest: WeeklyDigestData): string {
  const { period, narrative, cisaKevs } = digest;
  const { cveItems, newsItems } = narrative;

  const lines: string[] = [
    `# SecuBuzz Threat Intelligence Digest · ${period.label}`,
    `Covering cybersecurity intelligence from ${period.label.replace(/^Week \d+ · /, '')}`,
    `Live Digest: https://secubuzz.com/digest`,
    '',
    narrative.introParagraph,
    '',
    `---`,
    '',
    `### ${narrative.cveHeading}`,
  ];

  if (cveItems.length >= 2) {
    const item1 = cveItems[0];
    const item2 = cveItems[1];
    const deadlineNote = item1.dueDate === item2.dueDate
      ? `Both carry federal compliance deadlines of ${item1.dueDate}${item1.isOverdue ? ' (now overdue)' : ''}.`
      : `Federal compliance deadlines are ${item1.dueDate}${item1.isOverdue ? ' (overdue)' : ''} and ${item2.dueDate}${item2.isOverdue ? ' (overdue)' : ''} respectively.`;

    lines.push(
      `It was an active week on the federal zero-day front, with CISA adding ${cisaKevs.length} actively exploited flaws to the Known Exploited Vulnerabilities catalog. The most urgent threats centered on unauthenticated remote code execution and perimeter bypasses, notably [${item1.cve}](https://secubuzz.com/advisories/${item1.slug}) in **${item1.vendorProduct}** (${item1.flawImpact}), and [${item2.cve}](https://secubuzz.com/advisories/${item2.slug}) in **${item2.vendorProduct}** (${item2.flawImpact}). ${deadlineNote}`
    );
    lines.push('');

    if (cveItems.length >= 3) {
      const item3 = cveItems[2];
      const others = cveItems.slice(3);
      let othersStr = '';
      if (others.length > 0) {
        othersStr = ` Other newly listed targets under active surveillance include ` +
          others.map((k) => `[${k.cve}](https://secubuzz.com/advisories/${k.slug}) in **${k.vendorProduct}** (${k.flawImpact})`).join(' and ') + '.';
      }
      const deadlineItem3 = item3.isOverdue
        ? `against the ${item3.dueDate} federal compliance deadline (now overdue)`
        : `before the ${item3.dueDate} deadline`;
      const vulnPhrase = /^(?:a|an|the)\b/i.test(item3.vulnType) || /s$/i.test(item3.vulnType)
        ? item3.vulnType
        : `${/^[aeiou]/i.test(item3.vulnType) ? 'an' : 'a'} ${item3.vulnType}`;
      lines.push(
        `Admins managing enterprise infrastructure also need to prioritize [${item3.cve}](https://secubuzz.com/advisories/${item3.slug}) affecting **${item3.vendorProduct}** ${deadlineItem3} to address ${vulnPhrase}.${othersStr} Make sure to audit your external exposure and patch vulnerable appliances immediately.`
      );
    } else {
      lines.push(`*${narrative.cveAdvice}*`);
    }

    if (narrative.remainingKevSummary) {
      lines.push('');
      lines.push(narrative.remainingKevSummary);
    }
  } else if (cveItems.length === 1) {
    const item = cveItems[0];
    const deadlineItem = item.isOverdue
      ? `${item.dueDate} (now overdue)`
      : item.dueDate;
    lines.push(
      `On the federal zero-day front, CISA added [${item.cve}](https://secubuzz.com/advisories/${item.slug}) in **${item.vendorProduct}** to the Known Exploited Vulnerabilities catalog (${item.flawImpact}). Federal compliance deadline: **${deadlineItem}**. ${narrative.cveAdvice}`
    );
  } else {
    lines.push(
      `On the federal zero-day front, CISA did not add any new vulnerabilities to the Known Exploited Vulnerabilities catalog during this 7-day window. ${narrative.cveAdvice}`
    );
  }

  lines.push('');
  lines.push(`---`);
  lines.push('');
  lines.push(`### ${narrative.newsHeading}`);

  if (newsItems.length >= 2) {
    const n1 = newsItems[0];
    lines.push(
      `Major threat and vulnerability reporting across security newsrooms this week centered on [${n1.title}](https://secubuzz.com/news/${n1.slug}) [${n1.source}]. ${n1.summary}.`
    );
    lines.push('');

    const n2 = newsItems[1];
    const n3 = newsItems[2];
    if (n3) {
      lines.push(
        `In enterprise incident and vulnerability disclosures, [${n2.title}](https://secubuzz.com/news/${n2.slug}) [${n2.source}] reported that ${n2.summary.replace(/^(A|An|The)\s+/, (m) => m.toLowerCase())}. Meanwhile, on the broader threat horizon, [${n3.title}](https://secubuzz.com/news/${n3.slug}) [${n3.source}] detailed ${n3.summary}.`
      );
    } else {
      lines.push(
        `In enterprise incident disclosures, [${n2.title}](https://secubuzz.com/news/${n2.slug}) [${n2.source}] reported that ${n2.summary.replace(/^(A|An|The)\s+/, (m) => m.toLowerCase())}.`
      );
    }

    if (newsItems.length >= 4) {
      lines.push('');
      const n4 = newsItems[3];
      const n5 = newsItems[4];
      if (n5) {
        lines.push(
          `Additional critical security disclosures included [${n4.title}](https://secubuzz.com/news/${n4.slug}) [${n4.source}] and [${n5.title}](https://secubuzz.com/news/${n5.slug}) [${n5.source}], highlighting ${n5.summary}.`
        );
      } else {
        lines.push(
          `Additional critical security disclosures included [${n4.title}](https://secubuzz.com/news/${n4.slug}) [${n4.source}], detailing ${n4.summary}.`
        );
      }
    }
  } else if (newsItems.length === 1) {
    const n = newsItems[0];
    lines.push(
      `On the news front, notable reporting focused on [${n.title}](https://secubuzz.com/news/${n.slug}) [${n.source}], where ${n.summary}.`
    );
  } else {
    lines.push(`On the news front, no major enterprise breaches or widespread incident campaigns were reported during this window.`);
  }

  lines.push('');
  lines.push(`---`);
  lines.push('');
  lines.push(`### ${narrative.vendorHeading}`);
  if (narrative.outageItems && narrative.outageItems.length > 0) {
    const oList = narrative.outageItems
      .map((o) => `[${o.title}](https://secubuzz.com/news/${o.slug}) [${o.source}]`)
      .join(' and ');
    lines.push(`On the operational availability front, enterprise cloud disruptions and service outages impacted ${oList}.`);
    lines.push('');
  }
  lines.push(narrative.vendorParagraph);
  lines.push('');
  lines.push('---');
  lines.push('*SecuBuzz Threat Intelligence · Zero Tracking · https://secubuzz.com*');

  return lines.join('\n');
}
