import { dbConnect } from '@/lib/db';
import Product, { IProduct } from '@/models/Product';
import Category, { ICategory } from '@/models/Category';
import Collection, { ICollection } from '@/models/Collection';
import Newsletter from '@/models/Newsletter';
import mongoose from 'mongoose';

// --- IN-MEMORY MOCK DATABASE (For fallback when MongoDB is not connected) ---

let mockCategories: any[] = [
  {
    _id: 'cat_1',
    name: 'Smartphones',
    slug: 'smartphones',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=800&auto=format&fit=crop',
    description: 'Flagship mobile engineering, stunning displays, and cutting-edge cameras.',
    createdAt: new Date(),
  },
  {
    _id: 'cat_2',
    name: 'Laptops',
    slug: 'laptops',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop',
    description: 'Ultrabooks and powerhouses designed for creators, developers, and executives.',
    createdAt: new Date(),
  },
  {
    _id: 'cat_3',
    name: 'Audio',
    slug: 'audio',
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=800&auto=format&fit=crop',
    description: 'Audiophile-grade acoustics, noise-canceling headphones, and luxury audio systems.',
    createdAt: new Date(),
  },
  {
    _id: 'cat_4',
    name: 'Gaming',
    slug: 'gaming',
    image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?q=80&w=800&auto=format&fit=crop',
    description: 'Immersive consoles, next-gen handhelds, and premium peripheral gear.',
    createdAt: new Date(),
  },
  {
    _id: 'cat_5',
    name: 'Smart Watches',
    slug: 'smart-watches',
    image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?q=80&w=800&auto=format&fit=crop',
    description: 'Sophisticated timepieces bridging luxury horology and state-of-the-art bio-tracking.',
    createdAt: new Date(),
  },
  {
    _id: 'cat_6',
    name: 'Fashion',
    slug: 'fashion',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop',
    description: 'Curated apparel, premium fabrics, and high-fashion streetwear pieces.',
    createdAt: new Date(),
  },
  {
    _id: 'cat_7',
    name: 'Home Appliances',
    slug: 'home-appliances',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop',
    description: 'Minimalist, smart home devices designed to refine modern living environments.',
    createdAt: new Date(),
  }
];

let mockProducts: any[] = [
  {
    _id: 'prod_1',
    title: 'iPhone 15 Pro Max',
    slug: 'iphone-15-pro-max',
    description: 'Forged in titanium, featuring the groundbreaking A17 Pro chip, a customizable Action button, and the most powerful iPhone camera system ever.',
    images: [
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?q=80&w=800&auto=format&fit=crop'
    ],
    currentPrice: 139900,
    oldPrice: 159900,
    discount: 12,
    rating: 4.8,
    affiliateUrl: 'https://amazon.in',
    source: 'Amazon',
    categoryId: 'cat_1',
    brand: 'Apple',
    tags: ['featured', 'editor-choice', 'deals'],
    featured: true,
    active: true,
    clickCount: 1420,
    highlights: [
      'Aerospace-grade titanium design with textured matte glass back',
      'A17 Pro chip with 6-core GPU for next-level gaming',
      'Pro camera system: 48MP Main, Ultra Wide, and 5x Telephoto',
      'USB-C connector supporting USB 3 for fast transfer speeds'
    ],
    pros: ['Incredible battery life', 'Ultra-premium titanium build', 'Remarkable 5x optical camera zoom', 'Fluid 120Hz ProMotion display'],
    cons: ['Very expensive', 'Slow charging speeds compared to rivals', 'Heavy for users transitioning from smaller devices'],
    specifications: {
      'Display': '6.7-inch Super Retina XDR OLED',
      'Processor': 'A17 Pro chip',
      'Rear Camera': '48MP + 12MP + 12MP',
      'Front Camera': '12MP TrueDepth',
      'Storage': '256GB / 512GB / 1TB',
      'Weight': '221 grams'
    },
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: 'prod_2',
    title: 'MacBook Pro M3 Max (16-inch)',
    slug: 'macbook-pro-m3-max',
    description: 'The ultimate powerhouse for creative professionals. Driven by the M3 Max chip, it delivers mind-blowing performance, a gorgeous Liquid Retina XDR display, and up to 22 hours of battery life.',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=800&auto=format&fit=crop'
    ],
    currentPrice: 349900,
    oldPrice: 399900,
    discount: 12,
    rating: 4.9,
    affiliateUrl: 'https://amazon.in',
    source: 'Amazon',
    categoryId: 'cat_2',
    brand: 'Apple',
    tags: ['featured', 'most-popular'],
    featured: true,
    active: true,
    clickCount: 940,
    highlights: [
      'M3 Max chip with 16-core CPU and 40-core GPU',
      'Liquid Retina XDR display with 1600 nits peak brightness',
      'Up to 128GB of unified memory support',
      'Incredible battery life up to 22 hours'
    ],
    pros: ['Desktop-grade performance in a laptop', 'Gorgeous XDR display', 'Silent operation under moderate loads', 'Excellent speaker array'],
    cons: ['Pricing scales steeply', 'Unusable for standard Windows gaming', 'Bulkier frame'],
    specifications: {
      'Display': '16.2-inch Liquid Retina XDR',
      'Chip': 'Apple M3 Max',
      'Memory': '48GB Unified Memory',
      'Storage': '1TB SSD',
      'Battery Life': 'Up to 22 hours',
      'OS': 'macOS Sonoma'
    },
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: 'prod_3',
    title: 'Sony WH-1000XM5 Headphones',
    slug: 'sony-wh-1000xm5',
    description: 'Industry-leading noise cancellation gets even better. Featuring 8 microphones, twin processors, and a lightweight, sleek design that delivers pure sound immersion.',
    images: [
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop'
    ],
    currentPrice: 26990,
    oldPrice: 34990,
    discount: 22,
    rating: 4.7,
    affiliateUrl: 'https://croma.com',
    source: 'Croma',
    categoryId: 'cat_3',
    brand: 'Sony',
    tags: ['featured', 'editor-choice', 'deals'],
    featured: true,
    active: true,
    clickCount: 1120,
    highlights: [
      'Industry-leading active noise cancellation with Auto NC Optimizer',
      'Specially designed 30mm driver unit for high-resolution audio',
      'Crystal clear hands-free calling with 4 beamforming microphones',
      'Up to 30-hour battery life with quick charging (3 min for 3 hours)'
    ],
    pros: ['Best-in-class active noise cancellation', 'Extremely lightweight and comfortable', 'Superb call quality', 'Customizable sound signature via EQ'],
    cons: ['Does not fold flat into a compact footprint', 'Touch controls can be overly sensitive in rain', 'Synthetic leather cups can get warm'],
    specifications: {
      'Driver Unit': '30mm, Dome type',
      'Frequency Response': '4Hz - 40,000Hz',
      'Bluetooth Version': '5.2',
      'Battery Life': 'Up to 30 hours (NC ON)',
      'Weight': '250 grams',
      'Codec Support': 'SBC, AAC, LDAC'
    },
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: 'prod_4',
    title: 'Sony PlayStation 5 Slim',
    slug: 'sony-playstation-5-slim',
    description: 'Experience lightning-fast loading with an ultra-high-speed SSD, deeper immersion with support for haptic feedback, adaptive triggers, and 3D Audio, and an all-new generation of incredible PlayStation games.',
    images: [
      'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop'
    ],
    currentPrice: 44990,
    oldPrice: 54990,
    discount: 18,
    rating: 4.8,
    affiliateUrl: 'https://reliance-digital.com',
    source: 'Reliance Digital',
    categoryId: 'cat_4',
    brand: 'Sony',
    tags: ['featured', 'most-popular'],
    featured: true,
    active: true,
    clickCount: 880,
    highlights: [
      'Slimmer design with 1TB of lightning-fast SSD storage',
      'Ultra-high speed SSD for near-instant load times',
      'Support for 4K 120Hz HDR visual gaming output',
      'Haptic feedback and adaptive triggers on DualSense controller'
    ],
    pros: ['Stunning custom exclusive game library', 'DualSense controller triggers feel revolutionary', 'Silent and efficient cooling fan', 'Slimmer footprint takes up less space'],
    cons: ['Horizontal stand setup is finicky', 'Only 1TB storage fills up extremely fast', 'No backward compatibility with PS3 or older'],
    specifications: {
      'Processor': 'Custom AMD Zen 2, 8-Core @ 3.5GHz',
      'Graphics': 'AMD RDNA 2 GPU with 10.3 TFLOPS',
      'Memory': '16GB GDDR6',
      'Storage': '1TB Custom SSD',
      'Optical Drive': 'Ultra HD Blu-ray (Removable)',
      'Weight': '3.2 kg'
    },
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: 'prod_5',
    title: 'Apple Watch Ultra 2',
    slug: 'apple-watch-ultra-2',
    description: 'The ultimate sports and adventure watch. Powered by the S9 SiP, featuring a brilliant 3000-nit Retina display, custom Action button, and dual-frequency GPS for precision tracking.',
    images: [
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?q=80&w=800&auto=format&fit=crop'
    ],
    currentPrice: 89900,
    oldPrice: 89900,
    discount: 0,
    rating: 4.7,
    affiliateUrl: 'https://amazon.in',
    source: 'Amazon',
    categoryId: 'cat_5',
    brand: 'Apple',
    tags: ['featured', 'best-value'],
    featured: true,
    active: true,
    clickCount: 650,
    highlights: [
      '49mm aerospace-grade titanium case for rugged durability',
      'Brightest Always-On Retina display with peak 3000 nits',
      'Up to 36 hours of battery life (72 hours in low power mode)',
      'Precision dual-frequency GPS for accurate routing and mapping'
    ],
    pros: ['Titanium build is virtually indestructible', 'Insanely bright screen', 'Dual-frequency GPS is extremely accurate', 'Loud built-in safety siren'],
    cons: ['Bulky and heavy for smaller wrists', 'Expensive relative to sports watches', 'Only works with iOS ecosystem'],
    specifications: {
      'Case Size': '49mm Titanium',
      'Display': 'Always-On Retina OLED, 3000 nits',
      'Processor': 'Apple S9 SiP',
      'Water Resistance': '100m water resistant, dive rated to 40m',
      'Sensors': 'ECG, heart rate, blood oxygen, temperature',
      'Battery': 'Up to 36 hours standard use'
    },
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: 'prod_6',
    title: 'Samsung Galaxy S24 Ultra',
    slug: 'samsung-galaxy-s24-ultra',
    description: 'Unleash your creativity with Galaxy AI. Featuring a titanium frame, flat 6.8" screen with anti-reflective glass, and a quad camera system with 100x digital zoom and 5x optical telephoto lens.',
    images: [
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1580910051074-3eb694886505?q=80&w=800&auto=format&fit=crop'
    ],
    currentPrice: 129999,
    oldPrice: 139999,
    discount: 7,
    rating: 4.8,
    affiliateUrl: 'https://amazon.in',
    source: 'Amazon',
    categoryId: 'cat_1',
    brand: 'Samsung',
    tags: ['featured', 'most-popular', 'deals'],
    featured: true,
    active: true,
    clickCount: 920,
    highlights: [
      'Galaxy AI integrates live translate, circle to search, and photo editing',
      'Titanium shield casing for enhanced protection and grip',
      'Quad-telephoto system with 50MP optical and 100x space zoom',
      'Built-in S Pen for writing, drawing, and remote action control'
    ],
    pros: ['Fabulous screen with industry-best anti-reflection', 'Useful Galaxy AI features', 'Built-in S-Pen adds high utility', 'Outstanding zoom photography'],
    cons: ['Boxy design can dig into palms', 'A bit heavy to hold', 'AI features might become subscription-based later'],
    specifications: {
      'Display': '6.8-inch Dynamic AMOLED 2X, QHD+',
      'Processor': 'Snapdragon 8 Gen 3 for Galaxy',
      'Rear Camera': '200MP + 50MP + 12MP + 10MP',
      'Front Camera': '12MP',
      'Battery': '5000 mAh with 45W charging',
      'Stylus': 'Embedded S Pen'
    },
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: 'prod_7',
    title: 'ASUS ROG Zephyrus G14',
    slug: 'asus-rog-zephyrus-g14',
    description: 'A masterpiece of engineering. An ultra-thin gaming laptop featuring a breathtaking OLED Nebula display, AMD Ryzen 9 processor, and NVIDIA RTX 4070 graphics in a clean CNC aluminum chassis.',
    images: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=800&auto=format&fit=crop'
    ],
    currentPrice: 174990,
    oldPrice: 199990,
    discount: 12,
    rating: 4.6,
    affiliateUrl: 'https://flipkart.com',
    source: 'Flipkart',
    categoryId: 'cat_2',
    brand: 'ASUS',
    tags: ['editor-choice', 'deals'],
    featured: false,
    active: true,
    clickCount: 420,
    highlights: [
      'Breathtaking 3K 120Hz ROG Nebula OLED display',
      'Precision machined CNC aluminum chassis with slash lighting stripe',
      'NVIDIA GeForce RTX 4070 laptop GPU',
      'Advanced ROG Intelligent Cooling with liquid metal interface'
    ],
    pros: ['Stunning OLED screen', 'Thin and light premium design', 'Excellent keyboard and oversized trackpad', 'Great battery life for a gaming laptop'],
    cons: ['RAM is soldered (select config carefully)', 'Gets hot under heavy loads', 'Loud fans in Turbo mode'],
    specifications: {
      'Display': '14-inch ROG Nebula OLED (2880 x 1800), 120Hz',
      'Processor': 'AMD Ryzen 9 8945HS',
      'Graphics': 'NVIDIA RTX 4070 (8GB GDDR6)',
      'Memory': '32GB LPDDR5X',
      'Storage': '1TB PCIe 4.0 SSD',
      'Weight': '1.5 kg'
    },
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: 'prod_8',
    title: 'Devialet Mania Portable Speaker',
    slug: 'devialet-mania',
    description: 'Metamorphic sound. Devialet Mania, the smart portable speaker, ushers in a free-roaming approach to audio. Featuring active stereo calibration (ASC) that adapts output in real-time to acoustic spaces.',
    images: [
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=800&auto=format&fit=crop'
    ],
    currentPrice: 79900,
    oldPrice: 89900,
    discount: 11,
    rating: 4.5,
    affiliateUrl: 'https://amazon.in',
    source: 'Amazon',
    categoryId: 'cat_3',
    brand: 'Devialet',
    tags: ['featured', 'editor-choice'],
    featured: true,
    active: true,
    clickCount: 310,
    highlights: [
      '360-degree immersive acoustic architecture',
      'Real-time acoustic adaptation via internal calibration mics',
      'Four full-range speakers and two push-push subwoofers',
      'Wi-Fi and Bluetooth streaming with AirPlay 2 support'
    ],
    pros: ['Deep, rich, jaw-dropping bass response', 'Striking spherical luxury design', 'Outstanding 360 soundstage', 'AirPlay 2 integration works seamlessly'],
    cons: ['Heavier than standard portable speakers', 'Relatively short battery life at high volumes', 'Extremely high price point'],
    specifications: {
      'Acoustics': '4x Aluminum full-range drivers + 2x Woofers',
      'Frequency Response': '30Hz - 20,000Hz',
      'Max SPL': '95 dB SPL at 1 meter',
      'Connectivity': 'Wi-Fi (802.11a/b/g/n/ac) + Bluetooth 5.0',
      'Battery': 'Up to 10 hours playback',
      'Weight': '2.3 kg'
    },
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: 'prod_9',
    title: 'Steam Deck OLED (1TB)',
    slug: 'steam-deck-oled-1tb',
    description: 'The definitive gaming handheld. Powered by an custom AMD APU with a vibrant 7.4-inch 90Hz HDR OLED screen, redesigned carrying case, and much-improved battery life.',
    images: [
      'https://images.unsplash.com/photo-1605899435973-ca2d1a8861cf?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop'
    ],
    currentPrice: 59990,
    oldPrice: 69990,
    discount: 14,
    rating: 4.9,
    affiliateUrl: 'https://amazon.in',
    source: 'Amazon',
    categoryId: 'cat_4',
    brand: 'Valve',
    tags: ['best-value', 'most-popular'],
    featured: false,
    active: true,
    clickCount: 730,
    highlights: [
      'Vibrant 7.4-inch 90Hz HDR OLED display with premium anti-glare glass',
      'Custom 6nm AMD APU for smooth high-end portable gaming',
      'Redesigned battery yielding 30% to 50% more playtime',
      'Includes exclusive Steam profile bundle and carrying case'
    ],
    pros: ['Breath-taking HDR OLED colors', 'Outstanding SteamOS console-like user interface', 'Quiet fan operation', 'Very comfortable control ergonomics'],
    cons: ['Quite bulky to transport without backpack', 'Lacks native Windows game compatibility', 'Resolution capped at 800p'],
    specifications: {
      'Display': '7.4-inch HDR OLED, 90Hz, 1000 nits peak',
      'APU': 'AMD 6nm Custom APU (Zen 2 + RDNA 2)',
      'Storage': '1TB NVMe SSD',
      'Connectivity': 'Wi-Fi 6E + Bluetooth 5.3',
      'Battery': '50 Whr (3-12 hours play)',
      'Weight': '640 grams'
    },
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: 'prod_10',
    title: 'Acne Studios Oversized Shearling Jacket',
    slug: 'acne-studios-shearling-jacket',
    description: 'A timeless staple of high-end outerwear. Crafted from heavy-duty lamb leather with thick shearling lining, featuring collar straps and side buckle details.',
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=800&auto=format&fit=crop'
    ],
    currentPrice: 198000,
    oldPrice: 220000,
    discount: 10,
    rating: 4.8,
    affiliateUrl: 'https://myntra.com',
    source: 'Myntra',
    categoryId: 'cat_6',
    brand: 'Acne Studios',
    tags: ['featured', 'editor-choice'],
    featured: true,
    active: true,
    clickCount: 190,
    highlights: [
      '100% genuine lamb shearling lining and collar',
      'Heavy-weight lamb leather exterior with distressed finish',
      'Adjustable side buckles and collar straps',
      'Oversized boxy silhouette signature cut'
    ],
    pros: ['Exceptional warmth and cold protection', 'Incredibly stylish statement piece', 'Lifetime durability quality', 'Top-tier materials and stitching'],
    cons: ['Extremely heavy', 'Requires expensive specialist leather dry cleaning', 'Very expensive investment piece'],
    specifications: {
      'Material': '100% Lamb Leather / Lamb Fur',
      'Fit': 'Oversized',
      'Origin': 'Made in Turkey',
      'Color': 'Black/Beige',
      'Pockets': 'Two welt front pockets'
    },
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: 'prod_11',
    title: 'Dyson 360 Vis Nav Robot Vacuum',
    slug: 'dyson-360-vis-nav',
    description: 'The most powerful robot vacuum. Engineered with Dyson’s unique SLAM vision system, a high-speed Hyperdymium motor, and a full-width brush bar for supreme suction from edge to edge.',
    images: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=800&auto=format&fit=crop'
    ],
    currentPrice: 119900,
    oldPrice: 129900,
    discount: 7,
    rating: 4.6,
    affiliateUrl: 'https://croma.com',
    source: 'Croma',
    categoryId: 'cat_7',
    brand: 'Dyson',
    tags: ['featured', 'deals'],
    featured: true,
    active: true,
    clickCount: 290,
    highlights: [
      'Dyson Hyperdymium motor spins up to 110,000rpm for incredible suction',
      '360-degree vision camera mapping with SLAM technology',
      'Full-width triple action brush bar reaches corners and edges',
      'HEPA filtration captures 99.99% of microscopic particles'
    ],
    pros: ['Unparalleled suction power for a robotic vacuum', 'Cleans edges better than circular robots', 'HEPA filtration is fantastic for allergies', 'Detailed mapping and custom zone controls in app'],
    cons: ['Taller profile prevents fitting under some low couches', 'Battery life in Max mode is very short', 'No automatic self-emptying base'],
    specifications: {
      'Motor': 'Dyson Hyperdymium, 110k RPM',
      'Filtration': 'Whole-machine HEPA filtration',
      'Run Time': 'Up to 65 minutes (Quiet mode)',
      'Bin Volume': '0.5 Liters',
      'Height': '9.7 cm',
      'App Control': 'MyDyson App integrated'
    },
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: 'prod_12',
    title: 'OnePlus 12 (16GB RAM, 512GB)',
    slug: 'oneplus-12',
    description: 'A smooth beyond belief experience. Packed with the Snapdragon 8 Gen 3, a gorgeous 2K ProXDR 120Hz display, and 4th Gen Hasselblad Camera system supporting 100W SuperVOOC charging.',
    images: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1565849889757-3f39510388b0?q=80&w=800&auto=format&fit=crop'
    ],
    currentPrice: 69999,
    oldPrice: 74999,
    discount: 6,
    rating: 4.7,
    affiliateUrl: 'https://amazon.in',
    source: 'Amazon',
    categoryId: 'cat_1',
    brand: 'OnePlus',
    tags: ['best-value', 'deals'],
    featured: false,
    active: true,
    clickCount: 810,
    highlights: [
      'Snapdragon 8 Gen 3 processor with Dual Cryo-velocity VC cooling',
      '4th Gen Hasselblad camera with 64MP 3x periscope telephoto lens',
      '100W SUPERVOOC wired and 50W AIRVOOC wireless fast charging',
      'Fluid 2K ProXDR display with ultra-narrow bezels'
    ],
    pros: ['Blazing fast 100W charging (full in 26 mins)', 'Stunning screen with peak 4500 nits', 'Smooth performance and clean UI', 'Great cameras with Hassleblad tuning'],
    cons: ['No flat screen option (curved display)', 'Marginally bulkier camera bump', 'Only IP65 rated, not fully submersible'],
    specifications: {
      'Display': '6.82-inch 2K ProXDR AMOLED, 120Hz LTPO',
      'Processor': 'Qualcomm Snapdragon 8 Gen 3',
      'Rear Camera': '50MP + 48MP + 64MP',
      'Front Camera': '32MP',
      'Battery': '5400 mAh',
      'Charging': '100W Wired / 50W Wireless'
    },
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

let mockCollections: any[] = [
  {
    _id: 'coll_1',
    title: 'Best Flagship Phones Worth Buying',
    slug: 'best-flagship-phones',
    description: 'Our highly curated pick of the finest smartphones that deliver top-tier performance, premium build quality, and spectacular cameras.',
    products: ['prod_1', 'prod_6', 'prod_12'],
    featured: true,
    createdAt: new Date(),
  },
  {
    _id: 'coll_2',
    title: 'Audiophile Heaven: Premium Audio Gear',
    slug: 'premium-audio-gear',
    description: 'Elevate your listening experience with high-fidelity headphones, portable speakers, and acoustic systems designed for true purists.',
    products: ['prod_3', 'prod_8'],
    featured: true,
    createdAt: new Date(),
  },
  {
    _id: 'coll_3',
    title: 'Ultimate Home Office & Workstation Gear',
    slug: 'ultimate-workstation-gear',
    description: 'Transform your daily productivity with high-performance laptops and advanced accessories engineered for developers and creators.',
    products: ['prod_2', 'prod_7', 'prod_5'],
    featured: true,
    createdAt: new Date(),
  },
  {
    _id: 'coll_4',
    title: 'Top Gaming Consoles & Handhelds',
    slug: 'best-gaming-devices',
    description: 'Immerse yourself in next-gen virtual worlds. The ultimate hardware combinations for desk play or gaming on the move.',
    products: ['prod_4', 'prod_9', 'prod_7'],
    featured: false,
    createdAt: new Date(),
  }
];

let mockNewsletters: string[] = [];

// Helper to simulate DB Delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// --- SERVICE IMPLEMENTATION ---

export const productService = {
  // --- CATEGORIES ---
  async getCategories(): Promise<any[]> {
    const conn = await dbConnect();
    if (conn) {
      try {
        return await Category.find({}).sort({ name: 1 }).lean();
      } catch (err) {
        console.error('Mongoose getCategories failed, falling back to mock:', err);
      }
    }
    await delay(50);
    return mockCategories;
  },

  async getCategoryBySlug(slug: string): Promise<any | null> {
    const conn = await dbConnect();
    if (conn) {
      try {
        const cat = await Category.findOne({ slug }).lean();
        if (cat) return cat;
      } catch (err) {
        console.error('Mongoose getCategoryBySlug failed, falling back to mock:', err);
      }
    }
    await delay(50);
    return mockCategories.find((c) => c.slug === slug) || null;
  },

  async createCategory(data: any): Promise<any> {
    const conn = await dbConnect();
    if (conn) {
      try {
        return await Category.create(data);
      } catch (err) {
        console.error('Mongoose createCategory failed, falling back to mock:', err);
      }
    }
    const newCat = {
      _id: 'cat_' + (mockCategories.length + 1),
      ...data,
      createdAt: new Date(),
    };
    mockCategories.push(newCat);
    return newCat;
  },

  async updateCategory(id: string, data: any): Promise<any | null> {
    const conn = await dbConnect();
    if (conn) {
      try {
        return await Category.findByIdAndUpdate(id, data, { new: true });
      } catch (err) {
        console.error('Mongoose updateCategory failed, falling back to mock:', err);
      }
    }
    const index = mockCategories.findIndex((c) => c._id === id);
    if (index > -1) {
      mockCategories[index] = { ...mockCategories[index], ...data };
      return mockCategories[index];
    }
    return null;
  },

  async deleteCategory(id: string): Promise<boolean> {
    const conn = await dbConnect();
    if (conn) {
      try {
        const res = await Category.findByIdAndDelete(id);
        return !!res;
      } catch (err) {
        console.error('Mongoose deleteCategory failed, falling back to mock:', err);
      }
    }
    const len = mockCategories.length;
    mockCategories = mockCategories.filter((c) => c._id !== id);
    return mockCategories.length < len;
  },

  // --- PRODUCTS ---
  async getProducts(options: {
    categorySlug?: string;
    categoryId?: string;
    tag?: string;
    featured?: boolean;
    activeOnly?: boolean;
    search?: string;
    limit?: number;
  } = {}): Promise<any[]> {
    const conn = await dbConnect();
    if (conn) {
      try {
        const query: any = {};
        if (options.activeOnly !== false) {
          query.active = true;
        }
        if (options.featured !== undefined) {
          query.featured = options.featured;
        }
        if (options.categoryId) {
          query.categoryId = new mongoose.Types.ObjectId(options.categoryId);
        } else if (options.categorySlug) {
          const cat = await Category.findOne({ slug: options.categorySlug });
          if (cat) {
            query.categoryId = cat._id;
          } else {
            // Category slug not found, return empty array
            return [];
          }
        }
        if (options.tag) {
          query.tags = options.tag;
        }
        if (options.search) {
          query.$or = [
            { title: { $regex: options.search, $options: 'i' } },
            { description: { $regex: options.search, $options: 'i' } },
            { brand: { $regex: options.search, $options: 'i' } },
          ];
        }

        let q = Product.find(query).populate('categoryId');
        if (options.limit) {
          q = q.limit(options.limit);
        }
        return await q.sort({ createdAt: -1 }).lean();
      } catch (err) {
        console.error('Mongoose getProducts failed, falling back to mock:', err);
      }
    }

    await delay(100);
    let list = [...mockProducts];

    // Filter active
    if (options.activeOnly !== false) {
      list = list.filter((p) => p.active);
    }
    // Filter featured
    if (options.featured !== undefined) {
      list = list.filter((p) => p.featured === options.featured);
    }
    // Filter by category slug or id
    if (options.categoryId) {
      list = list.filter((p) => p.categoryId === options.categoryId);
    } else if (options.categorySlug) {
      const cat = mockCategories.find((c) => c.slug === options.categorySlug);
      if (cat) {
        list = list.filter((p) => p.categoryId === cat._id);
      } else {
        list = [];
      }
    }
    // Filter by tag
    if (options.tag) {
      list = list.filter((p) => p.tags && p.tags.includes(options.tag));
    }
    // Filter by search
    if (options.search) {
      const s = options.search.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(s) ||
          p.description.toLowerCase().includes(s) ||
          p.brand.toLowerCase().includes(s)
      );
    }
    // Sort
    list.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    // Limit
    if (options.limit) {
      list = list.slice(0, options.limit);
    }

    // Populate categoryId
    return list.map((p) => {
      const cat = mockCategories.find((c) => c._id === p.categoryId);
      return {
        ...p,
        categoryId: cat || { _id: p.categoryId, name: 'Uncategorized', slug: 'uncategorized' },
      };
    });
  },

  async getProductBySlug(slug: string): Promise<any | null> {
    const conn = await dbConnect();
    if (conn) {
      try {
        const prod = await Product.findOne({ slug }).populate('categoryId').lean();
        if (prod) return prod;
      } catch (err) {
        console.error('Mongoose getProductBySlug failed, falling back to mock:', err);
      }
    }
    await delay(80);
    const prod = mockProducts.find((p) => p.slug === slug);
    if (!prod) return null;
    const cat = mockCategories.find((c) => c._id === prod.categoryId);
    return {
      ...prod,
      categoryId: cat || { _id: prod.categoryId, name: 'Uncategorized', slug: 'uncategorized' },
    };
  },

  async createProduct(data: any): Promise<any> {
    const conn = await dbConnect();
    if (conn) {
      try {
        return await Product.create(data);
      } catch (err) {
        console.error('Mongoose createProduct failed, falling back to mock:', err);
      }
    }
    const newProd = {
      _id: 'prod_' + (mockProducts.length + 1),
      ...data,
      clickCount: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    mockProducts.push(newProd);
    return newProd;
  },

  async updateProduct(id: string, data: any): Promise<any | null> {
    const conn = await dbConnect();
    if (conn) {
      try {
        return await Product.findByIdAndUpdate(id, data, { new: true });
      } catch (err) {
        console.error('Mongoose updateProduct failed, falling back to mock:', err);
      }
    }
    const index = mockProducts.findIndex((p) => p._id === id);
    if (index > -1) {
      mockProducts[index] = { ...mockProducts[index], ...data, updatedAt: new Date() };
      return mockProducts[index];
    }
    return null;
  },

  async deleteProduct(id: string): Promise<boolean> {
    const conn = await dbConnect();
    if (conn) {
      try {
        const res = await Product.findByIdAndDelete(id);
        return !!res;
      } catch (err) {
        console.error('Mongoose deleteProduct failed, falling back to mock:', err);
      }
    }
    const len = mockProducts.length;
    mockProducts = mockProducts.filter((p) => p._id !== id);
    return mockProducts.length < len;
  },

  async incrementProductClicks(idOrSlug: string): Promise<boolean> {
    const conn = await dbConnect();
    if (conn) {
      try {
        const query = mongoose.isValidObjectId(idOrSlug)
          ? { _id: idOrSlug }
          : { slug: idOrSlug };
        const res = await Product.updateOne(query, { $inc: { clickCount: 1 } });
        return res.modifiedCount > 0;
      } catch (err) {
        console.error('Mongoose incrementProductClicks failed, falling back to mock:', err);
      }
    }
    const prod = mockProducts.find((p) => p._id === idOrSlug || p.slug === idOrSlug);
    if (prod) {
      prod.clickCount = (prod.clickCount || 0) + 1;
      return true;
    }
    return false;
  },

  // --- COLLECTIONS ---
  async getCollections(options: { featuredOnly?: boolean } = {}): Promise<any[]> {
    const conn = await dbConnect();
    if (conn) {
      try {
        const query: any = {};
        if (options.featuredOnly) {
          query.featured = true;
        }
        return await Collection.find(query).populate('products').sort({ createdAt: -1 }).lean();
      } catch (err) {
        console.error('Mongoose getCollections failed, falling back to mock:', err);
      }
    }

    await delay(80);
    let list = [...mockCollections];
    if (options.featuredOnly) {
      list = list.filter((c) => c.featured);
    }
    return list.map((c) => {
      const populatedProducts = c.products
        .map((pId: string) => {
          const p = mockProducts.find((mp) => mp._id === pId);
          if (!p) return null;
          const cat = mockCategories.find((mc) => mc._id === p.categoryId);
          return {
            ...p,
            categoryId: cat || { _id: p.categoryId, name: 'Uncategorized', slug: 'uncategorized' },
          };
        })
        .filter(Boolean);

      return {
        ...c,
        products: populatedProducts,
      };
    });
  },

  async getCollectionBySlug(slug: string): Promise<any | null> {
    const conn = await dbConnect();
    if (conn) {
      try {
        const coll = await Collection.findOne({ slug }).populate({
          path: 'products',
          populate: { path: 'categoryId' }
        }).lean();
        if (coll) return coll;
      } catch (err) {
        console.error('Mongoose getCollectionBySlug failed, falling back to mock:', err);
      }
    }

    await delay(80);
    const coll = mockCollections.find((c) => c.slug === slug);
    if (!coll) return null;

    const populatedProducts = coll.products
      .map((pId: string) => {
        const p = mockProducts.find((mp) => mp._id === pId);
        if (!p) return null;
        const cat = mockCategories.find((mc) => mc._id === p.categoryId);
        return {
          ...p,
          categoryId: cat || { _id: p.categoryId, name: 'Uncategorized', slug: 'uncategorized' },
        };
      })
      .filter(Boolean);

    return {
      ...coll,
      products: populatedProducts,
    };
  },

  async createCollection(data: any): Promise<any> {
    const conn = await dbConnect();
    if (conn) {
      try {
        return await Collection.create(data);
      } catch (err) {
        console.error('Mongoose createCollection failed, falling back to mock:', err);
      }
    }
    const newColl = {
      _id: 'coll_' + (mockCollections.length + 1),
      ...data,
      createdAt: new Date(),
    };
    mockCollections.push(newColl);
    return newColl;
  },

  async updateCollection(id: string, data: any): Promise<any | null> {
    const conn = await dbConnect();
    if (conn) {
      try {
        return await Collection.findByIdAndUpdate(id, data, { new: true });
      } catch (err) {
        console.error('Mongoose updateCollection failed, falling back to mock:', err);
      }
    }
    const index = mockCollections.findIndex((c) => c._id === id);
    if (index > -1) {
      mockCollections[index] = { ...mockCollections[index], ...data };
      return mockCollections[index];
    }
    return null;
  },

  async deleteCollection(id: string): Promise<boolean> {
    const conn = await dbConnect();
    if (conn) {
      try {
        const res = await Collection.findByIdAndDelete(id);
        return !!res;
      } catch (err) {
        console.error('Mongoose deleteCollection failed, falling back to mock:', err);
      }
    }
    const len = mockCollections.length;
    mockCollections = mockCollections.filter((c) => c._id !== id);
    return mockCollections.length < len;
  },

  // --- DEALS ---
  async getDeals(limit: number = 4): Promise<any[]> {
    const prods = await this.getProducts({ activeOnly: true });
    return prods
      .filter((p) => p.tags && p.tags.includes('deals'))
      .sort((a, b) => b.discount - a.discount)
      .slice(0, limit);
  },

  // --- WEEKLY PICKS ---
  async getWeeklyPicks(): Promise<{
    editorsChoice: any[];
    bestValue: any[];
    mostPopular: any[];
  }> {
    const prods = await this.getProducts({ activeOnly: true });
    return {
      editorsChoice: prods.filter((p) => p.tags && p.tags.includes('editor-choice')).slice(0, 3),
      bestValue: prods.filter((p) => p.tags && p.tags.includes('best-value')).slice(0, 3),
      mostPopular: prods.filter((p) => p.tags && p.tags.includes('most-popular')).slice(0, 3),
    };
  },

  // --- NEWSLETTER ---
  async subscribeNewsletter(email: string): Promise<boolean> {
    const conn = await dbConnect();
    if (conn) {
      try {
        const existing = await Newsletter.findOne({ email });
        if (existing) return true;
        await Newsletter.create({ email });
        return true;
      } catch (err) {
        console.error('Mongoose subscribeNewsletter failed, falling back to mock:', err);
      }
    }
    if (!mockNewsletters.includes(email.toLowerCase())) {
      mockNewsletters.push(email.toLowerCase());
    }
    return true;
  },

  async getNewsletterSubscribers(): Promise<any[]> {
    const conn = await dbConnect();
    if (conn) {
      try {
        return await Newsletter.find({}).sort({ subscribedAt: -1 }).lean();
      } catch (err) {
        console.error('Mongoose getNewsletterSubscribers failed:', err);
      }
    }
    return mockNewsletters.map((email, i) => ({
      _id: 'sub_' + i,
      email,
      subscribedAt: new Date(),
    }));
  },

  // --- ANALYTICS ---
  async getAnalyticsSummary(): Promise<{
    totalProducts: number;
    totalCategories: number;
    totalCollections: number;
    totalClicks: number;
    topProducts: any[];
  }> {
    const products = await this.getProducts({ activeOnly: false });
    const categories = await this.getCategories();
    const collections = await this.getCollections();

    const totalClicks = products.reduce((acc, p) => acc + (p.clickCount || 0), 0);
    const topProducts = [...products]
      .sort((a, b) => (b.clickCount || 0) - (a.clickCount || 0))
      .slice(0, 5);

    return {
      totalProducts: products.length,
      totalCategories: categories.length,
      totalCollections: collections.length,
      totalClicks,
      topProducts,
    };
  }
};
