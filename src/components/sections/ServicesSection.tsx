"use client";

import { useState } from "react";
import Image from "next/image";
import { ScrollAnimate } from "@/components/ui/ScrollAnimate";
import { motion, AnimatePresence } from "framer-motion";

const SERVICES = [
  {
    category: "Culinary Experience",
    title: "Authentic Flavors",
    desc: "Experience the true taste of Sri Lanka. From aromatic curries and fresh seafood to famous street food, we guide you through a mouth-watering culinary journey that you won't forget.",
    image: "/images/service_food.jpg",
    bgClass: "bg-[#BF360C]",
    textClass: "text-white",
    eyebrowClass: "text-[#FFCCBC]"
  },
  {
    category: "Transportation",
    title: "Safe Rides",
    desc: "Professional, secure transportation across Sri Lanka. Our fleet of modern vehicles and experienced drivers ensure your journey is as comfortable as it is safe.",
    image: "/images/service_transport.jpg",
    bgClass: "bg-primary",
    textClass: "text-on-primary",
    eyebrowClass: "text-tertiary-fixed-dim"
  },
  {
    category: "Accommodation",
    title: "Luxury Stays",
    desc: "Handpicked premium accommodations for ultimate comfort. From boutique villas to world-class resorts, we find the perfect sanctuary for your stay.",
    image: "/images/service_accommodation.jpg",
    bgClass: "bg-secondary",
    textClass: "text-on-secondary",
    eyebrowClass: "text-secondary-fixed"
  },
  {
    category: "Exploration",
    title: "Expert Guides",
    desc: "Knowledgeable local guides to unlock hidden gems. Discover the stories, culture, and secret spots that only a local expert can reveal.",
    image: "/images/service_exploration.jpg",
    bgClass: "bg-tertiary",
    textClass: "text-on-tertiary",
    eyebrowClass: "text-tertiary-fixed"
  }
];

// Helper to correctly wrap indices for infinite scrolling
const wrap = (min: number, max: number, v: number) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

const swipeConfidenceThreshold = 10000;
const swipePower = (offset: number, velocity: number) => {
  return Math.abs(offset) * velocity;
};

export function ServicesSection() {
  const [[page, direction], setPage] = useState([0, 0]);

  // Derive the index of the slide to show based on the page number
  const currentSlideIndex = wrap(0, SERVICES.length, page);
  const service = SERVICES[currentSlideIndex];

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 1
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? "100%" : "-100%",
      opacity: 1
    })
  };

  return (
    <section className="w-full py-section-gap-mobile md:py-section-gap-desktop bg-surface-container" id="our-services">
      <div className="max-w-[1280px] mx-auto px-grid-margin">
        
        <ScrollAnimate direction="up">
          <div className="text-center mb-12">
            <span className="font-eyebrow-caps text-eyebrow-caps text-tertiary mb-2 block uppercase tracking-widest">Our Services</span>
            <h2 className="font-headline-md text-headline-md text-on-surface">Tailored Experiences for Every Traveler</h2>
          </div>
        </ScrollAnimate>

        <ScrollAnimate direction="up" delay={0.2}>
          <div className="relative group overflow-hidden bg-surface-variant rounded-[3rem] shadow-2xl h-[650px] sm:h-[600px] md:h-[500px] xl:h-[600px]">
            
            {/* AnimatePresence for the Sliding effect */}
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={page}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "tween", ease: "easeInOut", duration: 0.5 }
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.3}
                onDragEnd={(e, { offset, velocity }) => {
                  const swipe = swipePower(offset.x, velocity.x);
                  if (swipe < -swipeConfidenceThreshold) {
                    paginate(1);
                  } else if (swipe > swipeConfidenceThreshold) {
                    paginate(-1);
                  }
                }}
                className="absolute inset-0 w-full grid grid-cols-1 grid-rows-[250px_1fr] md:grid-cols-2 md:grid-rows-1 gap-0"
              >
                <div className="relative overflow-hidden w-full h-full pointer-events-none">
                  <Image 
                    src={service.image} 
                    alt={service.title} 
                    fill 
                    className="object-cover transition-transform duration-[2000ms] ease-out hover:scale-105" 
                  />
                </div>
                <div className={`${service.bgClass} ${service.textClass} p-8 pb-24 sm:p-10 md:p-12 xl:p-20 flex flex-col justify-center w-full h-full`}>
                  <span className={`font-eyebrow-caps ${service.eyebrowClass} mb-4 uppercase tracking-widest`}>{service.category}</span>
                  <h3 className="font-headline-md text-headline-md mb-4 md:mb-6">{service.title}</h3>
                  <p className={`font-body-lg text-body-lg opacity-90 leading-relaxed`}>
                    {service.desc}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
            
            {/* Navigation Arrows */}
            <div className="absolute bottom-6 md:bottom-auto md:top-1/2 md:-translate-y-1/2 left-0 right-0 flex items-center justify-center md:justify-between px-4 md:px-6 pointer-events-none z-20 gap-4 md:gap-0">
              <button 
                onClick={() => paginate(-1)} 
                className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center hover:bg-white/40 transition-all pointer-events-auto shadow-lg"
              >
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button 
                onClick={() => paginate(1)} 
                className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center hover:bg-white/40 transition-all pointer-events-auto shadow-lg"
              >
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>
        </ScrollAnimate>
      </div>
    </section>
  );
}
