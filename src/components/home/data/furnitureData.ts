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
}

export interface ProductItem {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  alt: string;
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
  image:
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=85",
  alt: "Modern luxury living room with tall grid windows, indoor greenery, and tailored neutral sectional sofa",
};

export const SIGNATURE_COLLECTIONS: CollectionItem[] = [
  {
    id: "living-room",
    title: "Living Room",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80",
    alt: "Tailored living room seating in warm natural light",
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
    image:
      "https://images.unsplash.com/photo-1652882861109-570be85c2b92?auto=format&fit=crop&w=1000&q=80",
    alt: "Clean architectural home office desk and sculpted chair",
    href: "#new-season",
  },
  {
    id: "dining-room",
    title: "Dining Room",
    image:
      "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1000&q=80",
    alt: "Solid wood dining table and minimalist chairs in sunlit space",
    href: "#new-season",
  },
  {
    id: "lounge-accent",
    title: "Lounge & Accent",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80",
    alt: "Sculptural modern accent chair in warm minimalist room",
    href: "#new-season",
  },
];

export const FEATURED_CRAFT_SLIDES = [
  {
    id: "craft-1",
    mainImage:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=85",
    mainAlt: "Tailored upholstered accent chair in a rich architectural interior",
    secondaryImage:
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1000&q=85",
    secondaryAlt: "Sculptural curved lounge chair bathed in natural window light",
  },
  {
    id: "craft-2",
    mainImage:
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=85",
    mainAlt: "Hand-finished lounge seating crafted from solid timber and bouclé",
    secondaryImage:
      "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1000&q=85",
    secondaryAlt: "Refined living space seating with balanced warm proportions",
  },
  {
    id: "craft-3",
    mainImage:
      "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1200&q=85",
    mainAlt: "Crafted seating silhouette with subtle brass and timber joinery",
    secondaryImage:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=85",
    secondaryAlt: "Contemporary dining and lounge chair in sunlit studio",
  },
];

export const NEW_SEASON_PRODUCTS: ProductItem[] = [
  {
    id: "swell-sofa-chair",
    name: "Swell Lounge Chair",
    price: 495.0,
    category: "Seating",
    image:
      "https://images.unsplash.com/photo-1580481077494-e3299acae5e2?auto=format&fit=crop&w=900&q=80",
    alt: "Tufted modern lounge chair with slender dark steel legs",
  },
  {
    id: "marble-bistro-table",
    name: "Marble Bistro Table",
    price: 620.0,
    category: "Tables",
    image:
      "https://images.unsplash.com/photo-1533779283484-8ed494ef3a3d?auto=format&fit=crop&w=900&q=80",
    alt: "Round marble and brass-accented coffee table",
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
    alt: "Solid wood three-drawer chest with tapered mid-century legs",
  },
  {
    id: "brass-coffee-table",
    name: "Coffee Table",
    price: 540.0,
    category: "Tables",
    image:
      "https://images.unsplash.com/photo-1615870216515-4f6a87c87fec?auto=format&fit=crop&w=900&q=80",
    alt: "Round stone-top coffee table with brushed brass frame",
  },
  {
    id: "wood-bookshelf",
    name: "Wood Bookshelf",
    price: 690.0,
    category: "Storage",
    image:
      "https://images.unsplash.com/photo-1594658069692-491953bc7783?auto=format&fit=crop&w=900&q=80",
    alt: "Warm natural walnut open three-tier architectural bookshelf",
  },
];

export const SHOWCASE_SCENE = {
  image:
    "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1800&q=85",
  alt: "Warm draped lounge interior with sculpted chairs and black side tables",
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
      "https://images.unsplash.com/photo-1533779283484-8ed494ef3a3d?auto=format&fit=crop&w=600&q=80",
    alt: "Nori black oak round side table",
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
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=85",
    alt: "Warm living room vignette with olive armchair, wooden side table, and soft rug",
  },
  {
    id: "gallery-2",
    title: "Sunlit Open Lounge",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85",
    alt: "Bright contemporary living space with sectional sofa and tall windows",
  },
  {
    id: "gallery-3",
    title: "Quiet Reading Corner",
    image:
      "https://images.unsplash.com/photo-1598300188992-fb5c3408c9a5?auto=format&fit=crop&w=800&q=80",
    alt: "Minimalist neutral lounge sofa and framed artwork",
  },
  {
    id: "gallery-4",
    title: "Serene Primary Suite",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80",
    alt: "Calm luxury bedroom with upholstered headboard and soft linens",
  },
];
