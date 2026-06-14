import { useState } from 'react';
import { ProcessStep } from '../types';
import { Layers, ShieldCheck, ChevronRight, Settings, Users, ArrowRight, Eye, Sparkles } from 'lucide-react';

export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps: ProcessStep[] = [
    {
      id: 'step-1',
      stepNumber: '01',
      title: 'Yarn Sourcing & Spinning',
      description: 'Selecting superior organic ring-spun cotton and high-density multifilament polyester yarns from sustainable global farms.',
      image: 'https://images.unsplash.com/photo-1524295928134-74af130f4e15?auto=format&fit=crop&q=80&w=800',
      details: [
        'Ethical sourcing in partnership with GOTS certified cotton brokers.',
        'Moisture-regain testing before thread spinning.',
        'High tensile strength inspection (minimum 4.5g/denier).'
      ]
    },
    {
      id: 'step-2',
      stepNumber: '02',
      title: 'Eco-Knitting / Weaving',
      description: 'Using high-speed Stoll and Terrot computerized circular knitting systems to produce premium textures and pique webs.',
      image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&q=80&w=800',
      details: [
        'Anti-spiral fabric setting for stable straight seams.',
        'Lycra-feeder attachments ensuring perfect 4-way stretch elasticity.',
        'Continuous needle-breakage auto-sensors preventing row runs.'
      ]
    },
    {
      id: 'step-3',
      stepNumber: '03',
      title: 'Biodegradable Eco-Dyeing',
      description: 'Applying eco-friendly, metal-free reactive dye liquids inside low liquor ratio pressurized vessels.',
      image: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&q=80&w=800',
      details: [
        'Datacolor-matching spectrophotometers to achieve absolute color consistency.',
        '100% wastewater treated via on-site biological Effluent ETP.',
        'Oeko-Tex Standard 100 compliance limits.'
      ]
    },
    {
      id: 'step-4',
      stepNumber: '04',
      title: 'CAD Marker & Laser Cutting',
      description: 'Digital Gerber pattern modeling and CNC spreaders delivering perfect layout nested sizing schemas.',
      image: 'https://images.unsplash.com/photo-1532453334460-39592175b25f?auto=format&fit=crop&q=80&w=800',
      details: [
        'Optimal layout markers decreasing fabric trim-waste below 9.5%.',
        'Automatic laser cutting edges preventing fiber fraying.',
        'Sleeve-to-shoulder matching notches checked.'
      ]
    },
    {
      id: 'step-5',
      stepNumber: '05',
      title: 'Lean Sewing Assembly',
      description: 'High-precision micro-stitching on computer-assisted Juki machines inside highly luminous workspaces.',
      image: 'https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?auto=format&fit=crop&q=80&w=800',
      details: [
        'SPI (Stitches Per Inch) matched exactly to structural tech pack parameters.',
        'Seam stretching stress tests on early assembly lines.',
        'Ergonomic, height-adjustable sewing desk hubs for reduced worker fatigue.'
      ]
    },
    {
      id: 'step-6',
      stepNumber: '06',
      title: 'A-Grade QC & Hashima Screening',
      description: 'Comprehensive hand inspections paired with Japanese electromagnetic needle passage systems.',
      image: 'https://images.unsplash.com/photo-1578932750294-f5075e85f44a?auto=format&fit=crop&q=80&w=800',
      details: [
        'Seams, buttons, underarm bar-tacks inspected down to zero loose threads.',
        'Dimensional standard verification against target retail size chart tables.',
        '100% garment flow through dual-lens Hashima metal detection tunnels.'
      ]
    },
    {
      id: 'step-7',
      stepNumber: '07',
      title: 'Folding & Custom Boxing',
      description: 'Industrial steam pressing followed by individual retail folding and biodegradable poly-bag bagging with silica.',
      image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&q=80&w=800',
      details: [
        'Laser-guided auto-folding machines optimizing package density.',
        'Retail accessory attachments (hangtags, barcoded labels, RFIDs).',
        'Double-walled moisture-guard storage boxing.'
      ]
    },
    {
      id: 'step-8',
      stepNumber: '08',
      title: 'Direct Container Export Dispatch',
      description: 'Boxing and secure placement on heated wooden transport pallets, sealed and loaded directly bound for Chittagong Port.',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800',
      details: [
        'Secure terminal loading linked via real-time satellite cargo tracker.',
        'Sealed shipping container doors with custom multi-digit steel locks.',
        'Global custom declarations expedited by in-house clearing officers.'
      ]
    }
  ];

  return (
    <section id="manufacturing-process-section" className="w-full py-28 bg-charcoal-900 text-white relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(197,168,128,0.06),transparent_50%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Title and stats bar */}
        <div id="process-title-box" className="max-w-3xl mb-16 animate-fade-in-up">
          <span className="block text-xs font-mono font-semibold tracking-widest text-gold-500 uppercase mb-3">
            TECHNICAL WORKFLOW
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-white leading-tight">
            Our 8-Step <span className="font-serif font-normal italic text-gold-500">Vertical Manufacturing</span> Grid
          </h2>
          <p className="text-gray-400 mt-4 leading-relaxed text-sm sm:text-base font-light">
            We operate a unified industrial flow inside our integrated Gazipur campus. Continuous control from raw organic yarns directly down to sealed shipping cargo containers ensures perfect compliance.
          </p>
        </div>

        {/* Process flow layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Vertical Timeline Steps Selection Menu */}
          <div className="lg:col-span-5 flex flex-col gap-3" id="process-milestones-scroller">
            <span className="text-[10px] font-mono text-gold-500 uppercase tracking-widest block mb-1">CHOOSE WORKFLOW STEP</span>
            {steps.map((step, idx) => (
              <button
                key={step.id}
                id={`process-step-pill-${idx}`}
                onClick={() => setActiveStep(idx)}
                className={`flex items-center justify-between text-left p-4 rounded-lg border transition-all duration-300 ${
                  activeStep === idx
                    ? 'bg-gold-600/15 border-gold-500/50 text-white pl-6 shadow-md'
                    : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className={`font-mono text-sm font-bold ${activeStep === idx ? 'text-gold-400' : 'text-gray-500'}`}>
                    {step.stepNumber}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold tracking-wide font-display">
                    {step.title}
                  </span>
                </div>
                <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${activeStep === idx ? 'text-gold-400 translate-x-1' : 'text-gray-600'}`} />
              </button>
            ))}
          </div>

          {/* Right Column: Dynamic Visual Presentation Card */}
          <div className="lg:col-span-7 bg-charcoal-950 rounded-xl p-6 sm:p-8 border border-white/5 shadow-2xl relative overflow-hidden" id="process-dynamic-stage">
            <div className="absolute top-0 right-0 p-4 bg-gold-600/10 text-gold-400 text-[10px] font-mono rounded-bl-lg uppercase tracking-wider">
              Step {steps[activeStep].stepNumber} of 08
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              
              {/* Dynamic photo visual box */}
              <div className="md:col-span-5 rounded overflow-hidden aspect-[3/4] bg-charcoal-900 border border-white/5 relative">
                <img
                  src={steps[activeStep].image}
                  alt={steps[activeStep].title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-transparent" />
              </div>

              {/* Dynamic descriptive details and bullet guidelines */}
              <div className="md:col-span-7 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono text-gold-500 tracking-widest uppercase">
                    ACTIVE OPERATIONS STAGE
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold font-display text-white mt-1 mb-4 leading-tight">
                    {steps[activeStep].title}
                  </h3>
                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-6 font-light">
                    {steps[activeStep].description}
                  </p>

                  <div className="border-t border-white/10 pt-4 flex flex-col gap-3">
                    <span className="text-[10px] font-mono text-gold-500 uppercase tracking-widest block font-bold">
                      Operation Audit Details
                    </span>
                    {steps[activeStep].details.map((detail, dIdx) => (
                      <div key={dIdx} className="flex gap-2.5 items-start">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-500 mt-1.5 shrink-0" />
                        <span className="text-xs text-gray-400 leading-normal font-light">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-gray-500">
                  <span className="flex items-center gap-1"><Settings className="w-3.5 h-3.5 text-gold-500" /> Auto-Monitored Floor</span>
                  <span className="text-gold-500 font-bold uppercase tracking-widest flex items-center gap-1 hover:underline cursor-pointer" onClick={() => setActiveStep((prev) => (prev + 1) % 8)}>
                    Next Step <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
