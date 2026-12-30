---
name: "Raka Pratama"
role: "Principal Distributed Systems Engineer"
template: engineer
featured: true
order: 1
monogram: "RP"
tagline: "Building fault-tolerant payment rails, multi-region storage engines, and calm engineering organizations."
location: "Jakarta, Indonesia"
timezone: "WIB (UTC+7)"
availability: "Available for architecture advisory · Q1 2027"
email: "raka@pratama.dev"
website: "https://pratama.dev"
avatar: "portrait-engineer.jpg"
avatarAlt: "Editorial studio portrait of Raka Pratama wearing a dark charcoal knit crewneck and subtle glasses"
socials:
  - platform: "github"
    label: "GitHub"
    url: "https://github.com/example-raka"
  - platform: "linkedin"
    label: "LinkedIn"
    url: "https://linkedin.com/in/example-raka"
  - platform: "notes"
    label: "Field Notes"
    url: "https://pratama.dev/notes"
stats:
  - label: "Peak throughput"
    value: "68k rps"
    context: "Sustained regional clearing traffic"
  - label: "Settlement SLA"
    value: "99.994%"
    context: "Measured across 36 months"
  - label: "Infrastructure spend"
    value: "-34%"
    context: "Unit cost reduction post-migration"
  - label: "Experience"
    value: "11 yrs"
    context: "Payments, storage & observability"
credentials:
  - label: "Google Cloud Professional Architect"
    issuer: "Google Cloud"
    year: "2024"
  - label: "CNCF Speaker — Multi-Region Consensus"
    issuer: "KubeCon APAC"
    year: "2025"
skills:
  - group: "Languages & Runtimes"
    items: ["Go", "Rust", "TypeScript", "SQL", "WebAssembly"]
  - group: "Data & Distributed"
    items: ["PostgreSQL", "CockroachDB", "Kafka", "FoundationDB", "gRPC"]
  - group: "Platform & Reliability"
    items: ["Kubernetes", "Terraform", "OpenTelemetry", "eBPF", "Chaos Testing"]
  - group: "Leadership"
    items: ["RFC Design Reviews", "Incident Command", "FinOps", "Staff Mentorship"]
experience:
  - role: "Principal Systems Engineer"
    organization: "NusaPay Clearing"
    period: "2023 — Present"
    location: "Jakarta"
    summary: "Technical lead for the core settlement platform serving 19M monthly active merchants across Indonesia and Singapore."
    outcomes:
      - "Led active-active multi-region migration with zero unscheduled downtime."
      - "Established bi-weekly RFC architecture reviews reducing post-launch incidents by 52%."
  - role: "Staff Backend Engineer"
    organization: "HarborCloud Telemetry"
    period: "2020 — 2023"
    location: "Singapore"
    summary: "Architected high-cardinality trace ingestion pipelines and tiered object storage indexing."
    outcomes:
      - "Scaled ingestion from 40 GB/min to 1.1 TB/min on predictable hardware envelopes."
      - "Cut p99 query latency from 4.8s to 410ms via column-aware pruning."
  - role: "Senior Software Engineer"
    organization: "Bintang Commerce"
    period: "2016 — 2020"
    location: "Bandung"
    summary: "Built inventory locking, idempotent checkout workflows, and peak-traffic load shedding."
    outcomes:
      - "Sustained 14× flash-sale demand spikes without overselling stock."
education:
  - degree: "B.Eng. in Informatics Engineering"
    institution: "Institut Teknologi Bandung"
    year: "2015"
    honor: "Cum Laude"
publications:
  - title: "Deterministic Reconciliation in Asynchronous Ledgers"
    venue: "Systems Field Notes"
    year: "2026"
  - title: "Boring Failover Drills That Teams Actually Run"
    venue: "KubeCon APAC Proceedings"
    year: "2025"
testimonials:
  - quote: "Raka replaces speculative complexity with invariants you can reason about at 3 AM."
    author: "Dimas Wibowo"
    role: "VP Engineering, NusaPay Clearing"
works:
  - id: "active-active-ledger"
    title: "Active-Active Regional Clearing Ledger"
    subtitle: "Zero-drift double-entry settlement across three availability regions"
    category: "Distributed Systems"
    year: "2026"
    client: "NusaPay Clearing"
    role: "Principal Architect"
    referenceCode: "RFC-084"
    summary: "Replaced a single-writer PostgreSQL settlement bottleneck with a partitioned, idempotent ledger capable of surviving full regional loss."
    challenge: "Peak merchant payout windows pushed primary lock contention past 850ms p99 while regulatory rules required strict RPO=0 durability across independent regions."
    approach: "Separated ledger append intents from balance materialization using monotonic partition epochs, deterministic retry tokens, and continuous shadow verification."
    outcome: "Lowered p99 commit latency from 850ms to 19ms, sustained 68k rps during Ramadan peaks, and passed annual central-bank resiliency audits with zero findings."
    metrics:
      - label: "p99 Latency"
        value: "19 ms"
      - label: "Peak Load"
        value: "68k rps"
      - label: "RPO Target"
        value: "0 sec"
    tags: ["Go", "CockroachDB", "Kafka", "Invariants"]
    image: "work-engineer.jpg"
    imageAlt: "Architectural view of a modern server corridor lined with brushed aluminum racks"
    featured: true
  - id: "trace-compactor"
    title: "Tiered Trace Compactor & Index"
    subtitle: "Cost-bounded observability engine for high-cardinality spans"
    category: "Storage & Performance"
    year: "2025"
    client: "HarborCloud Telemetry"
    role: "Tech Lead"
    referenceCode: "RFC-061"
    summary: "Designed an immutable Parquet-backed compaction service that turns streaming spans into compact object-store segments."
    challenge: "Hot SSD retention costs grew faster than revenue as customers attached unbounded debug tags to production traces."
    approach: "Introduced dictionary-encoded bloom filters, adaptive compaction windows, and query-time partition skipping written in Rust."
    outcome: "Reduced monthly storage expenditure by 34% while accelerating 30-day diagnostic queries by 11×."
    metrics:
      - label: "Storage Cost"
        value: "-34%"
      - label: "Query Speed"
        value: "11× faster"
      - label: "Ingestion"
        value: "1.1 TB/min"
    tags: ["Rust", "Parquet", "Object Storage", "eBPF"]
    image: "work-engineer.jpg"
    imageAlt: "Symmetric corridor of high-density compute racks"
    featured: true
  - id: "backpressure-gateway"
    title: "Adaptive Load-Shedding Edge Gateway"
    subtitle: "Protecting core checkout paths during 14× promotional traffic"
    category: "Reliability"
    year: "2024"
    client: "Bintang Commerce"
    role: "Lead Engineer"
    referenceCode: "RFC-039"
    summary: "Implemented priority-aware concurrency limits that shed low-value reads automatically before downstream databases saturate."
    challenge: "Static rate limits either throttled legitimate buyers early or let retry storms cascade into total outages."
    approach: "Applied Little's Law queue-delay estimation (CoDel) per route class with graceful client retry hints and synthetic replay tests."
    outcome: "Eliminated cascading retry outages across four consecutive peak shopping events."
    metrics:
      - label: "Checkout Success"
        value: "99.96%"
      - label: "Incident Drop"
        value: "-52%"
    tags: ["Go", "Envoy", "SRE", "Chaos Engineering"]
    featured: false
  - id: "finops-autoscaler"
    title: "Predictive Batch Compute Scheduler"
    subtitle: "Spot-safe bin packing for nightly reconciliation jobs"
    category: "Infrastructure"
    year: "2023"
    client: "NusaPay Clearing"
    role: "Advisor"
    referenceCode: "RFC-027"
    summary: "Coordinated checkpointed reconciliation workers across mixed on-demand and preemptible capacity pools."
    outcome: "Shaved 48% off nightly batch compute bills while completing merchant statements 22 minutes earlier."
    metrics:
      - label: "Batch Savings"
        value: "48%"
      - label: "Window Gain"
        value: "-22 min"
    tags: ["Kubernetes", "Go", "FinOps"]
    featured: false
---

I specialize in systems that have to remain legible under pressure — payment ledgers, distributed queues, and telemetry platforms where the cost of a subtle failure is measured in real customer trust.

Over the past decade I have found that reliability rarely comes from heroic incident response. It comes from **clear boundaries, boring data models, explicit invariants, and teams that rehearse failure calmly** before traffic arrives. When I join an engineering organization, I spend the first weeks listening to on-call transcripts, mapping hidden coupling, and writing short design documents that help teams delete more code than they add.
