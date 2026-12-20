import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MenuIcon, XIcon } from 'lucide-react';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import { mainNav } from '../data/site';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const [showToolkitHighlight, setShowToolkitHighlight] = useState(() => {
    try {
      if (Date.now() >= Date.parse('2027-01-02T05:00:00Z') || location.pathname === '/toolkit') {
        return false;
      }
      if (!sessionStorage.getItem('secubuzz_toolkit_hl_done')) {
        sessionStorage.setItem('secubuzz_toolkit_hl_done', '1');
        return true;
      }
      return false;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!showToolkitHighlight) return;
    const timer = setTimeout(() => setShowToolkitHighlight(false), 15000);
    return () => clearTimeout(timer);
  }, [showToolkitHighlight]);

  useEffect(() => {
    setOpen(false);
    if (location.pathname === '/toolkit') {
      setShowToolkitHighlight(false);
    }
  }, [location.pathname]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `whitespace-nowrap text-sm transition-colors duration-150 ease-out ${
      isActive ? 'text-accent font-medium' : 'text-muted hover:text-accent'
    }`;


  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-site items-center justify-between px-5 md:px-8">
        <div className="flex items-center gap-10">
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
            {mainNav.map((item) => {
              const highlight = item.to === '/toolkit' && showToolkitHighlight;
              return (
                <NavLink key={item.to} to={item.to} className={linkClass}>
                  {highlight ? (
                    <span className="relative inline-flex items-center rounded-full p-[1px] overflow-hidden">
                      <span
                        aria-hidden="true"
                        className="absolute inset-[-100%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0_240deg,#38bdf8_300deg,#3b82f6_340deg,transparent_360deg)]"
                      />
                      <span className="relative rounded-full bg-bg px-3 py-1 text-ink">
                        {item.label}
                      </span>
                    </span>
                  ) : (
                    item.label
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            to="/download"
            className="hidden h-9 items-center whitespace-nowrap rounded-md bg-accent px-4 text-sm font-semibold text-accent-ink transition-colors duration-150 ease-out hover:bg-accent/90 sm:inline-flex">
            Download App
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-9 w-9 place-items-center rounded-md text-muted hover:text-accent md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}>
            
            {open ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open &&
        <motion.nav
          id="mobile-nav"
          aria-label="Mobile"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="border-t border-line bg-bg px-5 pb-6 pt-2 md:hidden">
          
            {[...mainNav, { label: 'Download App', to: '/download' }].map((item) =>
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `block border-b border-line py-3.5 text-base transition-colors duration-150 ease-out ${
                isActive ? 'text-accent font-medium' : 'text-ink hover:text-accent'
              }`
            }>
            
                {item.label}
              </NavLink>
          )}
          </motion.nav>
        }
      </AnimatePresence>
    </header>);

}