// Auto-generated deterministic weekly digest archive for SecuBuzz
// Preserves historical weekly threat digests with complete news briefs, CISA KEV zero-days, and links.
import rawArchive from './archivedDigests.json';
import type { WeeklyDigestData } from '../utils/digestEngine';

export const archivedDigests: Record<string, WeeklyDigestData> = Object.fromEntries(
  Object.entries(rawArchive).map(([key, val]) => [
    key,
    {
      ...val,
      period: {
        ...val.period,
        start: new Date(val.period.start),
        end: new Date(val.period.end),
      },
    } as WeeklyDigestData,
  ])
);
