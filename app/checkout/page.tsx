"use client";

import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { Breadcrumbs, EmptyState } from "@/lib/ui";
import { formatPrice, inr, needsAddress, priceInr } from "@/lib/types";
import { Order } from "@/lib/types";

export default function CheckoutPage() {
  const { products, cart, address, placeOrder } = useStore();
  const [result, setResult] = useState<{ kind: "success" | "failure"; order?: Order | null } | null>(null);

  const lines = cart.flatMap((item) => {
    const product = products.find((x) => x.id === item.productId);
    if (!product) return [];
    return [{ ...item, product }];
  });
  const hasPrint = lines.some((x) => needsAddress(x.format));
  const addressComplete = Boolean(address.name && address.line1 && address.city && address.pin);
  const totalInr = lines.reduce(
    (sum, l) => sum + priceInr(l.product.price, l.product.currency) * l.qty,
    0,
  );

  if (result?.kind === "success") {
    return (
      <div className="wrap page-wrap">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Checkout" }]} />
        <div className="status-box success" role="status">
          <p className="eyebrow">Demo success</p>
          <h1>Order placed — no money was charged</h1>
          <p>
            Reference <strong>{result.order?.id}</strong>. This is a front-end prototype;
            no payment was processed and no physical delivery will be made.
          </p>
          <div className="form-actions">
            <Link className="btn btn-primary" href="/library">View My Library</Link>
            <Link className="text-link" href="/store">Continue browsing →</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wrap page-wrap">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Cart", href: "/cart" }, { label: "Checkout" }]} />
      <div className="page-intro">
        <p className="eyebrow">Demo checkout · Step 2 of 2</p>
        <h1>Review &amp; confirm</h1>
      </div>

      {!lines.length ? (
        <EmptyState title="Nothing to check out">
          Add items to your <Link href="/cart">cart</Link> first.
        </EmptyState>
      ) : (
        <div className="two-col">
          <div>
            <div className="panel" style={{ marginTop: 0 }}>
              <h2>Order lines</h2>
              {lines.map((l) => (
                <div className="list-row" key={`${l.productId}-${l.format}`}>
                  <div>
                    <strong>{l.product.title}</strong>
                    <p className="small muted" style={{ margin: "4px 0 0" }}>
                      {l.format} · Qty {l.qty} × {formatPrice(l.product.price, l.product.currency)}
                    </p>
                  </div>
                  <strong className="price">
                    {formatPrice(l.product.price * l.qty, l.product.currency)}
                  </strong>
                </div>
              ))}
            </div>

            {hasPrint && (
              <div className="panel">
                <h2>Delivery address</h2>
                {addressComplete ? (
                  <p style={{ marginBottom: 0 }}>
                    {address.name}<br />
                    {address.line1}<br />
                    {address.city}, {address.state} {address.pin}<br />
                    {address.country}
                  </p>
                ) : (
                  <p className="field-error" style={{ marginBottom: 0 }}>
                    Your cart contains print items. Please{" "}
                    <Link href="/cart">add a delivery address</Link> before placing the demo order.
                  </p>
                )}
              </div>
            )}
          </div>

          <aside className="summary-card" aria-label="Order summary">
            <h2>Order summary</h2>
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

            {result?.kind === "failure" && (
              <div className="status-box error" role="alert">
                <strong>Demo payment failed.</strong> No charge was made and your cart is
                unchanged. You can try the demo success option below.
              </div>
            )}

            <div style={{ display: "grid", gap: 12 }}>
              <button
                type="button"
                className="btn btn-primary"
                disabled={hasPrint && !addressComplete}
                onClick={() => setResult({ kind: "success", order: placeOrder("Paid (demo)") })}
              >
                Complete demo order
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => setResult({ kind: "failure" })}
              >
                Simulate payment failure
              </button>
            </div>
            <p className="small muted" style={{ marginTop: 16, marginBottom: 0 }}>
              Both outcomes are simulated locally. Nothing is sent to a payment provider.
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
