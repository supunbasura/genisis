"use client";

import { useState, useEffect } from "react";

export function DestinationsNav() {
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const sections = ['culture', 'wildlife', 'beaches', 'adventure'];
    const observerOptions = {
      root: null,
      // Create a detection zone roughly where the section headers land when scrolling
      rootMargin: '-140px 0px -60% 0px',
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => {
      sections.forEach((id) => {
        const element = document.getElementById(id);
        if (element) observer.unobserve(element);
      });
    };
  }, []);

  const getLinkClasses = (id: string) => {
    const isActive = activeSection === id;
    return `font-label-bold text-label-bold transition-all cursor-pointer border-b-2 px-2 py-1 ${
      isActive 
        ? "text-primary border-primary" 
        : "text-on-surface-variant border-transparent hover:text-primary"
    }`;
  };

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      // Offset for main header (approx 80px) + this sticky nav (approx 60px)
      const offset = 140;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
         top: offsetPosition,
         behavior: "smooth"
      });
      
      window.history.pushState(null, "", `#${id}`);
    }
  };

  return (
    <div className="sticky top-16 z-40 w-full bg-surface/90 backdrop-blur-md border-b border-surface-variant/50 shadow-sm transition-all duration-300 hidden md:block">
      <div className="max-w-[1280px] mx-auto px-grid-margin py-4">
        <nav className="flex items-center justify-center gap-8">
          <a href="#culture" onClick={(e) => handleScroll(e, 'culture')} className={getLinkClasses('culture')}>
            Culture & Heritage
          </a>
          <a href="#wildlife" onClick={(e) => handleScroll(e, 'wildlife')} className={getLinkClasses('wildlife')}>
            Wildlife & Nature
          </a>
          <a href="#beaches" onClick={(e) => handleScroll(e, 'beaches')} className={getLinkClasses('beaches')}>
            Beaches & Coasts
          </a>
          <a href="#adventure" onClick={(e) => handleScroll(e, 'adventure')} className={getLinkClasses('adventure')}>
            Adventure
          </a>
        </nav>
      </div>
    </div>
  );
}
