export interface EpssData {
  epss: number;
  percentile: number;
  delta7d?: number | null;
  date?: string;
}

export interface CvssMetrics {
  vectorString?: string;
  version?: string;
  score?: number;
  baseScore?: number;
  severity?: string;
  baseSeverity?: string;
  impactScore?: number;
  exploitabilityScore?: number;
  metricSource?: string;
  metricType?: string;
  attackVector?: string;
  attackComplexity?: string;
  privilegesRequired?: string;
  userInteraction?: string;
  scope?: string;
  confidentialityImpact?: string;
  integrityImpact?: string;
  availabilityImpact?: string;
}

export async function fetchEpssScore(cve: string): Promise<EpssData | null> {
  const cleanCve = encodeURIComponent(cve.trim().toUpperCase());
  try {
    const res = await fetch(`/api/epss?cve=${cleanCve}`);
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      const data: any = await res.json();
      if (data && typeof data.epss === 'number' && typeof data.percentile === 'number') {
        return {
          epss: data.epss,
          percentile: data.percentile,
          delta7d: typeof data.delta7d === 'number' ? data.delta7d : null,
          date: data.date,
        };
      }
    }
  } catch {
    // Fall through to FIRST.org direct API
  }

  try {
    const res = await fetch(`https://api.first.org/data/v1/epss?cve=${cleanCve}&scope=time-series`);
    if (res.ok) {
      const data: any = await res.json();
      const item = data?.data?.[0];
      if (item && item.epss) {
        const epssVal = parseFloat(item.epss);
        const ts = item['time-series'];
        const epss7d = ts && ts.length > 0 ? parseFloat(ts[Math.min(6, ts.length - 1)].epss) : epssVal;
        return {
          epss: epssVal,
          percentile: parseFloat(item.percentile),
          delta7d: Number((epssVal - epss7d).toFixed(4)),
          date: item.date,
        };
      }
    }
  } catch {
    // Ignore network failures
  }

  return null;
}

export async function fetchCveMetrics(cve: string): Promise<CvssMetrics | null> {
  const cleanCve = encodeURIComponent(cve.trim().toUpperCase());
  let edgeData: CvssMetrics | null = null;

  try {
    const res = await fetch(`/api/cve-metrics?cve=${cleanCve}`);
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      const data: any = await res.json();
      if (data && data.vectorString) {
        if (typeof data.impactScore === 'number' && typeof data.exploitabilityScore === 'number') {
          return data;
        }
        edgeData = data;
      }
    }
  } catch {
    // Fall through to NVD direct API
  }

  try {
    const res = await fetch(`https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=${cleanCve}`);
    if (res.ok) {
      const json: any = await res.json();
      const vuln = json.vulnerabilities?.[0]?.cve;
      const v31List: any[] = vuln?.metrics?.cvssMetricV31 || [];
      const v40List: any[] = vuln?.metrics?.cvssMetricV40 || [];
      const metricEntry =
        v31List.find((m) => m.type === 'Primary') ||
        v31List[0] ||
        v40List.find((m) => m.type === 'Primary') ||
        v40List[0];
      const best = metricEntry?.cvssData;
      if (best) {
        let resolvedSource: string | undefined = metricEntry.source;
        if (resolvedSource && /^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(resolvedSource)) {
          try {
            const mitreRes = await fetch(`https://cveawg.mitre.org/api/cve/${cleanCve}`);
            if (mitreRes.ok) {
              const mitreJson: any = await mitreRes.json();
              const shortName =
                mitreJson?.cveMetadata?.assignerShortName ||
                mitreJson?.containers?.cna?.providerMetadata?.shortName;
              if (shortName) resolvedSource = shortName;
            }
          } catch {
            // Keep raw source if MITRE lookup fails
          }
        }
        return {
          vectorString: best.vectorString,
          version: best.version,
          score: best.baseScore,
          baseScore: best.baseScore,
          severity: best.baseSeverity,
          baseSeverity: best.baseSeverity,
          impactScore: metricEntry.impactScore,
          exploitabilityScore: metricEntry.exploitabilityScore,
          metricSource: resolvedSource,
          metricType: metricEntry.type,
          attackVector: best.attackVector,
          attackComplexity: best.attackComplexity,
          privilegesRequired: best.privilegesRequired,
          userInteraction: best.userInteraction,
          scope: best.scope,
          confidentialityImpact: best.confidentialityImpact || best.vulnConfidentialityImpact,
          integrityImpact: best.integrityImpact || best.vulnIntegrityImpact,
          availabilityImpact: best.availabilityImpact || best.vulnAvailabilityImpact,
        };
      }
    }
  } catch {
    // Ignore NVD CORS or network timeouts
  }

  return edgeData;
}
