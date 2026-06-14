import { useState, useEffect } from 'react';
import { Menu, X, Globe, Mail, Shirt, Award } from 'lucide-react';
import { PageId } from '../types';

interface HeaderProps {
  activePage: PageId;
  setActivePage: (page: PageId) => void;
}

export default function Header({ activePage, setActivePage }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Factory' },
    { id: 'products', label: 'Products' },
    { id: 'process', label: 'Manufacturing' },
    { id: 'gallery', label: 'Visual Gallery' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact & Inquiry' },
  ];

  const handleNavClick = (pageId: PageId) => {
    setActivePage(pageId);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      id="main-app-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-charcoal-950/95 backdrop-blur-md border-b border-white/5 py-4 shadow-lg'
          : 'bg-gradient-to-b from-charcoal-950/80 to-transparent py-6'
      }`}
    >
      {/* Top micro-bar for prestige detail (hides on scroll for sleekness) */}
      <div 
        className={`max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center text-[10px] sm:text-xs font-mono text-gold-500/80 transition-all duration-300 ${
          isScrolled ? 'h-0 opacity-0 overflow-hidden mb-0' : 'h-6 opacity-100 mb-2 border-b border-white/5 pb-2'
        }`}
      >
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5" /> Est. 2008 • Dhaka, Bangladesh
          </span>
          <span className="hidden md:inline">| Compliant LEED Platinum Factory Campus</span>
        </div>
        <div className="flex items-center gap-4">
          <a href="mailto:export@bangladeshgarments.com" className="hover:text-white transition-colors flex items-center gap-1">
            <Mail className="w-3.5 h-3.5" /> export@bangladeshgarments.com
          </a>
          <span className="hidden sm:inline">• Export Capacity: 45M Pcs/Year</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
        {/* Logo Section */}
        <div 
          onClick={() => handleNavClick('home')} 
          className="flex items-center gap-2.5 cursor-pointer group"
          id="header-logo-wrapper"
        >
          <div className="relative w-10 h-10 bg-gold-600 rounded flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:bg-gold-500 transition-colors">
            <Shirt className="w-5.5 h-5.5" />
            <div className="absolute -bottom-1 -right-1 bg-white text-charcoal-950 text-[8px] font-mono font-black px-1 rounded-sm border border-gold-600">
              BD
            </div>
          </div>
          <div>
            <span className="block text-sm font-semibold tracking-widest text-white uppercase font-display group-hover:text-gold-500 transition-colors">
              APEX GARMENTS
            </span>
            <span className="block text-[9px] font-mono tracking-widest text-gray-400 uppercase">
              Bangladesh Ltd • Premium Export
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => (
            <button
              key={link.id}
              id={`nav-link-${link.id}`}
              onClick={() => handleNavClick(link.id)}
              className={`px-3 py-2 text-xs font-medium tracking-wider uppercase font-display transition-all duration-300 rounded ${
                activePage === link.id
                  ? 'text-white bg-gold-600/25 border-b-2 border-gold-500 font-semibold'
                  : 'text-gray-300 hover:text-white hover:bg-white/5'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Quick Tech Pack CTA */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            id="header-cta-techpack"
            onClick={() => handleNavClick('contact')}
            className="px-4 py-2 text-xs font-semibold tracking-wider text-charcoal-950 uppercase transition-all duration-300 bg-gold-500 hover:bg-gold-400 font-display rounded shadow-md hover:shadow-gold-500/10 hover:translate-y-[-1px]"
          >
            Inquire Now
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          id="mobile-menu-toggle-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-1.5 text-gray-300 hover:text-white lg:hidden transition-colors"
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Sidebar Overlay Drawer */}
      <div
        id="mobile-nav-panel"
        className={`fixed inset-y-0 right-0 w-full max-w-sm bg-charcoal-950/98 backdrop-blur-lg z-40 border-l border-white/10 p-6 flex flex-col justify-between transition-all duration-500 shadow-2xl lg:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full pointer-events-none'
        }`}
        style={{ top: '0', height: '100vh' }}
      >
        <div className="flex flex-col gap-8 mt-16">
          <div className="border-b border-white/5 pb-4">
            <span className="text-[10px] font-mono text-gold-500 tracking-widest uppercase">Navigation Menu</span>
          </div>
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <button
                key={link.id}
                id={`mobile-nav-link-${link.id}`}
                onClick={() => handleNavClick(link.id)}
                className={`py-3 px-4 text-left font-display font-medium text-base tracking-wider uppercase rounded transition-all ${
                  activePage === link.id
                    ? 'text-white bg-gold-600/20 border-l-4 border-gold-500 pl-6'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/5 pt-6 font-mono text-xs">
          <div className="flex items-center gap-2 text-gold-500">
            <Award className="w-4 h-4" /> LEED Platinum Certified
          </div>
          <p className="text-gray-400 text-[11px] leading-relaxed">
            Planners and buyers are welcome to tour our smart facilities in Gazipur, Dhaka, Bangladesh.
          </p>
          <button
            id="mobile-sidebar-cta"
            onClick={() => handleNavClick('contact')}
            className="w-full py-3 bg-gold-500 text-charcoal-950 font-semibold font-display uppercase tracking-widest text-xs rounded hover:bg-gold-400 text-center shadow"
          >
            Submit Bulk Inquiry
          </button>
        </div>
      </div>
    </header>
  );
}
