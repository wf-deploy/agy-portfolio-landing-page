export type TemplateKey = 'engineer' | 'designer' | 'finance' | 'law' | 'writer';

export interface TemplateMeta {
  key: TemplateKey;
  label: string;
  discipline: string;
  summary: string;
  idealFor: string[];
  layoutStyle: string;
  workViewMode: 'grid' | 'gallery' | 'ledger' | 'docket' | 'index';
  workSectionLabel: string;
  experienceSectionLabel: string;
  skillsSectionLabel: string;
  ctaLabel: string;
  sampleSlug: string;
  accentPreviewLight: string;
  accentPreviewDark: string;
  typographyNote: string;
  starterYaml: string;
}

export const TEMPLATE_REGISTRY: Record<TemplateKey, TemplateMeta> = {
  engineer: {
    key: 'engineer',
    label: 'Engineer',
    discipline: 'Systems & Software',
    summary:
      'Swiss technical monograph with hairline grid rules, monospace indices, shipped system metrics, and an architecture stack matrix.',
    idealFor: ['Software Engineers', 'Platform & SRE', 'ML Researchers', 'Hardware Architects'],
    layoutStyle: 'Asymmetric blueprint hero, metric strip, filterable systems grid, capability matrix',
    workViewMode: 'grid',
    workSectionLabel: 'Selected Systems & Architecture',
    experienceSectionLabel: 'Engineering Track Record',
    skillsSectionLabel: 'Technical Stack',
    ctaLabel: 'Discuss architecture',
    sampleSlug: 'raka-pratama',
    accentPreviewLight: '#0f6b6e',
    accentPreviewDark: '#66cfd3',
    typographyNote: 'Space Grotesk + Inter + JetBrains Mono',
    starterYaml: `---
name: "Your Name"
role: "Staff Software Engineer"
template: engineer
tagline: "Designing resilient distributed systems and low-latency data platforms."
location: "Jakarta, Indonesia"
timezone: "WIB (UTC+7)"
availability: "Open to advisory & principal roles"
email: "hello@example.com"
avatar: "portrait-engineer.jpg"
avatarAlt: "Portrait of Your Name"
stats:
  - label: "Uptime SLA"
    value: "99.99%"
    context: "Payment ledger cluster"
  - label: "Peak throughput"
    value: "42k rps"
    context: "Sustained regional traffic"
skills:
  - group: "Languages"
    items: ["Go", "Rust", "TypeScript", "SQL"]
  - group: "Infrastructure"
    items: ["Kubernetes", "PostgreSQL", "Kafka", "OpenTelemetry"]
works:
  - id: "ledger-core"
    title: "Multi-Region Clearing Ledger"
    category: "Distributed Systems"
    year: "2026"
    role: "Lead Architect"
    referenceCode: "RFC-042"
    summary: "Re-architected a single-region settlement engine into an active-active ledger."
    outcome: "Cut p99 commit latency by 64% while sustaining zero reconciliation drift."
    metrics:
      - label: "p99 Latency"
        value: "18 ms"
      - label: "Cost Delta"
        value: "-31%"
    tags: ["Go", "CockroachDB", "gRPC"]
    image: "work-engineer.jpg"
    imageAlt: "Modern server corridor"
    featured: true
---

Write a concise biography or engineering philosophy here. This Markdown body renders directly in the About section of your portfolio.`,
  },
  designer: {
    key: 'designer',
    label: 'Designer',
    discipline: 'Product, Brand & Editorial',
    summary:
      'Warm alabaster gallery monograph pairing expressive display serif typography with asymmetric full-bleed case study plates.',
    idealFor: ['Product Designers', 'Brand Directors', 'Design Systems Leads', 'Industrial Designers'],
    layoutStyle: 'Poster-scale editorial hero, tactile portrait crop, visual gallery plates, monograph bio',
    workViewMode: 'gallery',
    workSectionLabel: 'Selected Case Studies',
    experienceSectionLabel: 'Studio & Leadership',
    skillsSectionLabel: 'Craft & Capabilities',
    ctaLabel: 'Start a conversation',
    sampleSlug: 'nadia-tan',
    accentPreviewLight: '#9c4228',
    accentPreviewDark: '#e89c80',
    typographyNote: 'Fraunces + Inter',
    starterYaml: `---
name: "Your Name"
role: "Staff Product Designer"
template: designer
tagline: "Shaping calm software interfaces, design systems, and tactile brand worlds."
location: "Singapore"
availability: "Booking Q2 2027 engagements"
email: "studio@example.com"
avatar: "portrait-designer.jpg"
avatarAlt: "Portrait of Your Name"
works:
  - id: "civic-transit-system"
    title: "Modular Transit Design System"
    category: "Design Systems"
    year: "2026"
    client: "Regional Transit Lab"
    summary: "Unified signage, mobile ticketing, and accessibility tokens across 40+ touchpoints."
    outcome: "Reduced design-to-engineering handoff cycle by 45% across six product squads."
    tags: ["Design Systems", "Accessibility", "Typography"]
    image: "work-designer.jpg"
    imageAlt: "Industrial design prototypes on stone"
    featured: true
---

Describe your design point of view, research approach, and how you collaborate with product and engineering teams.`,
  },
  finance: {
    key: 'finance',
    label: 'Finance',
    discipline: 'M&A, Capital & Advisory',
    summary:
      'Restrained institutional briefing with tabular numerals, executive credential strip, and a structured mandate tombstone ledger.',
    idealFor: ['Investment Bankers', 'CFOs & Controllers', 'VC / PE Investors', 'Quantitative Analysts'],
    layoutStyle: 'Executive briefing header, KPI band, responsive mandate ledger, governance record',
    workViewMode: 'ledger',
    workSectionLabel: 'Selected Mandates & Transactions',
    experienceSectionLabel: 'Executive Record',
    skillsSectionLabel: 'Sector & Analytical Focus',
    ctaLabel: 'Request mandate brief',
    sampleSlug: 'daniel-hartono',
    accentPreviewLight: '#1d4d3e',
    accentPreviewDark: '#7bc9ae',
    typographyNote: 'Newsreader + Inter (tabular-nums)',
    starterYaml: `---
name: "Your Name"
role: "Director, Corporate Finance & M&A"
template: finance
tagline: "Advising Southeast Asian founders and institutional boards on capital allocation."
location: "Jakarta & Singapore"
availability: "Advisory & board inquiries"
email: "advisory@example.com"
avatar: "portrait-finance.jpg"
avatarAlt: "Portrait of Your Name"
stats:
  - label: "Advised Volume"
    value: "$1.8B+"
  - label: "Closed Mandates"
    value: "16"
works:
  - id: "logistics-series-d"
    title: "Regional Cold-Chain Acquisition"
    category: "Cross-Border M&A"
    year: "2026"
    client: "Confidential Logistics Group"
    referenceCode: "MND-2026-04"
    summary: "Buy-side financial modeling, diligence coordination, and debt structuring."
    outcome: "Closed 14% below initial ask with committed expansion capital."
    tags: ["Buy-Side", "Debt Advisory", "APAC"]
    image: "work-finance.jpg"
    imageAlt: "Limestone and glass tower"
    featured: true
---

Outline your investment thesis, transaction discipline, and sector expertise.`,
  },
  law: {
    key: 'law',
    label: 'Law',
    discipline: 'Corporate, Tech & Regulatory',
    summary:
      'Contemporary legal chambers pairing authoritative serif typography, bar admissions, and a ruled representative matters docket.',
    idealFor: ['Corporate Counsel', 'Litigators & Arbitrators', 'IP & Privacy Attorneys', 'Policy Advisors'],
    layoutStyle: 'Formal chambers masthead, bar admission band, typographic docket ledger, publications',
    workViewMode: 'docket',
    workSectionLabel: 'Representative Matters',
    experienceSectionLabel: 'Admissions & Practice',
    skillsSectionLabel: 'Practice Areas',
    ctaLabel: 'Confidential inquiry',
    sampleSlug: 'clara-wijaya',
    accentPreviewLight: '#6f2232',
    accentPreviewDark: '#dfa0ad',
    typographyNote: 'Newsreader + Inter',
    starterYaml: `---
name: "Your Name, S.H., LL.M."
role: "Partner, Technology & Corporate Law"
template: law
tagline: "Practical counsel on cross-border transactions, data governance, and commercial risk."
location: "Jakarta, Indonesia"
availability: "Taking select corporate mandates"
email: "counsel@example.com"
avatar: "portrait-lawyer.jpg"
avatarAlt: "Portrait of Your Name"
credentials:
  - label: "Advocate License (PERADI)"
    issuer: "Indonesian Bar Association"
    year: "2017"
works:
  - id: "cross-border-fintech-jv"
    title: "Cross-Border Payments Joint Venture"
    category: "Corporate & M&A"
    year: "2026"
    referenceCode: "MAT-2026-11"
    summary: "Structured regulatory clearance and shareholder governance across two jurisdictions."
    outcome: "Secured central bank licensing within seven months without post-closing conditions."
    tags: ["Fintech", "Joint Venture", "Regulatory"]
    featured: true
---

Present your chambers statement, regulatory philosophy, and client advisory standards.`,
  },
  writer: {
    key: 'writer',
    label: 'Writer & Strategist',
    discipline: 'Editorial, Research & Advisory',
    summary:
      'Calm Scandinavian reading room centered on a 60ch measure, chronological publication index, and speaking notes — adaptable to any discipline.',
    idealFor: ['Writers & Journalists', 'Product Strategists', 'Academics', 'Independent Consultants'],
    layoutStyle: 'Centered literary masthead, single-column manifesto, chronological index, correspondence',
    workViewMode: 'index',
    workSectionLabel: 'Essays, Books & Briefs',
    experienceSectionLabel: 'Editorial & Advisory Roles',
    skillsSectionLabel: 'Themes & Domains',
    ctaLabel: 'Send a note',
    sampleSlug: 'soren-lind',
    accentPreviewLight: '#3b5e47',
    accentPreviewDark: '#9bc9a9',
    typographyNote: 'Newsreader + Inter (60ch measure)',
    starterYaml: `---
name: "Your Name"
role: "Essayist & Strategy Advisor"
template: writer
tagline: "Writing long-form essays and strategy memos on durable software and calm organizations."
location: "Copenhagen, Denmark"
availability: "Open for editorial commissions"
email: "notes@example.com"
avatar: "portrait-writer.jpg"
avatarAlt: "Portrait of Your Name"
works:
  - id: "quiet-infrastructure"
    title: "Notes on Quiet Infrastructure"
    category: "Essay"
    year: "2026"
    summary: "An investigation into why enduring public tools optimize for legibility over novelty."
    outcome: "Read by 68,000+ subscribers and reprinted in two annual technology anthologies."
    tags: ["Essays", "Systems Thinking", "Design"]
    image: "work-writer.jpg"
    imageAlt: "Open notebook on oak desk"
    featured: true
---

Introduce your body of work, recurring inquiries, and editorial voice.`,
  },
};

export const TEMPLATE_LIST: TemplateMeta[] = Object.values(TEMPLATE_REGISTRY);

export function getTemplateMeta(key: TemplateKey): TemplateMeta {
  return TEMPLATE_REGISTRY[key];
}
