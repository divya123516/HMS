import React, { useState, useEffect } from 'react';
interface NavItem { label: string; href: string; hasDropdown?: boolean;}
export default function Navbar() {
  const [isDark, setIsDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
 useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
    useEffect(() => {
    const onResize = () => {
      const compact = window.innerWidth < 1024;
      setIsCompact(compact);
      if (!compact) setIsMenuOpen(false);
    };
    window.addEventListener('resize', onResize, { passive: true });
    onResize();
    return () => window.removeEventListener('resize', onResize);
  }, []);
useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isMenuOpen]);
const handleThemeToggle = () => {
    const next = !isDark;
    setIsDark(next);
    if (next) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  };
  const navLinks: NavItem[] = [ { label: 'Home', href: '#' }, { label: 'Doctors', href: '#', hasDropdown: true }, { label: 'Created By', href: '#', hasDropdown: true }, { label: 'Branch', href: '#' }, { label: 'Contact', href: '#', hasDropdown: true }, ];
const ChevronDown = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3 h-3 text-gray-400 mt-0.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
    </svg>
  );
  const overlayClass = isMenuOpen
    ? 'fixed inset-0 z-40 opacity-100 pointer-events-auto backdrop-blur-sm bg-black/20 transition-all duration-300'
    : 'fixed inset-0 z-40 opacity-0 pointer-events-none backdrop-blur-sm bg-black/20 transition-all duration-300';
  const navClass = `w-[92vw] lg:w-[82vw] max-w-[1200px] h-16 px-4 sm:px-7 flex items-center rounded-[20px] justify-between border border-black/[0.08] dark:border-white/[0.08] sticky top-4 mx-auto transition-all duration-300 z-50 relative ${scrolled ? 'shadow-md' : 'shadow-sm'}`;
  const mobileMenuClass = isMenuOpen
    ? 'absolute left-0 right-0 top-[calc(100%+0.5rem)] z-50 rounded-[20px] border border-black/10 dark:border-white/10 bg-white/[0.97] dark:bg-zinc-900/[0.97] p-2.5 shadow-2xl backdrop-blur-xl transition-all duration-300 opacity-100 scale-y-100 translate-y-0 pointer-events-auto'
    : 'absolute left-0 right-0 top-[calc(100%+0.5rem)] z-50 rounded-[20px] border border-black/10 dark:border-white/10 bg-white/[0.97] dark:bg-zinc-900/[0.97] p-2.5 shadow-2xl backdrop-blur-xl transition-all duration-300 opacity-0 scale-y-90 -translate-y-2 pointer-events-none';
 return (
    <>
      <div onClick={() => setIsMenuOpen(false)} className={overlayClass} />
    <nav
        style={{ backgroundColor: isDark ? 'rgba(50,48,48,0.72)' : 'rgba(255,255,255,0.72)', backdropFilter: scrolled ? 'blur(16px)' : 'none', WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none', }}
        className={navClass} >
        <div style={{ color: isDark ? '#f1f1f1' : '#1a1a1a' }} className="flex items-center gap-2 font-bold text-base sm:text-[17px] tracking-tight cursor-pointer whitespace-nowrap" >
          Nex<span className="text-emerald-600">HMS</span>
          <span className="hidden xs:inline"> Medical</span>
        </div>
        {!isCompact && (
          <div className="flex items-center gap-6 xl:gap-7">
            {navLinks.map((link, i) => (
              <a key={i} href={link.href} style={{ color: isDark ? '#f1f1f1' : '#1a1a1a' }} className="flex items-center gap-1 text-[13.5px] font-medium opacity-80 hover:opacity-100 transition-opacity" >
                {link.label} {link.hasDropdown && <ChevronDown />}
              </a>
            ))}
          </div>
        )}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <button onClick={handleThemeToggle} style={{ color: isDark ? '#f1f1f1' : '#1a1a1a' }} className="flex items-center gap-1.5 text-xs font-semibold transition-colors py-2 px-2.5 sm:px-3 rounded-full hover:bg-black/5 dark:hover:bg-white/10" >
            {isDark ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-amber-500">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m0 13.5V21M4.22 4.22l1.591 1.591M16.24 16.24l1.591 1.591M3 12h2.25m13.5 0H21M4.22 19.78l1.591-1.591M16.24 7.76l1.591-1.591M12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
              </svg>
            )}
            <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
          </button>
          <button className="hidden md:block bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm px-4 lg:px-5 py-2.5 rounded-full shadow-sm transition-all active:scale-95 whitespace-nowrap"> Book Appointment </button>
          {isCompact && (
            <button type="button" onClick={() => setIsMenuOpen((o) => !o)} aria-expanded={isMenuOpen} aria-label={isMenuOpen ? 'Close menu' : 'Open menu'} className="inline-flex h-9.5 w-9.5 sm:h-10.5 sm:w-10.5 items-center justify-center rounded-full border border-black/10 dark:border-white/10 bg-white/85 dark:bg-zinc-900/85 text-gray-700 dark:text-gray-200 transition-all duration-200 hover:bg-gray-100 dark:hover:bg-zinc-800"
            >
              <svg
                className={`h-5 w-5 sm:h-5.5 sm:w-5.5 transition-transform duration-300 ${isMenuOpen ? 'rotate-90' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2}
              >
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          )}
        </div>

        {/* Mobile dropdown menu */}
        {isCompact && (
          <div
            className={mobileMenuClass}
            style={{ transformOrigin: 'top center' }}
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <a
                  key={i}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  style={{ color: isDark ? '#f1f1f1' : '#1a1a1a' }}
                  className="rounded-2xl px-4 py-3 text-sm font-medium transition-colors hover:bg-emerald-50 hover:text-emerald-700 dark:hover:bg-zinc-800 dark:hover:text-emerald-300"
                >
                  {link.label}
                </a>
              ))}
              {/* Fallback button inside mobile menu for smaller viewports */}
              <div className="p-2 pt-3 border-t border-black/5 dark:border-white/5 mt-1 md:hidden">
                <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm py-3 rounded-xl shadow-sm transition-all active:scale-95">
                  Book Appointment
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}