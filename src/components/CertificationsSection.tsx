import { Award, ShieldCheck, CheckCircle2, Bookmark, Flame, Zap, HeartHandshake } from 'lucide-react';
import { CertificationItem } from '../types';

export default function CertificationsSection() {
  const complianceStats = [
    { label: 'Chemical Safety', fraction: '100%', detail: 'Zero toxic dye emissions' },
    { label: 'Labor Audits', fraction: '100%', detail: 'Zero child or forced labor' },
    { label: 'structural sanity', fraction: 'A Grade', detail: 'ACCORD engineering compliant' },
    { label: 'minimum wage compliance', fraction: '100%', detail: 'Paid directly via bank accounts' }
  ];

  const certifiedItems: CertificationItem[] = [
    {
      id: 'cert-1',
      name: 'OEKO-TEX Standard 100',
      fullName: 'Confidence in Textiles - Tested for Harmful Substances',
      image: 'oeko-tex',
      authority: 'ÖTI - Institut für Ökologie, Österreich',
      description: 'Guarantees that all materials used in production—including cotton base yarns, lining stitches, sewing threads, zippers, and custom metallic buttons—are certified harmless to human health and skin.',
      complianceRatio: '100% Certified Safe'
    },
    {
      id: 'cert-2',
      name: 'GOTS',
      fullName: 'Global Organic Textile Standard',
      image: 'gots',
      authority: 'Control Union certifications, Netherlands',
      description: 'The premier worldwide standard for organic fibers, verifying ecological and social criteria along the entire textiles supply chain, guaranteeing 100% trace of organic raw materials.',
      complianceRatio: '95%+ Organic fiber lines'
    },
    {
      id: 'cert-3',
      name: 'WRAP',
      fullName: 'Worldwide Responsible Accredited Production - Platinum Grade',
      image: 'wrap',
      authority: 'WRAP Board of Directors, USA',
      description: 'Awarded only to facilities demonstrating 100% compliance with WRAP’s 12 principles for lawful, humane, and ethical workplace operations, employee wages, and structural fire safety.',
      complianceRatio: 'Platinum Standard Grade (A+)'
    },
    {
      id: 'cert-4',
      name: 'BSCI',
      fullName: 'Business Social Compliance Initiative - Grade A',
      image: 'bsci',
      authority: 'amfori, Belgium',
      description: 'Grade-A certification in social auditing, representing rigorous standards on fair salaries, workplace hazard precaution, female technician empowerment, and ethical union guidelines.',
      complianceRatio: 'A-Grade High Compliance'
    },
    {
      id: 'cert-5',
      name: 'SEDEX Smeta 4-Pillar',
      fullName: 'Sedex Members Ethical Trade Audit',
      image: 'sedex',
      authority: 'Bureau Veritas Quality inspectors',
      description: 'An advanced auditing methodology covering Labor Standards, Health & Safety, Environment conservation, and Business Ethics/Anti-Bribery guidelines within the supply chains.',
      complianceRatio: '100% Fully Transparent logs'
    },
    {
      id: 'cert-6',
      name: 'ISO 9001:2015',
      fullName: 'International Standard for Quality Management Systems',
      image: 'iso',
      authority: 'SGS United Kingdom Ltd',
      description: 'Verifies structured, digital tracking systems governing production line standard minute values, fabric shrinkage tables, zero-defect processes, and raw material purchase records.',
      complianceRatio: 'ISO Audited since 2012'
    }
  ];

  return (
    <section id="factory-certifications-section" className="w-full py-28 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Title Block */}
        <div id="certifications-title-block" className="max-w-3xl mb-16 animate-fade-in-up">
          <span className="block text-xs font-mono font-semibold tracking-widest text-gold-600 uppercase mb-3">
            GLOBAL EXPORT ELIGIBILITY
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-charcoal-900 leading-tight">
            Certified to Meet the <span className="font-serif font-normal italic text-gold-600">Highest Global Standards</span>
          </h2>
          <p className="text-gray-500 mt-4 leading-relaxed text-sm sm:text-base font-light">
            We are fully compliant with all European and North American customs clearance regulations. Every year, our Gazipur campus undergoes multiple third-party audits to secure Platinum and A-Grade ethical accreditations.
          </p>
        </div>

        {/* Micro audit figures stats grid */}
        <div id="micro-audit-stats-grid" className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20 border-y border-gray-100 py-8">
          {complianceStats.map((stat, idx) => (
            <div key={idx} className="text-center group border-r border-gray-100 last:border-0 pr-4">
              <span className="block text-3xl font-extrabold text-gold-600 font-display transition-transform group-hover:scale-105 duration-300">
                {stat.fraction}
              </span>
              <span className="block text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest mt-1 mb-0.5">
                {stat.label}
              </span>
              <span className="block text-[11px] text-gray-500 font-light">
                {stat.detail}
              </span>
            </div>
          ))}
        </div>

        {/* Certifications Cards Grid */}
        <div id="certifications-cards-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifiedItems.map((cert) => (
            <div
              key={cert.id}
              className="bg-gray-50 border border-gray-100 p-6 sm:p-8 rounded-lg hover:border-gold-400 hover:bg-white hover:shadow-lg transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Bessel Certificate Stamp */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-full bg-gold-600/10 text-gold-600 group-hover:bg-gold-500 group-hover:text-white transition-colors flex items-center justify-center">
                    <Award className="w-6 h-6" />
                  </div>
                  <span className="text-[9px] font-mono font-bold bg-white border border-gray-200 px-2.5 py-1 text-gold-600 group-hover:border-gold-300 rounded-sm">
                    {cert.complianceRatio}
                  </span>
                </div>

                <h3 className="text-lg font-bold font-display text-charcoal-900 mb-1 leading-snug">
                  {cert.name}
                </h3>
                <span className="block text-[10px] text-gray-400 font-mono leading-none mb-4 uppercase">
                  {cert.fullName}
                </span>
                
                <p className="text-xs text-gray-500 leading-relaxed font-light mb-6">
                  {cert.description}
                </p>
              </div>

              {/* Card Bottom Meta */}
              <div className="border-t border-gray-100 pt-4 text-[10px] font-mono text-gray-400 flex flex-col gap-1.5">
                <div>
                  <span className="text-gray-300">Auditor:</span> {cert.authority}
                </div>
                <div className="flex items-center gap-1.5 text-gold-600 font-bold uppercase tracking-wider mt-1.5 cursor-pointer" onClick={() => alert(`${cert.name} compliance audit report is available upon signing a business NDA.`)}>
                  <ShieldCheck className="w-4 h-4 text-gold-500" /> View Audit Report
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Extra Legal Compliance statement banner */}
        <div id="compliance-statement-banner" className="mt-16 bg-gradient-to-r from-charcoal-950 to-charcoal-900 border border-white/5 rounded-xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(197,168,128,0.04),transparent_50%)] pointer-events-none" />
          <div className="flex items-center gap-4.5">
            <div className="p-3 bg-gold-600/20 text-gold-400 rounded shrink-0">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold font-display text-white mb-1">Our Human Integrity Commitment</h4>
              <p className="text-xs text-gray-400 font-light max-w-xlLeading-relaxed">
                We strictly exceed national minimum wage metrics, enforce safe maximum work hours with full triple-time overtime calculations, and dedicate 1.5% of annual profits to direct community healthcare clinics.
              </p>
            </div>
          </div>
          <button 
            id="compliance-tour-btn"
            onClick={() => alert("Please proceed to the Contact & Inquiry section to schedule a virtual tour with our Compliance Officers.")}
            className="px-5 py-3 border border-white/20 text-white hover:bg-gold-500 hover:text-charcoal-950 hover:border-gold-500 rounded text-xs font-semibold uppercase tracking-widest transition-all shrink-0"
          >
            Compliance Tour Request
          </button>
        </div>

      </div>
    </section>
  );
}
