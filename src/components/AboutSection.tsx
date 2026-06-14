import { useState } from 'react';
import { Shield, Sparkles, Sprout, Heart, Milestone, Layers, CheckCircle2 } from 'lucide-react';
import { PageId } from '../types';

interface AboutSectionProps {
  isFullView?: boolean;
  setActivePage?: (page: PageId) => void;
}

export default function AboutSection({ isFullView = false, setActivePage }: AboutSectionProps) {
  const [activeTab, setActiveTab] = useState<'mission' | 'capacity' | 'sustainability'>('mission');

  const capacityMetrics = [
    { label: 'Annual Export Production', value: '45,000,000 Pcs', subtext: 'Knit & woven bulk garments shipped globally.' },
    { label: 'Active Sewing Operations', value: '52 Lean Lines', subtext: 'Fitted with digital Juki monitoring pods.' },
    { label: 'LEED rating score', value: '92 Points', subtext: 'Ranked in the top 5% cleanest plants globally.' },
    { label: 'Zero-Waste Water Recycled', value: '100% Effluent', subtext: 'In-house biological ETP recycling system.' },
    { label: 'Design Bureau output', value: '400+ Designs', subtext: 'Fashion collections produced every quarter.' },
    { label: 'Global Retailers Served', value: '140+ Brands', subtext: 'A-grade retailers in USA, Europe & Japan.' }
  ];

  const highlights = [
    { title: 'Premium Fabric Sourcing', desc: 'Direct contracts with organic cotton mills in Egypt and eco-friendly yarn spinners.', icon: Sprout },
    { title: 'Zero Compromise Safety', desc: 'Full-span fire safety sprinking, seismic reinforcement, and ACCORD certified structural soundness.', icon: Shield },
    { title: 'High SMV Optimization', desc: 'Continuous lean-manufacturing coaching to maximize product finish and line throughput.', icon: Layers },
    { title: 'Worker Health & Welfare', desc: 'On-site medical clinics, pediatric nursery childcare, and free dynamic lunch facilities.', icon: Heart }
  ];

  return (
    <section id="about-factory-section" className={`w-full ${isFullView ? 'py-28 bg-charcoal-50' : 'py-20 bg-white border-b border-gray-100'}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Title Header */}
        <div id="about-title-wrapper" className="max-w-3xl mb-16 animate-fade-in-up">
          <span className="block text-xs font-mono font-semibold tracking-widest text-gold-600 uppercase mb-3">
            {isFullView ? 'CORPORATE PROFILE' : 'COMPANY OVERVIEW'}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-charcoal-900 leading-tight mb-6">
            Leading Bangladesh Appareleering with <span className="font-serif font-normal italic text-gold-600">Uncompromising Compliance</span> & Heavy Technology
          </h2>
          <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
            Established in 2008 in Gazipur, Dhaka, Apex Garments Bangladesh is at the forefront of sustainable outerwear, casual wear, and technical sportswear crafting. We bridge the gap between creative global fashion houses and scalable ethical bulk output.
          </p>
        </div>

        {/* 2-Column Core Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Factory Visuals and layered badges */}
          <div className="lg:col-span-5 relative group" id="about-visuals-wrapper">
            <div className="aspect-[3/4] w-full rounded overflow-hidden shadow-2xl relative">
              <img
                src="https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&q=80&w=800"
                alt="Bangladesh Garments Factory Interior"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent" />
            </div>

            {/* Overlapping Floating Stats Card */}
            <div 
              div-id="floating-green-factory"
              className="absolute -bottom-6 -right-4 sm:-right-6 bg-charcoal-900 text-white p-6 rounded-lg max-w-xs border border-gold-500/20 shadow-xl"
            >
              <div className="flex gap-3.5 items-start">
                <div className="p-2.5 bg-gold-600/20 text-gold-400 rounded">
                  <Sprout className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-mono tracking-widest text-gold-400 mb-1">LEED PLATINUM</span>
                  <p className="text-sm font-semibold font-display leading-tight text-white mb-2">92/100 points accredited environmental design</p>
                  <span className="text-[10px] text-gray-400 block font-mono">ID: BD-LP-03592</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Tabbed Information Architecture */}
          <div className="lg:col-span-7 flex flex-col gap-8" id="about-tabs-wrapper">
            
            {/* Interactive Tab Switcher Buttons */}
            <div className="flex border-b border-gray-200">
              <button
                id="about-tab-btn-mission"
                onClick={() => setActiveTab('mission')}
                className={`pb-4 px-2 text-xs sm:text-sm font-semibold tracking-wider uppercase font-display border-b-2 transition-all duration-300 ${
                  activeTab === 'mission'
                    ? 'border-gold-500 text-gold-600'
                    : 'border-transparent text-gray-400 hover:text-charcoal-900'
                }`}
              >
                Our Quality Creed
              </button>
              <button
                id="about-tab-btn-capacity"
                onClick={() => setActiveTab('capacity')}
                className={`pb-4 px-6 text-xs sm:text-sm font-semibold tracking-wider uppercase font-display border-b-2 transition-all duration-300 ${
                  activeTab === 'capacity'
                    ? 'border-gold-500 text-gold-600'
                    : 'border-transparent text-gray-400 hover:text-charcoal-900'
                }`}
              >
                Heavy Capacity
              </button>
              <button
                id="about-tab-btn-sustainability"
                onClick={() => setActiveTab('sustainability')}
                className={`pb-4 px-2 text-xs sm:text-sm font-semibold tracking-wider uppercase font-display border-b-2 transition-all duration-300 ${
                  activeTab === 'sustainability'
                    ? 'border-gold-500 text-gold-600'
                    : 'border-transparent text-gray-400 hover:text-charcoal-900'
                }`}
              >
                Our Green Agenda
              </button>
            </div>

            {/* Tab 1 Content: Creed */}
            {activeTab === 'mission' && (
              <div className="flex flex-col gap-6 animate-fade-in-up">
                <h3 className="text-xl sm:text-2xl font-bold text-charcoal-900 font-display">
                  We translate complex technical designs into comfortable, highly finished streetwear collections.
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed font-light">
                  Our core philosophy centers on high production accuracy and ethical welfare. By maintaining a clean workplace with high-end safety frameworks and a modern computerized floor, we achieve extreme consistency across millions of garments shipped.
                </p>

                {/* Sub features Bullet Points */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                  {highlights.map((item, index) => (
                    <div key={index} className="flex gap-3 hover:translate-x-1 transition-transform">
                      <div className="p-2 bg-gold-50 rounded shrink-0 h-9 w-9 flex items-center justify-center text-gold-600">
                        <item.icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-charcoal-900 uppercase tracking-tighter mb-1 font-display">{item.title}</h4>
                        <p className="text-[11.5px] text-gray-500 leading-normal">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 2 Content: Capacity */}
            {activeTab === 'capacity' && (
              <div className="flex flex-col gap-6 animate-fade-in-up">
                <h3 className="text-xl sm:text-2xl font-bold text-charcoal-900 font-display">
                  Vast Industrial Output backstopped by Smart Electronics
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed font-light">
                  Operating 52 smart lean sewing lines under strict Swiss compliance standards, we safely manage large contracts without compromising on material weights, design tolerances, or delivery dates.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                  {capacityMetrics.slice(0, 4).map((metric, index) => (
                    <div key={index} className="bg-gray-50 border border-gray-100 p-4 rounded hover:border-gold-300 transition-colors">
                      <span className="block text-2xl font-extrabold text-charcoal-900 font-display">{metric.value}</span>
                      <span className="block text-xs font-bold text-gold-600 uppercase tracking-wider mt-1 mb-0.5">{metric.label}</span>
                      <span className="block text-[11px] text-gray-400 font-light">{metric.subtext}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 3 Content: Sustainability */}
            {activeTab === 'sustainability' && (
              <div className="flex flex-col gap-6 animate-fade-in-up">
                <h3 className="text-xl sm:text-2xl font-bold text-charcoal-900 font-display">
                  Carbon-Neutral Aim and Zero Liquid Discharge Policy
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed font-light">
                  Apex Garments operates with high ecological responsibility. Our state-of-the-art biological Effluent Treatment Plant (ETP) recycles dye-bath waters, while solar arrays cover 25% of the factory energy demand.
                </p>

                <div className="flex flex-col gap-3 mt-2">
                  <div className="flex items-center gap-3.5 p-3.5 bg-green-50 border border-green-100 rounded">
                    <Milestone className="w-5 h-5 text-green-600 shrink-0" />
                    <div>
                      <span className="block text-xs font-bold text-green-800 uppercase font-display mb-0.5 animate-pulse">OEKO-TEX Standard 100 Certified</span>
                      <span className="block text-[11px] text-green-700 leading-normal font-light">Guarantees that every fabric, zipper, lining thread, and metal button is free of harmful levels of toxic chemicals.</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5 p-3.5 bg-blue-50 border border-blue-100 rounded">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" />
                    <div>
                      <span className="block text-xs font-bold text-blue-800 uppercase font-display mb-0.5">GOTS Certified Organic fiber logs</span>
                      <span className="block text-[11px] text-blue-700 leading-normal font-light">Ensures complete chain of custody tracking from raw organic cotton seeds in farmer cooperatives down to the finished retail box.</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* CTA back to Contact (Visible on homepage overview) */}
            {!isFullView && setActivePage && (
              <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <span className="block text-xs font-bold text-charcoal-900 uppercase">Interested in a complete tech audit?</span>
                  <span className="block text-xs text-gray-400">Download full fire and safety reports compiled by external inspectors.</span>
                </div>
                <button
                  id="about-cta-techpack"
                  onClick={() => {
                    setActivePage('about');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-4 py-2 text-xs font-bold text-gold-600 hover:text-white border border-gold-400 hover:bg-gold-600 uppercase tracking-widest rounded transition-all"
                >
                  Full Profile
                </button>
              </div>
            )}

          </div>
        </div>

        {/* Extended Stats Area (Only in full view) */}
        {isFullView && (
          <div className="mt-24 border-t border-gray-200 pt-16" id="about-capacity-matrix">
            <div className="text-center mb-12">
              <span className="text-xs font-mono font-semibold text-gold-600 tracking-widest uppercase">EMPIRICAL CAPACITY STATS</span>
              <h3 className="text-2xl sm:text-3xl font-bold font-display text-charcoal-900 mt-2">Scale and Precision Metrics</h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {capacityMetrics.map((tech, index) => (
                <div key={index} className="bg-white border border-gray-100 p-6 rounded-lg shadow-sm hover:shadow-md hover:border-gold-400/40 transition-all group">
                  <div className="w-10 h-10 rounded bg-gold-50 text-gold-600 flex items-center justify-center font-mono font-bold mb-4 group-hover:bg-gold-500 group-hover:text-white transition-colors">
                    0{index + 1}
                  </div>
                  <span className="block text-2xl font-extrabold text-charcoal-900 font-display mb-1">{tech.value}</span>
                  <span className="block text-xs font-bold text-gold-600 uppercase tracking-wider mb-2 font-display">{tech.label}</span>
                  <p className="text-xs text-gray-500 leading-normal font-light">{tech.subtext}</p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
