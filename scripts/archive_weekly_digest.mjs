/**
 * SecuBuzz Deterministic Weekly Digest Archiver
 *
 * Automatically freezes completed weekly digests into website/src/data/archivedDigests.json
 * Preserves historical threat intelligence, CISA KEV zero-days, and links permanently.
 *
 * Usage:
 *   node scripts/archive_weekly_digest.mjs
 *   node scripts/archive_weekly_digest.mjs --week=2026-W48
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const FEED_PATH = path.join(ROOT_DIR, 'feed.json');
const ADVISORIES_PATH = path.join(ROOT_DIR, 'website', 'src', 'data', 'advisories.ts');
const ARCHIVE_JSON_PATH = path.join(ROOT_DIR, 'website', 'src', 'data', 'archivedDigests.json');

function createSlug(headline = '', id = '') {
  const base = (headline || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .slice(0, 50)
    .replace(/^-+|-+$/g, '');

  const idStr = (id || headline || '').trim();
  const entropy = `${base}|${idStr}`;

  let hash = 0x811c9dc5;
  for (let i = 0; i < entropy.length; i++) {
    hash ^= entropy.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  const hex = (hash >>> 0).toString(16).padStart(8, '0');
  return base ? `${base}-${hex}` : `article-${hex}`;
}

function mapCategory(cat = '') {
  const upper = String(cat).toUpperCase().trim();
  if (upper === 'CVE') return 'CVE';
  if (upper === 'VULNERABILITY') return 'Vulnerability';
  if (upper === 'BREACH') return 'Breach';
  if (upper === 'RANSOMWARE') return 'Ransomware';
  if (upper === 'NATION_STATE' || upper === 'NATION STATE') return 'Nation State';
  return 'General';
}

function sanitizeNewsBrief(b) {
  return {
    slug: b.slug || createSlug(b.title || b.headline, b.id),
    title: b.title || b.headline || '',
    summary: b.summary || '',
    category: mapCategory(b.category),
    severity: b.severity || 'MEDIUM',
    source: b.source || '',
    sourceUrl: b.sourceUrl || b.url || '',
    publishedAt: b.publishedAt || '',
    cves: Array.isArray(b.cves) ? b.cves : [],
  };
}

function sanitizeAdvisory(a) {
  return {
    cve: a.cve,
    slug: a.slug,
    vendor: a.vendor || '',
    product: a.product || '',
    name: a.name || '',
    dateAdded: a.dateAdded || '',
    dueDate: a.dueDate || '',
    severity: a.severity || 'High',
    cwe: a.cwe || '',
    ransomware: Boolean(a.ransomware),
    description: a.description || '',
    requiredAction: a.requiredAction || '',
    references: a.references || [],
    source: a.source || 'CISA KEV',
  };
}

const KNOWN_PSIRTS = [
  'Cisco PSIRT', 'Microsoft MSRC', 'Red Hat Security', 'Ubuntu Security', 'Debian Security',
  'US-CERT', 'CISA Current Activity', 'VMware Security', 'Fortinet PSIRT', 'Palo Alto Networks',
  'Juniper Security', 'Google Cloud Security', 'AWS Security', 'Apple Security', 'Apache Security',
  'GitLab Security', 'Mozilla Security', 'Oracle Critical Patch', 'SAP Security', 'Schneider Electric',
  'Siemens CERT', 'Splunk Security', 'F5 Security', 'Zoom Security', 'Ivanti Security'
];

function isVendorPsirt(source) {
  if (!source) return false;
  return KNOWN_PSIRTS.some(p => source.toLowerCase().includes(p.toLowerCase()));
}

function getVendorFromSource(source) {
  if (!source) return 'Enterprise Vendor';
  for (const p of KNOWN_PSIRTS) {
    if (source.toLowerCase().includes(p.toLowerCase())) {
      return p.replace(/ (PSIRT|Security|MSRC|CERT|Current Activity|Critical Patch)$/i, '').trim();
    }
  }
  return source.replace(/ (PSIRT|Security|MSRC|CERT)$/i, '').trim();
}

function getCleanVendorProduct(vendor = '', product = '') {
  const v = (vendor || '').trim();
  const p = (product || '').trim();
  if (!v) return p || 'Enterprise Infrastructure';
  if (!p) return v;
  if (p.toLowerCase().startsWith(v.toLowerCase())) return p;
  return `${v} ${p}`;
}

function cleanFlawDescription(desc = '') {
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

function cleanBriefSummary(summary) {
  if (!summary) return '';
  let clean = summary
    .replace(/Microsoft and vendors have released patches;?\s*/gi, 'Security advisories recommend migrating away from the defunct library; ')
    .replace(/Microsoft released patches;?\s*/gi, 'Advisories recommend migrating away from the defunct library; ');
  const firstSentence = clean.split(/\.\s+/)[0];
  return (firstSentence || clean).trim().replace(/\.$/, '');
}

function getIsoWeekDetails(d) {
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

function getWeekRange(year, weekNumber) {
  const jan4 = new Date(Date.UTC(year, 0, 4));
  const day = (jan4.getUTCDay() + 6) % 7;
  const monWeek1 = new Date(jan4.getTime() - day * 86400000);
  const start = new Date(monWeek1.getTime() + (weekNumber - 1) * 7 * 86400000);
  start.setUTCHours(0, 0, 0, 0);
  const end = new Date(start.getTime() + 7 * 86400000 - 1);
  return { start, end };
}

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatRangeLabel(start, end, weekNumber, year) {
  const sMonth = MONTH_NAMES[start.getUTCMonth()];
  const sDay = start.getUTCDate();
  const eMonth = MONTH_NAMES[end.getUTCMonth()];
  const eDay = end.getUTCDate();

  let dateSpan = '';
  if (sMonth === eMonth) {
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

function buildWeeklyDigest(targetPeriod, news, advisories) {
  const startMs = targetPeriod.start.getTime();
  const endMs = targetPeriod.end.getTime();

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
    return 0;
  });

  const weekBriefs = news.filter((b) => {
    const time = Date.parse(b.publishedAt || '') || 0;
    return time >= startMs && time <= endMs;
  });

  const allCriticalBriefs = weekBriefs.filter((b) => b.severity === 'CRITICAL');

  const vendorMap = new Map();
  for (const b of weekBriefs) {
    if (isVendorPsirt(b.source)) {
      const vendorName = getVendorFromSource(b.source);
      if (!vendorMap.has(vendorName)) vendorMap.set(vendorName, []);
      vendorMap.get(vendorName).push(b);
    }
  }

  const vendorGroups = Array.from(vendorMap.entries())
    .map(([vendor, bulletins]) => ({ vendor, bulletins: bulletins.slice(0, 3) }))
    .sort((a, b) => b.bulletins.length - a.bulletins.length);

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
    ? `It was an active week on the federal zero-day front, with CISA adding ${cisaKevs.length} actively exploited flaws to the Known Exploited Vulnerabilities catalog. The most urgent threats centered on unauthenticated remote code execution and perimeter bypasses:`
    : 'On the federal zero-day front, CISA did not add any new vulnerabilities to the Known Exploited Vulnerabilities catalog during this 7-day window.';

  const cveItems = cisaKevs.slice(0, 5).map((k) => {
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

  let remainingKevGroups = [];
  let remainingKevSummary = '';
  if (cisaKevs.length > 5) {
    const remaining = cisaKevs.slice(5);
    const byVendor = new Map();
    for (const r of remaining) {
      const v = r.vendor || 'Enterprise Vendor';
      if (!byVendor.has(v)) byVendor.set(v, []);
      byVendor.get(v).push({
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

  const candidateNews = [];
  const seenSlugs = new Set();
  for (const b of allCriticalBriefs) {
    const slug = b.slug || createSlug(b.title || b.headline, b.id);
    if (!seenSlugs.has(slug)) {
      seenSlugs.add(slug);
      candidateNews.push({ ...b, slug });
    }
  }
  for (const b of weekBriefs) {
    const slug = b.slug || createSlug(b.title || b.headline, b.id);
    if (!seenSlugs.has(slug) && (b.category === 'Breach' || b.category === 'Ransomware')) {
      seenSlugs.add(slug);
      candidateNews.push({ ...b, slug });
    }
  }
  for (const b of weekBriefs) {
    const slug = b.slug || createSlug(b.title || b.headline, b.id);
    if (!seenSlugs.has(slug)) {
      seenSlugs.add(slug);
      candidateNews.push({ ...b, slug });
    }
  }

  const newsHeading = 'On the News Front: Breaches & Incident Reports';

  let dynamicNewsLimit = 3;
  if (allCriticalBriefs.length >= 8 || cisaKevs.length >= 8) {
    dynamicNewsLimit = 5;
  } else if (allCriticalBriefs.length >= 4 || cisaKevs.length >= 4) {
    dynamicNewsLimit = 4;
  } else if (allCriticalBriefs.length >= 1 || cisaKevs.length >= 1) {
    dynamicNewsLimit = 3;
  } else {
    dynamicNewsLimit = 2;
  }

  const selectedNews = candidateNews.slice(0, dynamicNewsLimit);
  const newsLeadSentence = selectedNews.length > 0
    ? 'Supply chain tampering, active data breaches, and enterprise infrastructure intrusions dominated reporting across security newsrooms this week.'
    : 'On the news front, no major enterprise breaches or widespread incident campaigns were reported during this window.';

  const newsItems = selectedNews.map((b) => ({
    title: b.title || b.headline,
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

  const OUTAGE_REGEX = /\b(outage|outages|offline|downtime|service disruption|major disruption|system crash)\b/i;
  const VENDOR_TARGET_REGEX = /\b(microsoft|azure|m365|aws|amazon|cloudflare|google cloud|gcp|crowdstrike|okta|n-able|cisco|salesforce|github|atlassian|slack)\b/i;
  const NON_CYBER_FILTER = /\b(economic factors|stock market|shares|revenue|quarterly earnings|ceo resignation|market cap|financial results)\b/i;

  const outageBriefs = weekBriefs.filter((b) => {
    const text = `${b.title} ${b.summary}`;
    return OUTAGE_REGEX.test(text) && VENDOR_TARGET_REGEX.test(text) && !NON_CYBER_FILTER.test(text);
  });

  const outageItems = outageBriefs.slice(0, 2).map((b) => ({
    title: b.title,
    slug: b.slug,
    source: b.source,
    summary: cleanBriefSummary(b.summary),
  }));

  return {
    period: {
      id: targetPeriod.id,
      year: targetPeriod.year,
      weekNumber: targetPeriod.weekNumber,
      label: targetPeriod.label,
      shortLabel: targetPeriod.shortLabel,
      start: targetPeriod.start.toISOString(),
      end: targetPeriod.end.toISOString(),
      isCurrent: false,
    },
    kpis: {
      newKevCount: cisaKevs.length,
      criticalCount: allCriticalBriefs.length,
      vendorPsirtCount: Array.from(vendorMap.values()).reduce((sum, list) => sum + list.length, 0),
      corroboratedCount: 0,
      ransomwareKevCount: cisaKevs.filter((a) => a.ransomware).length,
    },
    cisaKevs,
    corroboratedIncidents: [],
    vendorGroups,
    allCriticalBriefs: allCriticalBriefs.slice(0, 5),
    watchlistCves: [],
    narrative: {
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
    },
  };
}

async function main() {
  console.log('[SecuBuzz Digest Archiver] Starting deterministic archive check...');

  if (!fs.existsSync(FEED_PATH) || !fs.existsSync(ADVISORIES_PATH)) {
    console.error('Missing feed.json or advisories.ts.');
    process.exit(1);
  }

  const rawFeed = JSON.parse(fs.readFileSync(FEED_PATH, 'utf8'));
  const feed = rawFeed.map(sanitizeNewsBrief);

  const advContent = fs.readFileSync(ADVISORIES_PATH, 'utf8');
  const eqIdx = advContent.indexOf('= [');
  const startIdx = eqIdx + 2;
  const endIdx = advContent.lastIndexOf('];') + 1;
  const advisories = JSON.parse(advContent.substring(startIdx, endIdx)).map(sanitizeAdvisory);

  let currentArchive = {};
  if (fs.existsSync(ARCHIVE_JSON_PATH)) {
    try {
      currentArchive = JSON.parse(fs.readFileSync(ARCHIVE_JSON_PATH, 'utf8'));
    } catch (e) {
      console.warn('Could not parse existing archive json:', e.message);
    }
  }

  // Determine current week and prior completed week
  const now = new Date();
  const currentWeek = getIsoWeekDetails(now);
  let targetWeekNum = currentWeek.weekNumber - 1;
  let targetYear = currentWeek.year;
  if (targetWeekNum <= 0) {
    targetYear -= 1;
    targetWeekNum = getIsoWeekDetails(new Date(Date.UTC(targetYear, 11, 28))).weekNumber;
  }

  const { start, end } = getWeekRange(targetYear, targetWeekNum);
  const { label, shortLabel } = formatRangeLabel(start, end, targetWeekNum, targetYear);
  const targetId = `${targetYear}-W${String(targetWeekNum).padStart(2, '0')}`;

  console.log(`Target Completed Week: ${targetId} (${label})`);

  if (currentArchive[targetId]) {
    console.log(`[OK] Week ${targetId} is already archived. Nothing to do.`);
    return;
  }

  const period = {
    id: targetId,
    year: targetYear,
    weekNumber: targetWeekNum,
    label,
    shortLabel,
    start,
    end,
    isCurrent: false,
  };

  const digest = buildWeeklyDigest(period, feed, advisories);
  currentArchive[targetId] = digest;

  fs.writeFileSync(ARCHIVE_JSON_PATH, JSON.stringify(currentArchive, null, 2));
  console.log(`[SUCCESS] Archived ${targetId} into website/src/data/archivedDigests.json`);
}

main().catch((err) => {
  console.error('[Archiver Error]', err);
  process.exit(1);
});
