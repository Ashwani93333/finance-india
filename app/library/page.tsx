"use client";

import Link from "next/link";
import { DEMO_ACCOUNT } from "@/lib/data";
import { useStore } from "@/lib/store";
import { Breadcrumbs, Cover, EmptyState } from "@/lib/ui";
import { formatPrice, inr } from "@/lib/types";

export default function LibraryPage() {
  const { user, signIn, signOut, orders, products } = useStore();

  if (!user) {
    return (
      <div className="wrap page-wrap">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "My Library" }]} />
        <div className="page-intro">
          <p className="eyebrow">Account</p>
          <h1>My Library</h1>
        </div>
        <EmptyState title="Sign in to view your library">
          Use the demo account to see sample orders, subscription expiry and purchased items.
          <p style={{ marginTop: 16 }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => signIn(DEMO_ACCOUNT.name, DEMO_ACCOUNT.email)}
            >
              Sign in with demo account
            </button>
          </p>
        </EmptyState>
      </div>
    );
  }

  const myOrders = orders.filter((o) => o.email === user.email);
  const purchasedIds = [...new Set(myOrders.flatMap((o) => o.lines.map((l) => l.productId)))];
  const purchased = purchasedIds.flatMap((id) => {
    const p = products.find((x) => x.id === id);
    return p ? [p] : [];
  });
  const hasSubscription = purchased.some((p) => p.type === "Subscription");
  const expiry =
    user.email === DEMO_ACCOUNT.email
      ? DEMO_ACCOUNT.subscriptionExpiry
      : "No active demo subscription";

  return (
    <div className="wrap page-wrap">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "My Library" }]} />
      <div className="page-intro">
        <p className="eyebrow">Demo account</p>
        <h1>My Library</h1>
        <p className="muted">
          Signed in as <strong>{user.name}</strong> ({user.email}) ·{" "}
          <button type="button" className="btn-link" onClick={signOut}>Sign out</button>
        </p>
      </div>

      <section className="section" aria-labelledby="expiry">
        <div className="section-head">
          <div>
            <p className="eyebrow">Access</p>
            <h2 id="expiry">Subscription expiry</h2>
          </div>
        </div>
        <div className="panel" style={{ marginTop: 0, borderLeft: "4px solid var(--accent)" }}>
          <p style={{ marginBottom: 0 }}>
            <strong>{hasSubscription || user.email === DEMO_ACCOUNT.email ? expiry : "No active demo subscription"}</strong>
            {" · "}
            <span className="muted small">
              Illustrative only; no real subscription is activated by this prototype.
            </span>
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="purchased">
        <div className="section-head">
          <div>
            <p className="eyebrow">From your demo orders</p>
            <h2 id="purchased">Purchased items</h2>
          </div>
        </div>
        {purchased.length ? (
          <div className="grid-4">
            {purchased.map((item) => (
              <article className="product-card" key={item.id}>
                <Link href={`/product/${item.id}`} className="product-cover-link" aria-label={item.title}>
                  <Cover item={item} />
                </Link>
                <div className="product-body">
                  <p className="eyebrow">{item.type}</p>
                  <h3><Link href={`/product/${item.id}`}>{item.title}</Link></h3>
                  <p className="product-authors">{item.authors}</p>
                  <div className="product-foot">
                    <p className="price">{formatPrice(item.price, item.currency)}</p>
                    <Link className="text-link" href={`/reader/${item.id}`}>Open sample Reader →</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <EmptyState title="No purchased items yet">
            Orders you place in the <Link href="/store">store</Link> will appear here.
          </EmptyState>
        )}
      </section>

      <section className="section" aria-labelledby="orders">
        <div className="section-head">
          <div>
            <p className="eyebrow">Order history</p>
            <h2 id="orders">Demo orders</h2>
          </div>
        </div>
        {myOrders.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Date</th>
                  <th>Items</th>
                  <th>Total (indicative)</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {myOrders.map((o) => (
                  <tr key={o.id}>
                    <td><strong>{o.id}</strong></td>
                    <td>{o.date}</td>
                    <td>
                      {o.lines.map((l) => (
                        <div key={`${l.productId}-${l.format}`}>
                          {l.title} ({l.format} × {l.qty})
                        </div>
                      ))}
                    </td>
                    <td>{inr(o.totalInr)}</td>
                    <td><span className="badge badge-published">{o.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState title="No demo orders">
            Try placing a demo order from your <Link href="/cart">cart</Link>.
          </EmptyState>
        )}
      </section>
    </div>
  );
}
