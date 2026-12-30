import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Provider } from "@/lib/store";
import { Nav } from "@/lib/ui";
import { JOURNAL } from "@/lib/data";
import "./globals.css";

export const metadata: Metadata = {
  title: "Finance India | Publisher Store (Prototype)",
  description:
    "Finance India, The Quarterly Journal of Finance of Indian Institute of Finance. ISSN 0970-3772. Front-end store prototype.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Source+Serif+4:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Provider>
          <a href="#main-content" className="skip-link">Skip to content</a>
          <Suspense fallback={null}>
            <Nav />
          </Suspense>
          <main id="main-content">{children}</main>
          <footer className="site-footer">
            <div className="wrap footer-grid">
              <div>
                <h2>Finance India</h2>
                <p>{JOURNAL.subtitle}. Published since {JOURNAL.since} by the Indian Institute of Finance.</p>
                <p>ISSN {JOURNAL.issn}</p>
              </div>
              <div>
                <h2>Contact</h2>
                <p>{JOURNAL.address}</p>
                <p>
                  <a href={`mailto:${JOURNAL.email}`}>{JOURNAL.email}</a>
                </p>
              </div>
              <div>
                <h2>For Authors</h2>
                <ul>
                  <li><Link href="/about#authors">Submission guidelines</Link></li>
                  <li><Link href="/about#schedule">Issue schedule</Link></li>
                  <li><Link href="/store?type=Article">Published articles</Link></li>
                </ul>
              </div>
              <div>
                <h2>Policies &amp; Account</h2>
                <ul>
                  <li><Link href="/about">About Finance India</Link></li>
                  <li><Link href="/about#policies">Privacy, delivery &amp; refunds</Link></li>
                  <li><Link href="/login">Demo sign in</Link></li>
                  <li><Link href="/library">My Library</Link></li>
                  <li><Link href="/admin">Admin prototype</Link></li>
                </ul>
              </div>
            </div>
            <div className="wrap footer-bottom">
              <span>© {JOURNAL.since}–2026 Indian Institute of Finance · Prototype: no real payments</span>
              <span>ISSN {JOURNAL.issn} · Quarterly: March, June, September, December</span>
            </div>
          </footer>
        </Provider>
      </body>
    </html>
  );
}
