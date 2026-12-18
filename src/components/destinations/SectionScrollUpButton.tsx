"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function SectionScrollUpButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling down a bit (past the hero)
      setIsVisible(window.scrollY > 400);
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    // Initial check
    handleScroll();
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToPreviousSection = () => {
    // Array of section IDs in the order they appear on the page
    const sectionIds = ['culture', 'wildlife', 'beaches', 'adventure'];
    const currentScrollY = window.scrollY;
    
    // Offset for the sticky DestinationsNav and Header
    // Header is usually around 80px, DestinationsNav is around 60px
    const headerOffset = 140; 

    const sectionPositions = sectionIds
      .map(id => {
        const el = document.getElementById(id);
        if (!el) return null;
        const absoluteY = el.getBoundingClientRect().top + window.scrollY;
        return { id, y: absoluteY };
      })
      .filter((item): item is { id: string; y: number } => item !== null)
      .sort((a, b) => a.y - b.y);

    let targetY = 0; // Default to top of page

    // Find the highest section whose Y position is above our current scroll position
    // We use a small buffer (e.g., 50px) to handle minor scroll inconsistencies
    for (let i = sectionPositions.length - 1; i >= 0; i--) {
      // Compare with the effective scrolled position (current scroll + offset)
      if (sectionPositions[i].y < currentScrollY + headerOffset - 50) {
        targetY = sectionPositions[i].y - headerOffset;
        break;
      }
    }

    window.scrollTo({
      top: Math.max(0, targetY),
      behavior: "smooth"
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.8 }}
          className="fixed bottom-6 right-6 z-[90] md:hidden"
        >
          <button
            onClick={scrollToPreviousSection}
            className="w-14 h-14 bg-surface text-on-surface hover:text-primary rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-outline-variant/20 flex items-center justify-center transition-all active:scale-95 focus:outline-none"
            aria-label="Scroll to previous section"
          >
            <span className="material-symbols-outlined text-3xl">keyboard_arrow_up</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
