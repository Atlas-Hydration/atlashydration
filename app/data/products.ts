import { POUCH_PRICES, BOTTLE_RETAIL } from "@/app/data/pricing";

export interface Product {
  name: string;
  slug: string;
  price: number;
  subscribePrice: number;
  perStick: number;
  subscribePerStick: number;
  variantId: string;
  color: string;
  colorRgb: string;
  images: string[];
  description: string;
  tags: string[];
  /** Cart line-item label, e.g. "16 Pack". Omit for single-unit products. */
  packLabel?: string;
  oneTimeOnly?: boolean;
  /** Bullet list of product details, shown on the dedicated product page. */
  details?: string[];
  /** Care/cleaning instructions, shown on the dedicated product page. */
  care?: string;
}

export const GRAPEFRUIT_STARTER = {
  slug: "hydration-starter-pack",
  name: "Hydration Starter Pack",
  variantId: "gid://shopify/ProductVariant/68396247285834",
  price: 59.99,
  separateValue: 83.97,
  savings: 23.98,
  image: "/images/products/grapefruit/atlas-grapefruit-starter-pack.webp",
} as const;

export const PRODUCTS: Record<string, Product> = {
  [GRAPEFRUIT_STARTER.slug]: {
    ...GRAPEFRUIT_STARTER,
    subscribePrice: GRAPEFRUIT_STARTER.price,
    perStick: 1.87,
    subscribePerStick: 1.87,
    oneTimeOnly: true,
    color: "#d88266",
    colorRgb: "216, 130, 102",
    images: [GRAPEFRUIT_STARTER.image],
    description: "Two Grapefruit Zest pouches (32 sticks) and one 26 oz Atlas Performance Water Bottle.",
    tags: ["32 sticks", "Atlas bottle", "One-time purchase"],
  },
  "atlas-starter-kit": {
    name: "Atlas Starter Kit",
    slug: "atlas-starter-kit",
    price: 83.97, // Component value; Shopify automatically takes $33.97 off each kit.
    subscribePrice: 83.97,
    perStick: 50 / 32,
    subscribePerStick: 50 / 32,
    oneTimeOnly: true,
    variantId: "gid://shopify/ProductVariant/67691017732170",
    color: "#e85d75", colorRgb: "232, 93, 117",
    images: ["https://cdn.shopify.com/s/files/1/0595/8133/3578/files/1_e4b7eae7-01d9-430c-9655-7949d910deb6.jpg?v=1771507844"],
    description: "2 Strawberry Lemonade pouches (32 sticks) + 1 Atlas 26 oz bottle. One-time purchase. Free standard U.S. shipping.",
    tags: ["32 sticks", "Atlas bottle", "One-time purchase"],
  },
  "strawberry-lemonade": {
    name: "Strawberry Lemonade",
    slug: "strawberry-lemonade",
    price: POUCH_PRICES.single,
    subscribePrice: POUCH_PRICES.subscribe,
    perStick: POUCH_PRICES.perStick,
    subscribePerStick: POUCH_PRICES.subscribePerStick,
    variantId: "gid://shopify/ProductVariant/42739482067018",
    color: "#e85d75",
    colorRgb: "232, 93, 117",
    images: [
      "https://cdn.shopify.com/s/files/1/0595/8133/3578/files/1_e4b7eae7-01d9-430c-9655-7949d910deb6.jpg?v=1771507844",
      "https://cdn.shopify.com/s/files/1/0595/8133/3578/files/2_e035ddf8-ce06-45b8-a18b-9c44b182ef6c.jpg?v=1771507845",
      "https://cdn.shopify.com/s/files/1/0595/8133/3578/files/3_ef424a03-cf99-4791-be11-6c35c35c9a78.jpg?v=1771507844",
      "https://cdn.shopify.com/s/files/1/0595/8133/3578/files/5_6e370a4a-9031-4d8e-a7f2-59e717e0d02d.jpg?v=1771507860",
    ],
    description:
      "A refreshing blend of sweet strawberries and tart lemonade. Zero sugar, packed with essential electrolytes and vitamins to keep you hydrated all day.",
    tags: [
      "Zero Sugar",
      "16 Sticks",
      "Electrolytes",
      "B Vitamins",
      "Vitamin C",
      "Keto Friendly",
    ],
    packLabel: "16 Pack",
  },
  grapefruit: {
    name: "Grapefruit",
    slug: "grapefruit",
    price: POUCH_PRICES.single,
    subscribePrice: POUCH_PRICES.subscribe,
    perStick: POUCH_PRICES.perStick,
    subscribePerStick: POUCH_PRICES.subscribePerStick,
    variantId: "gid://shopify/ProductVariant/41850457817162",
    color: "#f5a623",
    colorRgb: "245, 166, 35",
    images: [
      "/images/products/grapefruit/atlas-grapefruit-limestone-customer.jpg",
      "https://cdn.shopify.com/s/files/1/0595/8133/3578/files/3_895d9a50-ff83-4081-a78b-7c5034614a38.jpg?v=1769181320",
      "https://cdn.shopify.com/s/files/1/0595/8133/3578/files/6_9aa2f5c5-dc91-499b-a36e-2ddb0ba45f49.jpg?v=1769181321",
      "/images/products/grapefruit/atlas-grapefruit-printed-facts.jpg",
    ],
    description:
      "A clean, refreshing twist on daily hydration. 16 sticks per pouch.",
    tags: [
      "Zero Sugar",
      "16 Sticks",
      "Electrolytes",
      "B Vitamins",
      "Vitamin C",
      "Keto Friendly",
    ],
    packLabel: "16 Pack",
  },
  bottle: {
    name: "Atlas Performance Water Bottle",
    slug: "bottle",
    price: BOTTLE_RETAIL,
    subscribePrice: BOTTLE_RETAIL,
    perStick: BOTTLE_RETAIL,
    subscribePerStick: BOTTLE_RETAIL,
    variantId: "gid://shopify/ProductVariant/44103798358090",
    color: "#1d1d1f",
    colorRgb: "29, 29, 31",
    images: [
      "/images/products/bottle/atlas-bottle-studio.jpg",
      "/images/products/bottle/atlas-bottle-padel.jpg",
      "/images/products/bottle/atlas-bottle-pool.jpg",
      "/images/products/bottle/atlas-bottle-courtyard.jpg",
      "/images/products/bottle/atlas-bottle-gym.jpg",
    ],
    description:
      "Built for daily movement. The Atlas Performance Water Bottle pairs a lightweight, easy-squeeze design with a 26 oz capacity and Specialized Purist technology to help keep your water tasting clean without lingering odors or flavors. Made for everything from training and padel to travel and everyday hydration.",
    tags: ["26 oz", "BPA-Free", "Leak-Free", "Made in USA"],
    details: [
      "26 oz capacity",
      "Purist inner-wall technology",
      "MoFlo 2.0 high-flow cap",
      "Leak-free screw-top design",
      "Easy-squeeze LDPE construction",
      "BPA-free",
      "Made with FDA food-grade materials",
      "Wide opening for ice and powdered drink mixes",
      "Translucent bottle with black Atlas branding",
      "Made and printed in California",
    ],
    care:
      "Rinse after use with warm water and mild soap. Top-rack dishwasher safe. Avoid abrasive brushes or materials on the inside of the bottle.",
  },
};
