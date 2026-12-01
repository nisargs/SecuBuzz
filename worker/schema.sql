-- Database schema for SecuBuzz Push Notification Service (Cloudflare D1)

CREATE TABLE IF NOT EXISTS push_tokens (
  token TEXT PRIMARY KEY,
  platform TEXT NOT NULL,
  app_version TEXT,
  created_at TEXT NOT NULL,
  last_seen_at TEXT NOT NULL,
  is_active INTEGER DEFAULT 1,
  news_briefs INTEGER DEFAULT 1,
  threat_advisories INTEGER DEFAULT 1,
  severity_threshold TEXT DEFAULT 'HIGH_CRITICAL',
  selected_vendors TEXT DEFAULT '[]',
  watched_cves TEXT DEFAULT '[]'
);

CREATE INDEX IF NOT EXISTS idx_push_tokens_active ON push_tokens(is_active);

-- Tracking of sent notifications to guarantee idempotent article broadcasts
CREATE TABLE IF NOT EXISTS sent_notifications (
  article_id TEXT NOT NULL PRIMARY KEY,
  headline TEXT,
  sent_at TEXT NOT NULL,
  recipient_count INTEGER DEFAULT 0
);

-- Tracking of Google Play App install clicks & referrals
CREATE TABLE IF NOT EXISTS install_clicks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  visitor_id TEXT,
  source TEXT NOT NULL,
  is_repeat INTEGER DEFAULT 0,
  country TEXT,
  referer TEXT,
  user_agent TEXT,
  clicked_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_install_clicks_date ON install_clicks(clicked_at);
CREATE INDEX IF NOT EXISTS idx_install_clicks_visitor ON install_clicks(visitor_id);

-- Tracking of Ko-fi support link clicks & referrals
CREATE TABLE IF NOT EXISTS support_clicks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  visitor_id TEXT,
  source TEXT NOT NULL,
  is_repeat INTEGER DEFAULT 0,
  country TEXT,
  referer TEXT,
  user_agent TEXT,
  clicked_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_support_clicks_date ON support_clicks(clicked_at);
CREATE INDEX IF NOT EXISTS idx_support_clicks_visitor ON support_clicks(visitor_id);

-- Tracking of founder / LinkedIn profile clicks & referrals
CREATE TABLE IF NOT EXISTS founder_clicks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  visitor_id TEXT,
  source TEXT NOT NULL,
  is_repeat INTEGER DEFAULT 0,
  country TEXT,
  referer TEXT,
  user_agent TEXT,
  clicked_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_founder_clicks_date ON founder_clicks(clicked_at);
CREATE INDEX IF NOT EXISTS idx_founder_clicks_visitor ON founder_clicks(visitor_id);

-- Tracking of notification taps and click-through rates (anonymous, 0 PII)
CREATE TABLE IF NOT EXISTS notification_opens (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  article_id TEXT NOT NULL,
  category TEXT,
  severity TEXT,
  app_version TEXT,
  platform TEXT,
  opened_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_notification_opens_date ON notification_opens(opened_at);
CREATE INDEX IF NOT EXISTS idx_notification_opens_article ON notification_opens(article_id);


-- Permanent Threat Intelligence Archive (Guarantees zero-404 and historical search)
CREATE TABLE IF NOT EXISTS articles (
  slug TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  category TEXT,
  severity TEXT,
  source TEXT,
  source_url TEXT,
  published_at TEXT,
  cves_json TEXT,
  additional_sources_json TEXT,
  aliases_json TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_articles_published_at ON articles(published_at);
CREATE INDEX IF NOT EXISTS idx_articles_category ON articles(category);
CREATE INDEX IF NOT EXISTS idx_articles_severity ON articles(severity);

-- Tracking of outbound vendor status dashboard clicks
CREATE TABLE IF NOT EXISTS vendor_status_clicks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  vendor TEXT NOT NULL,
  status TEXT,
  target_url TEXT,
  country TEXT,
  referer TEXT,
  user_agent TEXT,
  clicked_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_vendor_status_clicks_date ON vendor_status_clicks(clicked_at);

-- Tracking of interactive modal opens on website
CREATE TABLE IF NOT EXISTS modal_opens (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  modal_name TEXT NOT NULL,
  source TEXT,
  country TEXT,
  referer TEXT,
  user_agent TEXT,
  opened_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_modal_opens_date ON modal_opens(opened_at);

-- Tracking of CyberTreat merchandise clicks
CREATE TABLE IF NOT EXISTS merch_clicks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  visitor_id TEXT,
  source TEXT NOT NULL,
  is_repeat INTEGER DEFAULT 0,
  country TEXT,
  referer TEXT,
  user_agent TEXT,
  clicked_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_merch_clicks_date ON merch_clicks(clicked_at);
CREATE INDEX IF NOT EXISTS idx_merch_clicks_source ON merch_clicks(source);

-- Tracking of Weekly Digest views and Markdown exports (0 PII)
CREATE TABLE IF NOT EXISTS digest_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  event_type TEXT NOT NULL,
  week_id TEXT,
  source TEXT,
  country TEXT,
  referer TEXT,
  user_agent TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_digest_events_date ON digest_events(created_at);
CREATE INDEX IF NOT EXISTS idx_digest_events_type ON digest_events(event_type);

-- Indexed CVE-to-Article mapping (eliminates full table scans on /api/news/search?q=CVE-...)
CREATE TABLE IF NOT EXISTS article_cves (
  cve TEXT NOT NULL,
  slug TEXT NOT NULL,
  PRIMARY KEY (cve, slug)
);
