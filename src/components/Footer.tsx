import { Shirt, Globe, Mail, Phone, Shield, ArrowUp, Heart, MapPin } from 'lucide-react';
import { PageId } from '../types';

interface FooterProps {
  setActivePage: (page: PageId) => void;
}

export default function Footer({ setActivePage }: FooterProps) {
  const handleFooterNav = (pageId: PageId) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks: { label: string; page: PageId }[] = [
    { label: 'Corporate Office', page: 'about' },
    { label: 'Export Catalog', page: 'products' },
    { label: 'Vertical Flow', page: 'process' },
    { label: 'Pristine Grid', page: 'gallery' },
    { label: 'Global Compliance', page: 'certifications' },
    { label: 'Inquiry Desk', page: 'contact' }
  ];

  return (
    <footer id="global-application-footer" className="bg-charcoal-950 text-gray-400 border-t border-white/5 pt-20 pb-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(197,168,128,0.03),transparent_40%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Core footer columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/5" id="footer-links-grid">
          
          {/* Column 1: Company Brief (md:col-span-4) */}
          <div className="md:col-span-5 flex flex-col gap-6">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleFooterNav('home')}>
              <div className="w-10 h-10 bg-gold-600 rounded flex items-center justify-center text-white font-bold text-lg">
                <Shirt className="w-5.5 h-5.5" />
              </div>
              <div>
                <span className="block text-sm font-semibold tracking-widest text-white uppercase font-display">
                  APEX GARMENTS
                </span>
                <span className="block text-[9px] font-mono tracking-widest text-gold-400/80 uppercase">
                  Bangladesh Ltd • Sustainable Elite
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm leading-relaxed text-gray-405 font-light" id="footer-bio-desc">
              From our flagship LEED Platinum certified industrial campus in Gazipur, Dhaka, we engineering and ship over 45 million high-precision outerwear and knit garments annually to leading retailers across Europe and North America.
            </p>

            {/* Regulatory small indicator */}
            <div className="flex flex-wrap gap-2 items-center text-[10px] font-mono mt-2 select-none">
              <span className="bg-white/5 border border-white/10 px-2.5 py-1 text-white rounded">GOTS certified</span>
              <span className="bg-white/5 border border-white/10 px-2.5 py-1 text-white rounded">BSCI A-Grade</span>
              <span className="bg-white/5 border border-white/10 px-2.5 py-1 text-white rounded">LEED Platinum</span>
            </div>
          </div>

          {/* Column 2: Quick Links Directory (md:col-span-3) */}
          <div className="md:col-span-3 flex flex-col gap-5">
            <span className="text-xs font-mono font-bold tracking-widest text-white uppercase">Corporate Links</span>
            <ul className="flex flex-col gap-2.5 text-xs font-display">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <button
                    id={`footer-dir-link-${idx}`}
                    onClick={() => handleFooterNav(link.page)}
                    className="hover:text-gold-400 font-medium transition-colors cursor-pointer text-left block"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact quick directory (md:col-span-4) */}
          <div className="md:col-span-4 flex flex-col gap-5 text-xs font-mono">
            <span className="text-xs font-mono font-bold tracking-widest text-white uppercase">Primary Contact</span>
            
            <div className="flex flex-col gap-3">
              <span className="flex items-start gap-2.5 leading-relaxed font-light">
                <MapPin className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                <span>
                  Plot 359-361, Chandra, Gazipur,<br />
                  Dhaka, Bangladesh.
                </span>
              </span>

              <a href="mailto:export@bangladeshgarments.com" className="flex items-center gap-2.5 hover:text-white transition-colors leading-none pr-1">
                <Mail className="w-4 h-4 text-gold-500" /> export@bangladeshgarments.com
              </a>

              <a href="tel:+880299663592" className="flex items-center gap-2.5 hover:text-white transition-colors leading-none pr-1">
                <Phone className="w-4 h-4 text-gold-500" /> +880 (2) 9966-3592
              </a>
            </div>

            <div className="border-t border-white/5 pt-4">
              <span className="text-gray-400 block mb-1">Business Hours:</span>
              <span className="block text-gray-500 font-light leading-snug">09:00 - 18:00 GMT+6 (Saturday - Thursday)</span>
            </div>
          </div>

        </div>

        {/* Global base credentials & scroll-to-top */}
        <div id="footer-base-rights" className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 text-[11px] font-mono text-gray-500">
          <div>
            &copy; 2026 Apex Garments Bangladesh Ltd. All Rights Reserved. Fully Certified LEED Platinum.
          </div>
          
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1">
              Crafted in Gazipur with <Heart className="w-3.5 h-3.5 text-gold-500 fill-gold-500" /> for Global Fashion
            </span>
            <button
              id="footer-scroll-to-top"
              onClick={scrollToTop}
              className="w-8 h-8 rounded bg-white/5 hover:bg-gold-500 hover:text-charcoal-950 text-white transition-all flex items-center justify-center border border-white/10"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
