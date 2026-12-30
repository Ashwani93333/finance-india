export const PRODUCT_TYPES = [
  "Journal issue",
  "Article",
  "Back volume",
  "Subscription",
  "Book",
] as const;

export type ProductType = (typeof PRODUCT_TYPES)[number];
export type Currency = "INR" | "USDEUR";
export type Format = "Print" | "Digital PDF";
export type Region = "India" | "Abroad";
export type Audience = "Institution" | "Individual";

export type Product = {
  id: string;
  type: ProductType;
  title: string;
  authors: string;
  year: number;
  volume: string;
  issue?: string;
  price: number;
  currency: Currency;
  samplePrice: boolean;
  published: boolean;
  description: string;
  contents: string[];
  coverImage?: string;
  region?: Region;
  audience?: Audience;
};

export type CartItem = {
  productId: string;
  format: Format;
  qty: number;
};

export type ShippingAddress = {
  name: string;
  line1: string;
  city: string;
  state: string;
  pin: string;
  country: string;
};

export type OrderLine = {
  productId: string;
  title: string;
  format: Format;
  qty: number;
  price: number;
  currency: Currency;
};

export type Order = {
  id: string;
  date: string;
  customer: string;
  email: string;
  lines: OrderLine[];
  totalInr: number;
  status: "Paid (demo)" | "Payment failed (demo)";
  address?: ShippingAddress;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  region: Region;
  joined: string;
  orders: number;
  subscriptionExpiry?: string;
};

export type DemoUser = {
  name: string;
  email: string;
};

export const DEMO_EXCHANGE_RATE = 84; // Indicative demo-only conversion for US$/EUR lines

export const inr = (n: number) =>
  "₹" + Math.round(n).toLocaleString("en-IN");

export const formatPrice = (price: number, currency: Currency) =>
  currency === "USDEUR"
    ? `US$/EUR ${price.toLocaleString("en-US")}`
    : inr(price);

export const priceInr = (price: number, currency: Currency) =>
  currency === "USDEUR" ? price * DEMO_EXCHANGE_RATE : price;

export const needsAddress = (format: Format) => format === "Print";
