import { useState } from 'react';
import { PRODUCT_ITEMS } from '../data/productData';
import { ProductItem, PageId } from '../types';
import { Scale, Box, CheckCircle2, ChevronRight, X, Info, HelpCircle } from 'lucide-react';

interface ProductsSectionProps {
  isFullView?: boolean;
  setActivePage?: (page: PageId) => void;
  onInquireProduct?: (productName: string) => void;
}

export default function ProductsSection({ isFullView = false, setActivePage, onInquireProduct }: ProductsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const categories = ['All', 'T-Shirts', 'Polo Shirts', 'Hoodies', 'Jackets', 'Sportswear', 'Uniforms', 'Kids Wear'];

  const filteredProducts = selectedCategory === 'All'
    ? PRODUCT_ITEMS
    : PRODUCT_ITEMS.filter(prod => prod.category === selectedCategory);

  const displayProducts = isFullView ? filteredProducts : PRODUCT_ITEMS.slice(0, 4);

  const handleProductInquiry = (productName: string) => {
    setSelectedProduct(null);
    if (onInquireProduct) {
      onInquireProduct(productName);
    }
  };

  return (
    <section id="products-showroom-section" className={`w-full ${isFullView ? 'py-28 bg-white' : 'py-20 bg-gray-50 border-b border-gray-100'}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header Block */}
        <div id="products-header-block" className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="block text-xs font-mono font-semibold tracking-widest text-gold-600 uppercase mb-3">APEX CATALOGUE</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-charcoal-900 leading-tight">
              Export Apparel <span className="font-serif font-normal italic text-gold-600">Premium Range</span>
            </h2>
            <p className="text-gray-500 text-sm mt-3.5 leading-relaxed font-light">
              We process high-grade combed yarns into world-class apparel collections. Explore our major categories to review compositions, standard fabric weights, and minimum ordering guides.
            </p>
          </div>
          
          {/* Active View Quick-Actions */}
          {!isFullView && setActivePage && (
            <button
              id="view-all-products-btn"
              onClick={() => {
                setActivePage('products');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-3 border-b-2 border-gold-500 text-gold-600 hover:text-white hover:bg-gold-600 font-display font-bold text-xs tracking-widest uppercase rounded shadow transition-all shrink-0 self-start md:self-auto"
            >
              See All 7 Ranges
            </button>
          )}
        </div>

        {/* Product Category Filter Controls (Only in Full View) */}
        {isFullView && (
          <div 
            id="product-category-filters-scroller"
            className="flex gap-2 mb-12 overflow-x-auto pb-4 scrollbar-thin border-b border-gray-100"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2.5 rounded text-xs font-bold font-display tracking-wider uppercase transition-all duration-300 shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-gold-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Product Cards Grid */}
        <div id="products-cards-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {displayProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => setSelectedProduct(product)}
              className="bg-white border border-gray-100 rounded overflow-hidden shadow-sm hover:shadow-lg hover:border-gold-400/40 transition-all cursor-pointer group flex flex-col justify-between"
            >
              {/* Image box with visual tags */}
              <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 shrink-0">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Overlay Tag */}
                <span className="absolute top-4 left-4 bg-charcoal-900/90 text-white text-[9px] font-mono tracking-widest uppercase py-1 px-2.5 rounded border border-white/10">
                  {product.category}
                </span>

                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-white text-xs font-semibold uppercase tracking-wider flex items-center gap-1">
                    Quick Specs Matrix <ChevronRight className="w-4 h-4 text-gold-400" />
                  </span>
                </div>
              </div>

              {/* Text Highlights */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-charcoal-900 group-hover:text-gold-600 tracking-tight transition-colors line-clamp-1">
                    {product.name}
                  </h3>
                  <p className="text-xs text-gray-400 mt-1 uppercase font-mono">
                    MOQ: {product.specs.moq}
                  </p>
                  <p className="text-xs text-gray-500 mt-3 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>
                </div>
                
                <div className="mt-5 pt-4 border-t border-gray-50 flex items-center justify-between text-[11px] font-mono text-gray-400">
                  <span>Wt: {product.specs.weight.split(' ')[0]} GSM</span>
                  <span className="text-gold-500 hover:underline hover:text-gold-700 font-bold uppercase tracking-widest">
                    Quick View
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Detail Showcase Lightbox Modal Overlay Drawer */}
        {selectedProduct && (
          <div 
            id="product-lightbox-modal"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-950/90 backdrop-blur-sm animate-fade-in"
          >
            <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-white/10 relative">
              
              {/* Close Button */}
              <button
                id="product-modal-close"
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-charcoal-950/20 hover:bg-gold-500 hover:text-charcoal-950 text-charcoal-950 transition-colors flex items-center justify-center border border-charcoal-950/10"
                aria-label="Close product specs modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                
                {/* Left Side: Large Photo */}
                <div className="md:col-span-5 relative aspect-[4/5] bg-gray-100">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/45 to-transparent" />
                  <span className="absolute bottom-4 left-4 bg-gold-600 text-white text-[10px] font-mono tracking-wider font-semibold uppercase py-1 px-3 rounded">
                    COMPLIANT PRODUCTION
                  </span>
                </div>

                {/* Right Side: Specifications and details sheets */}
                <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-gold-600 tracking-widest uppercase block mb-1">
                      {selectedProduct.category} COLLECTION
                    </span>
                    <h3 className="text-2xl font-bold font-display text-charcoal-900 leading-tight mb-4">
                      {selectedProduct.name}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed font-light mb-6">
                      {selectedProduct.description}
                    </p>

                    {/* Features checklist bullets */}
                    <div className="mb-6">
                      <span className="text-xs font-mono font-bold text-charcoal-900 uppercase block mb-3">Core Apparel Merits</span>
                      <div className="flex flex-col gap-2">
                        {selectedProduct.highlights.map((h, i) => (
                          <div key={i} className="flex gap-2 items-start">
                            <CheckCircle2 className="w-4 h-4 text-gold-600 mt-0.5 shrink-0" />
                            <span className="text-xs text-gray-500 leading-normal">{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Specification matrix table */}
                    <div className="border border-gray-100 rounded overflow-hidden mb-6">
                      <div className="grid grid-cols-3 bg-gray-50 py-2 px-3 border-b border-gray-100 text-[10px] font-mono uppercase text-gray-400">
                        <span>Specification Attribute</span>
                        <span className="col-span-2">Approved Standard Detail</span>
                      </div>
                      
                      <div className="grid grid-cols-3 py-2 px-3 border-b border-gray-100 text-xs">
                        <span className="font-mono text-gray-400">Composition</span>
                        <span className="col-span-2 text-charcoal-900 font-semibold">{selectedProduct.specs.composition}</span>
                      </div>

                      <div className="grid grid-cols-3 py-2 px-3 border-b border-gray-100 text-xs">
                        <span className="font-mono text-gray-400">Fabric Weight</span>
                        <span className="col-span-2 text-charcoal-900 font-semibold">{selectedProduct.specs.weight}</span>
                      </div>

                      <div className="grid grid-cols-3 py-2 px-3 border-b border-gray-100 text-xs">
                        <span className="font-mono text-gray-400">Sizing Range</span>
                        <span className="col-span-2 text-charcoal-900 font-semibold">{selectedProduct.specs.sizes}</span>
                      </div>

                      <div className="grid grid-cols-3 py-2 px-3 text-xs">
                        <span className="font-mono text-gray-400">Bulk MOQ</span>
                        <span className="col-span-2 text-gold-600 font-bold font-mono">{selectedProduct.specs.moq}</span>
                      </div>
                    </div>
                  </div>

                  {/* Modal CTA */}
                  <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                    <button
                      id="lightbox-inquire-cta-btn"
                      onClick={() => handleProductInquiry(selectedProduct.name)}
                      className="flex-1 py-3 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-charcoal-950 font-display font-semibold text-xs tracking-widest uppercase rounded shadow transition-all text-center hover:translate-y-[-1px]"
                    >
                      Draft Bulk Inquiry
                    </button>
                    <button
                      id="specs-download-dummy"
                      onClick={() => alert(`Technical sheets for ${selectedProduct.name} downloaded successfully.`)}
                      className="px-4 py-3 border border-gray-300 text-gray-600 hover:bg-gray-100 rounded text-xs font-semibold uppercase tracking-widest transition-all"
                    >
                      Download Tech-Pack (.PDF)
                    </button>
                  </div>

                </div>

              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
