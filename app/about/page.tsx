import Link from "next/link";
import { JOURNAL } from "@/lib/data";

export const metadata = { title: "About Finance India | Publisher Store (Prototype)" };

export default function AboutPage() {
  return (
    <div className="wrap page-wrap">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <ol>
          <li><Link href="/">Home</Link></li>
          <li><span aria-current="page">About</span></li>
        </ol>
      </nav>
      <div className="page-intro">
        <p className="eyebrow">Since {JOURNAL.since} · ISSN {JOURNAL.issn}</p>
        <h1>About Finance India</h1>
        <p className="muted">{JOURNAL.subtitle}</p>
      </div>

      <section className="section" aria-labelledby="journal">
        <div className="section-head"><h2 id="journal">The journal</h2></div>
        <div className="two-col">
          <div className="panel" style={{ marginTop: 0 }}>
            <p>
              Finance India is a quarterly peer-reviewed journal published by the Indian
              Institute of Finance since {JOURNAL.since}. It publishes research articles,
              dissertation abstracts and book reviews across banking, financial markets,
              corporate finance, investment, risk management, accounting and public policy.
            </p>
            <p style={{ marginBottom: 0 }}>
              The journal serves academics, researchers, students, financial institutions and
              policymakers in India and abroad.
            </p>
          </div>
          <div className="panel" style={{ marginTop: 0 }}>
            <h3>Publication details</h3>
            <ul className="toc-list" style={{ borderTop: 0 }}>
              <li><span className="toc-num">01</span><span>Title: {JOURNAL.name}</span></li>
              <li><span className="toc-num">02</span><span>ISSN {JOURNAL.issn}</span></li>
              <li><span className="toc-num">03</span><span>Founded {JOURNAL.since}</span></li>
              <li><span className="toc-num">04</span><span>Published by Indian Institute of Finance</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section" id="schedule" aria-labelledby="schedule-title">
        <div className="section-head"><h2 id="schedule-title">Issue schedule</h2></div>
        <div className="grid-4">
          {JOURNAL.issueMonths.map((month) => (
            <div className="panel" style={{ marginTop: 0 }} key={month}>
              <p className="eyebrow">Quarterly issue</p>
              <h3>{month}</h3>
              <p className="small muted" style={{ marginBottom: 0 }}>
                Peer-reviewed articles, dissertation abstracts and book reviews.
              </p>
            </div>
          ))}
        </div>
        <p className="small muted">
          Latest listed contents: {JOURNAL.latestIssue.label}.{" "}
          <Link href="/product/v40n3">View the latest issue →</Link>
        </p>
      </section>

      <section className="section" id="authors" aria-labelledby="authors-title">
        <div className="section-head"><h2 id="authors-title">For Authors</h2></div>
        <div className="panel" style={{ marginTop: 0 }}>
          <p>
            Finance India welcomes original research papers, review articles and notes in all
            areas of finance and related disciplines. Manuscripts are subject to peer review.
            Authors are asked to follow the journal&apos;s referencing style, state the empirical
            methods and data sources clearly, and declare any conflicts of interest.
          </p>
          <p style={{ marginBottom: 0 }}>
            For editorial enquiries and submission instructions, write to{" "}
            <a href={`mailto:${JOURNAL.email}`}>{JOURNAL.email}</a>. This prototype does not
            accept manuscript submissions.
          </p>
        </div>
      </section>

      <section className="section" id="policies" aria-labelledby="policies-title">
        <div className="section-head"><h2 id="policies-title">Policies &amp; contact</h2></div>
        <div className="grid-2">
          <div className="panel" style={{ marginTop: 0 }}>
            <h3>Privacy &amp; data</h3>
            <p style={{ marginBottom: 0 }}>
              This front-end prototype stores catalogue changes, cart contents, demo account
              details and demo orders only in your browser&apos;s localStorage. Nothing is sent to
              a server, and no real payment or login is performed.
            </p>
          </div>
          <div className="panel" style={{ marginTop: 0 }}>
            <h3>Delivery, cancellations &amp; refunds</h3>
            <p style={{ marginBottom: 0 }}>
              Print orders request a delivery address; no goods are dispatched and no money is
              charged. Single-issue (₹1,500) and article (₹300) prices are labelled “Sample
              price” pending confirmation by Finance India.
            </p>
          </div>
        </div>
        <div className="panel">
          <h3>Contact</h3>
          <p style={{ marginBottom: 0 }}>
            Indian Institute of Finance, {JOURNAL.address} ·{" "}
            <a href={`mailto:${JOURNAL.email}`}>{JOURNAL.email}</a> · ISSN {JOURNAL.issn}
          </p>
        </div>
      </section>
    </div>
  );
}
