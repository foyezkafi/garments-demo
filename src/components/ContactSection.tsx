import React, { useState, FormEvent } from 'react';
import { Mail, Phone, MapPin, CheckCircle2, Sliders, Calendar, Clock, DollarSign, Send, ArrowRight, Loader } from 'lucide-react';

interface ContactSectionProps {
  initialProductName?: string;
  isFullView?: boolean;
}

export default function ContactSection({ initialProductName = '', isFullView = false }: ContactSectionProps) {
  // Volume Estimator States
  const [productType, setProductType] = useState<string>('T-Shirts');
  const [orderQty, setOrderQty] = useState<number>(5000);
  const [fabricWeight, setFabricWeight] = useState<number>(180);
  const [printStyle, setPrintStyle] = useState<string>('Embroidery');
  const [shipmentMode, setShipmentMode] = useState<string>('Sea Cargo (Chittagong Port)');

  // Contact Form States
  const [fullName, setFullName] = useState<string>('');
  const [companyEmail, setCompanyEmail] = useState<string>('');
  const [companyName, setCompanyName] = useState<string>('');
  const [buyerCountry, setBuyerCountry] = useState<string>('Germany');
  const [message, setMessage] = useState<string>(
    initialProductName 
      ? `Dear Merchandising, we are looking to request a technical pricing sheet regarding your "${initialProductName}" bulk range.` 
      : ''
  );
  
  // Appointment states
  const [meetingDate, setMeetingDate] = useState<string>('2026-06-25');
  const [meetingHour, setMeetingHour] = useState<string>('14:00 GMT+1');

  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Dynamic calculatives for apparel estimator
  const calculateEstimates = () => {
    let weightMult = 0.18; // base kg average per shirt
    let basePricePerPc = 2.40;
    let daysToComplete = 20;

    if (productType === 'Polo Shirts') {
      weightMult = 0.24;
      basePricePerPc = 3.65;
      daysToComplete = 25;
    } else if (productType === 'Hoodies') {
      weightMult = 0.42;
      basePricePerPc = 6.20;
      daysToComplete = 30;
    } else if (productType === 'Jackets') {
      weightMult = 0.65;
      basePricePerPc = 12.80;
      daysToComplete = 40;
    } else if (productType === 'Sportswear') {
      weightMult = 0.15;
      basePricePerPc = 4.10;
      daysToComplete = 22;
    } else if (productType === 'Uniforms') {
      weightMult = 0.35;
      basePricePerPc = 7.50;
      daysToComplete = 35;
    } else if (productType === 'Kids Wear') {
      weightMult = 0.11;
      basePricePerPc = 1.95;
      daysToComplete = 18;
    }

    if (printStyle === 'Embroidery') basePricePerPc += 0.45;
    if (printStyle === 'Silkscreen Print') basePricePerPc += 0.25;
    if (fabricWeight > 220) basePricePerPc += 0.35;

    const fabricTons = ((orderQty * weightMult * (fabricWeight / 180)) / 1000).toFixed(2);
    const estTotalCost = (orderQty * basePricePerPc).toLocaleString('en-US', { maximumFractionDigits: 0 });
    const estContainerSpace = orderQty > 30000 ? '40-Foot FCL Container' : orderQty > 10000 ? '20-Foot FCL Container' : 'LCL Shared Container';
    const safetyChecks = Math.ceil(orderQty / 800) + 2;

    const scaleMult = Math.ceil(orderQty / 20000);
    const finalDays = daysToComplete + scaleMult;

    return {
      fabricTons,
      pricePiece: basePricePerPc.toFixed(2),
      totalEstimateCost: estTotalCost,
      containerRequired: estContainerSpace,
      inspectorsNeeded: safetyChecks,
      estimatedProductionDays: finalDays
    };
  };

  const estimates = calculateEstimates();

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !companyEmail || !companyName) {
      alert("Please enter Name, Company Email, and Representative Company.");
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
    }, 1800);
  };

  const triggerReset = () => {
    setFullName('');
    setCompanyEmail('');
    setCompanyName('');
    setMessage('');
    setFormSubmitted(false);
  };

  return (
    <section id="contact-inquiry-section" className={`w-full ${isFullView ? 'py-28 bg-gray-50' : 'py-20 bg-white border-b border-gray-100'}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Visual Title Header */}
        <div id="contact-headline-box" className="max-w-3xl mb-16 animate-fade-in-up">
          <span className="block text-xs font-mono font-semibold tracking-widest text-gold-600 uppercase mb-3">
            BUSINESS DESK
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-charcoal-900 leading-tight">
            Schedule a Meeting & <span className="font-serif font-normal italic text-gold-600">Request Bulk Estimates</span>
          </h2>
          <p className="text-gray-500 mt-4 leading-relaxed text-sm sm:text-base font-light">
            Our expert merchandising coordinators are available 24/7 to draft formal technical packages and prepare organic fiber prototypes. Use our live volume calculator to calculate material weights first.
          </p>
        </div>

        {/* 3-Column Bento Structural Grid: Estimator / Form / Office Coordinates */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Column 1: Material Estimator (lg:col-span-4) */}
          <div className="lg:col-span-5 bg-charcoal-950 text-white rounded-xl p-6 sm:p-8 border border-white/5 shadow-2xl relative" id="inquiry-apparel-calculator">
            <div className="absolute top-0 right-0 p-3 bg-gold-600/10 text-gold-400 text-[10px] font-mono rounded-bl border-b border-l border-white/5">
              LIVE INDUSTRIAL ESTIMATOR
            </div>

            <h3 className="text-lg font-bold font-display text-white mb-6 flex items-center gap-2">
              <Sliders className="w-5 h-5 text-gold-500" /> 1. Bulk Weight & Price Matrix
            </h3>

            {/* Estimator Controls */}
            <div className="flex flex-col gap-5 border-b border-white/5 pb-6">
              
              {/* Product Selector */}
              <div>
                <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-2 font-semibold">Select Apparel Range</label>
                <select
                  value={productType}
                  onChange={(e) => setProductType(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded py-2.5 px-3 text-xs text-white focus:border-gold-500 focus:outline-none focus:bg-charcoal-900 transition-colors"
                >
                  <option value="T-Shirts" className="bg-charcoal-950">T-Shirts Collection</option>
                  <option value="Polo Shirts" className="bg-charcoal-950">Classic Polo Shirts</option>
                  <option value="Hoodies" className="bg-charcoal-950">French Terry Hoodies</option>
                  <option value="Jackets" className="bg-charcoal-950">Outerwear & Jackets</option>
                  <option value="Sportswear" className="bg-charcoal-950">Athletic Sportswear</option>
                  <option value="Uniforms" className="bg-charcoal-950">Heavy Work Uniforms</option>
                  <option value="Kids Wear" className="bg-charcoal-950">Hypoallergenic Kids wear</option>
                </select>
              </div>

              {/* Slider for Volume Quantity */}
              <div>
                <div className="flex justify-between items-center text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-2">
                  <span>Target Order Quantity</span>
                  <span className="text-gold-400 font-bold text-xs">{orderQty.toLocaleString()} Pcs</span>
                </div>
                <input
                  type="range"
                  min="2000"
                  max="100000"
                  step="1000"
                  value={orderQty}
                  onChange={(e) => setOrderQty(Number(e.target.value))}
                  className="w-full accent-gold-500"
                />
                <div className="flex justify-between text-[9px] font-mono text-gray-500 mt-1">
                  <span>Min 2,000 Pcs</span>
                  <span>Max 100,000 Pcs</span>
                </div>
              </div>

              {/* Grid of micro inputs for Weight and Style */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1.5">Fabric Weight (GSM)</label>
                  <select
                    value={fabricWeight}
                    onChange={(e) => setFabricWeight(Number(e.target.value))}
                    className="w-full bg-white/5 border border-white/10 rounded py-2 px-2 text-xs text-white focus:border-gold-500 focus:outline-none focus:bg-charcoal-900"
                  >
                    <option value="150" className="bg-charcoal-950">150 GSM (Lightweight)</option>
                    <option value="180" className="bg-charcoal-950">180 GSM (Standard)</option>
                    <option value="220" className="bg-charcoal-950">220 GSM (Heavy combed)</option>
                    <option value="320" className="bg-charcoal-950">320 GSM (Heavy fleece)</option>
                    <option value="420" className="bg-charcoal-950">420 GSM (Ultra loopback)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1.5">Custom Branding</label>
                  <select
                    value={printStyle}
                    onChange={(e) => setPrintStyle(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded py-2 px-2 text-xs text-white focus:border-gold-500 focus:outline-none' focus:bg-charcoal-900"
                  >
                    <option value="Plain" className="bg-charcoal-950">Plain Finished Dye</option>
                    <option value="Silkscreen Print" className="bg-charcoal-950">High-Mesh Screen Print</option>
                    <option value="Embroidery" className="bg-charcoal-950">Emblem Embroidery</option>
                    <option value="Heat Transfer" className="bg-charcoal-950">Sublimated Heat Tag</option>
                  </select>
                </div>
              </div>

            </div>

            {/* Calculated output results block */}
            <div className="mt-6 flex flex-col gap-4">
              <span className="text-[10px] font-mono text-gold-500 uppercase tracking-widest block font-bold">Estimated Production Outputs</span>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 border border-white/10 p-3 rounded">
                  <span className="block text-xl font-bold font-display text-white">{estimates.fabricTons} Tons</span>
                  <span className="block text-[9px] font-mono text-gray-400 uppercase">Fabric Consumed</span>
                </div>

                <div className="bg-white/5 border border-white/10 p-3 rounded">
                  <span className="block text-xl font-bold font-display text-white">{estimates.estimatedProductionDays} Days</span>
                  <span className="block text-[9px] font-mono text-gray-400 uppercase">Completion Time</span>
                </div>

                <div className="bg-white/5 border border-white/10 p-3 rounded">
                  <span className="block text-xl font-bold font-display text-white">{estimates.containerRequired.split(' ')[0]}</span>
                  <span className="block text-[9px] font-mono text-gray-400 uppercase">{estimates.containerRequired.slice(estimates.containerRequired.indexOf(' ') + 1)}</span>
                </div>

                <div className="bg-white/5 border border-white/10 p-3 rounded">
                  <span className="block text-xl font-bold font-display text-gold-400 font-mono">${estimates.pricePiece}</span>
                  <span className="block text-[9px] font-mono text-gray-400 uppercase">Target Cost / Piece</span>
                </div>
              </div>

              {/* Major target volume cost estimation */}
              <div className="border border-gold-500/30 bg-gold-600/10 p-4.5 rounded text-center mt-2">
                <span className="block text-[10px] font-mono text-gold-400 uppercase tracking-widest">Estimated Total Contract Value</span>
                <span className="block text-3xl font-extrabold text-white mt-1 mb-0.5 font-display flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-gold-400" /> {estimates.totalEstimateCost} <span className="text-xs text-gold-400 font-mono tracking-normal ml-1">FOB Chittagong</span>
                </span>
                <span className="block text-[9px] text-gray-400 font-mono">*Subject to specific thread count audit results.</span>
              </div>
            </div>

          </div>

          {/* Column 2: Inquiry & Schedule Form (lg:col-span-4) */}
          <div className="lg:col-span-7 bg-white border border-gray-100 rounded-xl p-6 sm:p-8 shadow-sm flex flex-col justify-between" id="inquiry-form-structural-card">
            
            {!formSubmitted ? (
              <form onSubmit={handleFormSubmit} className="flex flex-col gap-6">
                <div>
                  <h3 className="text-lg font-bold font-display text-charcoal-900 mb-1">
                    2. Share Your Tech-Pack Details
                  </h3>
                  <span className="block text-[11px] text-gray-400 font-mono uppercase">
                    Fields marked with * are required to access formal draft prototypes.
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-charcoal-900 uppercase tracking-widest mb-1.5 font-bold">Your Name *</label>
                    <input
                      required
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Marie Schneider"
                      className="w-full bg-gray-50 border border-gray-200 rounded py-2.5 px-3 text-xs text-charcoal-900 focus:border-gold-500 focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-charcoal-900 uppercase tracking-widest mb-1.5 font-bold">Corporate Email *</label>
                    <input
                      required
                      type="email"
                      value={companyEmail}
                      onChange={(e) => setCompanyEmail(e.target.value)}
                      placeholder="e.g. sourcing@haux-apparels.de"
                      className="w-full bg-gray-50 border border-gray-200 rounded py-2.5 px-3 text-xs text-charcoal-900 focus:border-gold-500 focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-charcoal-900 uppercase tracking-widest mb-1.5 font-bold">Company Name *</label>
                    <input
                      required
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="e.g. Haux Fashion Group AG"
                      className="w-full bg-gray-50 border border-gray-200 rounded py-2.5 px-3 text-xs text-charcoal-900 focus:border-gold-500 focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-charcoal-900 uppercase tracking-widest mb-1.5">Buyer Country</label>
                    <input
                      type="text"
                      value={buyerCountry}
                      onChange={(e) => setBuyerCountry(e.target.value)}
                      placeholder="e.g. Germany"
                      className="w-full bg-gray-50 border border-gray-200 rounded py-2.5 px-3 text-xs text-charcoal-900 focus:border-gold-500 focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Optional schedule date selector right inside form */}
                <div className="bg-gray-50 border border-gray-100 p-4 rounded-lg">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono text-gold-600 uppercase font-bold mb-3">
                    <Calendar className="w-4 h-4 text-gold-500" /> 3. Schedule Virtual Showroom Tour (Optional)
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="block text-[9px] text-gray-400 uppercase font-mono mb-1">Select date</span>
                      <input
                        type="date"
                        value={meetingDate}
                        onChange={(e) => setMeetingDate(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded p-1.5 text-xs text-charcoal-900"
                      />
                    </div>
                    <div>
                      <span className="block text-[9px] text-gray-400 uppercase font-mono mb-1">Select Hour</span>
                      <select
                        value={meetingHour}
                        onChange={(e) => setMeetingHour(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded p-1.5 text-xs text-charcoal-900"
                      >
                        <option value="10:00 GMT+1">10:00 GMT+1 (Europe Morning)</option>
                        <option value="14:00 GMT+1">14:00 GMT+1 (Europe Afternoon)</option>
                        <option value="18:00 GMT+1">18:00 GMT+1 (USA Morning)</option>
                        <option value="21:00 GMT+1">21:00 GMT+1 (USA Afternoon)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-charcoal-900 uppercase tracking-widest mb-1.5">Inquiry Details or Custom Specs</label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Provide specific details such as yarn card composition blend, sewing guidelines, or delivery timelines to Gazipur."
                    className="w-full bg-gray-50 border border-gray-200 rounded py-2.5 px-3 text-xs text-charcoal-900 focus:border-gold-500 focus:bg-white focus:outline-none transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-charcoal-950 font-display font-semibold text-xs sm:text-sm tracking-widest uppercase rounded shadow-lg flex items-center justify-center gap-2 transition-all hover:translate-y-[-1px] cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader className="w-4 h-4 animate-spin text-charcoal-950" /> Sending Data...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-charcoal-950 justify-center" /> Dispatch Export Inquiry Pack
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="text-center py-16 flex flex-col items-center justify-center animate-fade-in-up my-auto">
                <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center border border-green-200 mb-6 font-bold">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                
                <h3 className="text-2xl font-bold font-display text-charcoal-900 mb-2">Export Pack Requested!</h3>
                <p className="text-xs text-gray-500 max-w-sm mb-6 leading-relaxed">
                  Thank you, <strong>{fullName}</strong>. A simulated confirmation email has been dispatched to <strong>{companyEmail}</strong>.
                </p>

                <div className="bg-gray-50 border border-gray-100 p-5 rounded-lg max-w-sm text-xs mb-8 text-left text-charcoal-900 flex flex-col gap-2">
                  <span className="block text-[9px] font-mono text-gold-600 font-extrabold uppercase mb-1">SCHEDULED APPOINTMENT</span>
                  <div><strong>Company:</strong> {companyName}</div>
                  <div><strong>Volume Estimator Level:</strong> {orderQty.toLocaleString()} Pcs {productType}</div>
                  <div><strong>Estimated Price:</strong> FOB Chittagong ${estimates.totalEstimateCost}</div>
                  <div><strong>Provisional meeting slot:</strong> {meetingDate} at {meetingHour}</div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={triggerReset}
                    className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded text-xs font-semibold uppercase tracking-wider"
                  >
                    Submit Another Quote
                  </button>
                  <button
                    onClick={() => alert("Simulated technical pack PDF containing factory floor layouts and chemical lists downloaded.")}
                    className="px-5 py-2.5 bg-gold-500 hover:bg-gold-400 text-charcoal-950 font-semibold uppercase tracking-wider text-xs rounded shadow"
                  >
                    Local Tech sheets (.PDF)
                  </button>
                </div>
              </div>
            )}

          </div>

        </div>

        {/* Global Addresses Card Grid */}
        <div id="company-corporate-locations" className="mt-20 border-t border-gray-200 pt-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-xs font-mono">
            
            {/* Gazipur Main Factory location */}
            <div className="flex gap-4 bg-white p-6 border border-gray-100 rounded-lg shadow-sm hover:border-gold-300 transition-colors">
              <MapPin className="w-6 h-6 text-gold-500 shrink-0 mt-1" />
              <div>
                <span className="block text-xs font-bold text-charcoal-900 font-display uppercase tracking-wider mb-2">MAIN INDUSTRIAL CAMPUS</span>
                <p className="text-gray-500 leading-relaxed font-light mb-4">
                  Plot 359-361, Sector 9,<br />
                  Chandra, Gazipur Industrial Zone,<br />
                  Dhaka, Bangladesh.
                </p>
                <a href="tel:+88029966359" className="text-gold-600 font-bold hover:underline font-mono tracking-normal block">+880 (2) 9966-3592</a>
              </div>
            </div>

            {/* Dhaka registered office */}
            <div className="flex gap-4 bg-white p-6 border border-gray-100 rounded-lg shadow-sm hover:border-gold-300 transition-colors">
              <MapPin className="w-6 h-6 text-gold-500 shrink-0 mt-1" />
              <div>
                <span className="block text-xs font-bold text-charcoal-900 font-display uppercase tracking-wider mb-2">REGISTERED H.Q. BOARDROOM</span>
                <p className="text-gray-500 leading-relaxed font-light mb-4">
                  Level 14, Apex Tower,<br />
                  Gulshan-2 Circle, Gulshan C/A,<br />
                  Dhaka-1212, Bangladesh.
                </p>
                <a href="tel:+88029966121" className="text-gold-600 font-bold hover:underline font-mono tracking-normal block">+880 (2) 9966-1212</a>
              </div>
            </div>

            {/* Direct support desk */}
            <div className="flex gap-4 bg-white p-6 border border-gray-100 rounded-lg shadow-sm hover:border-gold-300 transition-colors">
              <Mail className="w-6 h-6 text-gold-500 shrink-0 mt-1" />
              <div>
                <span className="block text-xs font-bold text-charcoal-900 font-display uppercase tracking-wider mb-2">DIRECT EXPORT INQUIRIES</span>
                <p className="text-gray-500 leading-relaxed font-light mb-4">
                  Email us for bulk tech pack specifications or target pricing matrices.
                </p>
                <a href="mailto:export@bangladeshgarments.com" className="text-gold-600 font-semibold hover:underline tracking-normal block mb-1">export@bangladeshgarments.com</a>
                <a href="mailto:compliance@bangladeshgarments.com" className="text-gold-600 font-semibold hover:underline tracking-normal block">compliance@bangladeshgarments.com</a>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
