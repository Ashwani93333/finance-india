"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { JOURNAL } from "@/lib/data";
import { useStore } from "@/lib/store";
import { Breadcrumbs, Cover, LoadingState, ProductCard, Shelf } from "@/lib/ui";
import { Format, formatPrice } from "@/lib/types";

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const { products, ready, addToCart } = useStore();
  const [format, setFormat] = useState<Format>("Print");
  const [added, setAdded] = useState(false);

  const item = products.find((x) => x.id === id && x.published);

  useEffect(() => {
    if (item) setFormat(item.type === "Article" ? "Digital PDF" : "Print");
    setAdded(false);
  }, [item?.id]);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 2000);
    return () => clearTimeout(t);
  }, [added]);

  if (!ready) {
    return <LoadingState label="Loading publication…" />;
  }

  if (!item) {
    return (
      <div className="wrap page-wrap">
        <div className="empty-state">
          <h3>This publication is not available</h3>
          <p>It may be a draft, have been removed, or the link may be incorrect.</p>
          <p><Link className="btn btn-primary" href="/store">Browse the catalogue</Link></p>
        </div>
      </div>
    );
  }

  const related = products
    .filter((x) => x.published && x.id !== item.id)
    .sort((a, b) => {
      const aScore = (a.type === item.type ? 2 : 0) + (a.year === item.year ? 1 : 0);
      const bScore = (b.type === item.type ? 2 : 0) + (b.year === item.year ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, 5);

  return (
    <div className="wrap page-wrap">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Store", href: "/store" }, { label: item.title }]} />

      <div className="detail-layout">
        <div className="detail-cover">
          <Cover item={item} size="lg" />
          <p className="small muted" style={{ marginTop: 16 }}>
            Placeholder cover generated in CSS until Finance India supplies cover artwork.
          </p>
        </div>

        <div className="detail-info">
          <p className="eyebrow">{item.type} · {item.volume}{item.issue ? ` No. ${item.issue}` : ""} · {item.year}</p>
          <h1>{item.title}</h1>
          <p className="detail-authors">{item.authors}</p>

          <div className="detail-price">
            <span className="price">{formatPrice(item.price, item.currency)}</span>
            {item.samplePrice && <span className="badge badge-sample">Sample price</span>}
            <span className="small muted">Single copies and article rates are unconfirmed; shown as samples.</span>
          </div>

          <fieldset className="format-group">
            <legend>Choose format</legend>
            <div className="format-options">
              {(["Print", "Digital PDF"] as const).map((f) => (
                <label className="format-option" key={f}>
                  <input
                    type="radio"
                    name="format"
                    value={f}
                    checked={format === f}
                    onChange={() => setFormat(f)}
                  />
                  {f}
                </label>
              ))}
            </div>
            <p className="small muted" style={{ margin: "8px 0 0" }}>
              {format === "Print"
                ? "A delivery address is requested at checkout for print items."
                : "Digital purchase grants demo access to sample pages in the Reader."}
            </p>
          </fieldset>

          <div className="detail-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                addToCart(item.id, format);
                setAdded(true);
              }}
            >
              {added ? "Added to cart" : "Add to cart"}
            </button>
            <Link className="text-link" href={`/reader/${item.id}`}>
              Read sample pages →
            </Link>
          </div>
          {added && (
            <p className="small status-box success" style={{ marginTop: 16, marginBottom: 0 }} role="status">
              Added to your cart. <Link href="/cart">View cart</Link>
            </p>
          )}
        </div>
      </div>

      <div className="detail-sections">
        <div className="panel" style={{ marginTop: 0 }}>
          <h2>Description</h2>
          <p>{item.description}</p>
          <p className="small muted">
            ISSN {JOURNAL.issn} · Published by the Indian Institute of Finance,
            45A, Knowledge Park III, Greater Noida.
          </p>
        </div>
        {item.contents.length > 0 && (
          <div className="panel" id="contents" style={{ marginTop: 0 }}>
            <h2>Contents &amp; details</h2>
            <ol className="toc-list">
              {item.contents.map((line, i) => (
                <li key={line}>
                  <span className="toc-num">{String(i + 1).padStart(2, "0")}</span>
                  <span>{line}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>

      <div style={{ marginTop: 64 }}>
        <Shelf title="Related publications" eyebrow="You may also like" href="/store">
          {related.map((x) => (
            <ProductCard key={x.id} item={x} />
          ))}
        </Shelf>
      </div>
    </div>
  );
}
