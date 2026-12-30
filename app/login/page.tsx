"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { DEMO_ACCOUNT, JOURNAL } from "@/lib/data";
import { useStore } from "@/lib/store";
import { BookIcon } from "@/lib/ui";

const CORNER_TILES = [
  { bg: "#14365c", label: "Vol. 40 · No. 3" },
  { bg: "#2e4b3f", label: "Back Volumes" },
  { bg: "#4a2e3d", label: "Research Papers" },
  { bg: "#1b2838", label: "Annual Plans" },
];

export default function LoginPage() {
  const { signIn, user } = useStore();
  const router = useRouter();
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [error, setError] = useState("");

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.includes("@")) {
      setError("Enter your name and a valid email address.");
      return;
    }
    signIn(name.trim(), email.trim());
    router.push("/library");
  }

  return (
    <div className="auth-stage">
      <div className="auth-corner-stack top-left" aria-hidden="true">
        {CORNER_TILES.map((t, i) => (
          <div className="auth-mini-cover" key={i} style={{ background: t.bg }}>
            <span>FI</span>
            <span>{t.label}</span>
          </div>
        ))}
      </div>

      <div className="auth-corner-stack bottom-right" aria-hidden="true">
        {CORNER_TILES.map((t, i) => (
          <div className="auth-mini-cover" key={i} style={{ background: t.bg }}>
            <span>FI</span>
            <span>{t.label}</span>
          </div>
        ))}
      </div>

      <div className="auth-card">
        <div className="auth-left">
          <div className="auth-illustration" aria-hidden="true">
            <BookIcon size={58} />
          </div>
          <div className="auth-left-brand">
            <span className="hero-book-dot"><BookIcon size={15} /></span>
            <span>Finance India</span>
          </div>
          <p className="muted" style={{ maxWidth: 260, marginBottom: 0 }}>
            Access quarterly journal issues, research articles &amp; your demo library with
            one account.
          </p>
          <div className="auth-dots" aria-hidden="true">
            <span className="active" />
            <span />
            <span />
          </div>
        </div>

        <form className="auth-right" onSubmit={submit}>
          <div className="brand" style={{ marginBottom: 12 }}>
            <span className="brand-mark" aria-hidden="true">FI</span>
            <strong style={{ color: "var(--brand-green)" }}>
              Finance<span style={{ color: "var(--text)" }}>India</span>
            </strong>
          </div>
          <p className="small muted" style={{ marginBottom: 20 }}>
            Demo sign-in only (no password required). Details stay in this browser&apos;s
            localStorage · ISSN {JOURNAL.issn}.
          </p>

          <label>
            Full name
            <input
              type="text"
              placeholder="e.g. Ananya Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
            />
          </label>
          <label>
            Email address
            <input
              type="email"
              placeholder="name@institution.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </label>

          {error && <p className="field-error" role="alert">{error}</p>}

          <button type="submit" className="btn btn-primary" style={{ width: "100%", marginTop: 8 }}>
            Continue
          </button>

          <div className="auth-or">( OR )</div>

          <button
            type="button"
            className="btn btn-secondary"
            style={{ width: "100%" }}
            onClick={() => {
              setName(DEMO_ACCOUNT.name);
              setEmail(DEMO_ACCOUNT.email);
              setError("");
            }}
          >
            Fill Demo Account ({DEMO_ACCOUNT.name})
          </button>
        </form>
      </div>
    </div>
  );
}
