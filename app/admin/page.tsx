"use client";

import { ChangeEvent, FormEvent, useRef, useState } from "react";
import { useStore } from "@/lib/store";
import { Cover } from "@/lib/ui";
import {
  Audience,
  Currency,
  Format,
  PRODUCT_TYPES,
  Product,
  ProductType,
  Region,
  formatPrice,
  inr,
} from "@/lib/types";

type Tab = "Overview" | "Products" | "Orders" | "Customers";

const blank: Product = {
  id: "",
  type: "Journal issue",
  title: "",
  authors: "Indian Institute of Finance",
  year: 2026,
  volume: "40",
  issue: "",
  price: 1500,
  currency: "INR",
  samplePrice: true,
  published: true,
  description: "",
  contents: [],
};

const MAX_COVER_BYTES = 400_000;

export default function AdminPage() {
  const {
    products,
    orders,
    customers,
    saveProduct,
    deleteProduct,
    setPublished,
    resetDemo,
  } = useStore();
  const [tab, setTab] = useState<Tab>("Overview");
  const [form, setForm] = useState<Product>(blank);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [listFilter, setListFilter] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const published = products.filter((x) => x.published).length;
  const revenue = orders
    .filter((o) => o.status === "Paid (demo)")
    .reduce((s, o) => s + o.totalInr, 0);

  function showEditor(next: Product) {
    setForm(next);
    setMsg("");
    setError("");
    setTab("Products");
    requestAnimationFrame(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  function startEdit(product: Product) {
    showEditor({ ...product, contents: [...product.contents] });
  }

  function startNew() {
    showEditor(blank);
  }

  function onCoverUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_COVER_BYTES) {
      setError("Cover preview image must be smaller than 400 KB for browser storage.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setForm((f) => ({ ...f, coverImage: reader.result as string }));
        setError("");
      }
    };
    reader.readAsDataURL(file);
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!form.title.trim() || form.price <= 0) {
      setError("Enter a title and a price above 0.");
      return;
    }
    const product: Product = {
      ...form,
      id: form.id || `custom-${Date.now()}`,
      title: form.title.trim(),
      contents: form.contents.filter((line) => line.trim()),
    };
    saveProduct(product);
    setMsg(
      product.published
        ? `“${product.title}” is now published and visible in the store.`
        : `“${product.title}” saved as a draft.`,
    );
    setError("");
    setForm(blank);
  }

  const filtered = products.filter((p) =>
    `${p.title} ${p.type} ${p.authors}`.toLowerCase().includes(listFilter.toLowerCase()),
  );

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <p className="admin-sidebar-label">Admin Console</p>
        <nav className="admin-nav" role="tablist" aria-label="Admin sections">
          {(["Overview", "Products", "Orders", "Customers"] as Tab[]).map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              className="admin-tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </nav>
      </aside>

      <div className="admin-main">
        <div className="page-intro">
          <p className="eyebrow">Prototype administration · localStorage</p>
          <h1>Admin dashboard</h1>
          <p className="muted">
            Sample figures and catalogue management. Products published here appear in the store
            immediately and can be added to the cart. No server or real payments are involved.
          </p>
        </div>

        <div className="stat-grid" aria-label="Dashboard figures">
            <div className="stat"><strong>{published}</strong><span>Published products</span></div>
            <div className="stat"><strong>{products.length - published}</strong><span>Drafts</span></div>
            <div className="stat"><strong>{orders.length}</strong><span>Demo orders</span></div>
            <div className="stat"><strong>{inr(revenue)}</strong><span>Indicative demo revenue</span></div>
          </div>

          {tab === "Overview" && (
            <section aria-label="Dashboard figures">
              <div className="grid-2">
                <div className="panel" style={{ marginTop: 0 }}>
                  <h2>Quick actions</h2>
                  <p className="small muted">
                    Publish a new product to see it in the catalogue, or reset the browser-stored
                    demo data to its original sample state.
                  </p>
                  <div className="form-actions">
                    <button type="button" className="btn btn-primary" onClick={startNew}>
                      Add product
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger"
                      onClick={() => {
                        if (confirm("Reset all demo products, cart and orders?")) {
                          resetDemo();
                          setForm(blank);
                          setMsg("Demo data reset.");
                        }
                      }}
                    >
                      Reset demo data
                    </button>
                  </div>
                </div>
                <div className="panel" style={{ marginTop: 0 }}>
                  <h2>Sample figures</h2>
                  <p>
                    {customers.length} demo customers · {orders.filter((o) => o.status === "Paid (demo)").length}{" "}
                    completed demo orders · {products.length} total catalogue entries.
                  </p>
                  <p className="small muted" style={{ marginBottom: 0 }}>
                    Figures are illustrative and stored only in this browser. They update as you use the
                    store prototype.
                  </p>
                </div>
              </div>
            </section>
          )}

          {tab === "Products" && (
            <section aria-label="Product management">
              <div className="section-head">
                <div>
                  <p className="eyebrow">Catalogue</p>
                  <h2>Product list ({products.length})</h2>
                </div>
                <label style={{ margin: 0, minWidth: 220 }}>
                  <span className="sr-only">Filter product list</span>
                  <input
                    type="search"
                    placeholder="Filter products…"
                    value={listFilter}
                    onChange={(e) => setListFilter(e.target.value)}
                  />
                </label>
              </div>

              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Type</th>
                      <th>Price</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((p) => (
                      <tr key={p.id}>
                        <td>
                          <strong>{p.title}</strong>
                          <div className="small muted">{p.authors}</div>
                        </td>
                        <td>{p.type}</td>
                        <td>
                          {formatPrice(p.price, p.currency)}
                          {p.samplePrice && <div className="small muted">Sample price</div>}
                        </td>
                        <td>
                          <span className={p.published ? "badge badge-published" : "badge badge-draft"}>
                            {p.published ? "Published" : "Draft"}
                          </span>
                        </td>
                        <td>
                          <div className="list-row-actions">
                            <button type="button" className="btn btn-sm" onClick={() => startEdit(p)}>
                              Edit
                            </button>
                            <button
                              type="button"
                              className="btn btn-sm"
                              onClick={() => setPublished(p.id, !p.published)}
                            >
                              {p.published ? "Unpublish" : "Publish"}
                            </button>
                            {confirmDelete === p.id ? (
                              <button
                                type="button"
                                className="btn btn-sm btn-danger"
                                onClick={() => {
                                  deleteProduct(p.id);
                                  setConfirmDelete(null);
                                }}
                              >
                                Confirm delete
                              </button>
                            ) : (
                              <button
                                type="button"
                                className="btn btn-sm"
                                onClick={() => setConfirmDelete(p.id)}
                              >
                                Delete
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {msg && <p className="status-box success" role="status" style={{ marginTop: 24 }}>{msg}</p>}
              {error && !form.title && <p className="status-box error" role="alert" style={{ marginTop: 24 }}>{error}</p>}

              <form className="admin-editor" style={{ marginTop: 32 }} onSubmit={submit} ref={formRef}>
                <div>
                  <h2>{form.id ? "Edit product" : "Add product"}</h2>
                  <p className="small muted">
                    Published items appear in the store and in category/search results. Drafts stay
                    hidden from shoppers.
                  </p>
                  <div className="form-grid">
                    <label>
                      Type
                      <select
                        value={form.type}
                        onChange={(e) => setForm({ ...form, type: e.target.value as ProductType })}
                      >
                        {PRODUCT_TYPES.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Year
                      <input
                        type="number"
                        min={1987}
                        max={2100}
                        value={form.year}
                        onChange={(e) => setForm({ ...form, year: Number(e.target.value) })}
                      />
                    </label>
                    <label className="full">
                      Title
                      <input
                        type="text"
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                      />
                    </label>
                    <label className="full">
                      Authors / contributor line
                      <input
                        type="text"
                        value={form.authors}
                        onChange={(e) => setForm({ ...form, authors: e.target.value })}
                      />
                    </label>
                    <label>
                      Volume / set
                      <input
                        type="text"
                        value={form.volume}
                        onChange={(e) => setForm({ ...form, volume: e.target.value })}
                      />
                    </label>
                    <label>
                      Issue (optional)
                      <input
                        type="text"
                        value={form.issue ?? ""}
                        onChange={(e) => setForm({ ...form, issue: e.target.value })}
                      />
                    </label>
                    <label>
                      Price
                      <input
                        type="number"
                        min={1}
                        value={form.price || ""}
                        onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                      />
                    </label>
                    <label>
                      Currency
                      <select
                        value={form.currency}
                        onChange={(e) => setForm({ ...form, currency: e.target.value as Currency })}
                      >
                        <option value="INR">INR (₹)</option>
                        <option value="USDEUR">US$/EUR (abroad)</option>
                      </select>
                    </label>
                    {form.type === "Subscription" && (
                      <>
                        <label>
                          Region
                          <select
                            value={form.region ?? "India"}
                            onChange={(e) => setForm({ ...form, region: e.target.value as Region })}
                          >
                            <option value="India">India</option>
                            <option value="Abroad">Abroad</option>
                          </select>
                        </label>
                        <label>
                          Audience
                          <select
                            value={form.audience ?? "Individual"}
                            onChange={(e) => setForm({ ...form, audience: e.target.value as Audience })}
                          >
                            <option value="Individual">Individual</option>
                            <option value="Institution">Institution</option>
                          </select>
                        </label>
                      </>
                    )}
                    <label className="full">
                      Description
                      <textarea
                        value={form.description}
                        onChange={(e) => setForm({ ...form, description: e.target.value })}
                      />
                    </label>
                    <label className="full">
                      Contents (one item per line)
                      <textarea
                        value={form.contents.join("\n")}
                        onChange={(e) =>
                          setForm({ ...form, contents: e.target.value.split("\n") })
                        }
                      />
                    </label>
                    <label className="check-label">
                      <input
                        type="checkbox"
                        checked={form.samplePrice}
                        onChange={(e) => setForm({ ...form, samplePrice: e.target.checked })}
                      />
                      Label as “Sample price”
                    </label>
                    <label className="check-label">
                      <input
                        type="checkbox"
                        checked={form.published}
                        onChange={(e) => setForm({ ...form, published: e.target.checked })}
                      />
                      Publish in store
                    </label>
                  </div>

                  {error && <p className="field-error" role="alert">{error}</p>}

                  <div className="form-actions">
                    <button type="submit" className="btn btn-primary">
                      {form.id ? (form.published ? "Save & publish" : "Save draft") : form.published ? "Publish product" : "Save draft"}
                    </button>
                    <button type="button" className="btn" onClick={startNew}>Clear form</button>
                  </div>
                </div>

                <div className="cover-preview">
                  <h3>Cover preview</h3>
                  <Cover item={form} />
                  <label>
                    Upload cover image (optional, max 400 KB)
                    <input type="file" accept="image/*" onChange={onCoverUpload} />
                  </label>
                  {form.coverImage && (
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => setForm({ ...form, coverImage: undefined })}
                    >
                      Remove uploaded cover
                    </button>
                  )}
                  <p className="small muted" style={{ marginBottom: 0 }}>
                    Without an upload, a CSS placeholder cover is shown in the store.
                  </p>
                </div>
              </form>
            </section>
          )}

          {tab === "Orders" && (
            <section aria-label="Demo orders">
              <div className="section-head">
                <div>
                  <p className="eyebrow">Sample figures</p>
                  <h2>Orders ({orders.length})</h2>
                </div>
              </div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Order</th>
                      <th>Date</th>
                      <th>Customer</th>
                      <th>Lines</th>
                      <th>Total</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((o) => (
                      <tr key={o.id}>
                        <td><strong>{o.id}</strong></td>
                        <td>{o.date}</td>
                        <td>{o.customer}<div className="small muted">{o.email}</div></td>
                        <td>
                          {o.lines.map((l) => (
                            <div key={`${l.productId}-${l.format}`}>
                              {l.title} ({l.format as Format} × {l.qty})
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
            </section>
          )}

          {tab === "Customers" && (
            <section aria-label="Demo customers">
              <div className="section-head">
                <div>
                  <p className="eyebrow">Sample figures</p>
                  <h2>Customers ({customers.length})</h2>
                </div>
              </div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Region</th>
                      <th>Joined</th>
                      <th>Orders</th>
                      <th>Subscription expiry</th>
                    </tr>
                  </thead>
                  <tbody>
                    {customers.map((c) => (
                      <tr key={c.id}>
                        <td><strong>{c.name}</strong></td>
                        <td>{c.email}</td>
                        <td>{c.region}</td>
                        <td>{c.joined}</td>
                        <td>{c.orders}</td>
                        <td>{c.subscriptionExpiry ?? "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
      </div>
    </div>
  );
}
