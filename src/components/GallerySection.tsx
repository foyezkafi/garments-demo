import { useState } from 'react';
import { GALLERY_ITEMS } from '../data/galleryData';
import { GalleryItem, PageId } from '../types';
import { Maximize2, Tag, ChevronLeft, ChevronRight, X, Image as ImageIcon, HelpCircle } from 'lucide-react';

interface GallerySectionProps {
  isFullView?: boolean;
  setActivePage?: (page: PageId) => void;
}

export default function GallerySection({ isFullView = false, setActivePage }: GallerySectionProps) {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Map user categories to user-friendly UI tab names
  const categoryMap: { [key: string]: string } = {
    'All': 'All Images',
    'factory-exterior': 'Factory exterior',
    'production-line': 'Production lines',
    'sewing-operators': 'Sewing operators',
    'textiles-fabrics': 'Textiles & fabrics',
    'apparel-products': 'Apparel products',
    'quality-control': 'Quality inspections',
    'shipping-packaging': 'Shipping & packaging',
    'buyer-meetings': 'Buyer meetings'
  };

  const getFilteredItems = (): GalleryItem[] => {
    if (activeFilter === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter(item => item.category === activeFilter);
  };

  const filteredItems = getFilteredItems();
  
  // If not full view (homepage version), restrict items to 8 key items representing the main factory
  const displayItems = isFullView ? filteredItems : GALLERY_ITEMS.slice(0, 8);

  const prevLightboxItem = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === null ? 0 : (prev - 1 + filteredItems.length) % filteredItems.length));
  };

  const nextLightboxItem = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % filteredItems.length));
  };

  return (
    <section id="factory-gallery-section" className={`w-full ${isFullView ? 'py-28 bg-gray-50' : 'py-20 bg-white border-b border-gray-100'}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Caption & Title block */}
        <div id="gallery-header-block" className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-3xl">
            <span className="block text-xs font-mono font-semibold tracking-widest text-gold-600 uppercase mb-3">
              PRODUCTION CATALOGUE
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-charcoal-900 leading-tight">
              A Visual Record of <span className="font-serif font-normal italic text-gold-600">Apparel Integrity</span>
            </h2>
            <p className="text-gray-500 mt-4 leading-relaxed text-sm sm:text-base font-light">
              We operate with total visual honesty. Browse through real-time photographs capturing our eco-friendly Gazipur factories, advanced German yarn looms, Juki computerized sewing setups, double-wall boxes packing, and corporate audits.
            </p>
          </div>

          {!isFullView && setActivePage && (
            <button
              id="view-all-gallery-btn"
              onClick={() => {
                setActivePage('gallery');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-3.5 bg-gradient-to-r from-gold-600 to-gold-500 text-charcoal-950 hover:bg-gold-500 font-display font-semibold text-xs tracking-widest uppercase rounded shadow hover:translate-y-[-1px] transition-all shrink-0 self-start md:self-auto"
            >
              Examine 30+ Images
            </button>
          )}
        </div>

        {/* Gallery Interactive Quick Filters (Only in the full view layout) */}
        {isFullView && (
          <div 
            id="gallery-filters-container"
            className="flex gap-2 overflow-x-auto pb-4 mb-12 scrollbar-thin border-b border-gray-100"
          >
            {Object.keys(categoryMap).map((key) => {
              const count = key === 'All' 
                ? GALLERY_ITEMS.length 
                : GALLERY_ITEMS.filter(item => item.category === key).length;
              return (
                <button
                  key={key}
                  onClick={() => setActiveFilter(key)}
                  className={`px-4 py-2 text-xs font-bold font-display tracking-wider uppercase rounded transition-all shrink-0 flex items-center gap-2 ${
                    activeFilter === key
                      ? 'bg-gold-600 text-white shadow-md'
                      : 'bg-white text-gray-500 border border-gray-100 hover:bg-gray-50'
                  }`}
                >
                  <span>{categoryMap[key]}</span>
                  <span className={`text-[10px] rounded px-1.5 py-0.5 font-mono ${activeFilter === key ? 'bg-gold-800 text-white' : 'bg-gray-100 text-gray-400'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* CSS Masonry Multi-Column Layout Grid */}
        <div id="masonry-gallery-container" className="masonry-grid">
          {displayItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setLightboxIndex(index)}
              className="masonry-item group cursor-pointer relative rounded overflow-hidden shadow-sm bg-white border border-gray-100 hover:shadow-xl hover:border-gold-400/30 transition-all duration-300"
            >
              {/* Card Image */}
              <div className="relative overflow-hidden bg-gray-50">
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  style={{ display: 'block' }}
                />
                
                {/* Responsive Dark Slide-in Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-charcoal-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                  <span className="flex items-center gap-1 text-[9px] font-mono font-semibold text-gold-400 uppercase tracking-widest mb-1.5">
                    <Tag className="w-3 h-3" /> {categoryMap[item.category] || item.category}
                  </span>
                  
                  <h4 className="text-white font-display font-bold text-sm tracking-wide leading-snug">
                    {item.title}
                  </h4>
                  
                  <p className="text-gray-300 text-[11px] leading-relaxed mt-1 font-light line-clamp-2">
                    {item.description}
                  </p>
                  
                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-gray-400">
                    <span className="flex items-center gap-1 text-white font-semibold">Examine Closer</span>
                    <Maximize2 className="w-3.5 h-3.5 text-gold-400" />
                  </div>
                </div>
              </div>

              {/* Minimal visible card foot (Only shown for brief context when not hovered) */}
              <div className="p-4 border-t border-gray-50 flex items-center justify-between group-hover:bg-gray-50/50 transition-colors">
                <div>
                  <h4 className="text-xs font-bold text-charcoal-900 group-hover:text-gold-600 transition-colors truncate">
                    {item.title}
                  </h4>
                  <span className="text-[9px] font-mono font-semibold text-gray-400 uppercase tracking-wider block mt-0.5">
                    ID: {item.id.toUpperCase()} • {categoryMap[item.category]}
                  </span>
                </div>
                <div className="w-6 h-6 rounded bg-gray-50 text-gray-400 group-hover:bg-gold-50 group-hover:text-gold-600 flex items-center justify-center transition-colors">
                  <Maximize2 className="w-3 h-3" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Live Visual Lightbox Slide-Viewer Modal */}
        {lightboxIndex !== null && (
          <div 
            id="gallery-lightbox-modal"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-950/95 backdrop-blur-md animate-fade-in"
          >
            {/* Close Lightbox Trigger */}
            <button
              id="lightbox-close-btn"
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 z-30 w-11 h-11 rounded-full bg-white/10 hover:bg-gold-500 hover:text-charcoal-950 text-white transition-all flex items-center justify-center hover:scale-105 border border-white/10"
              aria-label="Close photo lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Previous Slider trigger */}
            <button
              id="lightbox-prev-btn"
              onClick={prevLightboxItem}
              className="absolute left-4 md:left-8 z-30 w-12 h-12 rounded-full bg-white/5 hover:bg-gold-500 hover:text-charcoal-950 text-white transition-all flex items-center justify-center border border-white/15"
              aria-label="Previous photo in gallery"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Next Slider trigger */}
            <button
              id="lightbox-next-btn"
              onClick={nextLightboxItem}
              className="absolute right-4 md:right-8 z-30 w-12 h-12 rounded-full bg-white/5 hover:bg-gold-500 hover:text-charcoal-950 text-white transition-all flex items-center justify-center border border-white/15"
              aria-label="Next photo in gallery"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Central Lightbox Structural Box */}
            <div className="max-w-5xl w-full flex flex-col md:flex-row bg-charcoal-900 rounded-lg overflow-hidden border border-white/15 shadow-2xl">
              
              {/* Media viewer partition */}
              <div className="flex-1 max-h-[70vh] md:max-h-[80vh] flex items-center justify-center bg-black/40 relative">
                <img
                  src={filteredItems[lightboxIndex]?.url}
                  alt={filteredItems[lightboxIndex]?.title}
                  className="max-w-full max-h-[60vh] md:max-h-[75vh] object-contain p-2"
                  referrerPolicy="no-referrer"
                />
                
                {/* Numeric Indicator */}
                <div className="absolute bottom-4 left-4 bg-charcoal-950/80 border border-white/10 text-white text-[10px] font-mono px-3 py-1.5 rounded">
                  {lightboxIndex + 1} / {filteredItems.length}
                </div>
              </div>

              {/* Informative text panel partition */}
              <div className="w-full md:w-80 bg-charcoal-950 p-6 md:p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-white/10">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[9px] font-mono font-semibold text-gold-400 uppercase tracking-widest mb-3">
                    <Tag className="w-3 h-3" /> {categoryMap[filteredItems[lightboxIndex]?.category] || filteredItems[lightboxIndex]?.category}
                  </span>
                  
                  <h3 className="text-xl font-bold font-display text-white leading-tight mb-4">
                    {filteredItems[lightboxIndex]?.title}
                  </h3>
                  
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed font-light mb-6">
                    {filteredItems[lightboxIndex]?.description}
                  </p>

                  <div className="border-t border-white/10 pt-4 text-[10px] font-mono text-gray-500 flex flex-col gap-2">
                    <div>
                      <span className="text-gray-400">Location:</span> Gazipur Facility, Dhaka, BD
                    </div>
                    <div>
                      <span className="text-gray-400">Metadata ID:</span> {filteredItems[lightboxIndex]?.id.toUpperCase()}
                    </div>
                    <div>
                      <span className="text-gray-400">Camera Tech:</span> Hassleblad 100MP Industrial
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-white/10">
                  <p className="text-[10px] leading-relaxed text-gray-400 font-light italic">
                    *Our international buyers and brand managers are cordially invited to schedule fully-guided in-person tours of these production sections.
                  </p>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
