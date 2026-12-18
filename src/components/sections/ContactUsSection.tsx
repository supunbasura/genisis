import { ScrollAnimate } from "@/components/ui/ScrollAnimate";
import Image from "next/image";

export function ContactUsSection() {
  return (
    <>
      <section 
        className="relative w-full h-96 md:h-[400px] bg-fixed bg-cover bg-center flex items-center overflow-hidden" 
        style={{ backgroundImage: 'url("/images/contact_banner.jpg")' }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 max-w-[1280px] mx-auto px-grid-margin w-full">
          <div className="max-w-2xl">
            <ScrollAnimate direction="up">
              <h2 className="font-headline-md text-headline-md text-white drop-shadow-md">
                We safely take you to witness the culture and heritage of the paradise.
              </h2>
            </ScrollAnimate>
          </div>
        </div>
      </section>

      <section className="w-full py-section-gap-mobile md:py-section-gap-desktop bg-surface-container-low relative" id="contact-us" style={{ backgroundColor: 'rgb(240, 249, 255)' }}>
        {/* Decorative Map Background */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, var(--color-on-surface) 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        
        <div className="max-w-[1280px] mx-auto px-grid-margin relative z-10">
          <ScrollAnimate direction="up" delay={0.2}>
            <div className="bg-surface rounded-[3rem] shadow-xl overflow-hidden flex flex-col lg:flex-row">
              
              {/* Left: Contact Info */}
              <div className="lg:w-2/5 bg-primary text-on-primary p-10 md:p-10 xl:p-14 flex flex-col justify-between relative overflow-hidden">
                {/* Abstract overlay */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3"></div>
                <div className="relative z-10">
                  <span className="font-eyebrow-caps text-eyebrow-caps text-tertiary-fixed-dim mb-4 block uppercase tracking-widest">Get in Touch</span>
                  <h2 className="font-headline-md text-headline-md mb-8">Ready to start your journey?</h2>
                  <div className="space-y-8 mt-12">
                    <div className="flex items-start gap-4">
                      <span className="material-symbols-outlined text-tertiary-fixed-dim text-2xl mt-1">location_on</span>
                      <div>
                        <h4 className="font-label-bold text-label-bold mb-1">Office Address</h4>
                        <p className="text-on-primary/80 leading-relaxed">123 Tropical Way,<br />Colombo 03, Sri Lanka</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="material-symbols-outlined text-tertiary-fixed-dim text-2xl">call</span>
                      <div>
                        <h4 className="font-label-bold text-label-bold mb-1">Phone</h4>
                        <a href="tel:+94774650000" className="text-on-primary/80 hover:text-white transition-colors block">+94 77 465 0000</a>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="material-symbols-outlined text-tertiary-fixed-dim text-2xl">mail</span>
                      <div>
                        <h4 className="font-label-bold text-label-bold mb-1">Email</h4>
                        <p className="text-on-primary/80">hello@genesistravels.com</p>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t border-white/10 mt-2">
                      <a 
                        href="https://wa.me/94762659000" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#128C7E] text-white px-6 py-3 rounded-full font-label-bold transition-all shadow-md hover:shadow-lg hover:-translate-y-1"
                      >
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">
                          <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zM223.9 414.7c-33.1 0-65.5-8.9-94-25.8l-6.7-4-69.8 18.3L72 334.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
                        </svg>
                        Chat on WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Form */}
              <div className="lg:w-3/5 p-10 md:p-10 xl:p-14 bg-surface">
                <h3 className="font-headline-sm text-headline-sm text-on-surface mb-8">Leave Us a Message</h3>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="font-label-bold text-label-bold text-on-surface-variant text-sm">First Name</label>
                      <input className="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-xl px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="John" type="text" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="font-label-bold text-label-bold text-on-surface-variant text-sm">Last Name</label>
                      <input className="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-xl px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="Doe" type="text" />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-label-bold text-label-bold text-on-surface-variant text-sm">Email Address</label>
                    <input className="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-xl px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="john@example.com" type="email" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-label-bold text-label-bold text-on-surface-variant text-sm">Your Message</label>
                    <textarea className="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-xl px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none" placeholder="Tell us about your dream vacation..." rows={4}></textarea>
                  </div>
                  <button className="bg-tertiary hover:bg-tertiary-container text-on-tertiary px-8 py-4 rounded-full font-label-bold text-base shadow-md hover:shadow-lg transition-all hover:-translate-y-1 w-full md:w-auto" type="button">
                    Send Message
                  </button>
                </form>
              </div>

            </div>
          </ScrollAnimate>
        </div>
      </section>
    </>
  );
}
