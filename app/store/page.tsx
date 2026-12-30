"use client";

import Link from "next/link";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PRODUCT_TYPES, priceInr } from "@/lib/types";
import { useStore } from "@/lib/store";
import { ArticleCard, EmptyState, LoadingState, ProductCard } from "@/lib/ui";

type PriceBand = "" | "under500" | "500to3000" | "over3000";
type Sort = "newest" | "price-asc" | "price-desc" | "title";

function StoreContent() {
  const { publishedProducts } = useStore();
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [type, setType] = useState(params.get("type") ?? "");
  const [year, setYear] = useState("");
  const [volume, setVolume] = useState("");
  const [band, setBand] = useState<PriceBand>("");
  const [sort, setSort] = useState<Sort>("newest");

  useEffect(() => {
    setQ(params.get("q") ?? "");
    setType(params.get("type") ?? "");
  }, [params]);

  const years = useMemo(
    () => [...new Set(publishedProducts.map((x) => x.year))].sort((a, b) => b - a),
    [publishedProducts],
  );
  const volumes = useMemo(
    () => [...new Set(publishedProducts.map((x) => x.volume))].sort(),
    [publishedProducts],
  );

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const result = publishedProducts.filter((x) => {
      if (type && x.type !== type) return false;
      if (year && x.year !== Number(year)) return false;
      if (volume && x.volume !== volume) return false;
      const rupees = priceInr(x.price, x.currency);
      if (band === "under500" && rupees >= 500) return false;
      if (band === "500to3000" && (rupees < 500 || rupees > 3000)) return false;
      if (band === "over3000" && rupees <= 3000) return false;
      if (needle) {
        const haystack = [x.title, x.authors, x.type, x.volume, x.description]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(needle)) return false;
      }
      return true;
    });
    return result.sort((a, b) => {
      if (sort === "price-asc")
        return priceInr(a.price, a.currency) - priceInr(b.price, b.currency);
      if (sort === "price-desc")
        return priceInr(b.price, b.currency) - priceInr(a.price, a.currency);
      if (sort === "title") return a.title.localeCompare(b.title);
      return b.year - a.year || b.id.localeCompare(a.id);
    });
  }, [publishedProducts, q, type, year, volume, band, sort]);

  function clearAll() {
    setQ("");
    setType("");
    setYear("");
    setVolume("");
    setBand("");
    setSort("newest");
  }

  const cats = [
    { label: "All Publications", value: "" },
    ...PRODUCT_TYPES.map((t) => ({ label: `${t}s`, value: t })),
  ];

  return (
    <div className="store-shell">
      <aside className="store-sidebar" aria-label="Categories and filters">
        <p className="store-sidebar-title">Categories</p>
        <div className="sidebar-cats" role="tablist" aria-label="Publication categories">
          {cats.map((c) => (
            <button
              key={c.value}
              type="button"
              className={`sidebar-cat-btn${type === c.value ? " active" : ""}`}
              aria-pressed={type === c.value}
              onClick={() => setType(c.value)}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="sidebar-filters">
          <label>
            Search
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Title, author, vol…"
            />
          </label>
          <label>
            Year
            <select value={year} onChange={(e) => setYear(e.target.value)}>
              <option value="">All years</option>
              {years.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </label>
          <label>
            Volume / set
            <select value={volume} onChange={(e) => setVolume(e.target.value)}>
              <option value="">All volumes</option>
              {volumes.map((v) => (
                <option key={v} value={v}>{v}</option>
              ))}
            </select>
          </label>
          <label>
            Price
            <select value={band} onChange={(e) => setBand(e.target.value as PriceBand)}>
              <option value="">All prices</option>
              <option value="under500">Under ₹500</option>
              <option value="500to3000">₹500 – ₹3,000</option>
              <option value="over3000">Above ₹3,000</option>
            </select>
          </label>
          {(q || type || year || volume || band) && (
            <button type="button" className="btn-link" onClick={clearAll}>
              Clear all filters
            </button>
          )}
        </div>
      </aside>

      <div className="store-main">
        <div className="store-topbar">
          <h1>{type ? `${type}s` : "Most Popular"}</h1>
          <label className="sr-only" htmlFor="store-sort">Sort publications</label>
          <select id="store-sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
            <option value="newest">Sort: Newest first</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="title">Title: A to Z</option>
          </select>
          <span className="small muted" aria-live="polite">
            {list.length} {list.length === 1 ? "item" : "items"}
          </span>
          <Link href="/subscriptions" className="store-try-pill">
            View Annual Plans ›
          </Link>
        </div>

        {list.length ? (
          <div className="cover-grid">
            {list.map((item) =>
              item.type === "Article" ? (
                <ArticleCard key={item.id} item={item} showAdd />
              ) : (
                <ProductCard key={item.id} item={item} showAdd />
              ),
            )}
          </div>
        ) : (
          <EmptyState title="No publications match these filters">
            Try a broader search term, or clear the type, year, volume or price filters.
          </EmptyState>
        )}
      </div>
    </div>
  );
}

export default function StorePage() {
  return (
    <Suspense fallback={<LoadingState label="Loading catalogue…" />}>
      <StoreContent />
    </Suspense>
  );
}
