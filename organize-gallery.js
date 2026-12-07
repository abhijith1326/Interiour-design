import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const root = 'd:\\Interiour design';
const destDir = path.join(root, 'public', 'images', 'gallery');

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

function getFileHash(filepath) {
  const buffer = fs.readFileSync(filepath);
  return crypto.createHash('md5').update(buffer).digest('hex');
}

const hashesSeen = new Map();

// Helper to generate elegant titles based on filename patterns
function getSmartMetadata(fileName, index) {
  const lower = fileName.toLowerCase();
  
  if (lower.includes('whatsapp') || lower.includes('2026-09') || lower.includes('2026-08')) {
    const titles = [
      "Signature Contemporary Living Lounge",
      "Minimalist Open-Concept Residence",
      "Custom Italian Marble Wall Detail",
      "Warm Ambient Lighting & Accent Panel",
      "Executive Master Suite Sanctuary",
      "Architectural Floating Staircase Interior",
      "Bespoke Ceiling Detail & Recessed Cove",
      "Urban Penthouse Entertainment Zone",
      "Modern Luxury Foyer & Arrival Gallery",
      "Sculptural Media Wall & Display Niche",
      "Custom Veneer & Brass Wall Panel"
    ];
    return {
      category: 'New Uploads',
      typeTag: 'Fresh Site Photography',
      badge: 'NEW RELEASE',
      title: titles[index % titles.length] || `New Site Capture #${index + 1}`,
      desc: "Recently captured on-site photography showcasing our latest interior execution and craft."
    };
  }

  if (lower.includes('kitchen')) {
    const titles = [
      "Handleless Matte Obsidian Modular Kitchen",
      "Modern Island Kitchen with Quartz Countertops",
      "Scandinavian Oak & Quartzite Pantry Hub",
      "Contemporary Breakfast Bar & Integrated Appliances",
      "Minimalist Flush Cabinets & Warm LED Backlight",
      "Ergonomic Gourmet Kitchen Layout",
      "Luxury Marble Backsplash & Island Lounge"
    ];
    return {
      category: 'Kitchen & Dining',
      typeTag: 'Modular Kitchen Design',
      badge: 'KITCHEN',
      title: titles[index % titles.length] || `Modular Kitchen Design #${index + 1}`,
      desc: "Precision-engineered kitchen interiors combining optimal ergonomics and premium finishes."
    };
  }

  if (lower.includes('dinning') || lower.includes('hall') || lower.includes('interior') || lower.includes('living')) {
    const titles = [
      "Grande Living Room & Panoramic Window Suite",
      "Marble Dining Space with Designer Chandelier",
      "Contemporary TV Unit & Fluted Wood Panels",
      "Sophisticated Neutral Living Room Decor",
      "Open Plan Living-Dining Seamless Flow",
      "Luxury Velvet Lounge & Architectural Lighting"
    ];
    return {
      category: 'Living Room',
      typeTag: 'Living & Dining Interior',
      badge: 'LIVING',
      title: titles[index % titles.length] || `Living Room Elevation #${index + 1}`,
      desc: "Elegantly curated living environment balancing comfort, spatial flow, and aesthetic grandeur."
    };
  }

  if (lower.includes('bedroom') || lower.includes('ward') || lower.includes('cabbord') || lower.includes('war')) {
    const titles = [
      "Master Suite with Upholstered Headboard Wall",
      "Floor-to-Ceiling Tinted Glass Wardrobe",
      "Minimalist Guest Sanctuary & Reading Nook",
      "Bespoke Walk-in Closet & Vanity Hub",
      "Custom Fluted Wood Wardrobe & Concealed Storage"
    ];
    return {
      category: 'Bedroom & Storage',
      typeTag: 'Bedroom & Closet Interior',
      badge: 'BEDROOM',
      title: titles[index % titles.length] || `Master Bedroom Suite #${index + 1}`,
      desc: "Custom tailored bedroom space engineered for peaceful comfort and smart space utilization."
    };
  }

  if (lower.includes('shop')) {
    const titles = [
      "High-End Fashion Boutique Retail Interior",
      "Modern Commercial Showroom & Display Gallery",
      "Bespoke Salon Reception & Waiting Suite",
      "Executive Commercial Office Hub",
      "Luxury Retail Counter & Illuminated Display"
    ];
    return {
      category: 'Commercial',
      typeTag: 'Retail & Commercial Space',
      badge: 'COMMERCIAL',
      title: titles[index % titles.length] || `Commercial Interior #${index + 1}`,
      desc: "Turnkey commercial and retail interior tailored for high footfall impact and brand prestige."
    };
  }

  if (lower.includes('project')) {
    const titles = [
      "Corporate Headquarters Executive Interior",
      "Private Villa Living & Entertainment Floor",
      "Bespoke Media Room & Wall Composition",
      "Luxury Salon & Spa Reception Suite",
      "Architectural Wellness Washroom Interior",
      "Elite Creative Studio & Workspace"
    ];
    return {
      category: 'Featured Projects',
      typeTag: 'Turnkey Portfolio Showcase',
      badge: 'FEATURED',
      title: titles[index % titles.length] || `Portfolio Milestone #${index + 1}`,
      desc: "Comprehensive turnkey interior design and execution project."
    };
  }

  const genericTitles = [
    "Custom Fluted Accent Wall & Cove Light",
    "Bespoke Spatial Expansion Concept",
    "Architectural Lighting & Ceiling Geometry",
    "Tailored Material & Texture Harmony",
    "Minimalist Niche & Accent Highlight",
    "Precision Cabinetry & Hardware Detail",
    "Geometric Wall Paneling & Soft Tones",
    "Luxury Foyer Niche & Statement Mirror",
    "Bespoke Interior Composition",
    "Contemporary Spatial Symmetry"
  ];

  return {
    category: 'Bespoke Details',
    typeTag: 'Custom Interior Craftsmanship',
    badge: 'LUXURY DETAIL',
    title: genericTitles[index % genericTitles.length] || `Custom Design Detail #${index + 1}`,
    desc: "Refined craftsman details highlighting signature textures, materials, and custom joinery."
  };
}

const sources = [
  root,
  path.join(root, 'public', 'images'),
  path.join(root, 'public')
];

const galleryItems = [];
let count = 1;

sources.forEach(dir => {
  if (!fs.existsSync(dir)) return;
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const fullPath = path.join(dir, file);
    if (!fs.statSync(fullPath).isFile()) return;
    
    const ext = path.extname(file).toLowerCase();
    if (!['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) return;
    
    const size = fs.statSync(fullPath).size;
    if (size < 2000) return; // skip tiny/empty files or favicons
    
    const lowerName = file.toLowerCase();
    // Exclude brand logos, favicons, icons, and logo concepts
    if (
      lowerName.includes('logo') || 
      lowerName.includes('favicon') || 
      lowerName.includes('icon') || 
      lowerName.includes('chatgpt image')
    ) {
      return;
    }

    const hash = getFileHash(fullPath);
    if (hashesSeen.has(hash)) {
      return;
    }

    const cleanBaseName = file.replace(/[^a-zA-Z0-9_.-]/g, '_').toLowerCase();
    const destFileName = `gal_${count}_${cleanBaseName}`;
    const destPath = path.join(destDir, destFileName);

    fs.copyFileSync(fullPath, destPath);
    hashesSeen.set(hash, destFileName);

    const meta = getSmartMetadata(file, count - 1);

    galleryItems.push({
      id: count,
      originalName: file,
      src: `/images/gallery/${destFileName}`,
      title: meta.title,
      category: meta.category,
      typeTag: meta.typeTag,
      badge: meta.badge,
      description: meta.desc,
      isNew: file.toLowerCase().includes('whatsapp') || file.toLowerCase().includes('2026'),
      sizeKb: Math.round(size / 1024)
    });

    count++;
  });
});

console.log('Total unique project images cataloged into gallery:', galleryItems.length);

const dataDir = path.join(root, 'src', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Clean list of categories (without empty 'Concept Renders' if no concept renders remain)
const jsContent = `// Automatically catalogued Project Gallery dataset
export const GALLERY_CATEGORIES = [
  'All',
  'New Uploads',
  'Living Room',
  'Kitchen & Dining',
  'Bedroom & Storage',
  'Commercial',
  'Featured Projects',
  'Bespoke Details'
];

export const GALLERY_ITEMS = ${JSON.stringify(galleryItems, null, 2)};
`;

fs.writeFileSync(path.join(dataDir, 'galleryData.js'), jsContent, 'utf8');
console.log('Successfully updated src/data/galleryData.js with', galleryItems.length, 'real project images!');
