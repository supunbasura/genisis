import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <>
      <section className="w-full overflow-hidden relative h-80 md:h-96">
        <Image 
          src="/images/footer_landscape.jpg" 
          alt="Footer Landscape" 
          fill 
          className="object-cover object-top" 
        />
        {/* Only fade the bottom part of the image into the footer */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-primary-container to-transparent opacity-100"></div>
      </section>

      <footer className="w-full text-inverse-on-surface pt-12 md:pt-24 pb-24 lg:pb-8 bg-primary-container text-on-primary">
        <div className="max-w-[1280px] mx-auto px-grid-margin grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4 lg:gap-12 mb-12 lg:mb-16">
          <div className="col-span-2 lg:col-span-1">
            {/* Footer Logo */}
            <Image 
              src="/images/genesis_logo_v2.png" 
              alt="Genesis Travels and Tours Logo" 
              width={300} 
              height={150} 
              className="h-24 md:h-32 w-auto object-contain mb-5" 
            />
            <p className="text-body-md opacity-80 mb-5 max-w-sm">Crafting unforgettable tropical adventures through the heart of Sri Lanka and beyond.</p>
            <div className="flex gap-3">
              <Link href="https://wa.me/94762659000" className="w-10 h-10 rounded-full bg-[#25D366] hover:bg-[#128C7E] text-white transition-colors flex items-center justify-center" aria-label="WhatsApp">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">
                  <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zM223.9 414.7c-33.1 0-65.5-8.9-94-25.8l-6.7-4-69.8 18.3L72 334.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
                </svg>
              </Link>
              {/* Other social icons would go here */}
            </div>
          </div>
          <div>
            <h4 className="font-label-bold text-lg mb-4 lg:mb-6">Quick Links</h4>
            <ul className="space-y-3 lg:space-y-4 opacity-80">
              <li><Link href="#home" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="#about-us" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="#destinations" className="hover:text-white transition-colors">Destinations</Link></li>
              <li><Link href="#our-services" className="hover:text-white transition-colors">Services</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-label-bold text-lg mb-4 lg:mb-6">Support</h4>
            <ul className="space-y-3 lg:space-y-4 opacity-80">
              <li><Link href="#" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="#contact-us" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>
          <div className="col-span-2 lg:col-span-1 pt-8 lg:pt-0 border-t border-white/10 lg:border-0">
            <h4 className="font-label-bold text-lg mb-4 lg:mb-6">Newsletter</h4>
            <p className="opacity-80 mb-4 text-sm">Subscribe for the latest travel updates and offers.</p>
            <div className="flex bg-white/10 rounded-full overflow-hidden p-1">
              <input type="email" placeholder="Your email" className="bg-transparent text-white px-4 py-2 outline-none w-full text-sm" />
              <button className="bg-surface-tint hover:bg-primary transition-colors text-white px-4 py-2 rounded-full text-sm font-label-bold">Subscribe</button>
            </div>
          </div>
        </div>
        <div className="max-w-[1280px] mx-auto px-grid-margin border-t border-white/10 pt-8 text-center text-sm opacity-60">
          <p>&copy; {new Date().getFullYear()} Genesis Travels and Tours International. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
