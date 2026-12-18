"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { ScrollAnimate } from "@/components/ui/ScrollAnimate";

export function TestimonialsSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [selectedGalleryIndex, setSelectedGalleryIndex] = useState<number | null>(null);
  
  // Drag to scroll state
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftPos, setScrollLeftPos] = useState(0);

  const galleryItems = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  // Lock body scroll when the gallery lightbox is open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedGalleryIndex(null);
      }
    };

    if (selectedGalleryIndex !== null) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "auto";
    }
    
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedGalleryIndex]);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -400, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 400, behavior: "smooth" });
    }
  };

  const handleGalleryPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedGalleryIndex !== null) {
      setSelectedGalleryIndex(selectedGalleryIndex === 0 ? galleryItems.length - 1 : selectedGalleryIndex - 1);
    }
  };

  const handleGalleryNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedGalleryIndex !== null) {
      setSelectedGalleryIndex((selectedGalleryIndex + 1) % galleryItems.length);
    }
  };

  const closeGallery = () => setSelectedGalleryIndex(null);

  // Mouse drag handlers for testimonials
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX - (scrollContainerRef.current?.offsetLeft || 0));
    setScrollLeftPos(scrollContainerRef.current?.scrollLeft || 0);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - (scrollContainerRef.current?.offsetLeft || 0);
    const walk = (x - startX) * 2; // Scroll-fast
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft = scrollLeftPos - walk;
    }
  };

  return (
    <>
      {/* Lightbox Modal */}
      {selectedGalleryIndex !== null && (
        <div 
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 md:p-12 backdrop-blur-sm"
          onClick={closeGallery}
        >
          {/* Close button */}
          <button 
            className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors z-10 shadow-lg backdrop-blur-md"
            onClick={(e) => { e.stopPropagation(); closeGallery(); }}
          >
            <span className="material-symbols-outlined text-3xl">close</span>
          </button>
          
          {/* Navigation Left */}
          <button 
            className="absolute left-2 md:left-6 w-12 h-12 md:w-14 md:h-14 bg-white/10 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors z-10 shadow-lg backdrop-blur-md"
            onClick={handleGalleryPrev}
          >
            <span className="material-symbols-outlined text-3xl md:text-4xl">chevron_left</span>
          </button>
          
          {/* Navigation Right */}
          <button 
            className="absolute right-2 md:right-6 w-12 h-12 md:w-14 md:h-14 bg-white/10 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors z-10 shadow-lg backdrop-blur-md"
            onClick={handleGalleryNext}
          >
            <span className="material-symbols-outlined text-3xl md:text-4xl">chevron_right</span>
          </button>
          
          {/* Image */}
          <div 
            className="relative w-full max-w-5xl h-full max-h-[85vh] rounded-2xl md:rounded-3xl flex items-center justify-center pointer-events-none"
          >
            <div className="relative w-full max-w-5xl h-[85vh] flex items-center justify-center pointer-events-none">
              <Image 
                src={`/images/gallery_lk_${galleryItems[selectedGalleryIndex]}.jpg`} 
                alt={`Gallery Image ${galleryItems[selectedGalleryIndex]}`}
                fill
                className="object-contain drop-shadow-2xl rounded-lg pointer-events-auto"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          </div>
        </div>
      )}

      {/* Customer Gallery */}
      <section className="w-full py-section-gap-mobile md:py-section-gap-desktop bg-surface-container-lowest" id="customer-gallery">
        <div className="max-w-[1280px] mx-auto px-grid-margin">
          
          <ScrollAnimate direction="up">
            <div className="text-center mb-12">
              <span className="font-eyebrow-caps text-eyebrow-caps text-tertiary mb-2 block uppercase tracking-widest">GALLERY</span>
              <h2 className="font-headline-md text-headline-md text-on-surface">Glimpses of unforgettable journeys with Genesis</h2>
            </div>
          </ScrollAnimate>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryItems.map((item, index) => (
              <ScrollAnimate key={item} direction="up" delay={index * 0.05}>
                <div 
                  className="relative aspect-square overflow-hidden rounded-[2rem] shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group cursor-pointer bg-surface-container"
                  onClick={() => setSelectedGalleryIndex(index)}
                >
                  <Image 
                    src={`/images/gallery_lk_${item}.jpg`} 
                    alt={`Gallery ${item}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-primary/10 pointer-events-none group-hover:bg-transparent transition-colors duration-500" />
                </div>
              </ScrollAnimate>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="w-full py-section-gap-mobile md:py-section-gap-desktop bg-surface relative pt-12" id="feedbacks" style={{ backgroundColor: 'rgb(240, 253, 244)' }}>
        <div className="max-w-[1280px] mx-auto px-grid-margin">
          
          <ScrollAnimate direction="up">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div>
                <span className="font-eyebrow-caps text-eyebrow-caps text-tertiary mb-2 block uppercase tracking-widest">Testimonials</span>
                <h2 className="font-headline-md text-headline-md text-on-surface">What Our Travelers Say</h2>
              </div>
              <div className="hidden md:flex gap-4">
                <button onClick={scrollLeft} className="w-12 h-12 rounded-full bg-surface-container-high hover:bg-primary hover:text-on-primary text-on-surface-variant flex items-center justify-center transition-colors shadow-sm">
                  <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <button onClick={scrollRight} className="w-12 h-12 rounded-full bg-surface-container-high hover:bg-primary hover:text-on-primary text-on-surface-variant flex items-center justify-center transition-colors shadow-sm">
                  <span className="material-symbols-outlined">arrow_forward</span>
                </button>
              </div>
            </div>
          </ScrollAnimate>

          <ScrollAnimate direction="left" delay={0.2}>
            <div 
              ref={scrollContainerRef}
              onMouseDown={handleMouseDown}
              onMouseLeave={handleMouseLeave}
              onMouseUp={handleMouseUp}
              onMouseMove={handleMouseMove}
              className={`flex overflow-x-auto gap-6 pb-8 px-grid-margin no-scrollbar py-8 ${isDragging ? 'cursor-grabbing snap-none scroll-auto' : 'cursor-grab snap-x snap-mandatory scroll-smooth'}`} 
              style={{ scrollbarWidth: 'none' }}
            >
              
              {/* Testimonial 1 */}
              <div className="snap-center shrink-0 w-[350px] md:w-[450px] bg-surface-container rounded-[2rem] p-8 shadow-md">
                <div className="flex gap-1 text-tertiary-fixed-dim mb-6">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 1' }}>star</span>
                  ))}
                </div>
                <p className="font-body-lg text-body-lg text-on-surface-variant italic mb-8">
                  "An absolutely magical experience. The itinerary was perfectly balanced between relaxation and adventure. The guide was incredibly knowledgeable about local wildlife."
                </p>
                <div>
                  <h4 className="font-label-bold text-label-bold text-on-surface">Sarah Jenkins</h4>
                  <p className="text-sm text-on-surface-variant">London, UK</p>
                </div>
              </div>

              {/* Testimonial 2 */}
              <div className="snap-center shrink-0 w-[350px] md:w-[450px] bg-primary text-on-primary rounded-[2rem] p-8 shadow-lg shadow-primary-container/20 transform md:-translate-y-4">
                <div className="flex gap-1 text-tertiary-fixed-dim mb-6">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 1' }}>star</span>
                  ))}
                </div>
                <p className="font-body-lg text-body-lg text-on-primary/90 italic mb-8">
                  "Genesis Travels took care of everything. From the seamless airport pickup to the stunning boutique hotels. We didn't have to worry about a single detail."
                </p>
                <div>
                  <h4 className="font-label-bold text-label-bold text-on-primary">David & Mei Lin</h4>
                  <p className="text-sm text-on-primary-container">Singapore</p>
                </div>
              </div>

              {/* Testimonial 3 */}
              <div className="snap-center shrink-0 w-[350px] md:w-[450px] bg-surface-container rounded-[2rem] p-8 shadow-md">
                <div className="flex gap-1 text-tertiary-fixed-dim mb-6">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 1' }}>star</span>
                  ))}
                </div>
                <p className="font-body-lg text-body-lg text-on-surface-variant italic mb-8">
                  "The cultural tour was eye-opening. Seeing Sigiriya at sunrise was a core memory. Highly recommend their bespoke packages for anyone visiting Sri Lanka."
                </p>
                <div>
                  <h4 className="font-label-bold text-label-bold text-on-surface">Mark Thompson</h4>
                  <p className="text-sm text-on-surface-variant">Sydney, Australia</p>
                </div>
              </div>

              {/* Testimonial 4 */}
              <div className="snap-center shrink-0 w-[350px] md:w-[450px] bg-primary text-on-primary rounded-[2rem] p-8 shadow-lg shadow-primary-container/20 transform md:-translate-y-4">
                <div className="flex gap-1 text-tertiary-fixed-dim mb-6">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 1' }}>star</span>
                  ))}
                </div>
                <p className="font-body-lg text-body-lg text-on-primary/90 italic mb-8">
                  "Very beautiful country and very good organization. Guide was friendly and know Russian language a little. We like the beach and elephants very much. Thank you Genesis Travels!"
                </p>
                <div>
                  <h4 className="font-label-bold text-label-bold text-on-primary">Ivan Ivanov</h4>
                  <p className="text-sm text-on-primary-container">Moscow, Russia</p>
                </div>
              </div>

              {/* Testimonial 5 */}
              <div className="snap-center shrink-0 w-[350px] md:w-[450px] bg-surface-container rounded-[2rem] p-8 shadow-md">
                <div className="flex gap-1 text-tertiary-fixed-dim mb-6">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 1' }}>star</span>
                  ))}
                </div>
                <p className="font-body-lg text-body-lg text-on-surface-variant italic mb-8">
                  "Unforgettable honeymoon! The boutique hotels they selected were stunning and the private driver was so professional."
                </p>
                <div>
                  <h4 className="font-label-bold text-label-bold text-on-surface">Emma & James</h4>
                  <p className="text-sm text-on-surface-variant">New York, USA</p>
                </div>
              </div>

            </div>
          </ScrollAnimate>

          {/* Mobile Buttons */}
          <div className="md:hidden flex items-center justify-center gap-4 pb-12">
            <button onClick={scrollLeft} className="w-12 h-12 rounded-full bg-surface-container-high hover:bg-primary hover:text-on-primary text-on-surface-variant flex items-center justify-center transition-colors shadow-sm">
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <button onClick={scrollRight} className="w-12 h-12 rounded-full bg-surface-container-high hover:bg-primary hover:text-on-primary text-on-surface-variant flex items-center justify-center transition-colors shadow-sm">
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
