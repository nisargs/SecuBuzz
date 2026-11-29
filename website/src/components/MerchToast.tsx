import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ChevronLeft, ChevronRight, ShoppingBag, ChevronUp, ChevronDown } from 'lucide-react';

interface MerchItem {
  id: string;
  categoryLabel: string;
  image: string;
}

const MERCH_ITEMS: MerchItem[] = [
  {
    id: 'cyber-samurai',
    categoryLabel: 'Laptop Stickers',
    image: '/cybertreat/cyber-samurai.jpg',
  },
  {
    id: 'merry-breachmas',
    categoryLabel: 'Graphic Tees & Hoodies',
    image: '/cybertreat/merry-breachmas.png',
  },
  {
    id: 'coffee-bot',
    categoryLabel: 'Desk Mats & Mugs',
    image: '/cybertreat/coffee-bot.png',
  },
];

// Persistent state key: once collapsed, it stays collapsed forever across visits until manually expanded
const COLLAPSED_KEY = 'secubuzz_merch_toast_collapsed_v1';
const STORE_URL = 'https://www.redbubble.com/people/cybertreat/explore?asc=u&sortOrder=recent';

const wasPreviouslyCollapsed = (): boolean => {
  try {
    return localStorage.getItem(COLLAPSED_KEY) === '1';
  } catch {
    return false;
  }
};

export function MerchToast() {
  const [isPreviouslyCollapsed, setIsPreviouslyCollapsed] = useState(wasPreviouslyCollapsed);
  const [isExpanded, setIsExpanded] = useState(!isPreviouslyCollapsed);
  // If user previously closed it, show the collapsed pill immediately on page load!
  // If user hasn't closed it yet, stay hidden until user scrolls for some time.
  const [visible, setVisible] = useState(isPreviouslyCollapsed);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Trigger open when user scrolls past 220px (unless already collapsed)
  useEffect(() => {
    if (isPreviouslyCollapsed) {
      setVisible(true);
      return;
    }

    let triggered = false;
    const handleScroll = () => {
      if (triggered) return;
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      // Trigger open when user scrolls past 220px (browsing through content)
      if (scrollY > 220) {
        triggered = true;
        setVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [isPreviouslyCollapsed]);

  // Auto-rotation every 3.8 seconds unless hovered or collapsed
  useEffect(() => {
    if (!visible || !isExpanded || isPaused) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % MERCH_ITEMS.length);
    }, 3800);

    return () => clearInterval(timer);
  }, [visible, isExpanded, isPaused]);

  // Collapse card and persist so it stays closed as a pill on subsequent visits
  const handleCollapse = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    try {
      localStorage.setItem(COLLAPSED_KEY, '1');
    } catch {
      // Ignore
    }
    setIsPreviouslyCollapsed(true);
    setIsExpanded(false);
  };

  // Expand card
  const handleExpand = () => {
    setIsExpanded(true);
  };

  // Telemetry click tracking helper
  const trackMerchClick = (source: string) => {
    try {
      console.log(`🛒 [CyberTreat Telemetry] Click recorded: source=${source}`);
      const raw = localStorage.getItem('secubuzz_merch_clicks_log');
      const existing = raw ? JSON.parse(raw) : [];
      existing.push({ source, timestamp: new Date().toISOString() });
      localStorage.setItem('secubuzz_merch_clicks_log', JSON.stringify(existing.slice(-50)));
    } catch {
      // Ignore storage errors
    }

    // Edge beacon (fire-and-forget, zero blocking)
    try {
      const payload = JSON.stringify({ source, timestamp: Date.now() });
      if (typeof navigator !== 'undefined' && navigator.sendBeacon) {
        navigator.sendBeacon('/api/telemetry/merch-click', payload);
      } else {
        fetch('/api/telemetry/merch-click', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: payload,
          keepalive: true,
        }).catch(() => {});
      }
    } catch {
      // Ignore
    }
  };

  const nextSlide = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % MERCH_ITEMS.length);
  };

  const prevSlide = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + MERCH_ITEMS.length) % MERCH_ITEMS.length);
  };

  if (!visible) return null;

  const total = MERCH_ITEMS.length;
  const leftIndex = (activeIndex - 1 + total) % total;
  const centerIndex = activeIndex;
  const rightIndex = (activeIndex + 1) % total;

  const currentItem = MERCH_ITEMS[centerIndex];

  return (
    <div className="pointer-events-auto hidden md:flex flex-col items-start">
      <AnimatePresence mode="wait" initial={false}>
        {isExpanded ? (
          /* EXPANDED 3D DECK VIEW */
          <motion.div
            key="merch-expanded-card"
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative w-[285px] rounded-2xl border border-line bg-surface/95 p-3.5 shadow-2xl backdrop-blur-md"
          >
            {/* Collapse toggle button */}
            <button
              type="button"
              onClick={handleCollapse}
              className="absolute top-2.5 right-2.5 rounded-md p-1 text-muted hover:bg-raised hover:text-ink transition-colors z-30 cursor-pointer"
              title="Collapse to pill"
              aria-label="Collapse to pill"
            >
              <ChevronDown className="h-4 w-4" />
            </button>

            {/* Clean Header */}
            <div className="pr-6 text-center">
              <span className="text-[10px] font-mono font-semibold text-ink uppercase tracking-wider block">
                Cyber<span className="text-accent">Treat</span>
              </span>
              <h3 className="text-xs font-bold text-ink leading-snug mt-0.5">
                Shop Cybersecurity Themed Designs
              </h3>
            </div>

            {/* Fanned 3D Cards Visual Deck */}
            <div className="relative mt-2.5 h-28 w-full flex items-center justify-center overflow-visible select-none">
              {/* Left Fan Card */}
              <motion.div
                key={`left-${MERCH_ITEMS[leftIndex].id}`}
                onClick={prevSlide}
                className="absolute w-20 h-20 rounded-xl border border-line bg-bg/95 p-1.5 shadow-md cursor-pointer overflow-hidden flex items-center justify-center transition-all duration-300"
                style={{
                  transform: 'translateX(-38px) rotate(-13deg) scale(0.85)',
                  zIndex: 10,
                  opacity: 0.55,
                }}
                whileHover={{ scale: 0.88, opacity: 0.8 }}
              >
                <img
                  src={MERCH_ITEMS[leftIndex].image}
                  alt={MERCH_ITEMS[leftIndex].categoryLabel}
                  className="w-full h-full object-contain filter drop-shadow select-none pointer-events-none"
                />
              </motion.div>

              {/* Right Fan Card */}
              <motion.div
                key={`right-${MERCH_ITEMS[rightIndex].id}`}
                onClick={nextSlide}
                className="absolute w-20 h-20 rounded-xl border border-line bg-bg/95 p-1.5 shadow-md cursor-pointer overflow-hidden flex items-center justify-center transition-all duration-300"
                style={{
                  transform: 'translateX(38px) rotate(13deg) scale(0.85)',
                  zIndex: 10,
                  opacity: 0.55,
                }}
                whileHover={{ scale: 0.88, opacity: 0.8 }}
              >
                <img
                  src={MERCH_ITEMS[rightIndex].image}
                  alt={MERCH_ITEMS[rightIndex].categoryLabel}
                  className="w-full h-full object-contain filter drop-shadow select-none pointer-events-none"
                />
              </motion.div>

              {/* Center Front Card */}
              <AnimatePresence mode="wait">
                <motion.a
                  key={`center-${currentItem.id}`}
                  href={STORE_URL}
                  target="_blank"
                  rel="noopener"
                  onClick={() => trackMerchClick('merch_toast_card')}
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.88 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="relative z-20 w-24 h-24 rounded-xl border-2 border-accent/40 bg-[#0B0F14] p-1.5 shadow-xl flex items-center justify-center cursor-pointer group hover:border-accent transition-colors overflow-hidden"
                  title="View on Redbubble"
                >
                  <img
                    src={currentItem.image}
                    alt={currentItem.categoryLabel}
                    className="w-full h-full object-contain filter drop-shadow select-none group-hover:scale-105 transition-transform duration-150"
                  />
                </motion.a>
              </AnimatePresence>

              {/* Navigation Arrows */}
              <button
                type="button"
                onClick={prevSlide}
                className="absolute left-1 z-30 rounded-full bg-surface/90 border border-line p-1 text-muted hover:text-ink hover:bg-raised transition-colors shadow-xs cursor-pointer"
                aria-label="Previous design"
              >
                <ChevronLeft className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                className="absolute right-1 z-30 rounded-full bg-surface/90 border border-line p-1 text-muted hover:text-ink hover:bg-raised transition-colors shadow-xs cursor-pointer"
                aria-label="Next design"
              >
                <ChevronRight className="h-3 w-3" />
              </button>
            </div>

            {/* Dots Indicator */}
            <div className="mt-2.5 flex items-center justify-center gap-1.5">
              {MERCH_ITEMS.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === centerIndex ? 'w-3.5 bg-accent' : 'w-1.5 bg-muted/40 hover:bg-muted'
                  }`}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Category Label */}
            <div className="mt-1 text-center">
              <span className="text-xs font-mono font-bold text-accent tracking-wide uppercase block">
                {currentItem.categoryLabel}
              </span>
            </div>

            {/* Action Button - Direct Tab Navigation with Background Telemetry */}
            <div className="mt-2.5">
              <a
                href={STORE_URL}
                target="_blank"
                rel="noopener"
                onClick={() => trackMerchClick('merch_toast_btn')}
                className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-accent px-3 py-2 text-xs font-bold text-accent-ink hover:bg-accent-hover transition-colors shadow-xs group cursor-pointer"
              >
                <span>Explore Collection</span>
                <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </motion.div>
        ) : (
          /* COLLAPSED MATCHING PILL VIEW */
          <motion.div
            key="merch-pill"
            initial={{ opacity: 0, scale: 0.94, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 10 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="group flex items-center rounded-full border border-line bg-surface/90 py-1.5 px-3.5 text-xs font-medium text-ink shadow-lg backdrop-blur-md transition-all duration-150 ease-out hover:border-accent hover:bg-raised hover:text-accent cursor-pointer"
            onClick={handleExpand}
          >
            <button
              type="button"
              className="flex items-center gap-2 text-xs font-medium cursor-pointer"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-accent" />
              <span>Shop Cyber<span className="text-accent">Treat</span> <span className="text-muted text-[11px] font-normal">Designs</span></span>
              <ChevronUp className="h-3 w-3 text-muted group-hover:text-accent transition-transform duration-150" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
