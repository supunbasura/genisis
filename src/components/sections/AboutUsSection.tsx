"use client";

import { useState } from "react";
import Image from "next/image";
import { ScrollAnimate } from "@/components/ui/ScrollAnimate";

const ABOUT_IMAGES = [
  "/images/about_us_logo.jpg", // Placeholder for your upcoming logo + slogan image
  "/images/about_us_main.jpg",
  "/images/about_us_small1.jpg",
  "/images/about_us_small2.jpg",
  "/images/about_us_small3.jpg"
];

export function AboutUsSection() {
  const [currentImage, setCurrentImage] = useState(0);

  const handlePrev = () => {
    setCurrentImage((prev) => (prev === 0 ? ABOUT_IMAGES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentImage((prev) => (prev + 1) % ABOUT_IMAGES.length);
  };

  return (
    <section id="about-us" className="w-full py-section-gap-mobile md:py-section-gap-desktop bg-surface relative" style={{ backgroundColor: 'rgb(240, 249, 255)' }}>
      <div className="max-w-[1280px] mx-auto px-grid-margin">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Image Swapper */}
          <ScrollAnimate direction="right">
            <div className="relative flex flex-col gap-4">
              {/* Decorative blur */}
              <div className="absolute -top-10 -left-10 w-64 h-64 bg-secondary-fixed-dim/20 rounded-full blur-3xl -z-10"></div>
              
              <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-primary-container/10 relative">
                {ABOUT_IMAGES.map((img, index) => (
                  <div 
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
                      index === currentImage ? "opacity-100 z-0" : "opacity-0 -z-10"
                    }`}
                  >
                    <div className="w-full h-full hover:scale-105 transition-transform duration-700">
                      <Image 
                        src={img} 
                        alt={`About Us ${index + 1}`} 
                        fill 
                        className="object-cover" 
                      />
                      <div className="absolute inset-0 bg-primary/10" />
                    </div>
                  </div>
                ))}
                
                <div className="absolute inset-0 flex items-center justify-between px-4 pointer-events-none z-10">
                  <button onClick={handlePrev} className="w-10 h-10 rounded-full bg-surface/80 backdrop-blur-sm text-on-surface flex items-center justify-center shadow-md hover:bg-surface transition-colors pointer-events-auto">
                    <span className="material-symbols-outlined">chevron_left</span>
                  </button>
                  <button onClick={handleNext} className="w-10 h-10 rounded-full bg-surface/80 backdrop-blur-sm text-on-surface flex items-center justify-center shadow-md hover:bg-surface transition-colors pointer-events-auto">
                    <span className="material-symbols-outlined">chevron_right</span>
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-4 gap-4 mt-4">
                {[1, 2, 3, 4].map((index) => (
                  <div 
                    key={index} 
                    onClick={() => setCurrentImage(index)}
                    className={`relative aspect-square rounded-2xl overflow-hidden shadow-md cursor-pointer transition-opacity ${currentImage === index ? 'ring-4 ring-tertiary opacity-100' : 'opacity-70 hover:opacity-100'}`}
                  >
                    <div className="absolute inset-0 w-full h-full">
                      <Image 
                        src={ABOUT_IMAGES[index]} 
                        alt={`About Us Thumbnail ${index + 1}`} 
                        fill 
                        className="object-cover" 
                      />
                      <div className="absolute inset-0 bg-primary/10 pointer-events-none" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollAnimate>

          {/* Right: Text & Badges */}
          <ScrollAnimate direction="left">
            <div className="flex flex-col justify-center">
              <span className="font-eyebrow-caps text-eyebrow-caps text-tertiary mb-4 uppercase tracking-widest">About Us</span>
              <h2 className="font-headline-md text-headline-md text-on-surface mb-6">Your Trusted Partner for Excellent Journeys</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-10 leading-relaxed">
                <strong className="text-on-surface">Genesis Travels and Tours International (PVT) LTD</strong> is a fully registered travel company in Sri Lanka. With over a decade of experience, we have proudly hosted clients from many different countries. We take you to the best places in Sri Lanka, provide you with the best food and places to stay, and transport you in comfortable, safe vehicles.
              </p>

              {/* Trust Badges */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-tertiary-container text-on-tertiary-container flex items-center justify-center shrink-0 shadow-md">
                    <span className="material-symbols-outlined text-2xl">hotel</span>
                  </div>
                  <div>
                    <h4 className="font-label-bold text-label-bold text-on-surface mb-1">Premium Stays</h4>
                    <p className="text-sm text-on-surface-variant">Handpicked luxury accommodations.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-tertiary-container text-on-tertiary-container flex items-center justify-center shrink-0 shadow-md">
                    <span className="material-symbols-outlined text-2xl">health_and_safety</span>
                  </div>
                  <div>
                    <h4 className="font-label-bold text-label-bold text-on-surface mb-1">Total Safety</h4>
                    <p className="text-sm text-on-surface-variant">24/7 on-ground support & care.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-tertiary-container text-on-tertiary-container flex items-center justify-center shrink-0 shadow-md">
                    <span className="material-symbols-outlined text-2xl">verified_user</span>
                  </div>
                  <div>
                    <h4 className="font-label-bold text-label-bold text-on-surface mb-1">Travel Protection</h4>
                    <p className="text-sm text-on-surface-variant">Comprehensive coverage options.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-tertiary-container text-on-tertiary-container flex items-center justify-center shrink-0 shadow-md">
                    <span className="material-symbols-outlined text-2xl">explore</span>
                  </div>
                  <div>
                    <h4 className="font-label-bold text-label-bold text-on-surface mb-1">Expert Guidance</h4>
                    <p className="text-sm text-on-surface-variant">Local guides with deep knowledge.</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollAnimate>
          
        </div>
      </div>
    </section>
  );
}
