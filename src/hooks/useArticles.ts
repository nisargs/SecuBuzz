import { useCallback, useState } from 'react';

import { getArticleRepository } from '../data/getArticleRepository';
import type { Article } from '../models/article';
import { updateSecuBuzzWidget, type WidgetSlideItem } from '../widgets/SecuBuzzRadarWidget';

type ArticlesState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; articles: Article[]; fromCache: boolean };

/**
 * Loads stories through the repository so screens stay unaware of mock vs API.
 */
export function useArticles() {
  const [state, setState] = useState<ArticlesState>({ status: 'loading' });

  const load = useCallback(async (): Promise<Article[] | null> => {
    // Keep existing stories on screen during pull-to-refresh.
    setState((current) => (current.status === 'ready' ? current : { status: 'loading' }));
    try {
      const repository = getArticleRepository();
      const articles = await repository.getArticles();
      if (articles.length > 0) {
        const highOrCrit = articles.filter((a) => a.severity === 'CRITICAL' || a.severity === 'HIGH');
        const pool = highOrCrit.length > 0 ? highOrCrit : articles;
        const firstBrief = pool[0];
        const firstAdvisory =
          articles.find((a) => a.id !== firstBrief.id && Boolean(a.dueDate || a.requiredAction || a.vendorProject)) ||
          articles.find((a) => a.id !== firstBrief.id && (a.category === 'CVE' || a.category === 'VULNERABILITY'));

        const picked: typeof articles = [firstBrief];
        if (firstAdvisory) picked.push(firstAdvisory);
        for (const item of pool) {
          if (picked.length >= 4) break;
          if (!picked.some((p) => p.id === item.id)) picked.push(item);
        }

        const slides: WidgetSlideItem[] = picked.map((a) => {
          const isAdv = Boolean(a.dueDate || a.requiredAction || a.vendorProject);
          const categoryLabel = isAdv
            ? a.sourceName?.toUpperCase().includes('CISA')
              ? 'CISA KEV'
              : 'VENDOR-PSIRT'
            : a.category.replace('_', '-');
          return {
            kind: isAdv ? 'ADVISORY' : 'BRIEF',
            severity: a.severity,
            category: categoryLabel,
            sourceName: a.sourceName || 'SecuBuzz',
            title: a.headline,
            summary: a.summary || '',
            publishedAt: a.publishedAt || new Date().toISOString(),
            deepLink: `secubuzz://article/${encodeURIComponent(a.id)}`,
          };
        });

        updateSecuBuzzWidget({
          slides,
          activeIndex: 0,
        });
      }
      setState({
        status: 'ready',
        articles,
        fromCache: repository.lastResultFromCache(),
      });
      return articles;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Could not load stories.';
      setState({ status: 'error', message });
      return null;
    }
  }, []);

  return { state, load };
}
