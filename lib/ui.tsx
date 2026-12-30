"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FormEvent, ReactNode, useEffect, useRef, useState } from "react";
import { JOURNAL } from "./data";
import { useStore } from "./store";
import { Format, Product, formatPrice } from "./types";

export const MENU = [
  {
    label: "Issues",
    href: "/store?type=Journal%20issue",
    base: "/store",
    type: "Journal issue",
  },
  { label: "Articles", href: "/store?type=Article", base: "/store", type: "Article" },
  {
    label: "Back Volumes",
    href: "/store?type=Back%20volume",
    base: "/store",
    type: "Back volume",
  },
  { label: "Subscriptions", href: "/subscriptions", base: "/subscriptions" },
  { label: "Books", href: "/store?type=Book", base: "/store", type: "Book" },
] as const;

export function defaultFormat(item: Product): Format {
  return item.type === "Article" ? "Digital PDF" : "Print";
}

export function issueDateLabel(item: Product): string {
  const month =
    item.issue && item.type !== "Back volume"
      ? JOURNAL.issueMonths[Number(item.issue) - 1]
      : undefined;
  if (month) return `${month} ${item.year}`;
  if (item.type === "Back volume") return item.volume;
  if (item.type === "Subscription") return `${item.year} annual`;
  return String(item.year);
}

/* Inline icons */
export function BookIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11a2 2 0 0 1 2 2v16a1.5 1.5 0 0 0-1.5-1.5H4.5A2.5 2.5 0 0 1 2 17V5.5z" />
      <path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13a2 2 0 0 0-2 2v16a1.5 1.5 0 0 1 1.5-1.5h7A2.5 2.5 0 0 0 22 17V5.5z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function Nav() {
  const { cartCount, user } = useStore();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [term, setTerm] = useState("");
  const qParam = pathname === "/store" ? searchParams.get("q") ?? "" : "";
  const activeType = pathname === "/store" ? searchParams.get("type") : null;
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTerm(qParam);
  }, [qParam]);

  useEffect(() => {
    setDrawerOpen(false);
    setSearchOpen(false);
  }, [pathname, searchParams]);

  useEffect(() => {
    if (searchOpen) {
      requestAnimationFrame(() => searchInputRef.current?.focus());
    }
  }, [searchOpen]);

  useEffect(() => {
    if (!drawerOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setDrawerOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  function search(e: FormEvent) {
    e.preventDefault();
    const q = term.trim();
    router.push(q ? `/store?q=${encodeURIComponent(q)}` : "/store");
    setSearchOpen(false);
  }

  return (
    <>
      <div className="sticky-header">
        <header className="site-header">
          <div className="wrap header-main">
            <button
              type="button"
              className="hamburger-btn"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>

            <Link href="/" className="brand" aria-label="Finance India home">
              <span className="brand-mark" aria-hidden="true">FI</span>
              <strong>
                Finance<span>India</span>
              </strong>
            </Link>

            <nav className="header-nav" aria-label="Primary">
              {MENU.map((m) => {
                const active =
                  pathname === m.base &&
                  ("type" in m ? activeType === m.type : true);
                return (
                  <Link
                    key={m.label}
                    href={m.href}
                    className={active ? "header-nav-link active" : "header-nav-link"}
                    aria-current={active ? "page" : undefined}
                  >
                    {m.label}
                  </Link>
                );
              })}
            </nav>

            <div className="header-tools">
              <button
                type="button"
                className="icon-btn"
                aria-label="Search publications"
                aria-expanded={searchOpen}
                onClick={() => setSearchOpen((v) => !v)}
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <line x1="20" y1="20" x2="16.2" y2="16.2" />
                </svg>
              </button>

              <span className="header-divider" aria-hidden="true" />

              <Link href="/cart" className="icon-btn" aria-label={`Cart, ${cartCount} items`}>
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="9" cy="20" r="1.4" />
                  <circle cx="18" cy="20" r="1.4" />
                  <path d="M2 3h3l2.6 11.4a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.5L22 7H6" />
                </svg>
                {cartCount > 0 && <span className="cart-badge" aria-hidden="true">{cartCount}</span>}
              </Link>

              <span className="region-pill" aria-label="India edition">
                <span className="flag-dot" aria-hidden="true" />
                IN
              </span>

              <Link
                href={user ? "/library" : "/login"}
                className="icon-btn"
                aria-label={user ? `Account: ${user.name}` : "Sign in"}
                title={user ? user.name : "Sign in"}
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-3.8 3.6-6.5 8-6.5s8 2.7 8 6.5" />
                </svg>
              </Link>
            </div>
          </div>
        </header>

        {searchOpen && (
          <div className="header-search-panel">
            <div className="wrap">
              <form className="header-search-form" role="search" onSubmit={search}>
                <label htmlFor="site-search" className="sr-only">
                  Search issues, articles, authors and volumes
                </label>
                <input
                  ref={searchInputRef}
                  id="site-search"
                  type="search"
                  placeholder="Search issues, articles, authors, volumes…"
                  value={term}
                  onChange={(e) => setTerm(e.target.value)}
                />
                <button type="submit" className="btn btn-primary btn-sm">
                  Search
                </button>
              </form>
            </div>
          </div>
        )}
      </div>

      {drawerOpen && (
        <div
          className="drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <aside className="drawer-panel">
            <div className="drawer-head">
              <span className="drawer-region">
                <span className="flag-dot" aria-hidden="true" />
                EN · India
              </span>
              <button
                type="button"
                className="drawer-close"
                aria-label="Close menu"
                onClick={() => setDrawerOpen(false)}
              >
                ×
              </button>
            </div>

            <Link
              href={user ? "/library" : "/login"}
              className="drawer-auth"
              onClick={() => setDrawerOpen(false)}
            >
              <span>{user ? `Account · ${user.name}` : "Register / Login"}</span>
              <span aria-hidden="true">›</span>
            </Link>

            <nav className="drawer-links" aria-label="Menu links">
              <Link href="/" className="drawer-link" onClick={() => setDrawerOpen(false)}>Home</Link>
              <Link href="/store" className="drawer-link" onClick={() => setDrawerOpen(false)}>All Publications</Link>
              <Link href="/store?type=Journal%20issue" className="drawer-link" onClick={() => setDrawerOpen(false)}>Journal Issues</Link>
              <Link href="/store?type=Article" className="drawer-link" onClick={() => setDrawerOpen(false)}>Articles</Link>
              <Link href="/store?type=Back%20volume" className="drawer-link" onClick={() => setDrawerOpen(false)}>Back Volumes</Link>
              <Link href="/store?type=Book" className="drawer-link" onClick={() => setDrawerOpen(false)}>Books</Link>
              <Link href="/subscriptions" className="drawer-link" onClick={() => setDrawerOpen(false)}>Subscriptions</Link>
              <Link href="/library" className="drawer-link" onClick={() => setDrawerOpen(false)}>My Library</Link>
              <Link href="/cart" className="drawer-link" onClick={() => setDrawerOpen(false)}>Cart ({cartCount})</Link>
              <Link href="/about" className="drawer-link" onClick={() => setDrawerOpen(false)}>About Finance India</Link>
              <Link href="/admin" className="drawer-link" onClick={() => setDrawerOpen(false)}>Admin Panel</Link>
            </nav>

            <div className="drawer-note">
              <strong>Finance India</strong> · ISSN {JOURNAL.issn}
              <br />
              Prototype store — no real payments are taken.
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

export function Cover({
  item,
  size = "sm",
  showBadge = false,
}: {
  item: Product;
  size?: "sm" | "lg";
  showBadge?: boolean;
}) {
  const tone = item.type.replace(/\s+/g, "-").toLowerCase();
  const detail =
    item.issue && item.type === "Journal issue"
      ? `Vol. ${item.volume} No. ${item.issue}`
      : item.type === "Back volume" || item.type === "Subscription"
        ? item.volume
        : `Vol. ${item.volume}`;

  return (
    <div className={`cover cover-${tone} ${size === "lg" ? "cover-lg" : ""}`}>
      {item.coverImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.coverImage}
          alt={`Cover preview for ${item.title}`}
          className="cover-image"
        />
      ) : (
        <div className="cover-inner">
          <div className="cover-top">
            <span className="cover-monogram">FI</span>
            <span>ISSN {JOURNAL.issn}</span>
          </div>
          <div className="cover-title-block">
            <b>Finance India</b>
            <span className="cover-subtitle">Quarterly Journal of Finance</span>
            <span className="cover-rule" aria-hidden="true" />
            <span className="cover-type">{item.type}</span>
          </div>
          <div className="cover-footer">
            <strong>{detail}</strong>
            <span>{item.year}</span>
          </div>
        </div>
      )}
      {showBadge && (
        <span className="cover-corner-badge" aria-hidden="true" title="Available in catalogue">
          <BookIcon size={15} />
        </span>
      )}
    </div>
  );
}

function AddButton({ item }: { item: Product }) {
  const { addToCart } = useStore();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1500);
    return () => clearTimeout(t);
  }, [added]);

  return (
    <>
      <button
        type="button"
        className="card-add-btn"
        onClick={() => {
          addToCart(item.id, defaultFormat(item));
          setAdded(true);
        }}
      >
        {added ? "Added" : "+ Cart"}
      </button>
      {added && <span className="sr-only" role="status">Added {item.title} to cart</span>}
    </>
  );
}

export function ProductCard({ item, showAdd = false }: { item: Product; showAdd?: boolean }) {
  return (
    <article className="product-card">
      <Link href={`/product/${item.id}`} className="product-cover-link" aria-label={item.title}>
        <Cover item={item} showBadge />
      </Link>
      <div className="product-body">
        <h3>
          <Link href={`/product/${item.id}`}>{item.title}</Link>
        </h3>
        <p className="cover-meta">{issueDateLabel(item)}</p>
        <div className="product-foot">
          <p className="price">{formatPrice(item.price, item.currency)}</p>
          {showAdd && <AddButton item={item} />}
        </div>
      </div>
    </article>
  );
}

export function ArticleCard({ item, showAdd = false }: { item: Product; showAdd?: boolean }) {
  return (
    <article className="product-card">
      <Link href={`/product/${item.id}`} className="product-cover-link" aria-label={item.title}>
        <Cover item={item} showBadge />
      </Link>
      <div className="product-body">
        <p className="product-eyebrow">{item.type}</p>
        <h3>
          <Link href={`/product/${item.id}`}>{item.title}</Link>
        </h3>
        <p className="product-authors">{item.authors}</p>
        <div className="product-foot">
          <p className="price">{formatPrice(item.price, item.currency)}</p>
          {showAdd && <AddButton item={item} />}
        </div>
      </div>
    </article>
  );
}

export function PlanCard({
  item,
  recommended = false,
  ribbon,
}: {
  item: Product;
  recommended?: boolean;
  ribbon?: string;
}) {
  const { addToCart } = useStore();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1800);
    return () => clearTimeout(t);
  }, [added]);

  const name = [item.audience, item.region].filter(Boolean).join(" · ") || item.title;
  const monthly =
    item.currency === "INR"
      ? `₹${Math.round(item.price / 12)}/Month`
      : `US$/EUR ${Math.round(item.price / 12)}/Month`;

  return (
    <article className={`plan-card${recommended ? " recommended" : ""}`}>
      {ribbon && <span className="plan-save-ribbon">{ribbon}</span>}
      <div className="plan-card-top">
        <span className="plan-name">{name}</span>
        <p className="plan-price-big">{formatPrice(item.price, item.currency)}</p>
        <p className="plan-subprice">{monthly} · billed annually</p>
        <div className="plan-choose-wrap">
          <button
            type="button"
            className={`btn plan-choose-btn ${recommended ? "btn-primary" : "btn-secondary"}`}
            onClick={() => {
              addToCart(item.id, defaultFormat(item));
              setAdded(true);
            }}
          >
            {added ? "Added to cart" : "Choose"}
          </button>
        </div>
      </div>
      <ul className="plan-features">
        {item.contents.map((line) => (
          <li key={line}>
            <span className="check-circle"><CheckIcon /></span>
            <span>{line}</span>
          </li>
        ))}
        <li>
          <span className="check-circle"><CheckIcon /></span>
          <Link href={`/product/${item.id}`} className="text-link" style={{ minHeight: 0, padding: 0 }}>
            View full plan details ›
          </Link>
        </li>
      </ul>
      {added && <span className="sr-only" role="status">Added {name} to cart</span>}
    </article>
  );
}

export function Shelf({
  title,
  href,
  linkLabel = "View All",
  children,
  label,
}: {
  title: string;
  eyebrow?: string;
  href?: string;
  linkLabel?: string;
  children: ReactNode;
  label?: string;
}) {
  const rail = useRef<HTMLDivElement>(null);
  const [start, setStart] = useState(true);
  const [end, setEnd] = useState(false);

  function update() {
    const el = rail.current;
    if (!el) return;
    setStart(el.scrollLeft <= 2);
    setEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
  }

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  function scroll(direction: -1 | 1) {
    const el = rail.current;
    if (!el) return;
    el.scrollBy({ left: direction * Math.max(260, el.clientWidth * 0.8), behavior: "smooth" });
  }

  return (
    <section className="section" aria-label={label ?? title}>
      <div className="section-head">
        <div className="section-title-group">
          <h2 className="shelf-heading">{title}</h2>
          {href && (
            <Link href={href} className="shelf-view-all" aria-label={`${linkLabel}: ${title}`}>
              {linkLabel} <span aria-hidden="true">›</span>
            </Link>
          )}
        </div>
      </div>

      <div className="shelf-wrap">
        <button
          type="button"
          className="shelf-overlay-arrow left"
          aria-label={`Scroll ${title} left`}
          disabled={start}
          onClick={() => scroll(-1)}
        >
          ‹
        </button>
        <div
          className="shelf-rail"
          ref={rail}
          onScroll={update}
          tabIndex={0}
          role="region"
          aria-label={`${title} carousel`}
        >
          {children}
        </div>
        <button
          type="button"
          className="shelf-overlay-arrow right"
          aria-label={`Scroll ${title} right`}
          disabled={end}
          onClick={() => scroll(1)}
        >
          ›
        </button>
      </div>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  href,
  linkLabel,
}: {
  eyebrow?: string;
  title: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="section-head">
      <div className="section-title-group">
        {eyebrow && <p className="eyebrow" style={{ width: "100%" }}>{eyebrow}</p>}
        <h2 className="shelf-heading">{title}</h2>
        {href && linkLabel && (
          <Link href={href} className="shelf-view-all">
            {linkLabel} <span aria-hidden="true">›</span>
          </Link>
        )}
      </div>
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((item, i) => (
          <li key={i}>
            {item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function EmptyState({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="empty-state">
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}

export function LoadingState({ label }: { label: string }) {
  return (
    <div className="wrap page-wrap">
      <p className="loading-state" role="status" aria-live="polite">{label}</p>
    </div>
  );
}
