"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ScrollAnimate } from "@/components/ui/ScrollAnimate";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const HERO_SLIDES = [
  {
    image: "/images/home_hero_sigiriya.jpg",
    title: "Sri Lanka",
    subtitle: "Discover the Wonder of"
  },
  {
    image: "/images/destinations/hero_destinations2.jpg",
    title: "Paradise",
    subtitle: "Escape to Tropical"
  },
  {
    image: "/images/destinations/hero_destinations3.jpeg",
    title: "Adventure",
    subtitle: "Embark on an Epic"
  }
];

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-play slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000); // Increased to 6s to allow for the slower 1.5s fade
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section id="home" className="relative w-full h-screen min-h-[600px] overflow-hidden group">
      
      {/* Background Slides */}
      <AnimatePresence>
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <motion.div 
            initial={{ scale: 1 }}
            animate={{ scale: 1.08 }}
            transition={{ duration: 10, ease: "linear" }}
            className="absolute inset-0"
          >
            <Image 
              src={HERO_SLIDES[currentSlide].image} 
              alt={HERO_SLIDES[currentSlide].title}
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-primary/20" />
          </motion.div>
        </motion.div>
      </AnimatePresence>
      
      {/* Content */}
      <div className="relative z-10 w-full h-full max-w-[1280px] mx-auto px-grid-margin flex flex-col justify-center items-center text-center pt-20">
        
        <div className="h-32 mb-6 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.h1 
              key={currentSlide}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-primary drop-shadow-lg max-w-4xl tracking-tight leading-tight"
            >
              {HERO_SLIDES[currentSlide].subtitle} <span className="text-tertiary-fixed-dim">{HERO_SLIDES[currentSlide].title}</span>
            </motion.h1>
          </AnimatePresence>
        </div>
        
        <ScrollAnimate direction="up" delay={0.2}>
          <p className="font-body-lg text-body-lg text-on-primary/90 mb-10 max-w-2xl drop-shadow-md">
            Experience lush landscapes, ancient heritage, and sun-drenched coasts with our bespoke tropical adventures.
          </p>
        </ScrollAnimate>
        
        <ScrollAnimate direction="up" delay={0.4}>
          <Link 
            href="#destinations"
            className="bg-gradient-to-r from-primary to-surface-tint hover:from-surface-tint hover:to-primary text-on-primary px-8 py-4 rounded-full font-label-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 transform inline-block"
          >
            Explore Destinations
          </Link>
        </ScrollAnimate>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {HERO_SLIDES.map((_, index) => (
          <button 
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? "w-12 bg-tertiary-fixed-dim" 
                : "w-8 bg-on-primary/50 hover:bg-on-primary"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
      
      <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-6 pointer-events-none z-20">
        <button 
          onClick={handlePrev}
          className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center hover:bg-white/40 transition-all pointer-events-auto shadow-lg"
          aria-label="Previous slide"
        >
          <span className="material-symbols-outlined text-3xl">chevron_left</span>
        </button>
        <button 
          onClick={handleNext}
          className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center hover:bg-white/40 transition-all pointer-events-auto shadow-lg"
          aria-label="Next slide"
        >
          <span className="material-symbols-outlined text-3xl">chevron_right</span>
        </button>
      </div>
    </section>
  );
}
