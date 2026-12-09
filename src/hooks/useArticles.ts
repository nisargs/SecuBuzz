import { useCallback, useState } from 'react';

import { getArticleRepository } from '../data/getArticleRepository';
import type { Article } from '../models/article';
import { updateSecuBuzzWidget } from '../widgets/SecuBuzzRadarWidget';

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
        const criticalCount = articles.filter((a) => a.severity === 'CRITICAL').length;
        const topBrief = articles.find((a) => a.severity === 'CRITICAL') || articles[0];
        updateSecuBuzzWidget({
          criticalCount,
          kevCount: 0,
          topBriefTitle: topBrief.headline,
          topBriefSeverity: topBrief.severity,
          topBriefSource: topBrief.sourceName || 'SecuBuzz',
          topKevCve: topBrief.cves?.[0] || '',
          topKevProduct: '',
          updatedAt: new Date().toISOString(),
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
