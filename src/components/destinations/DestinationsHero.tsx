import { ScrollAnimate } from "@/components/ui/ScrollAnimate";
import Link from "next/link";

export function DestinationsHero() {
  return (
    <section className="relative w-full h-screen min-h-[600px] flex items-end pb-24 pt-20 overflow-hidden">
      {/* Background Media */}
      <div className="absolute inset-0 w-full h-full z-0">
        {/* Placeholder for Video/Animated GIF */}
        {/* Replace the div below with an <img src="your-gif.gif" /> or <video> tag when ready */}
        <video 
          className="w-full h-full object-cover object-center scale-105"
          autoPlay 
          loop 
          muted 
          playsInline
          poster="/images/destinations/hero_destinations.jpg"
        >
          <source src="/images/destinations/hero_destinations.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-on-surface/90 via-on-surface/30 to-transparent"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-grid-margin text-left text-on-primary">
        <ScrollAnimate direction="up">
          <h1 className="font-display-lg font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-0 max-w-4xl drop-shadow-lg">
            We Take You To The Best <span className="text-[#FFB962]">Destinations</span>
          </h1>
        </ScrollAnimate>
      </div>
      
      {/* Scroll Indicator */}
      <Link 
        href="#culture"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-on-primary opacity-80 hover:opacity-100 transition-opacity group z-10"
      >
        <span className="material-symbols-outlined animate-bounce text-3xl drop-shadow-md group-hover:text-tertiary-fixed-dim transition-colors">
          arrow_downward
        </span>
      </Link>
    </section>
  );
}
