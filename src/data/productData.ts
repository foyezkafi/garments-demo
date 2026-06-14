import { ProductItem } from '../types';

export const PRODUCT_ITEMS: ProductItem[] = [
  {
    id: 'prod-1',
    name: 'Super-Soft Ring-Spun Combed T-Shirts',
    category: 'T-Shirts',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=800',
    description: 'Our signature T-shirt line crafted with ultra-long-staple combed cotton, finished with environment-friendly organic softeners for a luxurious silk-touch handfeel.',
    highlights: [
      '100% GOTS certified organic combed cotton',
      'Double-needle chain-stitch sleeve & bottom hem for durability',
      'Shoulder-to-shoulder taping with Lycra-rib collar',
      'Eco-wash reactive dyeing with high color-fastness'
    ],
    specs: {
      composition: '100% Combed Cotton, Cotton/Elastane (95/5) blends',
      weight: '140 GSM to 200 GSM',
      sizes: 'XS - XXL (US/Europe sizing standards)',
      moq: '5,000 pieces per color / style'
    }
  },
  {
    id: 'prod-2',
    name: 'Luxury Cotton-Pique Polo Shirts',
    category: 'Polo Shirts',
    image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=800',
    description: 'Engineered with premium double-pique knit patterns, our polo shirts feature perfect structured collars, high-durability buttons, and elegant side-seam slits for retail markets.',
    highlights: [
      'Premium combed cotton-pique weave',
      'Jacquard knit collars & cuffs with anti-furl properties',
      'Laser-engraved real horn or bio-resin buttons',
      'Pre-shrunk (maximum 3% shrinkage ratio)'
    ],
    specs: {
      composition: '60% Cotton / 40% Polyester blended Pique or 100% Combed Cotton Pique',
      weight: '180 GSM to 240 GSM',
      sizes: 'S - XXXL',
      moq: '3,000 pieces per style'
    }
  },
  {
    id: 'prod-3',
    name: 'Heavyweight Loopback Pullovers & Joggers',
    category: 'Hoodies',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800',
    description: 'Designed for urban and comfort wear, our heavy-gauge hoodies offer unmatched insulation, triple-stitched seams, and micro-brushed lining options.',
    highlights: [
      '3-thread loopback French Terry or brushed fleece lining',
      'Double-ply heavy hoods with self-fabric lining',
      'Custom dyed-to-match flat cotton drawstrings with metal aglets',
      'YKK metallic zippers'
    ],
    specs: {
      composition: '80% Organic Cotton / 20% Recycled Polyester fleece',
      weight: '280 GSM to 420 GSM (Ultra Heavyweight)',
      sizes: 'XXS - XXXL',
      moq: '2,500 pieces per style'
    }
  },
  {
    id: 'prod-4',
    name: 'Technical Windproof Outerwear & Puffers',
    category: 'Jackets',
    image: 'https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&q=80&w=800',
    description: 'Specialized cold-weather outer apparel integrating water-resistant membranes, seam-sealed linings, and premium animal-welfare or synthetic down fillings.',
    highlights: [
      'DuPont Teflon water-repellant exterior surface',
      'Fully taped interiors with breathable mesh lining',
      'Adjustable elastic cord locks with hidden toggles',
      'Reinforced zipper garage and thermal insulation pockets'
    ],
    specs: {
      composition: '100% Recycled Nylon Taslan or Polyester Ripstop',
      weight: '150 GSM outer shell + 200 GSM thermo-fill',
      sizes: 'S - XXL',
      moq: '1,500 pieces per style'
    }
  },
  {
    id: 'prod-5',
    name: 'High-Performance Moisture-Management Activewear',
    category: 'Sportswear',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=800',
    description: 'Engineered for athletes, our sportswear line utilizes ultra-light quick-dry polyester with anti-microbial treatment and flatlock anti-chafing seams.',
    highlights: [
      'Moisture-wicking mesh structure with hydrophic coating',
      'Silver-ion anti-odor technology integrated into the yarn',
      'Seamless multi-zone breathable structures',
      'High-elasticity 4-way stretch properties'
    ],
    specs: {
      composition: '88% Recycled Polyester / 12% Spandex Interlock',
      weight: '120 GSM to 160 GSM',
      sizes: 'XS - XL',
      moq: '4,000 pieces per style'
    }
  },
  {
    id: 'prod-6',
    name: 'Heavy-Duty Corporate & Industrial Uniforms',
    category: 'Uniforms',
    image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=800',
    description: 'Protective and corporate wear designed to survive harsh washing and heavy labor. Highly reliable seams, fire-retardant and oil-repellent coatings available.',
    highlights: [
      'Industrial-grade twill weave or high-strength ripstop canvas',
      'Vat-dyed yarns to prevent color fading against machine wash/bleach',
      'Triple-needle stitching along key joints',
      'Reflective safety banding meeting EN ISO standards'
    ],
    specs: {
      composition: '65% Polyester / 35% Cotton heavy twill, or flame-retardant modacrylic blends',
      weight: '240 GSM to 310 GSM',
      sizes: 'S - 4XL',
      moq: '2,000 pieces per category'
    }
  },
  {
    id: 'prod-7',
    name: 'Hypoallergenic Organic Childrens Apparel',
    category: 'Kids Wear',
    image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&q=80&w=800',
    description: 'Our childrens wear collection focuses on maximum safety and ultimate comfort. Crafted with certified chemical-free materials and flexible neck openings.',
    highlights: [
      'Oeko-Tex Class I (safe for babies) and GOTS organic cotton',
      'Nickel-free snaps and protective zipper guards to prevent scratching',
      'Flat-locked soft interior seams to protect sensitive skin',
      'Flame-retardant compliant without toxic chemical additives'
    ],
    specs: {
      composition: '100% Organic Interlock Cotton / Rib Knit',
      weight: '160 GSM to 210 GSM',
      sizes: '0 Months to 12 Years',
      moq: '5,000 pieces mixed sizes'
    }
  }
];
