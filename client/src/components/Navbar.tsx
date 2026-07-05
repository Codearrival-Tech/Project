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

  // 1. DYNAMIC SESSION TRACKER: Automatically highlights sections on scroll
  useEffect(() => {
    const observerOptions = {
      root: null, // Viewport
      rootMargin: '-50% 0px -50% 0px', // Triggers when the section passes through the center of the viewport
      threshold: 0,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Find the nav route name that matches the section element's ID attribute
          const id = entry.target.getAttribute('id');
          if (id) {
            const matchedRoute = navLinks.find(
              (link) => link.toLowerCase() === id.toLowerCase()
            );
            if (matchedRoute) {
              setActiveRoute(matchedRoute);
            }
          }
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    // Target all your structural section containers
    navLinks.forEach((link) => {
      const element = document.getElementById(link.toLowerCase());
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // 2. LIVE SCROLL PROGRESS LINE TRACKER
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

  // 3. DARK MODE ENGINE SYNCHRONIZER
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

  // Smooth scroll handler for clicks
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
    <nav className="w-full bg-[#fffcf7] dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 sticky top-0 z-50 transition-colors duration-200">
      
      {/* Live Active Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-[4px] bg-gray-200/50 dark:bg-gray-800 z-50">
        <div 
          className="h-full bg-[#f3a061] transition-all duration-75 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand Layout */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="bg-[#f3a061] p-2.5 rounded-xl flex items-center justify-center text-white shadow-sm">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1V5a2 2 0 00-2-2H6a2 2 0 00-2 2v2m16 2v10a2 2 0 01-2 2H6a2 2 0 01-2-2V9m16 0h-2M4 7l2 1M4 7v2m0 0h2m12 2a3 3 0 11-6 0M4 11h2" />
              </svg>
            </div>
            <span className="font-extrabold text-gray-900 dark:text-gray-100 text-xl tracking-tight">
              SGD Pet Park
            </span>
          </div>

          {/* Desktop Navigation Link Tabs Group */}
          <div className="hidden lg:flex items-center h-full gap-7 xl:gap-9">
            {navLinks.map((link) => {
              const isActive = activeRoute === link;
              return (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  onClick={(e) => handleNavLinkClick(e, link)}
                  className={`text-[15px] font-bold h-full flex items-center relative transition-colors duration-150 ${
                    isActive 
                      ? 'text-[#f3a061]' 
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  {link}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[3px] bg-[#f3a061] rounded-t-full animate-in fade-in duration-200" />
                  )}
                </a>
              );
            })}
          </div>

          {/* Right Action Utility Cluster Layout */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-3 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full border border-gray-200/60 dark:border-gray-700 text-gray-600 dark:text-gray-400 transition-colors"
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            <a 
              href="tel:+911234567890" 
              className="p-3 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full border border-gray-200/60 dark:border-gray-700 text-gray-600 dark:text-gray-400 transition-colors"
              aria-label="Call Hotline"
            >
              <Phone className="w-4 h-4 fill-none" />
            </a>

            <button className="bg-[#f3a061] hover:bg-[#e28f52] text-white font-extrabold py-3 px-6 rounded-full transition-all tracking-wide text-[15px]">
              Book Appointment
            </button>
          </div>

          {/* Mobile Menu Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2.5 bg-gray-50 dark:bg-gray-800 rounded-xl text-gray-600 dark:text-gray-400"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 bg-gray-50 dark:bg-gray-800 rounded-xl text-gray-600 dark:text-gray-400"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden px-4 pt-2 pb-5 bg-[#fffcf7] dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 space-y-1.5 animate-in slide-in-from-top-1 duration-150">
          {navLinks.map((link) => (
            <a 
              key={link}
              href={`#${link.toLowerCase()}`}
              className={`block px-4 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                activeRoute === link 
                  ? 'bg-orange-50/50 dark:bg-orange-950/20 text-[#f3a061]' 
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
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