import { ScrollAnimate } from "@/components/ui/ScrollAnimate";
import Link from "next/link";
import Image from "next/image";

export function ExploreDestinationsSection() {
  return (
    <>
      {/* Parallax Banner */}
      <section 
        className="relative w-full h-96 md:h-[400px] bg-fixed bg-cover bg-center flex items-center overflow-hidden" 
        style={{ backgroundImage: 'url("/images/explore_banner.jpg")' }}
      >
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 max-w-[1280px] mx-auto px-grid-margin w-full">
          <div className="max-w-2xl">
            <ScrollAnimate direction="up">
              <h2 className="font-headline-md text-headline-md text-white drop-shadow-md">
                With more than a decade of experience, we take you to the best destinations in paradise.
              </h2>
            </ScrollAnimate>
          </div>
        </div>
      </section>

      {/* Cards Section */}
      <section id="destinations" className="w-full py-section-gap-mobile md:py-section-gap-desktop relative overflow-hidden" style={{ backgroundColor: 'rgb(255, 251, 235)' }}>
        <div className="max-w-[1280px] mx-auto px-grid-margin">
          
          <ScrollAnimate direction="up">
            <div className="text-center mb-16">
              <span className="font-eyebrow-caps text-eyebrow-caps text-tertiary mb-2 block uppercase tracking-widest">Explore</span>
              <h2 className="font-headline-md text-headline-md text-on-surface">Explore Paradise With Us</h2>
            </div>
          </ScrollAnimate>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1 */}
            <ScrollAnimate direction="up" delay={0.1} className="h-full">
              <Link href="/destinations#culture" className="group bg-surface rounded-[2rem] overflow-hidden shadow-2xl shadow-primary-container/10 hover:-translate-y-2 transition-all duration-300 flex flex-col h-full shadow-xl block cursor-pointer">
                <div className="relative h-64 overflow-hidden rounded-t-[2rem]">
                  <div className="w-full h-full overflow-hidden relative">
                    <Image src="/images/destination_culture.jpg" alt="Culture & Heritage" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-primary/10" />
                  </div>
                  <div className="absolute top-4 right-4 bg-tertiary text-on-tertiary px-3 py-1 rounded-full text-xs font-label-bold shadow-md">Heritage</div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">Culture & Heritage</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow">Walk through ancient kingdoms and sacred temples that tell stories of a vibrant past.</p>
                  <div className="flex items-center text-primary font-label-bold group-hover:text-tertiary transition-colors mt-auto">
                    Discover More <span className="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </div>
                </div>
              </Link>
            </ScrollAnimate>

            {/* Card 2 */}
            <ScrollAnimate direction="up" delay={0.2} className="h-full">
              <Link href="/destinations#wildlife" className="group bg-surface rounded-[2rem] overflow-hidden shadow-2xl shadow-primary-container/10 hover:-translate-y-2 transition-all duration-300 flex flex-col h-full shadow-xl block cursor-pointer">
                <div className="relative h-64 overflow-hidden rounded-t-[2rem]">
                  <div className="w-full h-full overflow-hidden relative">
                    <Image src="/images/destination_nature.jpg" alt="Wildlife & Nature" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-primary/10" />
                  </div>
                  <div className="absolute top-4 right-4 bg-secondary text-on-secondary px-3 py-1 rounded-full text-xs font-label-bold shadow-md">Nature</div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">Wildlife & Nature</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow">Encounter majestic leopards, wild elephants, and exotic birds in their natural habitats.</p>
                  <div className="flex items-center text-primary font-label-bold group-hover:text-tertiary transition-colors mt-auto">
                    Discover More <span className="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </div>
                </div>
              </Link>
            </ScrollAnimate>

            {/* Card 3 */}
            <ScrollAnimate direction="up" delay={0.3} className="h-full">
              <Link href="/destinations#beaches" className="group bg-surface rounded-[2rem] overflow-hidden shadow-2xl shadow-primary-container/10 hover:-translate-y-2 transition-all duration-300 flex flex-col h-full shadow-xl block cursor-pointer">
                <div className="relative h-64 overflow-hidden rounded-t-[2rem]">
                  <div className="w-full h-full overflow-hidden relative">
                    <Image src="/images/destination_beach.jpg" alt="Beaches & Coastal" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-primary/10" />
                  </div>
                  <div className="absolute top-4 right-4 bg-primary text-on-primary px-3 py-1 rounded-full text-xs font-label-bold shadow-md">Relax</div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">Beaches & Coastal</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow">Unwind on golden sands, surf world-class waves, and soak in the tropical sun.</p>
                  <div className="flex items-center text-primary font-label-bold group-hover:text-tertiary transition-colors mt-auto">
                    Discover More <span className="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </div>
                </div>
              </Link>
            </ScrollAnimate>

            {/* Card 4 */}
            <ScrollAnimate direction="up" delay={0.4} className="h-full">
              <Link href="/destinations#adventure" className="group bg-surface rounded-[2rem] overflow-hidden shadow-2xl shadow-primary-container/10 hover:-translate-y-2 transition-all duration-300 flex flex-col h-full shadow-xl block cursor-pointer">
                <div className="relative h-64 overflow-hidden rounded-t-[2rem]">
                  <div className="w-full h-full overflow-hidden relative">
                    <Image src="/images/destination_adventure.jpg" alt="Adventure & Sports" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-primary/10" />
                  </div>
                  <div className="absolute top-4 right-4 bg-error text-on-error px-3 py-1 rounded-full text-xs font-label-bold shadow-md">Action</div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">Adventure & Sports</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow">Hike through misty highlands, scale rocky peaks, and chase breathtaking waterfalls.</p>
                  <div className="flex items-center text-primary font-label-bold group-hover:text-tertiary transition-colors mt-auto">
                    Discover More <span className="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </div>
                </div>
              </Link>
            </ScrollAnimate>

          </div>
        </div>
      </section>
    </>
  );
}
