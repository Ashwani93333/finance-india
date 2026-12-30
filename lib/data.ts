import { Customer, Order, Product } from "./types";

export const JOURNAL = {
  name: "Finance India",
  subtitle: "The Quarterly Journal of Finance of Indian Institute of Finance",
  issn: "0970-3772",
  since: 1987,
  issueMonths: ["March", "June", "September", "December"],
  address: "45A, Knowledge Park III, Greater Noida",
  email: "subscribe@financeindia.org",
  latestIssue: {
    volume: "40",
    number: "3",
    month: "September",
    year: 2026,
    label: "Vol. 40 No. 3, September 2026",
  },
  annualRates: {
    India: { Institution: 6000, Individual: 5000 },
    Abroad: { Institution: 600, Individual: 500 },
  },
  backVolumeSetsIndia: [
    { years: "1987–2012", price: 1800 },
    { years: "2013–2018", price: 2400 },
    { years: "2019–2020", price: 3000 },
    { years: "2021–2023", price: 4000 },
    { years: "2024–2025", price: 5000 },
    { years: "2026–2027", price: 6000 },
  ],
} as const;

const make = (p: Partial<Product> & Pick<Product, "id" | "type" | "title" | "price">): Product => ({
  authors: "Indian Institute of Finance",
  year: 2026,
  volume: "40",
  currency: "INR",
  samplePrice: false,
  published: true,
  description: "",
  contents: [],
  ...p,
});

export const seedProducts: Product[] = [
  // Annual subscriptions: confirmed publisher rates
  make({
    id: "sub-india-institution",
    type: "Subscription",
    title: "Annual subscription 2026 — Institution (India)",
    authors: "Institutional rate · Four issues",
    region: "India",
    audience: "Institution",
    volume: "Vol. 40 (2026)",
    price: 6000,
    description:
      "Four quarterly issues of Finance India delivered in India for libraries, universities, research centres and corporate institutions. Includes March, June, September and December issues.",
    contents: [
      "Four printed quarterly issues",
      "March, June, September and December 2026",
      "ISSN 0970-3772 · Published by Indian Institute of Finance",
    ],
  }),
  make({
    id: "sub-india-individual",
    type: "Subscription",
    title: "Annual subscription 2026 — Individual (India)",
    authors: "Individual rate · Four issues",
    region: "India",
    audience: "Individual",
    volume: "Vol. 40 (2026)",
    price: 5000,
    description:
      "Four quarterly issues of Finance India delivered in India for individual readers, scholars and practitioners.",
    contents: [
      "Four printed quarterly issues",
      "March, June, September and December 2026",
      "ISSN 0970-3772 · Published by Indian Institute of Finance",
    ],
  }),
  make({
    id: "sub-abroad-institution",
    type: "Subscription",
    title: "Annual subscription 2026 — Institution (Abroad)",
    authors: "Institutional rate · Four issues",
    region: "Abroad",
    audience: "Institution",
    volume: "Vol. 40 (2026)",
    price: 600,
    currency: "USDEUR",
    description:
      "Four quarterly issues of Finance India for institutional subscribers outside India, supplied at the US$/EUR overseas rate.",
    contents: [
      "Four quarterly issues dispatched abroad",
      "March, June, September and December 2026",
      "Billed in US$/EUR at the overseas institutional rate",
    ],
  }),
  make({
    id: "sub-abroad-individual",
    type: "Subscription",
    title: "Annual subscription 2026 — Individual (Abroad)",
    authors: "Individual rate · Four issues",
    region: "Abroad",
    audience: "Individual",
    volume: "Vol. 40 (2026)",
    price: 500,
    currency: "USDEUR",
    description:
      "Four quarterly issues of Finance India for individual subscribers outside India, supplied at the US$/EUR overseas rate.",
    contents: [
      "Four quarterly issues dispatched abroad",
      "March, June, September and December 2026",
      "Billed in US$/EUR at the overseas individual rate",
    ],
  }),

  // Latest listed issue and other 2026 issues (sample single-issue price)
  make({
    id: "v40n3",
    type: "Journal issue",
    title: "Finance India Vol. 40 No. 3, September 2026",
    authors: "Indian Institute of Finance · Peer-reviewed quarterly",
    year: 2026,
    volume: "40",
    issue: "3",
    price: 1500,
    samplePrice: true,
    description:
      "The latest listed issue of Finance India, containing peer-reviewed research articles, dissertation abstracts and book reviews. The single-issue price shown is a sample pending publisher confirmation.",
    contents: [
      "Hedging Efficiency of Gold Commodity in Indian and United States of America Markets — R. Rajesh and A. Satya Nandini",
      "Institutional Finance for Non-Incubated Start-Ups in Kerala: An Empirical Analysis — M.K. Shameera and D. Vennila",
      "Dissertation Abstracts in Finance",
      "Book Reviews and Notes",
    ],
  }),
  make({
    id: "v40n2",
    type: "Journal issue",
    title: "Finance India Vol. 40 No. 2, June 2026",
    authors: "Indian Institute of Finance · Peer-reviewed quarterly",
    year: 2026,
    volume: "40",
    issue: "2",
    price: 1500,
    samplePrice: true,
    description:
      "Second quarterly issue of Volume 40, covering banking, capital markets, corporate finance and public policy. Single-issue price shown is a sample.",
    contents: [
      "Research articles in banking and financial markets",
      "Dissertation Abstracts in Finance",
      "Book Reviews and Notes",
    ],
  }),
  make({
    id: "v40n1",
    type: "Journal issue",
    title: "Finance India Vol. 40 No. 1, March 2026",
    authors: "Indian Institute of Finance · Peer-reviewed quarterly",
    year: 2026,
    volume: "40",
    issue: "1",
    price: 1500,
    samplePrice: true,
    description:
      "First quarterly issue of Volume 40, opening the 2026 subscription year. Single-issue price shown is a sample.",
    contents: [
      "Research articles in finance and accounting",
      "Dissertation Abstracts in Finance",
      "Book Reviews and Notes",
    ],
  }),

  // Sample articles with supplied titles and authors
  make({
    id: "art-gold-hedging",
    type: "Article",
    title:
      "Hedging Efficiency of Gold Commodity in Indian and United States of America Markets",
    authors: "R. Rajesh and A. Satya Nandini",
    year: 2026,
    volume: "40",
    issue: "3",
    price: 300,
    samplePrice: true,
    description:
      "From Finance India Vol. 40 No. 3, September 2026. This sample listing examines hedging efficiency in gold commodity markets in India and the United States. The article price shown is a sample pending publisher confirmation.",
    contents: [
      "Published in Vol. 40 No. 3, September 2026",
      "Sample abstract and introductory pages available in the Reader",
      "Sample price: ₹300",
    ],
  }),
  make({
    id: "art-kerala-startups",
    type: "Article",
    title:
      "Institutional Finance for Non-Incubated Start-Ups in Kerala: An Empirical Analysis",
    authors: "M.K. Shameera and D. Vennila",
    year: 2026,
    volume: "40",
    issue: "3",
    price: 300,
    samplePrice: true,
    description:
      "From Finance India Vol. 40 No. 3, September 2026. This sample listing studies institutional finance for non-incubated start-ups in Kerala. The article price shown is a sample pending publisher confirmation.",
    contents: [
      "Published in Vol. 40 No. 3, September 2026",
      "Sample abstract and introductory pages available in the Reader",
      "Sample price: ₹300",
    ],
  }),

  // Back volume sets (India rates confirmed)
  ...JOURNAL.backVolumeSetsIndia.map((set, i) => {
    const [from, to] = set.years.split("–").map(Number);
    return make({
      id: `bv-${from}-${to}`,
      type: "Back volume",
      title: `Finance India back volumes ${set.years} (complete set)`,
      authors: `Complete annual sets · ${to - from + 1} years`,
      year: from,
      volume: set.years,
      price: set.price,
      description: `Complete set of Finance India volumes published from ${set.years} for libraries and archivists in India. Rate supplied for the India back-volume set ${set.years}.`,
      contents: [
        `All quarterly issues from ${set.years}`,
        "March, June, September and December issues in each year",
        "Subject to availability · India rate",
      ],
      published: i >= 0,
    });
  }),

  // Demonstration book listings (placeholder catalogue titles)
  make({
    id: "book-readings",
    type: "Book",
    title: "Readings in Indian Financial Markets",
    authors: "Finance India Editorial Board · Demonstration listing",
    year: 2026,
    volume: "Book",
    price: 950,
    samplePrice: true,
    description:
      "A demonstration book listing showing how edited volumes can appear in the Finance India store. Placeholder entry pending the publisher's confirmed book catalogue and cover artwork.",
    contents: [
      "Placeholder demonstration title",
      "Sample chapters and editorial preface",
      "Sample price: ₹950",
    ],
  }),
  make({
    id: "book-corporate",
    type: "Book",
    title: "Corporate Finance: Cases from India",
    authors: "Finance India Editorial Board · Demonstration listing",
    year: 2025,
    volume: "Book",
    price: 1200,
    samplePrice: true,
    description:
      "A demonstration book listing for a case-oriented corporate finance title. Placeholder entry pending the publisher's confirmed book catalogue and cover artwork.",
    contents: [
      "Placeholder demonstration title",
      "Sample case notes and teaching guide",
      "Sample price: ₹1,200",
    ],
  }),
];

export const seedOrders: Order[] = [
  {
    id: "FI-2026-1041",
    date: "2026-09-14",
    customer: "Ananya Rao",
    email: "demo.reader@example.org",
    status: "Paid (demo)",
    totalInr: 6000,
    address: {
      name: "Ananya Rao",
      line1: "12 University Road",
      city: "Bengaluru",
      state: "Karnataka",
      pin: "560001",
      country: "India",
    },
    lines: [
      {
        productId: "sub-india-institution",
        title: "Annual subscription 2026 — Institution (India)",
        format: "Print",
        qty: 1,
        price: 6000,
        currency: "INR",
      },
    ],
  },
  {
    id: "FI-2026-1038",
    date: "2026-08-02",
    customer: "Ananya Rao",
    email: "demo.reader@example.org",
    status: "Paid (demo)",
    totalInr: 300,
    lines: [
      {
        productId: "art-gold-hedging",
        title:
          "Hedging Efficiency of Gold Commodity in Indian and United States of America Markets",
        format: "Digital PDF",
        qty: 1,
        price: 300,
        currency: "INR",
      },
    ],
  },
  {
    id: "FI-2026-1033",
    date: "2026-06-21",
    customer: "R. K. Menon",
    email: "librarian@example.org",
    status: "Paid (demo)",
    totalInr: 2400,
    address: {
      name: "R. K. Menon",
      line1: "Campus Library, Knowledge Park",
      city: "Greater Noida",
      state: "Uttar Pradesh",
      pin: "201310",
      country: "India",
    },
    lines: [
      {
        productId: "bv-2013-2018",
        title: "Finance India back volumes 2013–2018 (complete set)",
        format: "Print",
        qty: 1,
        price: 2400,
        currency: "INR",
      },
    ],
  },
];

export const seedCustomers: Customer[] = [
  {
    id: "cust-1",
    name: "Ananya Rao",
    email: "demo.reader@example.org",
    region: "India",
    joined: "2026-01-18",
    orders: 2,
    subscriptionExpiry: "2026-12-31",
  },
  {
    id: "cust-2",
    name: "R. K. Menon",
    email: "librarian@example.org",
    region: "India",
    joined: "2025-11-04",
    orders: 1,
  },
  {
    id: "cust-3",
    name: "Meera Nair",
    email: "meera.nair@example.org",
    region: "Abroad",
    joined: "2026-03-09",
    orders: 0,
    subscriptionExpiry: "2026-12-31",
  },
];

export const DEMO_ACCOUNT = {
  name: "Ananya Rao",
  email: "demo.reader@example.org",
  subscriptionExpiry: "2026-12-31",
};
