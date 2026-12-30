"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { Breadcrumbs, EmptyState } from "@/lib/ui";
import { formatPrice, needsAddress, priceInr, inr } from "@/lib/types";

export default function CartPage() {
  const { products, cart, setQty, removeFromCart, address, setAddress } = useStore();

  const lines = cart.flatMap((item) => {
    const product = products.find((x) => x.id === item.productId);
    if (!product) return [];
    return [{ ...item, product }];
  });
  const hasPrint = lines.some((x) => needsAddress(x.format));
  const totalInr = lines.reduce(
    (sum, l) => sum + priceInr(l.product.price, l.product.currency) * l.qty,
    0,
  );

  return (
    <div className="wrap page-wrap">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Cart" }]} />
      <div className="page-intro">
        <p className="eyebrow">Demo checkout · Step 1 of 2</p>
        <h1>Your cart</h1>
      </div>

      {!lines.length ? (
        <EmptyState title="Your cart is empty">
          Browse the <Link href="/store">catalogue</Link> to add issues, articles or subscriptions.
        </EmptyState>
      ) : (
        <div className="two-col">
          <div>
            <div className="panel" style={{ marginTop: 0 }}>
              <h2>Items ({cart.reduce((s, x) => s + x.qty, 0)})</h2>
              {lines.map((l) => (
                <div className="list-row" key={`${l.productId}-${l.format}`}>
                  <div>
                    <Link href={`/product/${l.product.id}`}><strong>{l.product.title}</strong></Link>
                    <p className="small muted" style={{ margin: "4px 0 0" }}>
                      {l.format} · {formatPrice(l.product.price, l.product.currency)}
                      {l.product.samplePrice ? " (Sample price)" : ""}
                    </p>
                  </div>
                  <label style={{ margin: 0 }} className="small">
                    Qty
                    <input
                      className="qty-input"
                      type="number"
                      min={0}
                      max={99}
                      value={l.qty}
                      aria-label={`Quantity of ${l.product.title}`}
                      onChange={(e) =>
                        setQty(l.productId, l.format, Number(e.target.value) || 0)
                      }
                    />
                  </label>
                  <strong className="price">
                    {formatPrice(l.product.price * l.qty, l.product.currency)}
                  </strong>
                  <button
                    type="button"
                    className="btn-link small"
                    onClick={() => removeFromCart(l.productId, l.format)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {hasPrint && (
              <div className="panel">
                <h2>Delivery address for print items</h2>
                <p className="small muted">
                  Required for printed issues, back volumes, books and print subscriptions.
                  Stored in this browser only.
                </p>
                <div className="form-grid">
                  <label>
                    Full name
                    <input
                      type="text"
                      value={address.name}
                      onChange={(e) => setAddress({ ...address, name: e.target.value })}
                    />
                  </label>
                  <label>
                    Country
                    <input
                      type="text"
                      value={address.country}
                      onChange={(e) => setAddress({ ...address, country: e.target.value })}
                    />
                  </label>
                  <label className="full">
                    Address line
                    <input
                      type="text"
                      value={address.line1}
                      onChange={(e) => setAddress({ ...address, line1: e.target.value })}
                    />
                  </label>
                  <label>
                    City
                    <input
                      type="text"
                      value={address.city}
                      onChange={(e) => setAddress({ ...address, city: e.target.value })}
                    />
                  </label>
                  <label>
                    State / Region
                    <input
                      type="text"
                      value={address.state}
                      onChange={(e) => setAddress({ ...address, state: e.target.value })}
                    />
                  </label>
                  <label>
                    PIN / Postal code
                    <input
                      type="text"
                      value={address.pin}
                      onChange={(e) => setAddress({ ...address, pin: e.target.value })}
                    />
                  </label>
                </div>
              </div>
            )}
          </div>

          <aside className="summary-card" aria-label="Order summary">
            <h2>Order summary</h2>
            <div className="summary-line">
              <span>Items</span>
              <span>{cart.reduce((s, x) => s + x.qty, 0)}</span>
            </div>
            <div className="summary-line">
              <span>Subtotal (indicative ₹)</span>
              <span>{inr(totalInr)}</span>
            </div>
            <div className="summary-line">
              <span>Delivery</span>
              <span>Included (demo)</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span>{inr(totalInr)}</span>
            </div>
            <p className="small muted">
              US$/EUR items are converted for this indicative total at a demo rate of
              1 US$/EUR = ₹84. No real payment is taken.
            </p>
            <Link className="btn btn-primary" href="/checkout" style={{ width: "100%" }}>
              Continue to demo checkout
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
