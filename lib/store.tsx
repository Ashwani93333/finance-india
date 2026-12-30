"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import {
  DEMO_ACCOUNT,
  seedCustomers,
  seedOrders,
  seedProducts,
} from "./data";
import {
  CartItem,
  Customer,
  DemoUser,
  Format,
  Order,
  OrderLine,
  Product,
  ShippingAddress,
  priceInr,
} from "./types";

const STORAGE_KEY = "finance-india-store-v2";

type Persisted = {
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  address: ShippingAddress;
};

type Ctx = {
  ready: boolean;
  products: Product[];
  publishedProducts: Product[];
  cart: CartItem[];
  cartCount: number;
  orders: Order[];
  customers: Customer[];
  address: ShippingAddress;
  user: DemoUser | null;
  setProducts: (next: Product[]) => void;
  saveProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  setPublished: (id: string, published: boolean) => void;
  addToCart: (productId: string, format: Format, qty?: number) => void;
  setQty: (productId: string, format: Format, qty: number) => void;
  removeFromCart: (productId: string, format: Format) => void;
  clearCart: () => void;
  setAddress: (address: ShippingAddress) => void;
  placeOrder: (status: Order["status"]) => Order | null;
  signIn: (name: string, email: string) => void;
  signOut: () => void;
  resetDemo: () => void;
};

export const emptyAddress: ShippingAddress = {
  name: "",
  line1: "",
  city: "",
  state: "",
  pin: "",
  country: "India",
};

const C = createContext<Ctx | null>(null);
export const useStore = () => {
  const ctx = useContext(C);
  if (!ctx) throw new Error("useStore must be used within Provider");
  return ctx;
};

export function Provider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(seedProducts);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>(seedOrders);
  const [address, setAddress] = useState<ShippingAddress>(emptyAddress);
  const [user, setUser] = useState<DemoUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as Partial<Persisted> & {
          user?: DemoUser | null;
        };
        if (Array.isArray(saved.products)) setProducts(saved.products);
        if (Array.isArray(saved.cart)) setCart(saved.cart);
        if (Array.isArray(saved.orders)) setOrders(saved.orders);
        if (saved.address) setAddress(saved.address);
        if (saved.user) setUser(saved.user);
      }
    } catch {
      // Ignore unreadable storage; fall back to typed seed data.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      const payload: Persisted & { user: DemoUser | null } = {
        products,
        cart,
        orders,
        address,
        user,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Quota errors (for example large uploaded covers) should not break the UI.
    }
  }, [products, cart, orders, address, user, ready]);

  const saveProduct = useCallback((product: Product) => {
    setProducts((prev) =>
      prev.some((x) => x.id === product.id)
        ? prev.map((x) => (x.id === product.id ? product : x))
        : [...prev, product],
    );
  }, []);

  const deleteProduct = useCallback((id: string) => {
    setProducts((prev) => prev.filter((x) => x.id !== id));
    setCart((prev) => prev.filter((x) => x.productId !== id));
  }, []);

  const setPublished = useCallback((id: string, published: boolean) => {
    setProducts((prev) =>
      prev.map((x) => (x.id === id ? { ...x, published } : x)),
    );
  }, []);

  const addToCart = useCallback((productId: string, format: Format, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find(
        (x) => x.productId === productId && x.format === format,
      );
      if (existing) {
        return prev.map((x) =>
          x === existing ? { ...x, qty: x.qty + qty } : x,
        );
      }
      return [...prev, { productId, format, qty }];
    });
  }, []);

  const setQty = useCallback((productId: string, format: Format, qty: number) => {
    setCart((prev) =>
      prev
        .map((x) =>
          x.productId === productId && x.format === format
            ? { ...x, qty: Math.max(0, Math.floor(qty)) }
            : x,
        )
        .filter((x) => x.qty > 0),
    );
  }, []);

  const removeFromCart = useCallback((productId: string, format: Format) => {
    setCart((prev) =>
      prev.filter((x) => !(x.productId === productId && x.format === format)),
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const placeOrder = useCallback(
    (status: Order["status"]): Order | null => {
      const lines: OrderLine[] = cart.flatMap((item) => {
        const product = products.find((x) => x.id === item.productId);
        if (!product) return [];
        return [
          {
            productId: product.id,
            title: product.title,
            format: item.format,
            qty: item.qty,
            price: product.price,
            currency: product.currency,
          },
        ];
      });
      if (!lines.length) return null;
      const order: Order = {
        id: `FI-2026-${Math.floor(2000 + Math.random() * 7999)}`,
        date: new Date().toISOString().slice(0, 10),
        customer: user?.name || address.name.trim() || "Demo customer",
        email: user?.email || "demo.customer@example.org",
        lines,
        totalInr: lines.reduce(
          (sum, l) => sum + priceInr(l.price, l.currency) * l.qty,
          0,
        ),
        status,
        address:
          lines.some((l) => l.format === "Print") && address.name.trim()
            ? { ...address }
            : undefined,
      };
      if (status === "Paid (demo)") {
        setOrders((prev) => [order, ...prev]);
        setCart([]);
      }
      return order;
    },
    [cart, products, user, address],
  );

  const signIn = useCallback((name: string, email: string) => {
    setUser({ name, email });
  }, []);

  const signOut = useCallback(() => setUser(null), []);

  const resetDemo = useCallback(() => {
    setProducts(seedProducts);
    setCart([]);
    setOrders(seedOrders);
    setAddress(emptyAddress);
    setUser(null);
  }, []);

  const customers: Customer[] = [
    ...(user
      ? [
          {
            id: "cust-demo-user",
            name: user.name,
            email: user.email,
            region: "India" as const,
            joined: new Date().toISOString().slice(0, 10),
            orders: orders.filter((o) => o.email === user.email).length,
            subscriptionExpiry:
              user.email === DEMO_ACCOUNT.email
                ? DEMO_ACCOUNT.subscriptionExpiry
                : undefined,
          },
        ]
      : []),
    ...seedCustomers.filter((c) => c.email !== user?.email),
  ];

  return (
    <C.Provider
      value={{
        ready,
        products,
        publishedProducts: products.filter((x) => x.published),
        cart,
        cartCount: cart.reduce((sum, x) => sum + x.qty, 0),
        orders,
        customers,
        address,
        user,
        setProducts,
        saveProduct,
        deleteProduct,
        setPublished,
        addToCart,
        setQty,
        removeFromCart,
        clearCart,
        setAddress,
        placeOrder,
        signIn,
        signOut,
        resetDemo,
      }}
    >
      {children}
    </C.Provider>
  );
}
