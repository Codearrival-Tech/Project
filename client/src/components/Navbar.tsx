import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, Sun, Moon } from 'lucide-react';

type NavRoute = 'Home' | 'Services' | 'Gallery' | 'Pricing' | 'Reviews' | 'About' | 'FAQ' | 'Contact';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [activeRoute, setActiveRoute] = useState<NavRoute>('Home');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' ||
        (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  const navLinks: NavRoute[] = ['Home', 'Services', 'Gallery', 'Pricing', 'Reviews', 'About', 'FAQ', 'Contact'];

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          if (id) {
            const matchedRoute = navLinks.find((link) => link.toLowerCase() === id.toLowerCase());
            if (matchedRoute) {
              setActiveRoute(matchedRoute);
            }
          }
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);
    navLinks.forEach((link) => {
      const element = document.getElementById(link.toLowerCase());
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const handleNavLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, route: NavRoute) => {
    e.preventDefault();
    setActiveRoute(route);
    setIsOpen(false);

    const targetElement = document.getElementById(route.toLowerCase());
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-[color:var(--border)] bg-[color:var(--bg)]/95 backdrop-blur supports-[backdrop-filter]:bg-[color:var(--bg)]/80">
      <div className="absolute top-0 left-0 z-50 h-[4px] w-full bg-[color:var(--border)]">
        <div className="h-full bg-[color:var(--primary)] transition-all duration-75 ease-out" style={{ width: `${scrollProgress}%` }} />
      </div>

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[color:var(--primary)] text-[color:var(--white)] shadow-[color:var(--shadow-color)]">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1V5a2 2 0 00-2-2H6a2 2 0 00-2 2v2m16 2v10a2 2 0 01-2 2H6a2 2 0 01-2-2V9m16 0h-2M4 7l2 1M4 7v2m0 0h2m12 2a3 3 0 11-6 0M4 11h2" />
            </svg>
          </div>
          <span className="text-xl font-extrabold tracking-tight text-[color:var(--text)]">SGD Pet Park</span>
        </div>

        <div className="hidden h-full items-center gap-7 lg:flex xl:gap-9">
          {navLinks.map((link) => {
            const isActive = activeRoute === link;
            return (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={(e) => handleNavLinkClick(e, link)}
                className={`relative flex h-full items-center text-[15px] font-bold transition-colors duration-150 ${
                  isActive ? 'text-[color:var(--primary)]' : 'text-[color:var(--text-light)] hover:text-[color:var(--text)]'
                }`}
              >
                {link}
                {isActive && <span className="absolute bottom-0 left-0 h-[3px] w-full rounded-t-full bg-[color:var(--primary)]" />}
              </a>
            );
          })}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] p-3 text-[color:var(--text-light)] transition-colors"
            aria-label="Toggle Theme"
          >
            {isDarkMode ? <Sun className="h-4 w-4 text-[color:var(--warning)]" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="tel:+911234567890"
            className="rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] p-3 text-[color:var(--text-light)] transition-colors"
            aria-label="Call Hotline"
          >
            <Phone className="h-4 w-4 fill-none" />
          </a>

          <button className="theme-button px-6 py-3 text-[15px] font-extrabold">
            Book Appointment
          </button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button onClick={() => setIsDarkMode(!isDarkMode)} className="rounded-xl bg-[color:var(--surface)] p-2.5 text-[color:var(--text-light)]">
            {isDarkMode ? <Sun className="h-4 w-4 text-[color:var(--warning)]" /> : <Moon className="h-4 w-4" />}
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="rounded-xl bg-[color:var(--surface)] p-2.5 text-[color:var(--text-light)]">
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="space-y-1.5 border-t border-[color:var(--border)] bg-[color:var(--bg)] px-4 pb-5 pt-2 lg:hidden">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className={`block rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
                activeRoute === link ? 'bg-[color:var(--section)] text-[color:var(--primary)]' : 'text-[color:var(--text-light)] hover:bg-[color:var(--surface)]'
              }`}
              onClick={(e) => handleNavLinkClick(e, link)}
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};