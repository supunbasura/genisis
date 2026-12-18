"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const isScrolling = useRef(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
      // Force scroll to top on page load
      setTimeout(() => {
        window.scrollTo(0, 0);
        // Optionally clear the hash so the URL looks clean
        if (window.location.hash) {
          window.history.replaceState(null, "", window.location.pathname);
        }
      }, 0);
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      if (pathname === "/destinations") {
        setActiveSection("destinations");
      } else {
        setActiveSection("");
      }
      return;
    }

    const sections = ['home', 'about-us', 'our-services', 'contact-us'];
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      if (isScrolling.current) return;
      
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

    const handleScrollActive = () => {
      if (isScrolling.current) return;
      if (window.scrollY < 100) {
        setActiveSection('home');
      }
    };
    window.addEventListener('scroll', handleScrollActive);
    handleScrollActive();

    return () => {
      sections.forEach((id) => {
        const element = document.getElementById(id);
        if (element) observer.unobserve(element);
      });
      window.removeEventListener('scroll', handleScrollActive);
    };
  }, [pathname]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    if (pathname === "/") {
      e.preventDefault();
      
      isScrolling.current = true;
      
      if (hash === "") {
        setActiveSection("home");
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: "smooth" });
          window.history.pushState(null, "", "/");
          setTimeout(() => { isScrolling.current = false; }, 1000);
        }, 50);
        return;
      }
      
      setActiveSection(hash);
      const element = document.getElementById(hash);
      if (element) {
        // Small delay ensures mobile menu closing doesn't interrupt the smooth scroll
        setTimeout(() => {
          const y = element.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top: y, behavior: "smooth" });
          window.history.pushState(null, "", `/#${hash}`);
          setTimeout(() => { isScrolling.current = false; }, 1000);
        }, 50);
      } else {
        isScrolling.current = false;
      }
    }
  };

  const handleDestinationsClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/destinations") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      setIsMobileMenuOpen(false);
    } else {
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${isScrolled || isMobileMenuOpen ? 'bg-white/90 backdrop-blur-md border-outline-variant/30 shadow-sm' : 'bg-white/70 backdrop-blur-md shadow-none border-transparent'}`}>
      <div className="py-2 flex items-center justify-between gap-8 max-w-[1280px] mx-auto px-grid-margin transition-all duration-300">
        <div className="flex items-center gap-3">
          <Link href="/" onClick={(e) => { handleNavClick(e, ''); setIsMobileMenuOpen(false); }} className="flex items-center gap-3">
            <Image 
              src="/images/genesis_logo.png" 
              alt="Genesis Travels and Tours Logo" 
              width={300}
              height={100}
              priority
              className={`w-auto object-contain transition-all duration-300 ${isScrolled ? 'h-12 md:h-14' : 'h-16 md:h-20'}`} 
            />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-8 nav-link-animate text-on-surface-variant font-label-bold">
          <Link href="/" onClick={(e) => handleNavClick(e, '')} aria-current={activeSection === 'home' ? 'page' : undefined} className={`hover:text-primary transition-colors cursor-pointer ${activeSection === 'home' ? 'text-primary' : ''}`}>
            Home
          </Link>
          <Link href="/#about-us" onClick={(e) => handleNavClick(e, 'about-us')} aria-current={activeSection === 'about-us' ? 'page' : undefined} className={`hover:text-primary transition-colors cursor-pointer ${activeSection === 'about-us' ? 'text-primary' : ''}`}>
            About Us
          </Link>
          <Link href="/destinations" onClick={handleDestinationsClick} aria-current={activeSection === 'destinations' ? 'page' : undefined} className={`hover:text-primary transition-colors cursor-pointer ${activeSection === 'destinations' ? 'text-primary' : ''}`}>
            Destinations
          </Link>
          <Link href="/#our-services" onClick={(e) => handleNavClick(e, 'our-services')} aria-current={activeSection === 'our-services' ? 'page' : undefined} className={`hover:text-primary transition-colors cursor-pointer ${activeSection === 'our-services' ? 'text-primary' : ''}`}>
            Our Services
          </Link>
          <Link href="/#contact-us" onClick={(e) => handleNavClick(e, 'contact-us')} aria-current={activeSection === 'contact-us' ? 'page' : undefined} className={`hover:text-primary transition-colors cursor-pointer ${activeSection === 'contact-us' ? 'text-primary' : ''}`}>
            Contact Us
          </Link>
        </nav>

        {/* Mobile Hamburger Button */}
        <button 
          className="xl:hidden flex flex-col justify-center items-center w-10 h-10 space-y-1.5 focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Navigation Menu"
        >
          <span className={`block w-6 h-0.5 bg-on-surface transition-transform duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-on-surface transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
          <span className={`block w-6 h-0.5 bg-on-surface transition-transform duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="xl:hidden overflow-hidden bg-white/95 backdrop-blur-md"
          >
            <nav className="flex flex-col py-6 px-grid-margin gap-6 text-on-surface font-headline-sm nav-link-animate">
              <Link href="/" onClick={(e) => { handleNavClick(e, ''); setIsMobileMenuOpen(false); }} aria-current={activeSection === 'home' ? 'page' : undefined} className={`hover:text-primary transition-colors w-fit ${activeSection === 'home' ? 'text-primary' : ''}`}>
                Home
              </Link>
              <Link href="/#about-us" onClick={(e) => { handleNavClick(e, 'about-us'); setIsMobileMenuOpen(false); }} aria-current={activeSection === 'about-us' ? 'page' : undefined} className={`hover:text-primary transition-colors w-fit ${activeSection === 'about-us' ? 'text-primary' : ''}`}>
                About Us
              </Link>
              <Link href="/destinations" onClick={handleDestinationsClick} aria-current={activeSection === 'destinations' ? 'page' : undefined} className={`hover:text-primary transition-colors w-fit ${activeSection === 'destinations' ? 'text-primary' : ''}`}>
                Destinations
              </Link>
              <Link href="/#our-services" onClick={(e) => { handleNavClick(e, 'our-services'); setIsMobileMenuOpen(false); }} aria-current={activeSection === 'our-services' ? 'page' : undefined} className={`hover:text-primary transition-colors w-fit ${activeSection === 'our-services' ? 'text-primary' : ''}`}>
                Our Services
              </Link>
              <Link href="/#contact-us" onClick={(e) => { handleNavClick(e, 'contact-us'); setIsMobileMenuOpen(false); }} aria-current={activeSection === 'contact-us' ? 'page' : undefined} className={`hover:text-primary transition-colors w-fit ${activeSection === 'contact-us' ? 'text-primary' : ''}`}>
                Contact Us
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
