"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { DestinationDetail } from "@/data/cultureDestinations";

interface DestinationModalProps {
  destination: DestinationDetail;
  category: string;
  onClose: () => void;
}

const wrap = (min: number, max: number, v: number) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

const getThemeColor = (category: string) => {
  switch (category) {
    case 'culture': return '#5D4037'; // Rich Brown
    case 'wildlife': return '#1B5E20'; // Deep Green
    case 'beaches': return '#01579B'; // Ocean Blue
    case 'adventure': return '#BF360C'; // Rust Orange
    default: return '#004D40'; // Fallback Teal
  }
};

const getThemeClasses = (category: string) => {
  switch (category) {
    case 'culture': return { bg: 'bg-[#5D4037]', hoverBg: 'hover:bg-[#5D4037]', text: 'text-[#5D4037]' };
    case 'wildlife': return { bg: 'bg-[#1B5E20]', hoverBg: 'hover:bg-[#1B5E20]', text: 'text-[#1B5E20]' };
    case 'beaches': return { bg: 'bg-[#01579B]', hoverBg: 'hover:bg-[#01579B]', text: 'text-[#01579B]' };
    case 'adventure': return { bg: 'bg-[#BF360C]', hoverBg: 'hover:bg-[#BF360C]', text: 'text-[#BF360C]' };
    default: return { bg: 'bg-[#004D40]', hoverBg: 'hover:bg-[#004D40]', text: 'text-[#004D40]' };
  }
};

export function DestinationModal({ destination, category, onClose }: DestinationModalProps) {
  const [viewMode, setViewMode] = useState<'hero' | 'attractions'>('hero');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionText, setTransitionText] = useState("");
  const [[page, direction], setPage] = useState([0, 0]);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const heroScrollRef = useRef<HTMLDivElement>(null);

  // Reset hero scroll position when returning to hero view
  useEffect(() => {
    if (viewMode === 'hero' && heroScrollRef.current) {
      heroScrollRef.current.scrollTop = 0;
    }
  }, [viewMode]);

  const getCategoryTitle = (cat: string) => {
    switch (cat) {
      case 'culture': return "Culture & Heritage";
      case 'wildlife': return "Wildlife & Nature";
      case 'beaches': return "Beaches & Coasts";
      case 'adventure': return "Adventure";
      default: return "Destinations";
    }
  };

  const isSingleAttractionMode = destination.attractions?.length === 1;

  useEffect(() => {
    if (isSingleAttractionMode) {
      setTransitionText(getCategoryTitle(category));
      setIsTransitioning(true);
      
      const t1 = setTimeout(() => {
        setViewMode('attractions');
      }, 500);

      const t2 = setTimeout(() => {
        setIsTransitioning(false);
      }, 1800);
      
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [isSingleAttractionMode, category]);

  const attractions = destination.attractions;
  const currentAttractionIndex = attractions ? wrap(0, attractions.length, page) : 0;
  const currentAttraction = attractions ? attractions[currentAttractionIndex] : null;

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  };

  const handleExplore = () => {
    setTransitionText(getCategoryTitle(category));
    setIsTransitioning(true);
    
    // Wait for slide-up to cover the screen
    setTimeout(() => {
      setViewMode('attractions');
    }, 500);

    // Slide it away
    setTimeout(() => {
      setIsTransitioning(false);
    }, 1800);
  };

  const handleBack = () => {
    setTransitionText(`Returning to ${destination.name}`);
    setIsTransitioning(true);
    
    setTimeout(() => {
      setViewMode('hero');
      // optionally reset page to 0
      setPage([0, 0]);
    }, 500);

    setTimeout(() => {
      setIsTransitioning(false);
    }, 1800);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (viewMode === 'attractions' && !isTransitioning) {
        if (e.key === "ArrowLeft") paginate(-1);
        if (e.key === "ArrowRight") paginate(1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, page, viewMode, isTransitioning]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 500 : -500,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 500 : -500,
      opacity: 0,
      scale: 0.95
    })
  };

  const themeColor = getThemeColor(category);
  const themeClasses = getThemeClasses(category);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-6 lg:p-12">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-inverse-surface/80 backdrop-blur-sm cursor-pointer"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ y: 50, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 20, opacity: 0, scale: 0.95 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="relative w-full h-full md:h-[85vh] max-h-[100vh] bg-surface md:rounded-[2rem] shadow-2xl overflow-hidden flex flex-col z-10"
        >
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-[90] w-12 h-12 bg-black/40 hover:bg-black/60 text-white rounded-full flex items-center justify-center transition-colors backdrop-blur-md"
            aria-label="Close modal"
          >
            <span className="material-symbols-outlined">close</span>
          </button>

          {/* MAIN CONTENT LAYER */}
          <div className="absolute inset-0 w-full h-full flex flex-col md:flex-row bg-surface">
            {viewMode === 'hero' ? (
              <>
                {/* Hero Image */}
                <div className="w-full md:w-1/2 h-2/5 md:h-full relative">
                  <div className="absolute inset-0">
                    <Image 
                      src={destination.heroImage}
                      alt={destination.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute inset-0 hidden md:block bg-gradient-to-r from-transparent to-transparent via-surface/20 pointer-events-none" />
                </div>

                {/* Hero Content */}
                <div className="w-full md:w-1/2 h-3/5 md:h-full bg-surface flex flex-col py-8 md:py-16 pl-8 md:pl-16 pr-2 md:pr-4">
                  <div 
                    ref={heroScrollRef}
                    className="flex-1 overflow-y-auto custom-scrollbar min-h-0 pr-6 md:pr-12"
                  >
                    <div className="min-h-full flex flex-col">
                      <div className="my-auto shrink-0 flex flex-col">
                    <span className="font-eyebrow-caps text-tertiary-fixed-dim tracking-widest uppercase mb-4 block">
                      {destination.region}
                    </span>
                    <h2 className="font-headline-md text-4xl md:text-5xl text-on-surface mb-6">
                      {destination.name}
                    </h2>
                    <p className="font-body-md text-lg text-on-surface-variant leading-relaxed mb-8 md:mb-12">
                      {destination.shortDescription}
                    </p>
                    
                    <div className="flex flex-wrap gap-4 mt-2">
                      {!isSingleAttractionMode && attractions && attractions.length > 0 && (
                        <button 
                          onClick={handleExplore}
                          className={`group flex items-center gap-4 ${themeClasses.bg} text-white px-8 py-4 rounded-full font-label-bold hover:brightness-110 hover:shadow-lg transition-all w-fit self-start md:self-auto`}
                        >
                          Explore Attractions
                          <span className="material-symbols-outlined transform group-hover:translate-x-1 transition-transform">arrow_forward</span>
                        </button>
                      )}
                      <a 
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destination.name + ' Sri Lanka')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-2 px-6 py-4 rounded-full border-2 border-outline-variant hover:border-outline ${themeClasses.text} bg-surface hover:bg-surface-variant font-label-bold transition-all shadow-sm w-fit`}
                      >
                        <span className="material-symbols-outlined text-xl">location_on</span>
                        Open in Maps
                      </a>
                      </div>
                    </div>
                  </div>
                </div>
                </div>
              </>
            ) : (
              <>
                {/* Attractions Images Area */}
                <div className="w-full md:w-1/2 h-2/5 md:h-full relative overflow-hidden shrink-0 bg-black">
                  {currentAttraction && (
                    <AnimatePresence initial={false} custom={direction}>
                      <motion.div
                        key={page}
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={1}
                        onDragEnd={(e, { offset, velocity }) => {
                          const swipe = swipePower(offset.x, velocity.x);
                          if (swipe < -swipeConfidenceThreshold) {
                            paginate(1);
                          } else if (swipe > swipeConfidenceThreshold) {
                            paginate(-1);
                          }
                        }}
                        className="absolute inset-0"
                      >
                        <div className="absolute inset-0">
                          <Image 
                            src={currentAttraction.image}
                            alt={currentAttraction.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="absolute inset-0 hidden md:block bg-gradient-to-r from-transparent to-transparent via-surface/20 pointer-events-none" />
                      </motion.div>
                    </AnimatePresence>
                  )}
                </div>

                {/* Attractions Content Area */}
                <div className="w-full md:w-1/2 h-3/5 md:h-full bg-surface flex flex-col py-8 md:py-16 pl-8 md:pl-16 pr-2 md:pr-4 relative">
                  
                  {/* Top Bar: Back Button */}
                  {!isSingleAttractionMode && (
                    <div className="shrink-0 mb-6 md:mb-12 pr-6 md:pr-12">
                      <button 
                        onClick={handleBack}
                        className="flex items-center gap-2 text-primary font-label-bold uppercase tracking-wider hover:text-tertiary transition-colors"
                      >
                        <span className="material-symbols-outlined text-sm">arrow_back</span>
                        Back to {destination.name}
                      </button>
                    </div>
                  )}

                  {/* Scrollable Text Area */}
                  {currentAttraction && (
                    <div 
                      ref={scrollRef}
                      className="flex-1 overflow-y-auto custom-scrollbar min-h-0 pr-6 md:pr-12"
                    >
                      <AnimatePresence 
                        mode="wait"
                        onExitComplete={() => {
                          if (scrollRef.current) {
                            scrollRef.current.scrollTop = 0;
                          }
                        }}
                      >
                        <motion.div
                          key={page}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ duration: 0.2 }}
                          className="flex flex-col"
                        >
                          {currentAttraction.location && (
                            <span className="font-eyebrow-caps text-tertiary-fixed-dim mb-4 block uppercase tracking-widest shrink-0">
                              {currentAttraction.location}
                            </span>
                          )}
                          <h3 className="font-headline-md text-3xl md:text-5xl text-on-surface mb-6 shrink-0">
                            {currentAttraction.name}
                          </h3>
                          <p className="font-body-md text-on-surface-variant leading-relaxed text-lg shrink-0">
                            {currentAttraction.shortDescription}
                          </p>
                          
                          <div className="mt-8 flex gap-2 flex-wrap shrink-0 pb-2">
                            {currentAttraction.tags.map(tag => (
                              <span key={tag} className="bg-surface-variant text-on-surface-variant px-3 py-1 rounded-full text-xs font-label-bold shadow-sm border border-outline-variant/30">
                                {tag}
                              </span>
                            ))}
                          </div>
                          
                          <div className="mt-6 shrink-0 pb-8">
                            <a 
                              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(currentAttraction.name + ' Sri Lanka')}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-2 px-6 py-4 rounded-full border-2 border-outline-variant hover:border-outline ${themeClasses.text} bg-surface hover:bg-surface-variant font-label-bold transition-all shadow-sm w-fit`}
                            >
                              <span className="material-symbols-outlined text-[20px]">location_on</span>
                              Open in Maps
                            </a>
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  )}
                  
                  {/* Fixed Navigation Controls */}
                  {currentAttraction && attractions && attractions.length > 1 && (
                    <div className="shrink-0 flex items-center justify-between pt-6 border-t border-outline-variant/30 mt-auto pr-6 md:pr-12">
                      <span className="font-label-bold text-on-surface-variant opacity-60 text-lg">
                        {String(currentAttractionIndex + 1).padStart(2, '0')} <span className="mx-1">/</span> {String(attractions.length).padStart(2, '0')}
                      </span>
                      
                      <div className="flex gap-4">
                        <button 
                          onClick={() => paginate(-1)}
                          className={`w-12 h-12 md:w-14 md:h-14 rounded-full bg-surface-container-high text-on-surface ${themeClasses.hoverBg} hover:text-white transition-all flex items-center justify-center shadow-md hover:shadow-lg`}
                          aria-label="Previous attraction"
                        >
                          <span className="material-symbols-outlined text-2xl">chevron_left</span>
                        </button>
                        <button 
                          onClick={() => paginate(1)}
                          className={`w-12 h-12 md:w-14 md:h-14 rounded-full bg-surface-container-high text-on-surface ${themeClasses.hoverBg} hover:text-white transition-all flex items-center justify-center shadow-md hover:shadow-lg`}
                          aria-label="Next attraction"
                        >
                          <span className="material-symbols-outlined text-2xl">chevron_right</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {/* TRANSITION OVERLAY */}
          <AnimatePresence>
            {isTransitioning && (
              <motion.div 
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "-100%" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-[-2px] z-[80] flex flex-col items-center justify-center"
                style={{ backgroundColor: themeColor }}
              >
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: 0.3, duration: 0.4 }}
                  className="flex flex-col items-center text-center px-6"
                >
                  <span className="material-symbols-outlined text-white/50 text-5xl mb-6">explore</span>
                  <h3 className="font-headline-md text-white/90 text-3xl md:text-5xl drop-shadow-sm mb-4">
                    {transitionText}
                  </h3>
                  {!transitionText.startsWith("Returning") && (
                    <p className="font-body-md text-white/70 text-lg tracking-wide uppercase text-sm font-label-bold">
                      Featured Attractions
                    </p>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}

const swipeConfidenceThreshold = 10000;
const swipePower = (offset: number, velocity: number) => {
  return Math.abs(offset) * velocity;
};
