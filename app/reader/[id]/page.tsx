"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { JOURNAL } from "@/lib/data";
import { useStore } from "@/lib/store";
import { Breadcrumbs, LoadingState } from "@/lib/ui";

const PAGES = [1, 2, 3];

export default function ReaderPage() {
  const { id } = useParams<{ id: string }>();
  const { products, ready } = useStore();
  const [page, setPage] = useState(1);
  const item = products.find((x) => x.id === id && x.published);

  if (!ready) return <LoadingState label="Loading Reader…" />;

  if (!item) {
    return (
      <div className="wrap page-wrap">
        <div className="empty-state">
          <h3>Sample not available</h3>
          <p><Link href="/store">Browse the catalogue</Link> to open a publication.</p>
        </div>
      </div>
    );
  }

  const heading =
    page === 1
      ? "Abstract and introduction (sample)"
      : page === 2
        ? "Review of literature and context (sample)"
        : "Method outline and concluding note (sample)";

  return (
    <div className="wrap page-wrap">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: item.title, href: `/product/${item.id}` },
          { label: "Sample Reader" },
        ]}
      />
      <div className="page-intro">
        <p className="eyebrow">Watermarked preview · No download</p>
        <h1>Sample Reader</h1>
        <p className="muted">
          {item.title} · {item.authors}
        </p>
      </div>

      <div className="reader-toolbar">
        <div className="segmented" role="group" aria-label="Sample page">
          {PAGES.map((p) => (
            <button
              key={p}
              type="button"
              aria-pressed={page === p}
              onClick={() => setPage(p)}
            >
              Sample page {p}
            </button>
          ))}
        </div>
        <Link className="text-link" href={`/product/${item.id}`}>← Back to publication</Link>
      </div>

      <article className="reader-page" aria-label={`Sample page ${page} of 3`}>
        <span className="reader-watermark-label">
          Finance India · Sample preview · Not for distribution
        </span>
        <p className="eyebrow">{JOURNAL.name} · {JOURNAL.latestIssue.label}</p>
        <h2>{heading}</h2>
        <p><strong>{item.title}</strong></p>
        <p className="muted">{item.authors}</p>
        <hr style={{ border: 0, borderTop: "1px solid var(--border)", margin: "24px 0" }} />

        {page === 1 && (
          <>
            <p>
              This is placeholder sample text showing how a watermarked preview page would be
              presented in the Finance India Reader. It is not the published article text;
              final pages will be supplied by the publisher.
            </p>
            <p>
              {item.description} Readers may review the opening pages here before deciding whether
              to purchase the full publication through the store prototype.
            </p>
            <p>
              Finance India has been published quarterly since {JOURNAL.since} by the Indian
              Institute of Finance, with a focus on empirical and policy research relevant to
              Indian financial markets and institutions.
            </p>
          </>
        )}

        {page === 2 && (
          <>
            <p>
              Sample page two illustrates the journal&apos;s two-column reading layout with a
              persistent diagonal watermark across the page. Text on this page is demonstration
              material only.
            </p>
            <ul className="toc-list" style={{ borderTop: 0 }}>
              {item.contents.slice(0, 3).map((entry, i) => (
                <li key={entry}>
                  <span className="toc-num">{String(i + 1).padStart(2, "0")}</span>
                  <span>{entry}</span>
                </li>
              ))}
            </ul>
            <p>
              Citations, tables and figures would appear here in the final published version.
            </p>
          </>
        )}

        {page === 3 && (
          <>
            <p>
              Sample page three demonstrates the closing page of the preview. Downloading,
              printing and copying are intentionally not offered in this prototype; there is no
              download button.
            </p>
            <p>
              For subscriptions, single issues, back volumes or enquiries, contact{" "}
              <a href={`mailto:${JOURNAL.email}`}>{JOURNAL.email}</a> or write to{" "}
              {JOURNAL.address}.
            </p>
            <p className="muted small">
              ISSN {JOURNAL.issn} · Quarterly issues: {JOURNAL.issueMonths.join(", ")}
            </p>
          </>
        )}

        <div className="reader-footer">
          <span>FINANCE INDIA · SAMPLE PREVIEW</span>
          <span>Page {page} of 3</span>
        </div>
      </article>

      <div className="form-actions" style={{ justifyContent: "center", marginTop: 24 }}>
        <Link className="btn btn-primary" href={`/product/${item.id}`}>
          View publication details
        </Link>
      </div>
    </div>
  );
}
