"use client";

import { useState } from "react";
import { ScrollAnimate } from "@/components/ui/ScrollAnimate";
import { DestinationModal } from "./DestinationModal";
import Image from "next/image";
import type { DestinationDetail } from "@/data/cultureDestinations";

export interface DestinationItem {
  name: string;
  subtitle: string;
  image: string;
  fullDetail?: DestinationDetail;
}

interface CategorySectionProps {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  destinations: DestinationItem[];
  bgColorClass?: string;
}

export function CategorySection({ 
  id, 
  title, 
  eyebrow, 
  description, 
  destinations, 
  bgColorClass = "bg-surface-container-low" 
}: CategorySectionProps) {
  const [selectedDestination, setSelectedDestination] = useState<DestinationDetail | null>(null);

  const handleCardClick = (index: number) => {
    if (destinations[index].fullDetail) {
      setSelectedDestination(destinations[index].fullDetail);
    }
  };

  const getThemeClasses = (cat: string) => {
    switch (cat) {
      case 'culture': return { bg: 'bg-[#5D4037]', text: 'text-[#5D4037]' };
      case 'wildlife': return { bg: 'bg-[#1B5E20]', text: 'text-[#1B5E20]' };
      case 'beaches': return { bg: 'bg-[#01579B]', text: 'text-[#01579B]' };
      case 'adventure': return { bg: 'bg-[#BF360C]', text: 'text-[#BF360C]' };
      default: return { bg: 'bg-tertiary', text: 'text-tertiary' };
    }
  };

  const themeClasses = getThemeClasses(id);

  return (
    <>
      <section className={`w-full py-section-gap-mobile md:py-section-gap-desktop ${bgColorClass} relative overflow-hidden`} id={id}>
        {/* Decorative background elements */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className={`absolute top-0 right-0 w-[800px] h-[800px] ${themeClasses.bg} opacity-[0.04] rounded-full blur-[120px] -translate-y-1/4 translate-x-1/3`}></div>
          <div className={`absolute bottom-0 left-0 w-[600px] h-[600px] ${themeClasses.bg} opacity-[0.05] rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3`}></div>
          <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] ${themeClasses.bg} opacity-[0.02] rounded-full blur-[150px]`}></div>
        </div>
        
        <div className="max-w-[1280px] mx-auto px-grid-margin relative z-10">
          
          <ScrollAnimate direction="up">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-4">
                  <span className={`w-8 h-[2px] ${themeClasses.bg}`}></span>
                  <span className={`font-eyebrow-caps text-eyebrow-caps uppercase tracking-widest ${themeClasses.text}`}>{eyebrow}</span>
                </div>
                <h2 className={`font-headline-md text-headline-md mb-4 ${themeClasses.text}`}>{title}</h2>
                <p className="font-body-md text-body-md text-on-surface-variant">{description}</p>
              </div>
            </div>
          </ScrollAnimate>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-grid-gutter">
            {destinations.map((dest, index) => (
              <ScrollAnimate key={index} direction="up" delay={index * 0.1}>
                <div 
                  className="group cursor-pointer relative rounded-[2rem] overflow-hidden shadow-md shadow-black/20 hover:shadow-xl hover:shadow-black/30 transition-all duration-300 min-h-[320px] h-full"
                  onClick={() => handleCardClick(index)}
                >
                  <div className="absolute inset-0 w-full h-full pointer-events-none">
                    <Image 
                      src={dest.image}
                      alt={dest.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-on-surface/90 via-on-surface/20 to-transparent pointer-events-none transition-opacity group-hover:opacity-90"></div>
                  <div className="absolute bottom-0 left-0 p-8 w-full pointer-events-none flex flex-col justify-end h-full">
                    <div>
                      <h3 className="font-headline-sm text-xl font-bold text-on-primary mb-2 drop-shadow-md">{dest.name}</h3>
                      <p className="font-body-md text-sm text-on-primary/90 drop-shadow-md">{dest.subtitle}</p>
                    </div>
                    {dest.fullDetail && (
                      <div className="overflow-hidden h-0 group-hover:h-8 transition-all duration-300 ease-in-out mt-0 group-hover:mt-4">
                        <div className="flex items-center text-primary-fixed-dim font-label-bold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
                          {dest.fullDetail?.attractions?.length === 1 ? `About ${dest.name}` : `Explore ${dest.name}`} <span className="material-symbols-outlined ml-2 text-sm">arrow_forward</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </ScrollAnimate>
            ))}
          </div>

        </div>
      </section>

      {selectedDestination && (
        <DestinationModal 
          destination={selectedDestination} 
          category={id}
          onClose={() => setSelectedDestination(null)} 
        />
      )}
    </>
  );
}
