"use client";

import Link from "next/link";
import { useState } from "react";
import { JOURNAL } from "@/lib/data";
import { useStore } from "@/lib/store";
import { PlanCard } from "@/lib/ui";
import { Region, formatPrice } from "@/lib/types";

export default function SubscriptionsPage() {
  const { publishedProducts, addToCart } = useStore();
  const [region, setRegion] = useState<Region>("India");
  const [added, setAdded] = useState<string | null>(null);

  const plans = publishedProducts.filter((x) => x.type === "Subscription");
  const regionPlans = plans.filter((x) => x.region === region);

  function add(id: string) {
    addToCart(id, "Print");
    setAdded(id);
    setTimeout(() => setAdded((cur) => (cur === id ? null : cur)), 1800);
  }

  return (
    <div className="wrap page-wrap">
      <div className="plans-hero-title">
        <p className="eyebrow">Annual · Four quarterly issues</p>
        <h1>
          Finance India — Annual access to quarterly peer-reviewed research &amp; issues
        </h1>
        <p className="muted">
          Published in {JOURNAL.issueMonths.join(", ")}. Select your delivery region to view
          applicable annual subscription rates.
        </p>
      </div>

      <div className="switch-row" aria-label="Delivery region">
        <div className="switch-group">
          <span>Delivery region</span>
          <div className="segmented" role="group" aria-label="Delivery region">
            {(["India", "Abroad"] as const).map((r) => (
              <button
                key={r}
                type="button"
                aria-pressed={region === r}
                onClick={() => setRegion(r)}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="plan-grid plan-grid-2">
        {regionPlans.map((plan) => {
          const isInst = plan.audience === "Institution";
          return (
            <PlanCard
              key={plan.id}
              item={plan}
              recommended={isInst}
              ribbon={isInst ? "Popular\nChoice" : undefined}
            />
          );
        })}
      </div>

      <section className="plan-callout" aria-label="Institutional subscriptions">
        <h2>Finance India for Institutions &amp; Libraries</h2>
        <p className="muted" style={{ maxWidth: 620, margin: "0 auto 20px" }}>
          Equip your faculty, researchers, and students with all four quarterly issues of
          Finance India (Vol. 40, 2026) and archival access enquiries.
        </p>
        <div className="form-actions" style={{ justifyContent: "center", marginTop: 0 }}>
          <Link href="/about#policies" className="btn btn-secondary">
            View subscription terms
          </Link>
          <a href={`mailto:${JOURNAL.email}`} className="btn btn-primary">
            Contact editorial office
          </a>
        </div>
      </section>

      <section className="section" aria-labelledby="compare">
        <div className="section-head">
          <div className="section-title-group">
            <h2 className="shelf-heading" id="compare">All Annual Plan Rates</h2>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Plan</th>
                <th>Region</th>
                <th>Subscriber</th>
                <th>Issues</th>
                <th>Annual rate</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {plans.map((p) => (
                <tr key={p.id}>
                  <td><Link href={`/product/${p.id}`}><strong>{p.title}</strong></Link></td>
                  <td>{p.region}</td>
                  <td>{p.audience}</td>
                  <td>4 (Mar, Jun, Sep, Dec)</td>
                  <td><strong>{formatPrice(p.price, p.currency)}</strong></td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-sm btn-primary"
                      onClick={() => add(p.id)}
                    >
                      {added === p.id ? "Added" : "Choose"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
