import { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Play, Server, ShieldCheck, Factory, Award } from 'lucide-react';
import { PageId } from '../types';

interface HeroProps {
  setActivePage: (page: PageId) => void;
}

interface SlideItem {
  image: string;
  subTitle: string;
  title: string;
  highlight: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  targetPage: PageId;
}

export default function Hero({ setActivePage }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides: SlideItem[] = [
    {
      image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=90&w=1920',
      subTitle: 'LEED PLATINUM CERTIFIED FACTORY • BANGLADESH',
      title: 'Precision Sewing, Sustainable Future',
      highlight: 'Global Scale.',
      description: 'Bangladesh’s premier eco-friendly apparel manufacturer. Supplying luxury knitwear, premium sportswear, and custom outer jackets to elite retailers worldwide.',
      primaryCta: 'Explore Products',
      secondaryCta: 'Tour Our Factory',
      targetPage: 'products',
    },
    {
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=90&w=1920',
      subTitle: 'STATE-OF-THE-ART INDUSTRIAL LINES',
      title: 'Automated Lean Spreading & Cutting Assemblies',
      highlight: 'Zero Defect.',
      description: 'Equipped with German computerized knitting, custom laser-guided CAD outlines, and high-efficiency standard minute value sewing systems.',
      primaryCta: 'Our Manufacturing',
      secondaryCta: 'View Certifications',
      targetPage: 'process',
    },
    {
      image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=90&w=1920',
      subTitle: 'PREMIUM EXPORT PRODUCTION PACK',
      title: 'From Organic Fiber to Finished Cartons',
      highlight: '100% Compliant.',
      description: 'Every yarn and seam meets rigorous international standards. Certified by BSCI, WRAP, GOTS, Oeko-Tex, and SEDEX with full vertical transparency.',
      primaryCta: 'Browse Gallery',
      secondaryCta: 'Contact Our Merchandisers',
      targetPage: 'gallery',
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <section id="hero-slider-section" className="relative h-screen min-h-[650px] w-full overflow-hidden bg-charcoal-950">
      {/* Background Images with transitions */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          {/* Visual gradient overlay for maximum legibility */}
          <div className="absolute inset-0 gradient-overlay-dark" />
        </div>
      ))}

      {/* Hero Content Overlays */}
      <div className="absolute inset-0 flex flex-col justify-center z-10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 w-full mt-16">
          <div className="max-w-3xl">
            {/* Little Tech Indicator Tag */}
            <div 
              className="inline-flex items-center gap-2 bg-gold-600/20 border border-gold-500/30 px-3.5 py-1.5 rounded-full mb-6 text-gold-400 font-mono text-[10px] sm:text-xs tracking-wider uppercase animate-fade-in-up"
              id="hero-badge-tag"
            >
              <span className="w-2 h-2 bg-green-500 rounded-full animate-ping"></span>
              {slides[currentSlide].subTitle}
            </div>

            {/* Main Title Statement */}
            <h1 
              id="hero-main-title"
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-display text-white leading-tight mb-6"
            >
              {slides[currentSlide].title} <br className="hidden md:inline" />
              <span className="text-gold-500 font-serif font-normal italic pr-2">{slides[currentSlide].highlight}</span>
            </h1>

            {/* Description Body */}
            <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed mb-8 max-w-2xl font-light">
              {slides[currentSlide].description}
            </p>

            {/* Hero Interactive Commands */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                id="hero-cta-primary"
                onClick={() => {
                  setActivePage(slides[currentSlide].targetPage);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group px-6 py-3.5 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-charcoal-950 font-display font-semibold text-xs sm:text-sm tracking-widest uppercase transition-all duration-300 rounded shadow-lg shadow-gold-600/15 flex items-center gap-2 hover:translate-y-[-2px]"
              >
                {slides[currentSlide].primaryCta}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>

              <button
                id="hero-cta-secondary"
                onClick={() => {
                  setActivePage('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-6 py-3.5 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-display font-semibold text-xs sm:text-sm tracking-widest uppercase transition-all duration-300 rounded backdrop-blur-sm hover:translate-y-[-2px]"
              >
                {slides[currentSlide].secondaryCta}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Directional Slider Controllers */}
      <div className="absolute bottom-8 right-4 md:right-8 z-20 flex items-center gap-2">
        <button
          id="hero-btn-prev"
          onClick={prevSlide}
          className="w-11 h-11 rounded-full border border-white/20 bg-charcoal-950/40 hover:bg-gold-500 hover:text-charcoal-950 text-white transition-all duration-300 flex items-center justify-center backdrop-blur-sm"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          id="hero-btn-next"
          onClick={nextSlide}
          className="w-11 h-11 rounded-full border border-white/20 bg-charcoal-950/40 hover:bg-gold-500 hover:text-charcoal-950 text-white transition-all duration-300 flex items-center justify-center backdrop-blur-sm"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Visual Slide Dot Indicators */}
      <div className="absolute bottom-8 left-4 md:left-8 z-20 flex items-center gap-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`transition-all duration-500 ${
              idx === currentSlide ? 'w-10 h-2 bg-gold-500 rounded' : 'w-2.5 h-2.5 bg-white/30 hover:bg-white/60 rounded-full'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Embedded Stats Bar at the bottom in corporate format */}
      <div className="absolute bottom-0 left-0 right-0 z-15 bg-gradient-to-t from-charcoal-950 via-charcoal-950/80 to-transparent pt-32 pb-4 hidden xl:block">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-4 gap-8 border-t border-white/5 pt-6 font-display">
          <div className="flex gap-4 items-start">
            <Factory className="w-6 h-6 text-gold-500 shrink-0 mt-0.5" />
            <div>
              <span className="block text-2xl font-bold text-white leading-none">45,000,000+</span>
              <span className="block text-xs font-mono text-gray-400 uppercase mt-1 tracking-wider">Garments Exported / Year</span>
            </div>
          </div>
          
          <div className="flex gap-4 items-start">
            <Award className="w-6 h-6 text-gold-500 shrink-0 mt-0.5" />
            <div>
              <span className="block text-2xl font-bold text-white leading-none">LEED Platinum</span>
              <span className="block text-xs font-mono text-gray-400 uppercase mt-1 tracking-wider">1st Eco-Campus in Gazipur</span>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <ShieldCheck className="w-6 h-6 text-gold-500 shrink-0 mt-0.5" />
            <div>
              <span className="block text-2xl font-bold text-white leading-none">100% Safe Work</span>
              <span className="block text-xs font-mono text-gray-400 uppercase mt-1 tracking-wider">Zero Incident Fire & Structural</span>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <Server className="w-6 h-6 text-gold-500 shrink-0 mt-0.5" />
            <div>
              <span className="block text-2xl font-bold text-white leading-none">8,500+ Experts</span>
              <span className="block text-xs font-mono text-gray-400 uppercase mt-1 tracking-wider">Continuous Lean Skilled workforce</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
