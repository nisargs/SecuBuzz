export type AppEventName =
  | 'app_open'
  | 'tab_news'
  | 'tab_advisories'
  | 'tab_bookmarks'
  | 'tab_settings'
  | 'my_stack_saved'
  | 'share_click'
  | 'bookmark_add'
  | 'copy_click'
  | 'search_used';

const APP_EVENT_URL = 'https://secubuzz-push.secubuzz.workers.dev/api/analytics/app-event';

/**
 * Sends a strictly anonymous, stateless feature-usage count.
 * Zero PII, zero device/push tokens, zero IP logging.
 */
export function trackAppEvent(event: AppEventName): void {
  fetch(APP_EVENT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ event }),
  }).catch(() => {});
}
