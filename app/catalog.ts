// The XD navigation shows the full collection counts. Only the sample items have detail pages.
export const categories = [
  { name: "All", count: 24 },
  { name: "Bowl", count: 10 },
  { name: "Cup", count: 8 },
  { name: "Plate", count: 3 },
  { name: "Vase", count: 3 },
] as const;

export const products = {
  "tatami-cup": {
    name: "Tatami Cup",
    category: "Cup",
    image: "img-1.jpg",
    price: 1080,
    oldPrice: 1200,
    height: 350,
  },
  "hana-vase": {
    name: "Hana Vase",
    category: "Vase",
    image: "img-4.jpg",
    price: 3600,
    oldPrice: 3880,
    height: 480,
  },
  "baifan-bowl": {
    name: "Baifan Bowl",
    category: "Bowl",
    image: "img-7.jpg",
    price: 1800,
    oldPrice: 1980,
    height: 240,
  },
  "limdae-cup": {
    name: "Limdae Cup",
    category: "Cup",
    image: "img-2.jpg",
    price: 2400,
    height: 240,
  },
  "sumo-vase": {
    name: "Sumo Vase",
    featuredName: "Brotherhood Vase",
    category: "Vase",
    image: "img-5.jpg",
    price: 4800,
    height: 350,
  },
  "ceramic-vase": {
    name: "Ceramic Vase",
    category: "Vase",
    image: "img-8.jpg",
    price: 3600,
    height: 480,
  },
  "kabi-mug": {
    name: "Kabi Mug",
    category: "Cup",
    image: "img-3.jpg",
    price: 980,
    height: 480,
  },
  "shiro-plate": {
    name: "Shiro Plate",
    category: "Plate",
    image: "img-6.jpg",
    price: 1200,
    height: 240,
  },
  "couple-collection": {
    name: "Couple Collection",
    category: "Bowl",
    image: "img-9.jpg",
    price: 2800,
    height: 350,
  },
} satisfies Record<
  string,
  {
    name: string;
    featuredName?: string;
    category: string;
    image: string;
    price: number;
    oldPrice?: number;
    height: number;
  }
>;

export type ProductId = keyof typeof products;
export type Product = (typeof products)[ProductId] & {
  oldPrice?: number;
  featuredName?: string;
};
export type Category = (typeof categories)[number]["name"];
export const productIds = Object.keys(products) as ProductId[];
export const money = (amount: number) => `NT$${amount.toLocaleString("en-US")}`;

export function findCategory(value: string | null): Category {
  return (
    categories.find(({ name }) => name.toLowerCase() === value)?.name ?? "All"
  );
}

export function catalogHref(category: Category = "All", page = 1) {
  const query = new URLSearchParams();
  if (category !== "All") query.set("category", category.toLowerCase());
  if (page !== 1) query.set("page", String(page));
  return query.size ? `/products?${query}` : "/products";
}

export const featureStories = [
  {
    id: "special-clays",
    title: "Special Clays",
    image: "index-2.jpg",
    alt: "Close-up of a natural clay surface",
    text: "A general body formulation for contemporary earthenware is 25% kaolin, 25% ball clay, 35% quartz and 15% feldspar.",
    more: "This blend brings together fine clay and mineral particles to give the clay body its texture and strength.",
  },
  {
    id: "less-is-more",
    title: "Less is more",
    image: "index-3.jpg",
    alt: "A potter trimming a vessel on a wheel",
    text: "Trimming pottery can transform a weighty Earth-bound pot into one that is a pleasure to hold, look at, and use.",
    more: "After throwing, a potter trims excess clay from the base to refine the shape and balance of the piece.",
  },
  {
    id: "marvelous-detail",
    title: "Marvelous Detail",
    image: "index-4.jpg",
    alt: "The irregular glazed rim of a ceramic vessel",
    text: "In Craftsman, the art director, working with marketers, develops or creates an idea of a new creation.",
    more: "The shape, finish and small irregularities are part of the character of each piece.",
  },
] as const;
