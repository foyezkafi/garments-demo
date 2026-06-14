import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ProductsSection from './components/ProductsSection';
import ProcessSection from './components/ProcessSection';
import GallerySection from './components/GallerySection';
import CertificationsSection from './components/CertificationsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { PageId } from './types';
import { Globe, Plane, Award, Quote, ChevronLeft, ChevronRight, CheckCircle2, Navigation, Ship } from 'lucide-react';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [inquiredProduct, setInquiredProduct] = useState<string>('');
  const [testimonialIndex, setTestimonialIndex] = useState<number>(0);

  // Auto-scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activePage]);

  // Handle product showroom inquiry triggers
  const handleInquireProduct = (productName: string) => {
    setInquiredProduct(productName);
    setActivePage('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Clear pre-populated inquiry on contact render reset
  useEffect(() => {
    if (activePage !== 'contact') {
      setInquiredProduct('');
    }
  }, [activePage]);

  const testimonials = [
    {
      quote: "The visual transparency and compliance facilities at Apex Garments are remarkable. We tracked less than 0.5% dimensional shrinkage across two million French-Terry hoodies shipped to Hamburg last autumn.",
      author: "Marie Schneider",
      title: "Senior Merchandise Planner",
      company: "Nordic Retail Group AG (Munich, Germany)",
      badge: "4.8M Pcs / Year Sourced"
    },
    {
      quote: "Apex Garments biological ETP wastewater recycling program matches top-tier European green covenants. They are easily our absolute cleanest and most reliable supply partner in South Asia.",
      author: "Jean-Pierre Laurent",
      title: "Global Sustainability Director",
      company: "Maison de l'Habillement (Paris, France)",
      badge: "LEED Platinum Auditor"
    },
    {
      quote: "Line SMV optimization and sleeve stitch accuracy is perfect. Their Gerber template CAD nesting system guarantees our designs are manufactured down to the exact target millimeter.",
      author: "Takashi Tanaka",
      title: "Chief Design Architect",
      company: "Kyoto Activewear Co., Ltd. (Tokyo, Japan)",
      badge: "High-Performance Division"
    }
  ];

  // Helper arrays for export destination countries
  const exportDestinations = [
    {
      region: "European Union",
      share: "54%",
      ports: "Hamburg, Rotterdam, Felixstowe, Genoa",
      transit: "24-28 Days",
      vesselLine: "Maersk Bulk Direct",
      colorClass: "border-blue-500/25 bg-blue-50"
    },
    {
      region: "North America",
      share: "32%",
      ports: "New York, Los Angeles, Savannah, Halifax",
      transit: "18-22 Days",
      vesselLine: "CMA CGM Pacific Route",
      colorClass: "border-red-500/25 bg-red-50"
    },
    {
      region: "East Asia & Japan",
      share: "10%",
      ports: "Tokyo, Osaka, Yokohama, Shanghai",
      transit: "10-12 Days",
      vesselLine: "Evergreen Asia Loop",
      colorClass: "border-purple-500/25 bg-purple-50"
    },
    {
      region: "Oceania & Americas",
      share: "4%",
      ports: "Melbourne, Sydney, Auckland, Santos",
      transit: "16-18 Days",
      vesselLine: "COSCO southern Cross",
      colorClass: "border-orange-500/25 bg-orange-50"
    }
  ];

  return (
    <div id="apex-applet-root" className="min-h-screen bg-charcoal-50 text-charcoal-900 flex flex-col justify-between">
      {/* 1. Global Header Navigation */}
      <Header activePage={activePage} setActivePage={setActivePage} />

      {/* 2. Main Page Render Engine */}
      <main className="flex-1">
        {activePage === 'home' && (
          <div id="home-view-group" className="animate-fade-in-up">
            {/* Hero Carousel Banner Section */}
            <Hero setActivePage={setActivePage} />

            {/* Concise About Factory Overview Snippet */}
            <AboutSection isFullView={false} setActivePage={setActivePage} />

            {/* Production capacity visual showcase is embedded inside AboutSection */}

            {/* Product categories synopsis with carousel */}
            <ProductsSection isFullView={false} setActivePage={setActivePage} onInquireProduct={handleInquireProduct} />

            {/* Interactive workflow preview */}
            <div className="bg-charcoal-950 py-16 text-center text-white border-y border-white/5">
              <div className="max-w-4xl mx-auto px-4">
                <span className="block text-[10px] font-mono text-gold-500 tracking-widest uppercase mb-2">VERTICAL COMPLIANCE SEAMS</span>
                <h3 className="text-2xl sm:text-3xl font-bold font-display leading-tight mb-4 text-white">
                  State-of-the-Art Swiss-Certified Machinery across Gazipur Floor
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 font-light leading-relaxed mb-6">
                  Our Juki sewing lines and automatic laser-Nest CAD setups operate on a high Standard Minute Value (SMV) control framework. This enables extreme throughput speeds while keeping defect ratios beneath 0.05%.
                </p>
                <button
                  id="home-tour-process-btn"
                  onClick={() => {
                    setActivePage('process');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-6 py-3 bg-gold-500 hover:bg-gold-400 text-charcoal-950 text-xs font-semibold tracking-widest uppercase rounded font-display transition-all"
                >
                  Inspect Our Machine Line
                </button>
              </div>
            </div>

            {/* Gallery teaser layout (renders 8 masonry images) */}
            <GallerySection isFullView={false} setActivePage={setActivePage} />

            {/* Direct Global Export Transit Countries Section */}
            <section id="export-destinations-section" className="w-full py-20 bg-charcoal-900 text-white relative">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(197,168,128,0.05),transparent_40%)] pointer-events-none" />
              <div className="max-w-7xl mx-auto px-4 md:px-8">
                
                <div className="max-w-2xl mb-12">
                  <span className="block text-xs font-mono font-semibold text-gold-500 tracking-widest uppercase mb-3">GLOBAL TRADING CHANNELS</span>
                  <h3 className="text-2xl sm:text-3xl font-bold font-display text-white">Direct Sea Cargo Access to Worldwide Retail Markets</h3>
                  <p className="text-gray-400 text-xs sm:text-sm mt-3.5 leading-relaxed font-light">
                    As Bangladesh stands as the second largest garments supplier globally, we operate direct container loading routes from our Gazipur warehouse down to Chittagong Port, bound safely for prime European, American, and Asian sea harbors.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {exportDestinations.map((dest, idx) => (
                    <div 
                      key={idx} 
                      className="bg-white/5 border border-white/10 rounded-lg p-5 sm:p-6 hover:border-gold-500/40 hover:bg-white/10 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex justify-between items-center mb-4">
                          <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest">{dest.region}</span>
                          <span className="text-xl font-extrabold text-gold-500">{dest.share} Share</span>
                        </div>
                        
                        <div className="flex flex-col gap-2 text-xs text-gray-300 font-light mt-4">
                          <div>
                            <span className="text-gray-500 block text-[10px] font-mono leading-none mb-1 uppercase">Primary Sea Ports</span>
                            <span className="font-medium text-white">{dest.ports}</span>
                          </div>
                          <div className="mt-2">
                            <span className="text-gray-500 block text-[10px] font-mono leading-none mb-1 uppercase">Est. Bulk Ocean Transit</span>
                            <span className="font-semibold text-emerald-400">{dest.transit}</span>
                          </div>
                        </div>
                      </div>

                      <div className="border-t border-white/10 mt-6 pt-3 flex items-center gap-2 text-[10px] font-mono text-gray-400">
                        <Ship className="w-3.5 h-3.5 text-gold-500" /> {dest.vesselLine}
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </section>

            {/* Testimonials Slider */}
            <section id="testimonials-section" className="w-full py-20 bg-white border-b border-gray-100 relative">
              <div className="max-w-5xl mx-auto px-4 md:px-8">
                
                <div className="text-center mb-10">
                  <span className="text-xs font-mono font-semibold text-gold-600 tracking-widest uppercase">INTERNATIONAL RETAIL AUDITS</span>
                  <h3 className="text-2xl sm:text-3xl font-bold font-display text-charcoal-900 mt-2">What Foreign Merchandise Managers Say</h3>
                </div>

                {/* Floating quote visual container */}
                <div className="relative bg-gray-50 border border-gray-100 rounded-xl p-8 sm:p-12 shadow-sm flex flex-col gap-6" id="testimonials-carousel-card">
                  <Quote className="w-16 h-16 text-gold-600/10 absolute top-4 left-4" />
                  
                  <blockquote className="text-gray-700 italic text-base sm:text-lg leading-relaxed text-center font-display max-w-3xl mx-auto z-10">
                    "{testimonials[testimonialIndex].quote}"
                  </blockquote>

                  <div className="text-center border-t border-gray-200 pt-6 z-10">
                    <span className="block text-sm font-bold text-charcoal-900 font-display">
                      {testimonials[testimonialIndex].author}
                    </span>
                    <span className="block text-xs text-gray-500 font-mono uppercase mt-0.5">
                      {testimonials[testimonialIndex].title}
                    </span>
                    <span className="block text-xs text-gold-600 uppercase font-bold tracking-widest mt-1">
                      {testimonials[testimonialIndex].company}
                    </span>
                  </div>

                  {/* Left and right trigger controls */}
                  <div className="absolute right-4 bottom-4 flex gap-2">
                    <button
                      id="testi-btn-prev"
                      onClick={() => setTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                      className="w-8 h-8 rounded bg-white hover:bg-gold-500 hover:text-charcoal-950 border border-gray-200 text-gray-600 transition-colors flex items-center justify-center shadow-sm"
                      aria-label="Previous Testimonial"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      id="testi-btn-next"
                      onClick={() => setTestimonialIndex((prev) => (prev + 1) % testimonials.length)}
                      className="w-8 h-8 rounded bg-white hover:bg-gold-500 hover:text-charcoal-950 border border-gray-200 text-gray-600 transition-colors flex items-center justify-center shadow-sm"
                      aria-label="Next Testimonial"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Indicator stamp */}
                  <div className="absolute left-6 bottom-4 bg-gold-600/10 text-gold-600 border border-gold-500/20 text-[9px] font-mono py-1 px-2.5 rounded font-bold">
                    {testimonials[testimonialIndex].badge}
                  </div>
                </div>

              </div>
            </section>

            {/* Compact CTA contact banner at base of Home */}
            <div className="bg-gradient-to-r from-charcoal-950 to-charcoal-900 text-white py-16 border-b border-white/5 relative overflow-hidden" id="bottom-contact-cta">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(197,168,128,0.05),transparent_40%)] pointer-events-none" />
              <div className="max-w-5xl mx-auto px-4 text-center">
                <span className="text-[10px] font-mono text-gold-400 tracking-widest uppercase block mb-2">INITIATE EXPORT DISCUSSIONS TODAY</span>
                <h3 className="text-2xl sm:text-3xl font-bold font-display mb-4 text-white">Need a Formal Bulk Cost Quotation or Sample Yarn Cards?</h3>
                <p className="text-xs sm:text-sm text-gray-400 font-light max-w-xl mx-auto leading-relaxed mb-8">
                  Get in touch with our Gazipur factory merchandising team directly. We provide completed tech logs within 48 hours for verified foreign apparel buyers.
                </p>
                <button
                  id="bottom-cta-btn"
                  onClick={() => {
                    setActivePage('contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-8 py-3.5 bg-gold-500 hover:bg-gold-400 text-charcoal-950 font-display font-semibold uppercase tracking-widest text-xs sm:text-sm rounded shadow-lg hover:shadow-gold-500/20 transition-all hover:translate-y-[-1px]"
                >
                  Launch Live Inquiry Estimator
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 2. About Factory View */}
        {activePage === 'about' && (
          <div className="animate-fade-in-up">
            {/* Banner overview */}
            <div className="w-full bg-charcoal-950 py-24 text-center text-white border-b border-white/5 relative">
              <div className="absolute inset-0 max-h-full overflow-hidden opacity-25">
                <img
                  src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=1920"
                  alt="Loom Textile rolls in factory warehouse"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-charcoal-950" />
              </div>
              
              <div className="max-w-4xl mx-auto px-4 relative z-10">
                <span className="block text-[10px] font-mono text-gold-400 tracking-widest uppercase mb-3">ABOUT CORNER</span>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-white mb-4">
                  The Gazipur Eco Manufacturing Complex
                </h1>
                <p className="text-xs sm:text-sm text-gray-300 font-light max-w-2xl mx-auto leading-relaxed">
                  How we operate 25,000 square meters of high-tech apparel sewing space focused entirely on safety compliance and carbon-neutral resource utilization.
                </p>
              </div>
            </div>

            <AboutSection isFullView={true} setActivePage={setActivePage} />
          </div>
        )}

        {/* 3. Products Showroom View */}
        {activePage === 'products' && (
          <div className="animate-fade-in-up">
            {/* Banner overview */}
            <div className="w-full bg-charcoal-950 py-24 text-center text-white border-b border-white/5 relative">
              <div className="absolute inset-0 max-h-full overflow-hidden opacity-25">
                <img
                  src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=1920"
                  alt="Apparel rails inside boutique warehouse"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-charcoal-950" />
              </div>
              
              <div className="max-w-4xl mx-auto px-4 relative z-10">
                <span className="block text-[10px] font-mono text-gold-400 tracking-widest uppercase mb-3">EXAMINABLE EXPORT SAMPLES</span>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-white mb-4">
                  Apparel Portfolio
                </h1>
                <p className="text-xs sm:text-sm text-gray-300 font-light max-w-2xl mx-auto leading-relaxed">
                  Browse through T-Shirts, Polos, Hoodies, Technical Jackets, Sportswear, and Children’s Wear. Tap on any card to examine material weight sheets.
                </p>
              </div>
            </div>

            <ProductsSection isFullView={true} setActivePage={setActivePage} onInquireProduct={handleInquireProduct} />
          </div>
        )}

        {/* 4. Manufacturing Process View */}
        {activePage === 'process' && (
          <div className="animate-fade-in-up">
            {/* Banner overview */}
            <div className="w-full bg-charcoal-950 py-24 text-center text-white border-b border-white/5 relative">
              <div className="absolute inset-0 max-h-full overflow-hidden opacity-25">
                <img
                  src="https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&q=80&w=1920"
                  alt="Industrial knitting spindles rotating"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-charcoal-950" />
              </div>
              
              <div className="max-w-4xl mx-auto px-4 relative z-10">
                <span className="block text-[10px] font-mono text-gold-400 tracking-widest uppercase mb-3">SEAM BY SEAM</span>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-white mb-4">
                  The Apparel Engineering Paradigm
                </h1>
                <p className="text-xs sm:text-sm text-gray-300 font-light max-w-2xl mx-auto leading-relaxed">
                  Step-by-step layout of how we transform long-staple organic cotton threads into retail-ready apparel boxing bound safe for shipping lanes.
                </p>
              </div>
            </div>

            <ProcessSection />
          </div>
        )}

        {/* 5. Gallery View (All 33 images masonry) */}
        {activePage === 'gallery' && (
          <div className="animate-fade-in-up">
            {/* Banner overview */}
            <div className="w-full bg-charcoal-950 py-24 text-center text-white border-b border-white/5 relative">
              <div className="absolute inset-0 max-h-full overflow-hidden opacity-25">
                <img
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1920"
                  alt="Sewer handling sewing machine needles"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-charcoal-950" />
              </div>
              
              <div className="max-w-4xl mx-auto px-4 relative z-10">
                <span className="block text-[10px] font-mono text-gold-400 tracking-widest uppercase mb-3">HIGH DENSITY CATALOGUE</span>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-white mb-4">
                  Industrial Photographic Board
                </h1>
                <p className="text-xs sm:text-sm text-gray-300 font-light max-w-2xl mx-auto leading-relaxed">
                  30+ professional garments factory images in a responsive masonry layout. Filters allow inspecting sewers, quality laboratories, and containers.
                </p>
              </div>
            </div>

            <GallerySection isFullView={true} setActivePage={setActivePage} />
          </div>
        )}

        {/* 6. Certifications View */}
        {activePage === 'certifications' && (
          <div className="animate-fade-in-up">
            {/* Banner overview */}
            <div className="w-full bg-charcoal-950 py-24 text-center text-white border-b border-white/5 relative">
              <div className="absolute inset-0 max-h-full overflow-hidden opacity-25">
                <img
                  src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1920"
                  alt="Foreign buyers in meeting room"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-charcoal-950" />
              </div>
              
              <div className="max-w-4xl mx-auto px-4 relative z-10">
                <span className="block text-[10px] font-mono text-gold-400 tracking-widest uppercase mb-3">REGULATORY ACCREDITATION</span>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-white mb-4">
                  Customs Verification Stamps
                </h1>
                <p className="text-xs sm:text-sm text-gray-300 font-light max-w-2xl mx-auto leading-relaxed">
                  Review our active accreditations with Oeko-Tex Standard 100, GOTS certified organic blends, WRAP Platinum certificates, and BSCI social compliance scores.
                </p>
              </div>
            </div>

            <CertificationsSection />
          </div>
        )}

        {/* 7. Contact View */}
        {activePage === 'contact' && (
          <div className="animate-fade-in-up">
            {/* Banner overview */}
            <div className="w-full bg-charcoal-950 py-24 text-center text-white border-b border-white/5 relative">
              <div className="absolute inset-0 max-h-full overflow-hidden opacity-25">
                <img
                  src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1920"
                  alt="Corporate handshake and documents desk"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-charcoal-950" />
              </div>
              
              <div className="max-w-4xl mx-auto px-4 relative z-10">
                <span className="block text-[10px] font-mono text-gold-400 tracking-widest uppercase mb-3">BULK DISPATCH CENTER</span>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-white mb-4">
                  Inquire Export Pricing Sheets
                </h1>
                <p className="text-xs sm:text-sm text-gray-300 font-light max-w-2xl mx-auto leading-relaxed">
                  Set target sliders, choose fabric weights, and instantly calculate material tonnage. Schedule dynamic virtual showroom meetings with our Gazipur coordinators.
                </p>
              </div>
            </div>

            <ContactSection initialProductName={inquiredProduct} isFullView={true} />
          </div>
        )}
      </main>

      {/* 3. Global Footer Layout */}
      <Footer setActivePage={setActivePage} />
    </div>
  );
}
