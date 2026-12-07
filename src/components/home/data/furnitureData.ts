export interface NavLinkItem {
  label: string;
  href: string;
}

export interface CollectionItem {
  id: string;
  title: string;
  image: string;
  alt: string;
  href: string;
  cropTop?: boolean;
}

export interface ProductItem {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  alt: string;
  cutout?: boolean;
}

export interface ShowcaseHotspot {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  image: string;
  alt: string;
  xPercent: number;
  yPercent: number;
}

export interface MaterialSwatch {
  id: string;
  name: string;
  origin: string;
  description: string;
  image: string;
  alt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  alt: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "#hero" },
  { label: "Shop", href: "#new-season" },
  { label: "Explore", href: "#collections" },
  { label: "Story", href: "#craft" },
  { label: "Contact", href: "#footer" },
];

export const HERO_DATA = {
  headlineTop: "Redefine Luxury Living",
  headlineBottom: "With Style That Lasts",
  description:
    "Elevate your home with architectural silhouettes, warm organic textures, and heirloom craftsmanship designed for quiet everyday elegance.",
  primaryCta: { label: "Explore Collection", href: "#collections" },
  secondaryCta: { label: "Shop Now", href: "#new-season" },
  image: "/images/Hero.png",
  alt: "Modern luxury living room with tall grid windows, indoor greenery, pendant lights, and neutral sectional sofa",
};

export const SIGNATURE_COLLECTIONS: CollectionItem[] = [
  {
    id: "living-room",
    title: "Living Room",
    image: "/images/Group 2.png",
    alt: "Tailored bouclé armchair and neutral sofa in sunlit living room",
    href: "#new-season",
  },
  {
    id: "bedroom",
    title: "Bedroom",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80",
    alt: "Minimalist wooden platform bed with crisp linen bedding",
    href: "#new-season",
  },
  {
    id: "workspace",
    title: "Workspace",
    image: "/images/Frame 40.png",
    alt: "Clean architectural home office desk and sculpted wooden chair",
    href: "#new-season",
    cropTop: true,
  },
  {
    id: "dining-room",
    title: "Dining Room",
    image: "/images/Frame 39.png",
    alt: "Round oak dining table with woven rattan dining chairs",
    href: "#new-season",
    cropTop: true,
  },
  {
    id: "lounge-accent",
    title: "Lounge & Accent",
    image: "/images/Rectangle 14.png",
    alt: "Velvet upholstered accent chair beside brass bar cart",
    href: "#new-season",
  },
];

export const FEATURED_CRAFT_SLIDES = [
  {
    id: "craft-1",
    mainImage: "/images/Rectangle 14.png",
    mainAlt: "Tailored grey velvet accent chair in moody teal architectural room",
    secondaryImage: "/images/Rectangle 15.png",
    secondaryAlt: "Sculptural golden-ochre velvet lounge chair beside sheer curtains",
  },
  {
    id: "craft-2",
    mainImage: "/images/Rectangle 15.png",
    mainAlt: "Sculptural curved lounge chair crafted in rich velvet upholstery",
    secondaryImage: "/images/Rectangle 14.png",
    secondaryAlt: "Upholstered accent chair with brass-tipped tapered timber legs",
  },
  {
    id: "craft-3",
    mainImage: "/images/Group 2.png",
    mainAlt: "Tailored bouclé lounge seating paired with minimalist steel side tables",
    secondaryImage: "/images/Rectangle 21.png",
    secondaryAlt: "Sunlit living space showcasing balanced neutral sofa proportions",
  },
];

export const NEW_SEASON_PRODUCTS: ProductItem[] = [
  {
    id: "swell-sofa-chair",
    name: "Swell Lounge Chair",
    price: 495.0,
    category: "Seating",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80",
    alt: "Tufted modern lounge chair in warm neutral interior",
  },
  {
    id: "marble-bistro-table",
    name: "Marble Bistro Table",
    price: 620.0,
    category: "Tables",
    image:
      "https://images.unsplash.com/photo-1549497538-303791108f95?auto=format&fit=crop&w=900&q=80",
    alt: "Minimalist sculptural accent table and seating",
  },
  {
    id: "sculpted-armchair",
    name: "Lounge Chair",
    price: 380.0,
    category: "Seating",
    image:
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=80",
    alt: "Sculpted solid walnut frame armchair with upholstered seat",
  },
  {
    id: "oak-chest",
    name: "Oak Sideboard",
    price: 740.0,
    category: "Storage",
    image:
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=900&q=80",
    alt: "Solid wood cabinet with tapered mid-century legs",
  },
  {
    id: "brass-coffee-table",
    name: "Coffee Table",
    price: 540.0,
    category: "Tables",
    image:
      "https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=900&q=80",
    alt: "Low-profile minimalist wood and stone living room table",
  },
  {
    id: "wood-bookshelf",
    name: "Wood Bookshelf",
    price: 690.0,
    category: "Storage",
    image: "/images/160394 1.png",
    alt: "Warm natural walnut open three-tier architectural bookshelf",
    cutout: true,
  },
];

export const SHOWCASE_SCENE = {
  image:
    "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1800&q=85",
  alt: "Warm draped lounge interior with sculpted chairs and dark side tables",
};

export const SHOWCASE_HOTSPOTS: ShowcaseHotspot[] = [
  {
    id: "armchair",
    name: "Sora Armchair",
    subtitle: "Solid ash & natural linen weave",
    price: 390,
    image:
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=600&q=80",
    alt: "Sora sculpted ash wood and linen armchair",
    xPercent: 48,
    yPercent: 41,
  },
  {
    id: "side-table",
    name: "Nori Side Table",
    subtitle: "Ebonized solid oak tripod base",
    price: 260,
    image:
      "https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=600&q=80",
    alt: "Nori dark oak round side table",
    xPercent: 37,
    yPercent: 72,
  },
  {
    id: "lounge-seating",
    name: "Vero Lounge Seat",
    subtitle: "Brushed suede & smoked walnut",
    price: 540,
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80",
    alt: "Vero upholstered lounge chair",
    xPercent: 76,
    yPercent: 56,
  },
];

export const MATERIALS_DATA: MaterialSwatch[] = [
  {
    id: "boucle-linen",
    name: "Belgian Bouclé",
    origin: "Ghent, Belgium",
    description: "Tactile, breathable heavy-weave linen and cotton blend.",
    image:
      "https://images.unsplash.com/photo-1528458909336-e7a0adfed0a5?auto=format&fit=crop&w=700&q=80",
    alt: "Close-up texture of woven Belgian linen fabric",
  },
  {
    id: "smoked-walnut",
    name: "Smoked Walnut",
    origin: "Appalachia, USA",
    description: "Kiln-dried hardwood finished in hand-rubbed matte oil.",
    image:
      "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=700&q=80",
    alt: "Close-up of dark smoked walnut wood grain",
  },
  {
    id: "travertine-marble",
    name: "Veined Travertine",
    origin: "Tivoli, Italy",
    description: "Honed natural stone with organic mineral veining.",
    image:
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=700&q=80",
    alt: "Close-up surface of warm veined natural stone",
  },
  {
    id: "honey-oak",
    name: "European White Oak",
    origin: "Bavaria, Germany",
    description: "Quarter-sawn timber prized for strength and warm tone.",
    image:
      "https://images.unsplash.com/photo-1611600700192-d87eaeed4f81?auto=format&fit=crop&w=700&q=80",
    alt: "Close-up grain of warm European oak timber",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gallery-1",
    title: "Curated Sitting Room",
    image: "/images/Rectangle 20.png",
    alt: "Warm living room vignette with olive armchairs, round coffee table, and sculptural wall art",
  },
  {
    id: "gallery-2",
    title: "Sunlit Open Lounge",
    image: "/images/Rectangle 21.png",
    alt: "Bright contemporary living space with white sectional sofa and tall windows",
  },
  {
    id: "gallery-3",
    title: "Quiet Reading Corner",
    image: "/images/Rectangle 21 (1).png",
    alt: "Warm sitting area with tailored grey sofa, oak console, and framed art",
  },
  {
    id: "gallery-4",
    title: "Serene Primary Suite",
    image: "/images/Rectangle 22.png",
    alt: "Calm luxury bedroom with upholstered bed frame and paneled walls",
  },
];
