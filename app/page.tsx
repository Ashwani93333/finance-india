"use client";

import Link from "next/link";
import { JOURNAL } from "@/lib/data";
import { useStore } from "@/lib/store";
import { ArticleCard, BookIcon, PlanCard, ProductCard, SectionHead, Shelf } from "@/lib/ui";

export default function Home() {
  const { publishedProducts } = useStore();
  const issues = publishedProducts
    .filter((x) => x.type === "Journal issue" && x.published)
    .sort((a, b) => b.year - a.year || Number(b.issue ?? 0) - Number(a.issue ?? 0));
  const articles = publishedProducts.filter((x) => x.type === "Article" && x.published);
  const plans = publishedProducts.filter((x) => x.type === "Subscription" && x.published);
  const backVolumes = publishedProducts.filter((x) => x.type === "Back volume" && x.published);

  const mosaicItems = Array.from({ length: 14 }, (_, i) =>
    publishedProducts.length ? publishedProducts[i % publishedProducts.length] : null,
  );

  return (
    <>
      <section className="hero-banner" aria-labelledby="hero-title">
        <div className="hero-mosaic" aria-hidden="true">
          {mosaicItems.map((item, idx) => (
            <div className="hero-mosaic-tile" key={idx}>
              <span>{item?.type ?? "Journal"}</span>
              <strong>{item?.title ?? "Finance India"}</strong>
              <span>{item?.year ?? 2026}</span>
            </div>
          ))}
        </div>
        <div className="hero-overlay" aria-hidden="true" />

        <div className="hero-content">
          <p className="hero-brand-pill">
            <span className="hero-book-dot"><BookIcon size={16} /></span>
            <span>Finance India <span className="gold">Journal</span></span>
          </p>
          <h1 id="hero-title">
            Access peer-reviewed finance research &amp; quarterly issues with one subscription
          </h1>
          <ul className="hero-bullets">
            <li>Published quarterly since {JOURNAL.since} · ISSN {JOURNAL.issn}</li>
            <li>Read issues, articles &amp; back volumes anytime</li>
          </ul>
          <div className="hero-actions">
            <Link className="btn-gold" href="/subscriptions">
              View Plans
            </Link>
            <Link className="btn-ghost-light" href="/product/v40n3#contents">
              Latest Issue Contents
            </Link>
          </div>
        </div>
      </section>

      <div className="wrap">
        <Shelf title="Latest Issues" href="/store?type=Journal%20issue">
          {issues.length ? (
            issues.map((item) => <ProductCard key={item.id} item={item} />)
          ) : (
            <p className="muted">No published issues at the moment.</p>
          )}
        </Shelf>

        <Shelf title="Popular Articles" href="/store?type=Article">
          {articles.length ? (
            articles.map((item) => <ArticleCard key={item.id} item={item} />)
          ) : (
            <p className="muted">No published articles at the moment.</p>
          )}
        </Shelf>

        <Shelf title="Back Volumes" href="/store?type=Back%20volume">
          {backVolumes.length ? (
            backVolumes.map((item) => <ProductCard key={item.id} item={item} />)
          ) : (
            <p className="muted">No published back volumes at the moment.</p>
          )}
        </Shelf>

        <section className="section" aria-labelledby="subscription-plans">
          <SectionHead
            title="Subscription Plans"
            href="/subscriptions"
            linkLabel="Compare all"
          />
          <div className="plan-grid" id="subscription-plans">
            {plans.length ? (
              plans.slice(0, 2).map((item, idx) => (
                <PlanCard
                  key={item.id}
                  item={item}
                  recommended={idx === 1}
                  ribbon={idx === 1 ? "Best Value" : undefined}
                />
              ))
            ) : (
              <p className="muted">No subscription plans available at the moment.</p>
            )}
          </div>
        </section>

        <section className="section" aria-labelledby="about-journal">
          <SectionHead title="About Finance India" href="/about" linkLabel="Read more" />
          <div className="grid-2" id="about-journal">
            <div className="panel" style={{ marginTop: 0 }}>
              <h3>Published since {JOURNAL.since}</h3>
              <p>
                Finance India is a quarterly peer-reviewed journal of the Indian Institute of
                Finance, devoted to research in banking, capital markets, corporate finance,
                public finance and financial institutions, with particular attention to the
                Indian economy.
              </p>
              <p className="small muted" style={{ marginBottom: 0 }}>
                Issues appear in {JOURNAL.issueMonths.join(", ")}. ISSN {JOURNAL.issn}.
              </p>
            </div>
            <div className="panel" style={{ marginTop: 0 }}>
              <h3>Subscriptions &amp; correspondence</h3>
              <p>{JOURNAL.address}</p>
              <p style={{ marginBottom: 0 }}>
                <a href={`mailto:${JOURNAL.email}`}>{JOURNAL.email}</a>
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
