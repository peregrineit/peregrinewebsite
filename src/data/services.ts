// Service pages (/services and /services/[slug]) are generated from this file.
// The FAQ arrays feed both the visible FAQ and the FAQPage JSON-LD, so they always match.
//
// Owner confirmed the six services, including Odoo ERP (2026-09-29). Odoo is a
// capability page with no project claims until an Odoo case study exists.
// Engagement model confirmed by the owner (2026-09-30): see `engagementModel`.
// TODO(owner): prices. No prices are published and no Offer schema is emitted until the
//   owner supplies real Peregrine prices.

import { technologyBuyerGuides, technologyServices } from './technology-services';

export interface Service {
  slug: string;
  /** 'technology' pages are listed separately from the core services (hub, footer, about). */
  group?: 'technology';
  /** Short name for nav, cards and breadcrumbs. */
  name: string;
  /** schema.org serviceType */
  serviceType: string;
  /** <title> (the layout appends "| Peregrine IT Solutions"). */
  title: string;
  metaDescription: string;
  h1: string;
  /** One line on what Peregrine delivers (hub card). */
  offer: string;
  /** Answer-first intro: what it is, who it's for, what Peregrine delivers. */
  intro: string[];
  /** `proof`: slugs of the case studies that show this capability; rendered as links on the
   *  card. Set only where the card's body or the page's case-study notes already say so. */
  whatWeBuild: { title: string; body: string; proof?: string[] }[];
  process: { title: string; body: string }[];
  stack: string[];
  /** Case studies cited on the page, with what each one shows for this service. */
  caseStudies: { slug: string; note: string }[];
  /** Guides (src/data/guides.ts) linked from the page, most relevant first. */
  guides: string[];
  /** Date the page content last changed (YYYY-MM-DD); shown as "Last updated". */
  updated: string;
  faq: { question: string; answer: string }[];
  /** Optional extra sections. Rendered after "What we build" (`placement: 'build'`) or
   *  after "How does a project start" (`placement: 'start'`). Text may contain
   *  [label](href) links; external hrefs must be primary sources logged in
   *  docs/content/sources/services-<slug>.md. */
  sections?: ServiceSection[];
  icon: string;
  /** 40-60-word direct answers that open each question-led section. Facts only from
   *  the existing site. In `cost`, [[guide]] becomes a link to the first guide. */
  answers: { includes: string; timeline: string; cost: string; work: string };
  /** "At a glance" table rows. `timeline` only where the site already states one. */
  glance: { delivered: string; timeline?: string };

  // Optional sections. Rendered only when present, so pages without them are unchanged.
  /** Buttons under the hero intro. Both reuse the site's popup forms (data-open-contact /
   *  data-open-quick-project); `note` is a short line shown under them. */
  heroCta?: {
    primary: string;
    secondary: string;
    /** If set, the secondary button is a plain link (e.g. an on-page anchor such as
     *  '#process') instead of opening the quick project popup. */
    secondaryHref?: string;
    /** May contain [label](href) links (see ServiceSections RichText). */
    note: string;
  };
  /** "Does this sound familiar?": the buyer's situation, as a checklist. */
  symptoms?: { heading: string; intro: string; items: string[] };
  /** A situation / approach / reasoning table, e.g. "Fix or rebuild?". */
  /** The first column is the row header; any number of further columns. Cells may contain
   *  [label](href) links. `label` and `id` default to "Fix or rebuild" / "fix-or-rebuild". */
  decision?: { heading: string; intro: string; columns: string[]; rows: string[][]; note: string; label?: string; id?: string };
  /** Published third-party requirements the page relies on, each linked to its source.
   *  Log every item in docs/content/sources/services-<slug>.md. */
  references?: { heading: string; intro: string; items: { text: string; source: string; href: string }[] };
  /** Overrides the closing ConsultationCta heading and text. */
  cta?: { heading: string; text: string };
  /** Replaces the answer of the shared `ipFaq` on this page only (visible FAQ and FAQPage
   *  JSON-LD). Pages without it keep the shared answer. */
  ipAnswer?: string;
}

/** Buyer guidance shown on a service or industry page. Vendor-neutral: it describes the
 *  buyer's situation and the inputs that change effort, never Peregrine's past work. */
export interface BuyerGuide {
  /** "A good fit when": situations the service suits. */
  fit: string[];
  /** "Probably not the right fit when", with an optional link to the cheaper or better route. */
  notFit: { text: string; link?: { href: string; label: string } }[];
  /** Inputs that change the effort. No prices and no durations. */
  scope: { factor: string; effect: string }[];
  /** One paragraph of guidance on a sensible first phase. */
  firstPhase: string;
  /** What to have ready for the scoping call. */
  bring: string[];
}

/** An extra content section on a service page (see `Service.sections`). */
export interface ServiceSection {
  id: string;
  placement: 'build' | 'start';
  /** Small label above the heading. */
  label: string;
  heading: string;
  paragraphs?: string[];
  list?: string[];
  /** Term and description pairs. */
  items?: { title: string; body: string }[];
  /** A small reference table after the list or items; cells may contain [label](href) links. */
  table?: { columns: string[]; rows: string[][] };
  /** Paragraphs after the list, items or table. */
  after?: string[];
  /** Small print, such as the date sources were read. */
  note?: string;
}

/** Shared by every service page. Facts only from the existing site (discovery call,
 *  discovery sprint, 2-week sprints with weekly demos, scoped estimates). The only
 *  reply-time promise on the site is "within 1 business day". */
export const engagement = {
  heading: 'How an Engagement Works',
  paragraphs: [
    'Every project starts with a 30-minute technical discovery call with an engineer, not a salesperson. We use it to understand the system you have, the outcome you need and whether we are the right team for it.',
    'Larger builds begin with a discovery sprint: we map requirements, design the architecture and hand you a written technical plan before development starts. Development then runs in two-week sprints with weekly demos, so you see working software early and can change priorities at each checkpoint.',
    'Smaller, well-defined tasks such as a single integration, a performance fix or an automation can be requested through the quick project form, and we reply within 1 business day and follow with a scoped estimate.',
  ],
  pricingNote: 'Pricing is scoped per project after the discovery call.',
};

/** Engagement model, confirmed by the owner (2026-09-30). Used in the "At a glance"
 *  tables, the cost answers and the homepage FAQ. */
export const engagementModel =
  'Fixed-scope projects, monthly retainers, or a combination, agreed after the discovery call';

/** IP ownership, confirmed by the owner (2026-09-30). Appended to every service page's
 *  FAQ (visible and FAQPage JSON-LD). */
export const ipFaq = {
  question: 'Who owns the IP rights to what Peregrine builds?',
  answer:
    'You do. Once the work is paid for, the client owns the intellectual property (IP) rights to what Peregrine builds for the project, whether it is delivered as a fixed-scope project, a monthly retainer or a combination of the two.',
};

/** Direct answer for "How does a <service> project start?"; the same facts as `engagement`. */
export const startAnswer = (name: string) =>
  `A Peregrine ${name} project starts with a 30-minute technical discovery call with an engineer, not a salesperson. Larger builds then begin with a discovery sprint that maps requirements, designs the architecture and produces a written technical plan. Smaller, well-defined tasks can use the quick project form for a scoped estimate.`;

// Third-party documentation cited in the saas-development white-label section (read
// 2026-10-19; quotes in docs/content/sources/services-saas-development.md).
const SAAS = {
  awsIsolation: 'https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/tenant-isolation.html',
  awsModels: 'https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/silo-pool-and-bridge-models.html',
  postgresRls: 'https://www.postgresql.org/docs/current/ddl-rowsecurity.html',
  vercelPlatforms: 'https://vercel.com/docs/platforms',
  vercelConcepts: 'https://vercel.com/docs/platforms/multi-tenant-platforms/concepts',
  stripeBilling: 'https://docs.stripe.com/billing/subscriptions/overview',
  stripeConnect: 'https://docs.stripe.com/connect',
};

// Sources for the php-upgrade-migration page (read 2026-10-27; pointer in
// docs/content/sources/services-php-upgrade-migration.md).
const PHP = {
  supported: 'https://www.php.net/supported-versions.php',
  archive: 'https://www.php.net/archive/2026.php',
};
const CISA = 'https://www.cisa.gov/news-events/alerts/2026/10/21/critical-vulnerabilities-php-require-immediate-patching';
const NCSC = 'https://www.ncsc.gov.uk/news/critical-security-issue-affecting-php';
const LARAVEL_RELEASES = 'https://laravel.com/docs/releases';
const WP_REQUIREMENTS = 'https://wordpress.org/about/requirements/';

const coreServiceList: Service[] = [
  {
    slug: 'saas-development',
    name: 'SaaS Development',
    serviceType: 'SaaS application development',
    title: 'SaaS Development for Real Estate & Proptech',
    metaDescription:
      'Multi-tenant SaaS development for real estate, proptech and B2B companies: architecture, billing, integrations and scaling, backed by published case studies.',
    h1: 'SaaS Development for Real Estate, Proptech and B2B Products',
    offer: 'Multi-tenant SaaS platforms, from MVP architecture to scaling an existing product.',
    intro: [
      'SaaS development is the design and build of a subscription software product that many customers use from one shared platform, each with their own data, users and settings.',
      'We work with real estate and proptech companies and with B2B software teams in the US and Canada who need a production-grade platform: either a new product built on an architecture that will scale, or an existing MVP that is starting to break under real customers.',
      'Peregrine delivers the whole platform: multi-tenant data model, authentication and roles, billing, the integrations your customers expect, and the infrastructure to run it.',
    ],
    whatWeBuild: [
      {
        title: 'Multi-tenant architecture',
        body: 'Tenant isolation designed in from the start: per-customer data scoping, configuration and roles, so one customer\'s settings or data can never leak into another\'s. When we rebuilt a real estate SaaS platform, shared flat collections were one of the reasons it could not grow past a handful of agents.',
        proof: ['scaling-real-estate-saas-platform'],
      },
      {
        title: 'White-label and self-service products',
        body: 'Platforms where each customer gets their own branded experience, such as agent websites, career pages or tenant apps, all running from one codebase and one backend that you maintain once.',
        proof: ['scaling-real-estate-saas-platform', 'recruitment-ats-platform'],
      },
      {
        title: 'Billing and subscriptions',
        body: 'Stripe-based subscriptions, one-time purchases and usage billing, with webhook handling that keeps access, invoices and renewals in sync and retries failed payments instead of letting them fail silently.',
      },
      {
        title: 'Search and data-heavy features',
        body: 'Fast search over large datasets using Elasticsearch and Redis in front of the primary database, for listings, candidates, documents or inventory where users expect instant filtering and suggestions.',
      },
      {
        title: 'Admin, reporting and customer portals',
        body: 'The internal side of a SaaS business: admin consoles, usage and revenue dashboards, audit logs, and customer-facing portals with role-based access.',
      },
    ],
    process: [
      { title: 'Discovery and architecture', body: 'We audit the existing product or requirements, identify the scaling risks, and design the data model, tenancy strategy and infrastructure before writing features.' },
      { title: 'Core platform', body: 'Authentication, roles, tenancy, billing and the first product workflows, delivered in two-week sprints with a demo every week.' },
      { title: 'Integrations and hardening', body: 'Third-party integrations, background jobs with retry logic, load testing against realistic traffic, and monitoring.' },
      { title: 'Launch and migration', body: 'Phased rollout, usually a pilot group of customers first, with data migration from the old system and runbooks for your team.' },
    ],
    stack: ['Next.js', 'React', 'React Native', 'Node.js', 'PostgreSQL', 'MongoDB', 'Redis', 'Elasticsearch', 'Stripe', 'AWS'],
    caseStudies: [
      { slug: 'scaling-real-estate-saas-platform', note: 'Rebuilt a white-label agent website platform on a three-layer data architecture (MongoDB, Elasticsearch, Redis) with proper multi-tenant isolation; the case study reports growth from 5 to 200+ agents.' },
      { slug: 'self-storage-management-platform', note: 'A multi-tenant SaaS for self-storage operators combining reservations, Stripe billing and smart-lock access control behind one event-driven backend.' },
      { slug: 'recruitment-ats-platform', note: 'A multi-tenant applicant tracking system with per-company pipelines, branded career pages, resume parsing and Elasticsearch candidate search.' },
    ],
    guides: ['cost-to-build-a-real-estate-platform', 'real-estate-platform-tech-stack', 'custom-saas-vs-off-the-shelf-crm-for-brokerages', 'multi-tenant-real-estate-saas', 'real-estate-crm-architecture', 'legacy-real-estate-platform-data-migration', 'background-jobs-redis-bullmq', 'webhook-event-driven-integrations', 'self-storage-software-build-vs-buy'],
    answers: {
      includes:
        'Peregrine\'s SaaS development covers the whole platform: a multi-tenant data model, authentication and roles, Stripe billing, search over large datasets, admin and reporting tools, the integrations your customers expect, and the cloud infrastructure it runs on. We build new products and also take over existing MVPs that are starting to break under real customers.',
      timeline:
        'A typical SaaS MVP from Peregrine ships in 4 to 6 weeks, covering core features, authentication, billing, multi-tenancy and deployment. Complex SaaS platforms with advanced integrations take 8 to 12 weeks. The discovery sprint sets the actual schedule, and development runs in two-week sprints with a demo every week.',
      cost:
        'Peregrine works on SaaS development as fixed-scope projects, monthly retainers, or a combination, agreed after the discovery call. Cost depends on features, integrations, data volume and whether an existing product is being rebuilt, and we do not publish a price list. For sourced market figures, read our guide [[guide]].',
      work:
        'Three published case studies show Peregrine\'s SaaS development work: a real estate SaaS platform rebuilt with proper multi-tenant isolation that grew from 5 to 200+ agents, a multi-tenant self-storage platform with Stripe billing and smart-lock access, and a multi-tenant applicant tracking system with branded career pages and resume parsing.',
    },
    glance: {
      delivered: 'Multi-tenant platform: data model, authentication and roles, billing, search, admin and reporting, integrations and cloud infrastructure',
      // Owner-confirmed (2026-09-30).
      timeline: 'Typical MVP 4 to 6 weeks; complex platforms 8 to 12 weeks',
    },
    updated: '2026-10-20',
    faq: [
      {
        question: 'What does multi-tenant mean for a SaaS product?',
        answer: 'Multi-tenant means all of your customers run on one shared application and infrastructure, while each customer\'s data, users and settings stay isolated from the others. It keeps hosting and maintenance costs manageable because you deploy one platform, but the isolation has to be designed into the data model and the API from the beginning.',
      },
      {
        question: 'Can you take over and scale an existing SaaS MVP instead of starting over?',
        answer: 'Yes. We start with a code and architecture audit to find what is actually limiting growth, which is often the data model, search or background jobs rather than hosting. Then we rebuild the parts that need it while the product stays live. Our real estate SaaS case study is an example of this approach.',
      },
      {
        question: 'How do you handle subscription billing?',
        answer: 'We usually build on Stripe for subscriptions, one-time purchases and invoicing. The important part is the webhook handling: payment events update access, invoices and renewals automatically, and failed payments are retried and surfaced instead of being missed.',
      },
      {
        question: 'Can each of our customers have their own branding?',
        answer: 'Yes. White-label platforms serve every customer from one codebase and one backend, while each customer gets its own theme, domain and content. Our real estate SaaS case study runs branded agent websites this way, and our ATS case study gives each company its own career pages.',
      },
      {
        question: 'Should each customer of a white-label SaaS get its own database?',
        answer: 'Not necessarily. A shared database with tenant-scoped rows, enforced by the application and by database policies such as PostgreSQL row security, is the cheapest to run. A schema or a database per customer gives stronger separation and per-customer backups but multiplies migrations and operating work. Compliance needs, data volume and customer contracts decide which fits.',
      },
      {
        question: 'Do you only build real estate software?',
        answer: 'No. Real estate and proptech are a large share of our work, but our case studies also cover HR and payroll, recruitment, logistics, healthcare, education and e-commerce platforms. The multi-tenant patterns are the same across industries.',
      },
    ],
    sections: [
      {
        id: 'white-label',
        placement: 'build',
        label: 'White-label platforms',
        heading: 'Building a White-Label SaaS Platform You Own',
        paragraphs: [
          'Some companies want to own a platform that their customers present as their own: a brokerage giving each agent a branded website, or a software company letting each client run the product under its own name and domain. That is a multi-tenant SaaS with branding, domains, roles and billing designed per tenant. It is not a reseller program: you own the platform, and once the work is paid for, its code.',
          'It is also different from [agency subcontracting](/services/white-label-development), where a development team builds one client project that an agency delivers under its own name. Here the platform itself is the product, and every tenant runs on it.',
          `No single architecture fits every product. AWS\'s SaaS guidance says the [strategies and approaches to achieving this isolation are not universal](${SAAS.awsIsolation}): the domain, compliance needs and deployment model all change the answer. These are the decisions we work through with you in discovery.`,
        ],
        items: [
          {
            title: 'Tenant isolation options',
            body: `Tenants can get dedicated resources, share them, or a mix of both, which AWS calls the [silo, pool and bridge models](${SAAS.awsModels}). In a shared PostgreSQL database, [row security policies](${SAAS.postgresRls}) restrict which rows each query can see, and once row security is enabled on a table with no policy, no rows are visible. Superusers always bypass row security and table owners normally do too, so the application should connect as a separate role. A schema or a database per tenant gives stronger separation at the cost of running migrations once per tenant. Our [multi-tenant SaaS guide](/blog/multi-tenant-real-estate-saas) compares the three models in detail.`,
          },
          {
            title: 'Per-tenant branding',
            body: `Each tenant\'s logo, colors, typography, email sender and content are stored as data and applied at runtime, not kept in a fork of the code. Vercel\'s documentation describes the same model: [each tenant has its own data, configuration, and branding, but all tenants share the same codebase and deployment](${SAAS.vercelConcepts}). Our [real estate SaaS case study](/case-studies/scaling-real-estate-saas-platform) deployed white-label agent themes this way.`,
          },
          {
            title: 'Custom domains and certificates',
            body: `Tenants usually start on a subdomain and later bring their own domain. The application resolves the tenant from the request\'s host name, and the hosting platform issues certificates. On Vercel, for example, [one wildcard certificate covers every first-level subdomain](${SAAS.vercelConcepts}), and for custom domains [Vercel issues and renews certificates after domain verification](${SAAS.vercelPlatforms}). Vercel also advises stripping inbound tenant headers so [clients can\'t supply tenant context themselves](${SAAS.vercelConcepts}). Our [ATS case study](/case-studies/recruitment-ats-platform) built branded career pages with custom domains.`,
          },
          {
            title: 'Role-based access',
            body: 'Two layers of roles: platform staff who operate every tenant, and roles inside each tenant, such as owner, admin and member, that tenant admins assign themselves. Every permission check includes the tenant, so a valid user of one tenant cannot act in another. In our [self-storage case study](/case-studies/self-storage-management-platform), facility managers, corporate admins and tenants each see only their data.',
          },
          {
            title: 'Tenant-level configuration',
            body: 'Plans and the features they unlock, usage limits, enabled integrations and their credentials (stored encrypted), and settings such as time zone, currency and notification rules, all held per tenant so a change for one customer never needs a deployment for all.',
          },
          {
            title: 'Billing architecture',
            body: `The design depends on who gets paid. If you charge your tenants a subscription, a billing system such as Stripe Billing handles it: [Stripe automatically generates invoices, attempts payment collection and manages the subscription status](${SAAS.stripeBilling}). If your tenants also take payments from their own customers through your platform, that is a platform payments problem, which Stripe Connect addresses: [provide platform services to businesses that collect payments from their own customers](${SAAS.stripeConnect}). Some platforms need both.`,
          },
          {
            title: 'Central administration',
            body: 'An operator console for your own team: create and suspend tenants, see usage and billing state per tenant, change plans, and support a tenant\'s users with every action recorded in an audit log. Tenant export and deletion belong here too, because customers who leave will ask for their data.',
          },
          {
            title: 'Deployment considerations',
            body: `One codebase and one deployment for all tenants suits products where [content and branding differ, but functionality is the same](${SAAS.vercelPlatforms}); a deployment per tenant suits tenants that need custom code or isolated infrastructure, with more complexity to run. Shared infrastructure also needs per-tenant limits on heavy jobs, so one busy tenant cannot slow the rest, and some products need separate regional environments, as in our real estate SaaS case study, which split environment configurations for USA, Canada and staging.`,
          },
        ],
        after: [
          'If your product began as an AI-built prototype, [AI app to production](/services/ai-app-to-production) covers the review and hardening that usually comes before multi-tenant work.',
          'Our published work on white-label and multi-tenant platforms: the [real estate SaaS platform](/case-studies/scaling-real-estate-saas-platform) of branded agent websites, the [recruitment ATS](/case-studies/recruitment-ats-platform) with branded career pages and per-company isolation, and the [self-storage platform](/case-studies/self-storage-management-platform) with per-operator schema isolation and Stripe billing. For the engineering detail, read [Building a Multi-Tenant Real Estate SaaS Platform](/blog/multi-tenant-real-estate-saas).',
        ],
        note: 'Third-party documentation read on October 19, 2026.',
      },
    ],
    icon: 'ri-cloud-line',
  },
  {
    slug: 'api-integration',
    name: 'API Integration',
    serviceType: 'API integration and development',
    title: 'API & Webhook Integration for CRMs & ERPs',
    metaDescription:
      'Connect CRMs, ERPs, payroll, e-signature and carrier systems with APIs and webhooks that keep data in sync and automate workflows across your business.',
    h1: 'API Integration Services That Connect Your Systems',
    offer: 'Reliable integrations between your product, your vendors and your internal systems.',
    intro: [
      'API integration connects separate software systems so data moves between them automatically instead of being re-typed, exported to spreadsheets or synced overnight.',
      'It is for companies whose operations depend on several vendors and tools, such as CRMs, ERPs, payroll, payments, e-signature or shipping carriers, and whose teams are losing time reconciling them by hand.',
      'Peregrine designs and builds the integration layer: adapters for each external API, a normalized internal data model, webhooks and polling with retry logic, and monitoring so failures are visible before your customers notice them.',
    ],
    whatWeBuild: [
      {
        title: 'Integration layers across many vendors',
        body: 'An abstraction layer that hides each vendor\'s authentication, rate limits and payload format behind one internal schema, so adding the next vendor is an adapter and a config file rather than a change to your core application.',
        proof: ['supply-chain-visibility-platform'],
      },
      {
        title: 'Webhooks, polling and retry queues',
        body: 'Event ingestion that works whichever way the vendor supports it, with deduplication, exponential backoff and dead-letter handling so a vendor outage delays data instead of losing it.',
        proof: ['supply-chain-visibility-platform'],
      },
      {
        title: 'Finance, payroll and HR integrations',
        body: 'Syncing deductions, ledger entries and employee data with providers such as ADP and QuickBooks, with reconciliation reports so mismatches are caught before a pay run.',
        proof: ['hr-payroll-saas-platform'],
      },
      {
        title: 'E-signature and document workflows',
        body: 'DocuSign envelope creation, signing order and webhook callbacks wired into your own records, with a complete audit trail of who signed what and when.',
        proof: ['legal-document-automation-platform'],
      },
      {
        title: 'Public and partner APIs',
        body: 'REST or GraphQL APIs for your own product, with authentication, rate limiting, versioning and documentation that partners can build against.',
      },
    ],
    process: [
      { title: 'Map the systems', body: 'We document every API involved: authentication, endpoints, rate limits, webhook support and data formats, and agree on the canonical data model.' },
      { title: 'Build adapters', body: 'One adapter per external system, each with its own retry and rate-limit handling, tested against the vendor\'s sandbox where one exists.' },
      { title: 'Reconcile and monitor', body: 'Reconciliation jobs and alerts that compare what each system believes, so silent drift becomes a visible exception.' },
      { title: 'Roll out gradually', body: 'Pilot with a subset of accounts or records, compare results with the old process, then switch over.' },
    ],
    stack: ['Node.js', 'REST', 'GraphQL', 'Webhooks', 'PostgreSQL', 'TimescaleDB', 'Redis', 'DocuSign API', 'ADP API', 'QuickBooks API', 'Stripe', 'n8n'],
    caseStudies: [
      { slug: 'supply-chain-visibility-platform', note: 'A carrier abstraction layer normalizing 12 carrier APIs, with webhook and polling ingestion, per-carrier rate limiting and a retry queue with exponential backoff.' },
      { slug: 'hr-payroll-saas-platform', note: 'Payroll integrations with ADP and QuickBooks for deductions and ledger export, plus DocuSign for I-9 and W-4 forms, with reconciliation webhooks.' },
      { slug: 'legal-document-automation-platform', note: 'DocuSign integration for multi-party signing with webhook handlers for envelope events and retries that keep in-flight documents moving during outages.' },
    ],
    guides: ['webhook-event-driven-integrations', 'custom-saas-vs-off-the-shelf-crm-for-brokerages', 'background-jobs-redis-bullmq', 'real-estate-crm-architecture', 'odoo-shopify-marketplace-integration'],
    answers: {
      includes:
        'Peregrine\'s API integration service builds the layer between your systems: one adapter per vendor behind a normalized internal data model, webhooks and polling with retry queues, reconciliation jobs, and monitoring. It covers CRMs, ERPs, payroll and finance tools, e-signature, shipping carriers, and public or partner APIs for your own product.',
      timeline:
        'Peregrine sets the timeline for an API integration after mapping every system involved: its authentication, endpoints, rate limits, webhook support and data formats. The number of vendors and the quality of their sandboxes drive the schedule. Work then runs in two-week sprints with weekly demos, and rollout starts with a pilot group.',
      cost:
        'Peregrine works on API integration as fixed-scope projects, monthly retainers, or a combination, agreed after the discovery call. Cost depends on how many systems are involved and how reliable their APIs are. A single, well-defined integration can get a scoped estimate. For the retry, idempotency and reconciliation work that drives scope, see [[guide]].',
      work:
        'Three published case studies show Peregrine\'s API integration work: a supply chain platform normalizing 12 carrier APIs with retry queues and per-carrier rate limits, an HR and payroll SaaS integrated with ADP, QuickBooks and DocuSign, and a legal document platform whose DocuSign webhooks keep multi-party signing moving during outages.',
    },
    glance: {
      delivered: 'Vendor adapters, a normalized data model, webhooks and polling with retries, reconciliation jobs, monitoring, and public or partner APIs',
      // TODO(owner): typical timeline for this service; omitted until stated on the site.
    },
    updated: '2026-10-10',
    faq: [
      {
        question: 'Should we use a no-code tool like Zapier or build a custom integration?',
        answer: 'For low-volume workflows between popular SaaS tools, a no-code tool such as Zapier or n8n is often the fastest and cheapest option, and we build those too. A custom integration makes sense when volume is high, when you need retries and reconciliation you can trust, or when the data feeds a core product your customers rely on.',
      },
      {
        question: 'What happens when a vendor\'s API goes down?',
        answer: 'A well-built integration treats outages as normal. Calls that fail go to a retry queue with exponential backoff, incoming events are deduplicated when the vendor resends them, and an alert fires if a backlog grows. Work already in progress continues once the vendor recovers.',
      },
      {
        question: 'Can you integrate with a system that has no API?',
        answer: 'Often, yes. Options include scheduled file exchange (CSV or SFTP), database-level replication where the vendor allows it, or email parsing. They are less real-time than an API, so we agree on the delay that is acceptable before choosing one.',
      },
      {
        question: 'How do you keep data consistent across systems?',
        answer: 'We define one canonical data model, decide which system is the source of truth for each field, and run reconciliation jobs that compare records and flag differences. That turns silent drift into a list of exceptions someone can act on.',
      },
      {
        question: 'Do you build APIs for our own product as well?',
        answer: 'Yes. We design REST or GraphQL APIs with authentication, rate limiting, versioning and documentation, so partners and customers can integrate with your platform.',
      },
    ],
    icon: 'ri-links-line',
  },
  {
    slug: 'mls-idx-integration',
    name: 'MLS & IDX Integration',
    serviceType: 'MLS and IDX data integration',
    title: 'RESO Web API & MLS Data Feed Development',
    metaDescription:
      'RESO Web API and MLS data feed development for proptech and brokerage software: feed ingestion, multi-MLS normalization, sync and listing search.',
    h1: 'RESO Web API and MLS Data Feed Development',
    offer: 'MLS data pipelines and IDX search for brokerage websites and proptech products.',
    intro: [
      'RESO Web API and MLS data feed development is building the software that pulls listing data from MLS boards into your own product, keeps it current, and makes it searchable. The RESO Web API is the current standard for that data; older boards may still offer RETS.',
      'It is for proptech companies, agent-website and brokerage platforms, and in-house brokerage teams that need MLS data from one or several boards in the US or Canada inside software they control, rather than a turnkey IDX plugin.',
      'Peregrine builds the pipeline end to end: feed ingestion over the RESO Web API or RETS, normalization across boards, deduplication, a fast search layer, and the IDX website or app on top. We also build and operate our own real estate product, RealFoyer.',
    ],
    whatWeBuild: [
      {
        title: 'Feed ingestion and sync',
        body: 'Scheduled and incremental sync from RESO Web API or legacy RETS feeds, with delta detection so only changed records are processed, per-feed error isolation, and retries so one failing board does not stall the others.',
        proof: ['scaling-real-estate-saas-platform'],
      },
      {
        title: 'Multi-MLS normalization',
        body: 'Each board uses its own fields and conventions. We map them into one schema and deduplicate properties listed in more than one MLS, so agents and buyers see a single clean record.',
        proof: ['w3re-ai-real-estate-platform'],
      },
      {
        title: 'IDX search and property pages',
        body: 'Search with filters, map and geo queries, and auto-suggest, backed by Elasticsearch and a cache, while property detail pages read the latest status so sold listings do not appear as active.',
        proof: ['scaling-real-estate-saas-platform'],
      },
      {
        title: 'Agent and brokerage websites',
        body: 'Branded IDX websites for individual agents or whole brokerages from one platform, with lead capture feeding the CRM.',
        proof: ['scaling-real-estate-saas-platform'],
      },
      {
        title: 'Natural-language search and valuation',
        body: 'On top of clean MLS data we can add conversational search and automated valuation models; see our AI automation service.',
        proof: ['w3re-ai-real-estate-platform'],
      },
    ],
    process: [
      { title: 'Board and license review', body: 'We list the MLS boards involved, the feed type each offers, and the display and refresh rules in their data license, since those rules shape the architecture.' },
      { title: 'Schema mapping', body: 'Field-by-field mapping from each board into the normalized schema, including status values, media and open houses.' },
      { title: 'Pipeline and search', body: 'Build the sync engine, search index and cache, then load-test with realistic listing volumes.' },
      { title: 'Frontend and launch', body: 'IDX pages, lead capture and CRM hooks, followed by monitoring of every feed after go-live.' },
    ],
    stack: ['RESO Web API', 'RETS', 'Node.js', 'Python', 'MongoDB', 'PostgreSQL', 'Elasticsearch', 'Redis', 'Apache Kafka', 'Next.js', 'Mapbox GL'],
    caseStudies: [
      { slug: 'w3re-ai-real-estate-platform', note: 'A unified pipeline for four MLS systems (NTREIS, Stellar MLS, ARMLS and REcolorado) that normalizes schemas and deduplicates cross-listed properties.' },
      { slug: 'scaling-real-estate-saas-platform', note: 'Rebuilt the MLS sync engine for US and Canadian boards with delta detection, retry logic and per-feed error isolation, feeding Elasticsearch search for agent IDX sites.' },
    ],
    guides: ['mls-idx-integration-cost', 'how-to-get-mls-data-access', 'idx-vendor-vs-custom-build', 'reso-web-api-vs-rets', 'mls-data-pipeline-architecture', 'mls-data-access-canada', 'mls-boards-compared', 'idx-website-features-checklist', 'real-estate-website-seo-aeo-geo', 'cost-to-build-a-real-estate-platform', 'mls-sync-engine', 'mls-data-normalization', 'listing-lifecycle-sold-expired-deleted', 'real-estate-search-elasticsearch', 'map-based-property-search', 'saved-searches-listing-alerts', 'listing-page-core-web-vitals'],
    answers: {
      includes:
        'Peregrine\'s MLS and IDX integration service builds the full listing pipeline: feed ingestion over the RESO Web API or RETS, normalization across MLS boards, deduplication of cross-listed properties, a fast search layer, and the IDX website or app on top, with lead capture feeding your CRM. We also build and operate our own real estate product, RealFoyer.',
      timeline:
        'Peregrine sets the timeline for an MLS feed project after reviewing the boards involved, the feed type each offers and the display and refresh rules in each data license. Data access approval is set by each MLS, not by us. Development then runs in two-week sprints with weekly demos, and every feed is monitored after launch.',
      cost:
        'Peregrine works on MLS and IDX integration as fixed-scope projects, monthly retainers, or a combination, agreed after the discovery call. Cost depends on the number of boards and what you build on top; MLS data fees go to each board. See [[guide]] for published fees.',
      work:
        'Two published case studies show Peregrine\'s MLS and IDX work: the W3|re platform, which unifies four MLS systems (NTREIS, Stellar MLS, ARMLS and REcolorado) and deduplicates cross-listed properties, and a real estate SaaS whose rebuilt MLS sync engine for US and Canadian boards feeds Elasticsearch search for agent IDX websites.',
    },
    glance: {
      delivered: 'MLS feed ingestion (RESO Web API or RETS), multi-board normalization and deduplication, listing search, and IDX websites with lead capture',
      // TODO(owner): typical timeline for this service; omitted until stated on the site.
    },
    updated: '2026-10-10',
    faq: [
      {
        question: 'What is the RESO Web API, and how is it different from RETS?',
        answer: 'Both are standards for transferring MLS data. RETS is the older, XML-based standard; the RESO Web API is its modern replacement, built on RESTful web conventions and the RESO Data Dictionary for field names. Most boards now offer the Web API, and new integrations should use it wherever it is available.',
      },
      {
        question: 'What is the difference between IDX and VOW?',
        answer: 'IDX lets a broker display other brokers\' listings on a public website under MLS display rules. A VOW (Virtual Office Website) is a password-protected site for registered consumers that can show more data, such as some sold information, under stricter rules. Which one you need depends on your MLS and the data you want to show.',
      },
      {
        question: 'Can you build one data feed from several MLS boards?',
        answer: 'Yes. Each board is ingested separately and mapped into one schema, and properties listed on more than one board are deduplicated. Our W3|re case study combines four MLS systems this way.',
      },
      {
        question: 'How current can MLS feed data be?',
        answer: 'It depends on the feed and on your MLS rules. Many boards allow frequent incremental updates through the Web API; RETS feeds are usually polled on a schedule. We design the sync around the refresh rate your license requires and your users expect.',
      },
      {
        question: 'Do we need our own MLS data license before development starts?',
        answer: 'Usually the broker or the platform applies for data access with each MLS and signs its license agreement. We can help with the technical parts of the application, but the license itself is between your company and the board.',
      },
    ],
    icon: 'ri-home-4-line',
  },
  {
    slug: 'investor-portal-development',
    name: 'Investor Portal Development',
    serviceType: 'Investor portal development',
    title: 'Investor Portal Development for Real Estate',
    metaDescription:
      'Custom investor portal development for real estate firms and funds: role-based access, watermarked documents, capital calls and distribution reporting.',
    h1: 'Custom Investor Portal Development for Real Estate Firms and Funds',
    // One published case study backs this page (proptech-investor-portal). Every feature
    // and figure below comes from it; the page says so rather than implying a practice.
    offer: 'Secure investor portals with role-based access, document management and automated reporting.',
    intro: [
      'An investor portal is a secure, self-service website where limited partners and other investors log in to see their own investments, documents, distributions and project updates, instead of receiving them by email.',
      'It is for real estate development firms, sponsors and funds whose investor relations still run on email, shared folders and quarterly PDF reports, and whose investors participate through different funds, co-investments and SPVs.',
      'Peregrine builds the portal end to end: the permission model, the document system with watermarking and an audit trail, capital call and distribution workflows, and the reporting engine behind the quarterly reports.',
    ],
    whatWeBuild: [
      {
        title: 'Role-based access by entity',
        body: 'Permissions modeled on the investment structure rather than on individual users, so an investor who is an LP in one fund and a co-investor in a single deal sees exactly those holdings. Our case study portal uses six role types, including family office administrators with delegate access, and gates every page and document at the API level.',
        proof: ['proptech-investor-portal'],
      },
      {
        title: 'Document management with watermarking',
        body: 'A document library for K-1s, distribution notices and offering documents, with each view or download watermarked with the investor\'s name, a timestamp and a tracking ID, version control, and a complete audit trail of who accessed what.',
      },
      {
        title: 'Capital calls and e-signature',
        body: 'Subscription documents and capital call notices sent for signature through DocuSign from inside the portal. In our case study, capital call processing went from 12 days to 3 days with the e-signature workflow.',
        proof: ['proptech-investor-portal'],
      },
      {
        title: 'Distribution and performance reporting',
        body: 'Automated quarterly reports with IRR, equity multiple and distribution waterfall calculations taken from one system of record, exportable to PDF, plus distribution and payment history for each investor.',
      },
      {
        title: 'Investor dashboard',
        body: 'A responsive dashboard with a personalized view per investor: fund performance charts, the document library, a project milestone tracker and distribution history.',
      },
      {
        title: 'Data migration and onboarding',
        body: 'Moving historical documents and investor records into the portal and onboarding existing investors. In our case study that meant three years of documents and more than 280 investors.',
        proof: ['proptech-investor-portal'],
      },
    ],
    process: [
      { title: 'Requirements and access modeling', body: 'We map the fund structure, investor hierarchies and document types, then design the role model, watermarking and audit trail before anything is built.' },
      { title: 'Core portal and documents', body: 'The investor dashboard, document management and watermarking pipeline, and the data model for multi-fund investment tracking.' },
      { title: 'Reporting and integrations', body: 'Report generation with IRR and waterfall calculations, e-signature for subscription documents and capital calls, and distribution tracking.' },
      { title: 'Security review and launch', body: 'Penetration testing and a security audit, migration of historical documents and data, then investor onboarding.' },
    ],
    stack: ['Next.js', 'Node.js', 'PostgreSQL', 'Redis', 'AWS S3', 'DocuSign API', 'Stripe', 'Chart.js'],
    caseStudies: [
      { slug: 'proptech-investor-portal', note: 'A role-based investor portal for a real estate development firm with a $450M portfolio and 280+ investors: watermarked documents, capital calls through DocuSign and automated quarterly reporting.' },
    ],
    sections: [
      {
        id: 'security',
        placement: 'build',
        label: 'Security',
        heading: 'What Should You Settle About Security First?',
        paragraphs: [
          'Two guides help before you choose a team or write a specification. The [investor portal security checklist](/blog/investor-portal-security-checklist) lists the controls a portal needs, with a test for each. The [security questions to ask a provider](/blog/investor-portal-provider-security-questions) cover evidence, contract terms and red flags, and apply to us as much as to anyone else.',
        ],
      },
    ],
    guides: ['investor-portal-vs-file-sharing', 'investor-portal-security-checklist', 'investor-portal-provider-security-questions'],
    answers: {
      includes:
        'Peregrine\'s investor portal development covers role-based access modeled on your fund, co-investment and SPV structure, a document library with per-investor watermarking and an audit trail, capital calls and subscription documents with e-signature, automated distribution and performance reporting, an investor dashboard, and migration of your existing documents and investor records.',
      timeline:
        'Peregrine sets the timeline for an investor portal after mapping the fund structure, investor hierarchies and document types, because the permission model drives most of the work. The portal in our published case study took six months in four phases; that is one project, not a typical timeline.',
      cost:
        'Peregrine works on investor portal development as fixed-scope projects, monthly retainers, or a combination, agreed after the discovery call. Cost depends on how complex the fund and permission structure is, the reporting calculations needed and how much history has to be migrated. We do not publish a price list.',
      work:
        'One published case study shows Peregrine\'s investor portal work: a portal for a real estate development firm with a $450M portfolio and 280+ investors, with six role types, watermarked documents and automated quarterly reports. It is a single project, so we would rather walk you through it than generalize from it.',
    },
    glance: {
      delivered: 'Role-based investor portal: access model, watermarked document library, capital calls with e-signature, distribution and performance reporting, migration',
      // TODO(owner): typical timeline for this service; the case study's six months is one project.
    },
    updated: '2026-10-10',
    faq: [
      {
        question: 'How is an investor portal different from sharing files through Dropbox or email?',
        answer: 'File sharing gives everyone with the link the same files. A portal knows who each investor is and what they hold, so each person sees only their own documents and figures, every access is logged, and downloads can be watermarked. In our case study, the firm had been sharing K-1s and offering documents through shared links with no access controls or audit trail.',
      },
      {
        question: 'Can the portal handle investors in several funds, co-investments and SPVs?',
        answer: 'Yes. Permissions are modeled at the entity level, not the user level, so one investor can be an LP in a fund, a co-investor in a single deal and have an administrator with read-only access to both, without custom code for each case.',
      },
      {
        question: 'How are confidential documents protected?',
        answer: 'Documents are stored encrypted and served through signed URLs, access is permission-gated at the API level, and each viewed or downloaded copy is watermarked with the investor\'s name, a timestamp and a tracking ID. If a document leaks, the audit trail shows whose copy it was.',
      },
      {
        question: 'Can the portal produce our quarterly investor reports?',
        answer: 'Yes. Distribution waterfall, IRR and equity multiple calculations run from the portal\'s own data, so reports are generated rather than assembled by hand. In our case study, quarterly report preparation went from three weeks to two hours.',
      },
      {
        question: 'Should we buy an off-the-shelf investor portal instead of building one?',
        answer: 'Often, yes. Off-the-shelf investor portals suit firms whose fund structures and reports fit the product. A custom portal is worth considering when your participation structures, calculations or document rules do not fit, or when the portal has to connect to systems the product does not support.',
      },
    ],
    icon: 'ri-funds-box-line',
  },
  {
    slug: 'ai-automation',
    name: 'AI Automation',
    serviceType: 'AI and workflow automation',
    title: 'AI Automation & LLM Integration',
    metaDescription:
      'AI automation for real estate and B2B teams: LLM search and assistants, document extraction, lead qualification and workflow automation.',
    h1: 'AI Automation for Real Estate and B2B Operations',
    offer: 'AI features and automated workflows scoped to a specific business problem.',
    intro: [
      'AI automation uses machine learning and large language models to take over repetitive work such as reading documents, answering routine questions, qualifying leads or searching large datasets in plain language.',
      'It is for real estate and B2B teams with a clear, repetitive process that costs staff hours today, and with data they are allowed to use.',
      'Peregrine scopes each project to that business problem, builds the model or LLM pipeline, and wires it into your existing systems with human review where accuracy matters.',
    ],
    whatWeBuild: [
      {
        title: 'Natural-language search',
        body: 'Search that understands requests written the way people talk, parses them into structured filters and returns ranked results from your own data, whether listings, products or documents.',
        proof: ['w3re-ai-real-estate-platform'],
      },
      {
        title: 'Lead qualification assistants',
        body: 'Chat assistants that respond to inbound leads immediately, ask qualifying questions and route qualified conversations to the right person in your CRM.',
        proof: ['w3re-ai-real-estate-platform'],
      },
      {
        title: 'Document extraction',
        body: 'OCR and extraction pipelines that turn PDFs, scans and forms into structured records, with validation rules and confidence thresholds that send uncertain cases to a person.',
        proof: ['insurance-claims-automation-platform'],
      },
      {
        title: 'Predictive models',
        body: 'Valuation, scoring and forecasting models trained on your historical data, with the evaluation set and error metrics agreed before training.',
        proof: ['w3re-ai-real-estate-platform'],
      },
      {
        title: 'Workflow automation',
        body: 'Automations with n8n, Zapier or custom services that connect AI steps with your existing tools, replacing manual hand-offs.',
      },
    ],
    process: [
      { title: 'Pick the problem', body: 'We identify one workflow, measure how it performs today, and agree what "good enough" accuracy means before any model is chosen.' },
      { title: 'Prototype on real data', body: 'A short prototype on a sample of your data shows whether the approach works, before a full build is committed.' },
      { title: 'Build with human review', body: 'Production pipeline with confidence thresholds, review queues and logging so every automated decision can be traced.' },
      { title: 'Measure and tune', body: 'After launch we track accuracy and exceptions and retrain or adjust prompts as the data changes.' },
    ],
    stack: ['Python', 'LangChain', 'Pinecone', 'TensorFlow', 'XGBoost', 'AWS SageMaker', 'AWS Textract', 'Node.js', 'PostgreSQL', 'n8n'],
    caseStudies: [
      { slug: 'w3re-ai-real-estate-platform', note: 'Conversational property search with a fine-tuned LLM, an automated valuation model, and a lead qualification chatbot for a multi-market brokerage.' },
      { slug: 'insurance-claims-automation-platform', note: 'Claims document extraction with AWS Textract, custom validators and confidence thresholds that route uncertain extractions to human review.' },
      { slug: 'recruitment-ats-platform', note: 'Resume parsing that extracts structured candidate data from PDFs and Word files and makes it searchable with Elasticsearch.' },
    ],
    guides: [],
    answers: {
      includes:
        'Peregrine\'s AI automation service covers natural-language search over your own data, lead qualification assistants, document extraction from PDFs and scans, predictive models such as valuation or scoring, and workflow automation with n8n, Zapier or custom services. Each project targets one business problem and keeps human review where accuracy matters.',
      timeline:
        'Peregrine does not commit to an AI automation timeline before a prototype. We first pick one workflow and agree what accuracy is good enough, then run a short prototype on a sample of your data to show whether the approach works. The production build follows only once the prototype proves out, in two-week sprints.',
      cost:
        'Peregrine works on AI automation as fixed-scope projects, monthly retainers, or a combination, agreed after the discovery call and, for most work, after a short prototype on your own data. Cost depends on the workflow, the data available and how much human review the process needs. We do not publish a price list.',
      work:
        'Three published case studies show Peregrine\'s AI automation work: the W3|re real estate platform with conversational property search, an automated valuation model and a lead qualification chatbot; an insurance claims platform that extracts documents with AWS Textract and routes uncertain cases to people; and an ATS with resume parsing and candidate search.',
    },
    glance: {
      delivered: 'Natural-language search, lead qualification assistants, document extraction, predictive models and workflow automation, with human review',
      // TODO(owner): typical timeline for this service; omitted until stated on the site.
    },
    updated: '2026-10-10',
    faq: [
      {
        question: 'Where does AI automation actually help?',
        answer: 'It helps most in high-volume, repetitive work with a clear right answer: extracting fields from documents, answering routine questions, sorting and qualifying leads, or turning plain-language requests into database queries. It helps least where decisions are rare, high-stakes and hard to define.',
      },
      {
        question: 'How do you prevent an AI system from making things up?',
        answer: 'We ground answers in your own data through retrieval, constrain outputs to structured formats, validate them against business rules, and send low-confidence results to a person. Every automated decision is logged so it can be reviewed.',
      },
      {
        question: 'Will our data be used to train public models?',
        answer: 'It should not be. The major LLM API providers offer business terms that exclude customer data from training, and models can also be hosted in your own cloud account. Which option fits is agreed, in writing, before the project starts.',
      },
      {
        question: 'Do we need a lot of data to start?',
        answer: 'For LLM-based search, assistants and document extraction, you can often start with the data you already have. Predictive models such as valuation or scoring need enough historical examples, which we check during the prototype.',
      },
      {
        question: 'Can AI features be added to our existing software?',
        answer: 'Yes. Most of our AI work plugs into an existing CRM, website or internal tool through its API rather than replacing it.',
      },
    ],
    icon: 'ri-robot-2-line',
  },
  {
    // Commercial page for teams that built an app with an AI coding tool or app builder and
    // need it taken to production. Research and sources: docs/content/sources/
    // services-ai-app-to-production.md. Tools are named as what the buyer used; no
    // partnership with any tool vendor is implied or exists.
    // TODO(owner): if Peregrine has completed AI-built-app projects it can publish, add a
    //   case study here; until then the page says none is published.
    slug: 'ai-app-to-production',
    name: 'AI App to Production',
    serviceType: 'Production engineering for AI-built applications',
    title: 'AI App to Production & Vibe Coding Cleanup',
    metaDescription:
      'Built an app with Lovable, Cursor, Replit, Bolt or Claude Code? Our engineers review, fix, secure and deploy it, and rebuild only where it is justified.',
    h1: 'Built an App with AI? We\'ll Help You Ship It.',
    offer: 'Review, fix, secure and launch an app you built with an AI coding tool or app builder.',
    intro: [
      'If you built a prototype or a working app with Lovable, Cursor, Replit, Bolt, Claude Code, v0 or a similar tool, and it now has to handle real users, real data and real payments, Peregrine\'s engineers can assess it, fix it, finish it, secure it and launch it. We work with founders and product teams mainly in the US and Canada.',
      'AI-assisted development is a legitimate way to get a product this far. What is left is the engineering a demo does not exercise: access rules, data isolation, payments, background work, tests and deployment. Keep what works. Fix what does not. Rebuild only where the review shows it is justified.',
    ],
    heroCta: {
      primary: 'Book an AI App Launch Review',
      secondary: 'Send a quick project request',
      note: 'Both open a short form. Please do not send code, passwords or API keys through it: access to your repository and hosting is arranged securely after the scope is agreed.',
    },
    symptoms: {
      heading: 'Does This Sound Familiar?',
      intro: 'These are common blockers when an app built with AI tools moves from a demo to production. Each one is a specific engineering problem, and none of them means the work so far was wasted.',
      items: [
        'It works on your machine or in the builder\'s preview, but the production deployment fails or behaves differently.',
        'Sign-up and login work, but password reset, email verification, roles or session expiry are incomplete.',
        'You are not sure who can read or change which rows in the database, or whether one customer can see another customer\'s data.',
        'A third-party API works most of the time, then times out, hits a rate limit or returns something the code does not handle.',
        'Payments succeed in testing, but subscriptions, refunds or webhook events do not reliably update the app.',
        'Emails, imports, reports or AI calls that should run in the background fail silently or hold up the page.',
        'Each AI-generated change fixes one thing and breaks another.',
        'There are no meaningful automated tests, so nobody knows what a change will affect.',
        'The code uses several different patterns for the same job, and it is hard to tell which one is current.',
        'Pages that were fast with test data are slow with real users and real data volumes.',
        'You cannot tell whether to keep improving this code or start again.',
      ],
    },
    whatWeBuild: [
      {
        title: 'Code and architecture review',
        body: 'Engineers read the code, schema, configuration and integrations, run the app the way users will, and write down what is sound, what is risky and what blocks launch, in order of priority.',
      },
      {
        title: 'Authentication and authorization',
        body: 'Complete sign-up, login, password reset and session handling, and permission checks enforced on the server for every action, not only hidden buttons in the interface.',
      },
      {
        title: 'Data model, database permissions and tenant isolation',
        body: 'A data model that matches how the business works, database access rules on every table, and isolation so one customer can never read or change another customer\'s records.',
      },
      {
        title: 'Backend and API completion',
        body: 'The server-side logic the prototype skipped: validation, error handling, rate limits and the endpoints the interface calls but nothing yet implements properly.',
      },
      {
        title: 'Payments and webhook reliability',
        body: 'Payment flows where subscriptions, refunds and failed charges keep access and records correct, with webhook handlers that verify signatures, ignore duplicates and cope with events arriving out of order.',
      },
      {
        title: 'Background processing',
        body: 'Emails, imports, reports and AI calls moved out of the web request into a job queue with retries, so slow or failing work is retried and visible instead of lost.',
      },
      {
        title: 'Security hardening',
        body: 'Secrets kept out of the browser and the repository, input validation, dependency updates, and checks against published guidance such as the OWASP Top 10.',
      },
      {
        title: 'Performance with real data',
        body: 'Profiling the slow pages and queries, then adding the indexes, caching or query changes that make the app fast with real users and real data volumes.',
      },
      {
        title: 'Automated tests and CI/CD',
        body: 'Tests around sign-up, permissions, payments and the other paths that must not break, run on every change by a pipeline before anything reaches production.',
      },
      {
        title: 'Production deployment, monitoring and backups',
        body: 'Separate staging and production environments, a repeatable deployment, error and uptime monitoring, and database backups that have been restored at least once to prove they work.',
      },
      {
        title: 'Documentation, handover and continued development',
        body: 'Notes on the architecture, environments and how to release, then either a handover to your team or continued maintenance and feature work on a retainer.',
      },
    ],
    process: [
      { title: 'Initial discussion', body: 'A 30-minute technical discovery call with an engineer about what the app does, what it was built with, where it stands and what launch means for you. No code or credentials are needed.' },
      { title: 'Scoped technical assessment', body: 'We agree what the review covers: which parts of the app and which environments, and the questions it has to answer, such as whether customer data is isolated or payments are reliable.' },
      { title: 'Review of code and infrastructure', body: 'With access you grant through your own accounts, engineers review the code, the database and its access rules, hosting and deployment, and the third-party integrations.' },
      { title: 'Written findings and priorities', body: 'A written report ordered by risk to your users and your launch, separating what must be fixed before launch from what can wait.' },
      { title: 'Fix-or-rebuild recommendations', body: 'For each problem area, a recommendation to keep, fix, redesign or replace it, with the reasoning, so you decide with the trade-offs in view.' },
      { title: 'Agreed scope', body: 'You choose what goes into the work: only the launch blockers, everything in the findings, or a staged plan. Scope and engagement model are agreed before work starts.' },
      { title: 'Implementation and QA', body: 'The fixes, in two-week sprints with weekly demos, with tests added around each change so later changes, including AI-generated ones, do not quietly undo it.' },
      { title: 'Production verification', body: 'The app is released through the pipeline and the critical paths, such as sign-up, payment and access for each role, are checked in the live environment.' },
      { title: 'Handover or continuing support', body: 'Documentation of the architecture, environments and release process, then a handover to your team or continued development on a retainer.' },
    ],
    decision: {
      heading: 'Fix or Rebuild?',
      intro: 'Vibe coding cleanup is rarely one decision for the whole app: the answer is usually different for different parts of it. This table shows how we would typically approach common situations. It is a starting point for the conversation, not a verdict: the review of your code decides, and no outcome is promised before it.',
      columns: ['Situation', 'Typical approach', 'Why'],
      rows: [
        ['The interface works and users like it, but the backend is unreliable', 'Keep the frontend. Fix or rebuild the backend behind a stable API', 'A working interface is worth keeping. If the API it calls stays the same, the backend can be replaced without redoing the screens.'],
        ['The database schema is sound, but authorization is missing or only enforced in the interface', 'Keep the schema. Add access rules on the server and in the database, with tests for each role', 'Access control only works where users cannot modify it. A good schema makes the rules straightforward to add.'],
        ['Customer data is not isolated: one account can reach another account\'s records', 'Redesign the tenancy model, and migrate existing data if the app has users', 'Isolation is a data-model decision. Patching individual queries tends to leave gaps, so this is one place where redesign is often justified.'],
        ['Payments work in testing, but webhook handling is unverified or not idempotent', 'Keep the payment provider. Rework the webhook handler: signature checks, duplicate handling, ordering and retries', 'Stripe, for example, documents that events can be retried, delivered more than once and arrive out of order. The handler has to be written for that.'],
        ['Slow or failing work runs inside web requests', 'Move it to a background job queue with retries and monitoring', 'Requests time out and failures disappear. A queue retries the work and shows what failed.'],
        ['Every change breaks something else, and there are no tests', 'Add tests around the critical paths before changing more code', 'Tests make every later change safer, whether a person or an AI tool writes it.'],
        ['The code is inconsistent but works', 'Refactor where the code is being changed anyway, not as a separate rewrite', 'Consistency matters most in the parts that change often. Rewriting stable code adds risk without adding value.'],
        ['The data model cannot represent the business, security problems run throughout, or nothing can change without breaking', 'Partial replacement or a rebuild may be justified, reusing the interface and what the prototype taught you', 'When fixing costs more than replacing, rebuilding is the honest recommendation. The prototype remains a working specification.'],
      ],
      note: 'Typical approaches only. What applies to your app depends on what the review finds.',
    },
    references: {
      heading: 'What the Platforms\' Own Documentation Says',
      intro: 'The requirements below come from the standards bodies and vendors themselves, including the AI app builders. A production review checks an app against published guidance like this. Each item links to its source.',
      items: [
        { text: 'OWASP says access control is only effective when it is implemented in trusted server-side code or serverless APIs, and that everything except public resources should be denied by default.', source: 'OWASP Top 10:2025, A01 Broken Access Control', href: 'https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/' },
        { text: 'Supabase says to enable Row Level Security on every table in an exposed schema, and never to use a secret key in the browser or expose it to customers.', source: 'Supabase: Row Level Security', href: 'https://supabase.com/docs/guides/database/postgres/row-level-security' },
        { text: 'Supabase\'s production checklist also covers multi-factor authentication on the account and Point-in-Time Recovery when a lower recovery point objective is needed.', source: 'Supabase: Production Checklist', href: 'https://supabase.com/docs/guides/deployment/going-into-prod' },
        { text: 'Stripe warns that without signature verification an attacker could send fake webhook events, that an endpoint might receive the same event more than once, and that it does not guarantee events arrive in the order they were generated.', source: 'Stripe: Receive Stripe events in your webhook endpoint', href: 'https://docs.stripe.com/webhooks' },
        { text: 'Next.js advises verifying authentication and authorization inside each Server Action rather than relying on page or layout checks alone, and keeping .env files out of version control with only public variables prefixed NEXT_PUBLIC_.', source: 'Next.js: Production checklist', href: 'https://nextjs.org/docs/app/guides/production-checklist' },
        { text: 'Next.js recommends a server-only data access layer that performs authorization checks and returns only the data the page needs.', source: 'Next.js: Data security', href: 'https://nextjs.org/docs/app/guides/data-security' },
        { text: 'On Vercel, each environment variable is assigned to Production, Preview or Development, and changes apply only to new deployments, one thing to check when an app behaves differently once deployed.', source: 'Vercel: Environment variables', href: 'https://vercel.com/docs/environment-variables' },
        { text: 'Lovable\'s security documentation says its built-in scans cannot guarantee complete security, and suggests an additional professional security review for apps that handle sensitive data or critical functions.', source: 'Lovable: Security overview', href: 'https://docs.lovable.dev/features/security' },
        { text: 'Replit\'s security checklist recommends storing API keys in Replit Secrets and keeping secrets out of client-side code, local storage and session storage.', source: 'Replit: Security checklist', href: 'https://docs.replit.com/learn/security-checklist' },
      ],
    },
    stack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Supabase', 'PostgreSQL', 'Stripe', 'Redis', 'Docker', 'GitHub Actions', 'Vercel', 'AWS'],
    caseStudies: [],
    guides: ['webhook-event-driven-integrations', 'vibe-coded-app-security-checklist', 'background-jobs-redis-bullmq', 'multi-tenant-real-estate-saas'],
    answers: {
      includes:
        'Peregrine\'s AI app to production service takes an app you built with an AI tool and prepares it for real users: a review of the code and infrastructure, written findings, then the agreed work on authentication, database access rules, backend and payments, tests, deployment, monitoring and handover. We keep what works and replace only what cannot be made reliable.',
      timeline:
        'Peregrine does not quote a timeline before the assessment, because two apps built with the same tool can need very different amounts of work. The scoped review comes first and ends in written findings and priorities. The schedule for the agreed fixes follows from those findings, and the work runs in two-week sprints with weekly demos.',
      cost:
        'Peregrine takes on this work as fixed-scope projects, monthly retainers, or a combination, agreed after the discovery call. Cost depends on what the review finds: how much code can be kept, and how many roles and integrations the app has. We do not publish a price list. For one common rework area, read [[guide]].',
      work:
        'Peregrine has not published a case study about an app built with an AI coding tool. The closest published work is a real estate SaaS platform whose first version worked for 5 agents: the case study describes a full codebase audit, then a rebuild of search, the MLS sync and multi-tenant isolation, and reports growth to 200+ agents.',
    },
    glance: {
      delivered: 'A scoped review with written findings and fix-or-rebuild recommendations, then the agreed work: authentication and access rules, backend and payments, tests and CI/CD, production deployment, monitoring and handover',
      // TODO(owner): no timeline is stated; the review sets it.
    },
    updated: '2026-10-20',
    faq: [
      {
        question: 'Do we have to rebuild the app from scratch?',
        answer: 'Not by default. Most of the decision is made part by part: an interface that works is usually worth keeping, while a missing access model or broken data isolation may need redesign. The written findings give a keep, fix, redesign or replace recommendation for each area, with the reasoning, before any work is agreed.',
      },
      {
        question: 'Can we keep using Lovable, Cursor or other AI tools after the app is fixed?',
        answer: 'Yes. What changes is that every change, whoever or whatever wrote it, goes through version control, automated tests and the deployment pipeline before it reaches production, so a regression is caught before your users see it.',
      },
      {
        question: 'What access do you need, and how do we share it safely?',
        answer: 'Nothing for the first call. Once the scope is agreed, we ask for access to the repository, hosting and database through your own accounts, ideally as individual user invitations with only the permissions the work needs, which you can revoke at the end. Please never send passwords, API keys or code through a website form or email.',
      },
      {
        question: 'Which stacks do you work with?',
        answer: 'The tool you used matters less than the code it produced. Our engineers work with React, Next.js, TypeScript, Node.js, PostgreSQL and Supabase, with Stripe for payments, on hosting such as Vercel and AWS. If your app uses something else, say so on the first call and we will tell you plainly whether we are the right team.',
      },
      {
        question: 'Our app already has users. Can it stay live while you work on it?',
        answer: 'That is how we would plan it. Changes are tested in a staging environment first and released in steps, and data migrations are rehearsed on a copy before they run in production. If a change needs a maintenance window, for example a tenancy redesign, the findings say so in advance.',
      },
      {
        question: 'How is the review priced?',
        answer: 'The scope of the review, and how it is charged, are agreed after the first call, as a fixed-scope project, a monthly retainer or a combination. We do not publish a price list, because the effort depends on the size of the app and the questions the review has to answer.',
      },
    ],
    cta: {
      heading: 'Book an AI App Launch Review',
      text: 'Tell us what you built, what you built it with and what is stopping launch. Your first conversation is with an engineer. Please leave out code and credentials; access is arranged securely after the scope is agreed.',
    },
    icon: 'ri-tools-line',
  },
  {
    slug: 'cloud-devops',
    name: 'Cloud & DevOps',
    serviceType: 'Cloud infrastructure and DevOps',
    title: 'Cloud & DevOps for SaaS Platforms',
    metaDescription:
      'Cloud architecture and DevOps for SaaS platforms: AWS infrastructure, CI/CD, caching and CDN, load testing and monitoring, with case studies.',
    h1: 'Cloud Infrastructure and DevOps for Growing SaaS Platforms',
    offer: 'Cloud architecture, CI/CD and performance work for platforms that need to scale.',
    intro: [
      'Cloud and DevOps work covers how your software is hosted, deployed, scaled and monitored: the infrastructure, the release pipeline and the tooling that tells you when something is wrong.',
      'It is for SaaS and platform teams whose product is slowing down under growth, whose releases are manual or risky, or who are moving from a single server to managed cloud services.',
      'Peregrine designs the cloud architecture, automates builds and deployments, adds caching and a CDN where they help, load-tests before launch, and sets up monitoring and alerts.',
    ],
    whatWeBuild: [
      {
        title: 'Cloud architecture',
        body: 'AWS architectures using managed services where they reduce operational load, such as S3, CloudFront, Lambda and managed databases, with separate environments for staging and production.',
      },
      {
        title: 'CI/CD pipelines',
        body: 'Automated build, test and deployment with GitHub Actions, GitLab CI or Jenkins, so every change goes through the same checks and releases can be rolled back.',
      },
      {
        title: 'Performance and caching',
        body: 'Profiling the slow paths, then adding the right layer: search indexes, Redis caches, CDN delivery for static and media assets, and database query and index work.',
        proof: ['scaling-real-estate-saas-platform'],
      },
      {
        title: 'Media and streaming pipelines',
        body: 'Event-driven processing for uploads, such as video transcoding to adaptive-bitrate HLS delivered through a CDN with signed URLs.',
        proof: ['edtech-learning-platform'],
      },
      {
        title: 'Monitoring and reliability',
        body: 'Metrics, logs and alerting, plus load tests that simulate realistic traffic before launch rather than after an outage.',
        proof: ['self-storage-management-platform'],
      },
    ],
    process: [
      { title: 'Assess', body: 'Review the current hosting, release process, costs and incidents, and identify the few changes with the most impact.' },
      { title: 'Design', body: 'Target architecture and migration plan, including how to move without downtime.' },
      { title: 'Automate and migrate', body: 'Infrastructure and pipelines built step by step, with each environment moved and verified in turn.' },
      { title: 'Load-test and hand over', body: 'Load tests against realistic traffic, dashboards and alerts, and runbooks for your team.' },
    ],
    stack: ['AWS (S3, CloudFront, Lambda, EKS, SES)', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'GitLab CI', 'Jenkins', 'Redis', 'Elasticsearch', 'Linode / VPS'],
    caseStudies: [
      { slug: 'scaling-real-estate-saas-platform', note: 'Split USA, Canada and staging environments, added Elasticsearch and a Redis cache, served images through S3 and a CDN, and load-tested with simulated 200-agent traffic before go-live.' },
      { slug: 'edtech-learning-platform', note: 'An event-driven video pipeline: uploads to S3 trigger Lambda and AWS MediaConvert jobs that produce HLS, delivered through CloudFront with signed URLs.' },
      { slug: 'self-storage-management-platform', note: 'An event-driven backend on AWS that was load-tested against simulated traffic for 45,000 units before a phased rollout.' },
    ],
    guides: ['cost-to-build-a-real-estate-platform', 'background-jobs-redis-bullmq', 'listing-page-core-web-vitals'],
    answers: {
      includes:
        'Peregrine\'s cloud and DevOps service covers cloud architecture on AWS and other providers, CI/CD pipelines with GitHub Actions, GitLab CI or Jenkins, performance work with search indexes, Redis caching and CDN delivery, media pipelines, and monitoring with alerts. We load-test before launch and hand over runbooks so your team can run it.',
      timeline:
        'Peregrine sets the timeline for cloud and DevOps work after assessing your current hosting, release process, costs and incidents. The migration plan then moves one environment at a time, each verified before the next, with a rollback plan for every step. Work runs in two-week sprints and ends with load tests and a handover.',
      cost:
        'Peregrine works on cloud and DevOps as fixed-scope projects, monthly retainers, or a combination, agreed after the discovery call. Cost depends on the current setup, how much moves and how much is automated. A single performance fix can get a scoped estimate. For infrastructure in context, see [[guide]].',
      work:
        'Three published case studies show Peregrine\'s cloud and DevOps work: a real estate SaaS split into USA, Canada and staging environments with Elasticsearch, Redis and a CDN; an edtech platform with an event-driven AWS video pipeline delivering HLS; and a self-storage platform load-tested against 45,000 simulated units before rollout.',
    },
    glance: {
      delivered: 'Cloud architecture, CI/CD pipelines, caching and CDN, media pipelines, load testing, monitoring and runbooks',
      // TODO(owner): typical timeline for this service; omitted until stated on the site.
    },
    updated: '2026-10-10',
    faq: [
      {
        question: 'Our platform is slow. Is more hosting the answer?',
        answer: 'Usually not on its own. Slowness under growth is more often caused by data architecture, missing indexes, search queries against the primary database, or no caching. We profile first and change the part that is actually slow.',
      },
      {
        question: 'Can you migrate us to the cloud without downtime?',
        answer: 'In most cases, yes. We run the new environment alongside the old one, replicate data, test with real traffic, and switch over in steps with a rollback plan for each step.',
      },
      {
        question: 'Do we need Kubernetes?',
        answer: 'Not always. Kubernetes suits teams running many services that need fine-grained scaling. Many SaaS products run well and more cheaply on managed services or a small number of containers. We recommend the simplest setup that meets your reliability needs.',
      },
      {
        question: 'Which clouds do you work with?',
        answer: 'Most of our case studies run on AWS. Our teams also work with Azure, Google Cloud Platform, DigitalOcean and Linode, and we can work within the provider you already use.',
      },
      {
        question: 'Will our team be able to run it afterwards?',
        answer: 'Yes. Infrastructure is defined in code, pipelines are documented, and we hand over runbooks and dashboards so your team can operate and change the setup without us.',
      },
    ],
    icon: 'ri-server-line',
  },
  {
    slug: 'odoo-erp',
    name: 'Odoo ERP',
    serviceType: 'Odoo ERP implementation and integration',
    title: 'Odoo Integration & Custom Module Development',
    metaDescription:
      'Odoo integration and custom module development: connect Odoo to your website, e-commerce, payment, shipping and finance systems through its external API.',
    h1: 'Odoo Custom Module and API Integration Development',
    // Capability page: the owner has no Odoo project to publish yet, so the page makes no
    // project claims and cites no case studies. Add case studies here once they exist.
    offer: 'Odoo setup for HR, CRM, Inventory and Accounting, plus custom modules and integrations.',
    intro: [
      'Odoo custom module and API integration development means extending Odoo where its standard modules stop: new fields, screens and workflows written as custom modules, and connections between Odoo and the other systems your business runs.',
      'It is for companies using Odoo, or moving to it, whose processes or integrations go beyond what configuration alone can do, and who need developers rather than a reseller.',
      'Peregrine builds custom Odoo modules, integrates Odoo with websites, e-commerce, payment and finance systems through its external API, and configures and migrates the HR, CRM, Inventory and Accounting modules those integrations depend on.',
    ],
    whatWeBuild: [
      {
        title: 'HR (Employees, Time Off, Attendance)',
        body: 'Employee records, departments and reporting lines, leave types and approval flows, and attendance tracking, configured around your policies so HR requests stop living in email and spreadsheets.',
      },
      {
        title: 'CRM',
        body: 'Lead and opportunity pipelines with stages that match your sales process, activity scheduling, lead assignment rules and reporting, connected to your website forms so new leads arrive in Odoo automatically.',
      },
      {
        title: 'Inventory',
        body: 'Warehouses and locations, product variants, reordering rules, receipts and deliveries, and multi-step routes, so stock levels in Odoo match what is on the shelf.',
      },
      {
        title: 'Accounting',
        body: 'Chart of accounts, customer invoices and vendor bills, payment and bank reconciliation, and financial reports, linked to the sales and inventory flows that create the entries.',
      },
      {
        title: 'Custom modules and integrations',
        body: 'Python modules that add the fields, workflows and screens you need without modifying Odoo\'s core, and integrations with e-commerce stores, payment providers, shipping carriers and existing finance systems through Odoo\'s external API.',
      },
      {
        title: 'Data migration',
        body: 'Cleaning and importing customers, products, employees, open orders and opening balances from spreadsheets or legacy systems, with trial migrations before the cut-over date.',
      },
    ],
    process: [
      { title: 'Process mapping', body: 'We map how leads, orders, stock, people and money move through the company today and decide which Odoo modules and settings fit.' },
      { title: 'Configure and extend', body: 'Configuration first, custom modules only where configuration cannot meet the need, so upgrades stay manageable.' },
      { title: 'Migrate and test', body: 'Trial migrations and user testing with real scenarios before the cut-over date.' },
      { title: 'Go live and support', body: 'Phased go-live, one module or department at a time, with training and documentation for your team.' },
    ],
    stack: ['Odoo', 'Python', 'PostgreSQL', 'Odoo external API (JSON-2, XML-RPC, JSON-RPC)', 'REST integrations', 'Next.js dashboards'],
    caseStudies: [],
    guides: ['odoo-implementation-cost', 'odoo-shopify-marketplace-integration'],
    answers: {
      includes:
        'Peregrine\'s Odoo service covers custom Odoo modules in Python, integrations between Odoo and websites, e-commerce, payment, shipping and finance systems through Odoo\'s external API, configuration of the HR, CRM, Inventory and Accounting modules, and data migration from spreadsheets or legacy systems, with trial migrations before cut-over.',
      timeline:
        'Peregrine sets the timeline for Odoo work after process mapping, because it depends on how much a module changes, how many systems an integration touches and how much data has to be migrated. We recommend delivering in phases, one module or integration at a time, so each phase is small enough to test properly.',
      cost:
        'Peregrine works on Odoo custom modules and integrations as fixed-scope projects, monthly retainers, or a combination, agreed after the discovery call. Cost depends on how far the work goes beyond standard configuration, the number of integrations and the data migration. Odoo Enterprise is a paid edition from Odoo S.A. We do not publish a price list.',
      work:
        'Peregrine has no published Odoo case study yet, so this page makes no project claims. Our API integration case studies show how we build integrations: vendor adapters, webhooks, retries and reconciliation. You can browse every case study, or ask about Odoo on a discovery call.',
    },
    glance: {
      delivered: 'Custom Odoo modules, API integrations, HR, CRM, Inventory and Accounting configuration, and data migration',
      // TODO(owner): typical timeline for this service; omitted until stated on the site.
    },
    updated: '2026-10-10',
    faq: [
      {
        question: 'Which Odoo modules do your custom modules and integrations cover?',
        answer: 'We implement Odoo\'s HR (employees, time off and attendance), CRM, Inventory and Accounting modules, and build custom modules and integrations around them. If you need other modules, we assess them during process mapping.',
      },
      {
        question: 'What is the difference between Odoo Community and Odoo Enterprise?',
        answer: 'Community is the free, open-source edition. Enterprise is the paid edition from Odoo S.A. that adds modules and features such as full accounting, studio customization and official support. The right choice depends on which modules you need.',
      },
      {
        question: 'Should we customize Odoo or keep it standard?',
        answer: 'Keep it as standard as you can. Configure first, and add custom modules only where a real business need cannot be met otherwise; every customization is code that has to be maintained through upgrades.',
      },
      {
        question: 'Can Odoo connect to our existing systems?',
        answer: 'Yes. Odoo exposes an external API: the JSON-2 API introduced in Odoo 19, and the older XML-RPC and JSON-RPC APIs, which Odoo has scheduled for removal. Odoo makes external API access available on its Custom plan only. Integrations can be built for e-commerce, CRM, payments, shipping and finance systems; where a system has no API, file-based exchange is an option.',
      },
      {
        question: 'How long does a custom Odoo module or integration take?',
        answer: 'It depends on how much the module changes, how many systems the integration touches and how much data has to be migrated. We recommend delivering in phases, one module or integration at a time, so each phase is small enough to test properly.',
      },
    ],
    icon: 'ri-stack-line',
  },
  {
    // Engineering partner for agencies (an agency wins a client project and needs it built
    // under its brand). Not a reseller program: businesses that want their own brandable
    // product are pointed to saas-development. No case study is presented as white-label
    // work; capability cards link to case studies that show the same kind of build.
    //
    // TODO(owner): contractual terms. The page only says these are set in each agreement.
    // Wording proposed for owner approval before it can be stated as Peregrine policy:
    //   - "We sign a mutual NDA before you share any client material."
    //   - "We do not contact your client directly unless you ask us to; if we join client
    //      calls, we do so under your agency's name."
    //   - "Deliverables carry no Peregrine branding unless you ask for it."
    //   - "Once the work is paid for, the intellectual property rights pass to your agency,
    //      and you can assign them to your client."
    //   - "The code lives in a repository owned by your agency or your client from day one."
    // Also: the shared `ipFaq` appended by the template answers "You do." On this page the
    // reader is an agency, so the owner should confirm that answer applies to agencies or
    // approve a per-page override (template change, out of scope for this PR).
    slug: 'white-label-development',
    name: 'White-Label Development',
    serviceType: 'White-label software development for agencies',
    title: 'White-Label Development Partner for Agencies',
    metaDescription:
      'Custom software built for agencies under their brand: web and mobile apps, SaaS, integrations and e-commerce, scoped from your brief. Not a reseller program.',
    h1: 'White-Label Software Development Partner for Agencies',
    offer: 'Engineering for agencies: we build the custom software your client project needs, delivered under your brand.',
    intro: [
      'A white-label development partnership is an arrangement in which an agency sells a software project to its client and an engineering partner builds it on the agency\'s behalf, for delivery under the agency\'s brand. The agency stays the primary commercial partner for its client, on the terms agreed in the engagement.',
      'It is for digital, creative, marketing and web development agencies, product consultancies and small technology consultancies that have won, or are pitching, a project beyond their current engineering capacity or outside the technologies their team works in.',
      'Peregrine builds the custom software behind those projects: web applications, SaaS platforms, mobile apps, API integrations, e-commerce, and modernization of systems your client already runs. This is not a reseller program for an off-the-shelf product. If you want your own brandable product to sell to many customers, that is our SaaS development service.',
    ],
    whatWeBuild: [
      {
        title: 'Custom web applications',
        body: 'Client portals, dashboards, booking and admin tools built with Next.js and React, with the backend and authentication they need. Useful when your client\'s project has outgrown a website and become an application.',
      },
      {
        title: 'SaaS platforms',
        body: 'Multi-tenant products with roles, billing and an admin side, for a client that is launching or rebuilding a subscription product. Our real estate SaaS case study shows a platform re-architected to grow from 5 agents to 200+.',
        proof: ['scaling-real-estate-saas-platform'],
      },
      {
        title: 'Mobile apps with React Native',
        body: 'iOS and Android apps from one React Native codebase, sharing a backend with the web app. Our fleet tracking case study includes a React Native driver app with offline sync and a proof-of-delivery camera.',
        proof: ['logistics-fleet-tracking-platform'],
      },
      {
        title: 'API and third-party integrations',
        body: 'Connections between your client\'s product and the CRMs, payment providers, ERPs and vendor APIs it depends on, with retries and reconciliation. Our supply chain case study describes a carrier abstraction layer over 12 carrier APIs.',
        proof: ['supply-chain-visibility-platform'],
      },
      {
        title: 'E-commerce and Shopify',
        body: 'Custom Shopify apps, integrations between a store and the systems around it, headless storefronts and marketplace builds. Our marketplace case study covers a Next.js storefront with Stripe Connect split payments between vendors.',
        proof: ['multi-vendor-ecommerce-marketplace'],
      },
      {
        title: 'WordPress and Laravel builds',
        body: 'Custom WordPress themes, plugins and headless WordPress, and Laravel backends, APIs and admin panels, for agencies whose clients already run on these platforms.',
      },
      {
        title: 'Modernizing existing systems',
        body: 'Taking over a codebase your client already has: reviewing it first, then upgrading, stabilizing or replacing parts of it in stages while it stays in use.',
      },
      {
        title: 'Cloud hosting and deployment',
        body: 'Environments, deployment pipelines and monitoring on AWS or your client\'s existing hosting, so the project ships and can be released safely after launch.',
      },
    ],
    process: [
      { title: 'Send the brief', body: 'Share your client\'s brief, designs or specification through the project form or the quick project form. Partial briefs are fine.' },
      { title: 'Discovery call', body: 'A 30-minute technical call with an engineer to go through the brief, your client\'s constraints and the open questions.' },
      { title: 'Scope and estimate', body: 'A written scope and estimate. Larger builds start with a discovery sprint that produces a written technical plan before development.' },
      { title: 'Agree the engagement', body: 'Fixed scope, monthly retainer or a combination, plus confidentiality, client communication, branding and IP terms, all set out in the agreement.' },
      { title: 'Build in two-week sprints', body: 'Development in two-week sprints with a demo every week, so you can review progress and change priorities before your client sees it.' },
      { title: 'Test, hand over, support', body: 'Testing against the agreed scope, handover of what the scope lists, and ongoing changes or support as a monthly retainer if you need them.' },
    ],
    stack: ['Next.js', 'React', 'React Native', 'Node.js', 'Laravel', 'WordPress', 'Shopify', 'PostgreSQL', 'AWS'],
    // Deliberately empty: no published case study is white-label work for an agency.
    // Capability cards above link the case studies that show each kind of build.
    caseStudies: [],
    guides: ['laravel-upgrade-checklist', 'webhook-event-driven-integrations'],
    answers: {
      includes:
        'Peregrine\'s white-label development service is engineering for agencies: we build the custom software a client project needs, including web applications, SaaS platforms, React Native mobile apps, API integrations, Shopify and WordPress work, Laravel backends, modernization of existing systems and cloud deployment. Your agency stays the primary partner to its client, as agreed in each engagement.',
      timeline:
        'Peregrine sets the timeline for a white-label project after scoping, because it depends on the brief, whether we start from an existing codebase and how many systems are involved. Larger builds begin with a discovery sprint and a written technical plan, then run in two-week sprints with a weekly demo your team can review.',
      cost:
        'Peregrine works with agencies on fixed-scope projects, monthly retainers, or a combination, agreed after the discovery call. A fixed scope suits a client project with a written brief; a retainer suits ongoing work and support after launch. Cost depends on the scope, the integrations and the starting codebase, and we do not publish a price list.',
      work:
        'Peregrine has not published a case study of work delivered for an agency under its brand, and none of the case studies on this site is presented as white-label work. The capability cards above link to published case studies that show the same kinds of build: a SaaS rebuild, a React Native app, carrier integrations and a marketplace.',
    },
    glance: {
      delivered: 'Custom software for your agency\'s client project: web and mobile apps, SaaS platforms, integrations, e-commerce, modernization and deployment, under the terms agreed with your agency',
      // TODO(owner): typical timeline; omitted until stated on the site.
    },
    updated: '2026-10-21',
    faq: [
      {
        question: 'What is the difference between white-label development and a white-label reseller program?',
        answer: 'A reseller program lets you rebrand and sell a product that already exists. White-label development is custom work: we build software to your client\'s brief and your agency delivers it under its brand. Peregrine does not offer a reseller program. If you want a brandable product of your own to sell to many customers, see our SaaS development service.',
      },
      {
        question: 'Why would an agency use an engineering partner instead of hiring developers?',
        answer: 'Usually for capacity: a won project needs more engineering than the team has, and hiring for one project is slow and hard to undo. Agencies also bring in a partner for specialized work their team does not do often, such as integrations or mobile apps, and for continuity and support after launch. It is not automatically cheaper or better than hiring; it suits work that is uneven or specialized.',
      },
      {
        question: 'What do you need from our agency to get started?',
        answer: 'The client brief and any designs, specifications or wireframes, the deadline your client expects, the systems the project must connect to, and access details if it extends an existing system. Tell us also how you want communication with your client to work. Partial answers are fine; the discovery call covers the rest.',
      },
      {
        question: 'Can you work on a codebase our client already has?',
        answer: 'Yes. We start by reviewing the code, dependencies, tests and hosting to find what limits it, then propose whether to extend it, upgrade it or replace parts of it in stages. The review comes before the estimate for the main work, because unfamiliar code is hard to estimate without looking at it first.',
      },
      {
        question: 'How does communication run during the project?',
        answer: 'Larger builds run in two-week sprints with a demo every week, which is the point to review progress, change priorities or raise a concern before your client sees the work. Who attends demos, which channels are used and whether anyone from Peregrine speaks with your client directly are agreed at the start of each engagement.',
      },
      {
        question: 'How are confidentiality and branding handled?',
        answer: 'Confidentiality, who communicates with your client, how deliverables are branded and where the code is hosted during the build are set out in the agreement for each project, so they are settled before work starts rather than assumed. Bring your agency\'s requirements to the discovery call and we will say plainly what we can agree to.',
      },
      {
        // TODO(owner): see the proposed IP wording in the comment at the top of this entry.
        question: 'Who owns the code in a white-label project?',
        answer: 'Peregrine\'s position is that the client owns the IP rights to what Peregrine builds once the work is paid for. A white-label project has two clients in the chain, your agency and your end client, so the agreement for each project names which party receives those rights and when. Rights between your agency and your end client are a matter for your contract with them.',
      },
      {
        question: 'What happens after launch?',
        answer: 'What is handed over at the end, such as code, documentation and access, is listed in the scope. If your client needs changes, fixes or new features after launch, the work can continue as a monthly retainer, which is one of the engagement models we offer.',
      },
    ],
    heroCta: {
      primary: 'Discuss a White-Label Project',
      secondary: 'Send a project brief',
      note: 'Your first conversation is with an engineer. Bring the client brief, the deadline and the systems the project must connect to; confidentiality, branding and who speaks to your client are agreed before any work starts.',
    },
    cta: {
      heading: 'Discuss a White-Label Project',
      text: 'Tell us what your client needs, when they expect it and how you want communication to run. We reply with questions, not a quote, and scope the work from your brief.',
    },
    icon: 'ri-team-line',
  },
  {
    // PHP upgrade, migration and security-patch work (2026-10-27). Third-party facts come from
    // the PHP, Laravel and WordPress projects' own pages, read 2026-10-27; see
    // docs/content/sources/services-php-upgrade-migration.md. Peregrine has no published PHP
    // case study, so the page makes no project claims.
    // TODO(owner): add a case study here if a PHP, Laravel or WordPress upgrade can be published.
    slug: 'php-upgrade-migration',
    name: 'PHP Upgrade & Migration',
    serviceType: 'PHP application upgrade and migration',
    title: 'PHP Upgrade & Migration Services',
    metaDescription:
      'Upgrade legacy PHP, Laravel and WordPress systems with compatibility reviews, staged migrations, testing and production deployment planning.',
    h1: 'Upgrade Your PHP Application Without Starting Over',
    offer: 'Security patch assessments, staged PHP and Laravel upgrades, and ongoing maintenance for PHP applications.',
    intro: [
      'From urgent patch assessments to legacy PHP and Laravel migrations, we help teams assess compatibility, plan the upgrade and move toward a supported production environment.',
      'We work with teams in the US and Canada that run custom PHP applications, Laravel backends and WordPress sites with custom plugins. Our engineers work from our office in Noida, India, and the first step is a 30-minute technical discovery call with an engineer.',
    ],
    heroCta: {
      primary: 'Discuss a PHP Upgrade',
      secondary: 'See Our Upgrade Process',
      secondaryHref: '#process',
      note: `[PHP 8.2 upstream security support ends December 31, 2026](${PHP.supported}). The button opens a short form; please do not send passwords or server credentials through it.`,
    },
    whatWeBuild: [
      {
        title: 'Urgent security patch assessment',
        body: 'We identify which PHP versions and builds are running and where, and the deployment constraints around them. We check whether your host or Linux distribution has shipped a patched package and whether the application works on it, then plan a safe remediation and retest after it is applied.',
      },
      {
        title: 'Legacy PHP application migration',
        body: 'We inventory the PHP version, framework and every Composer package or plugin, identify deprecated APIs, removed functions and unsupported packages, and move the application to a supported release in controlled steps, each tested and released on its own.',
      },
      {
        title: 'Ongoing maintenance',
        body: 'A plan for runtime and dependency updates, coordination of security patches with your host or infrastructure team, and the monitoring, automated tests and release support that make each update routine.',
      },
    ],
    sections: [
      {
        id: 'what-we-modernize',
        placement: 'build',
        label: 'What we modernize',
        heading: 'What Kinds of PHP Systems We Modernize',
        items: [
          { title: 'Custom PHP applications', body: 'Plain PHP codebases, often written before Composer or a framework was in place, that rely on functions and behavior newer PHP versions have deprecated or removed.' },
          { title: 'Laravel backends and SaaS products', body: 'Applications several Laravel versions behind, where the framework, its packages and the PHP version have to move together. Our [Laravel upgrade checklist](/blog/laravel-upgrade-checklist) sets out the phases.' },
          { title: 'WordPress with custom plugins', body: 'Sites where WordPress core is current but custom or abandoned plugins and themes have not been tested on a newer PHP version.' },
          { title: 'PHP APIs and integrations', body: 'Backends that serve mobile apps, partners or webhooks, where a runtime change must not alter the responses other systems depend on.' },
          { title: 'Business portals and internal platforms', body: 'Customer portals, admin tools and back-office systems that staff use every day, where any maintenance window has to be planned and short.' },
          { title: 'Legacy systems with complex dependencies', body: 'Applications tied to particular PHP extensions, old database drivers, a specific server image or vendor SDKs that have not kept up. Here the dependency map is the first deliverable.' },
        ],
      },
      {
        id: 'why-not-just-change-the-version',
        placement: 'build',
        label: 'For CTOs and founders',
        heading: 'Why Not Just Change the PHP Version?',
        paragraphs: [
          'On most hosts, switching PHP versions is a menu option or one package change. The hard part is what it does to the application: the runtime sits under every library, extension and integration you use, and each has its own compatibility range. These are the areas we check before production is switched.',
        ],
        items: [
          { title: 'Composer dependencies', body: 'Each package declares the PHP versions it supports. An old lock file can block the new version, or install cleanly and fail at runtime.' },
          { title: 'Framework constraints', body: 'Laravel, Symfony and other frameworks each support a range of PHP versions, so the framework may have to move first or in step.' },
          { title: 'Removed and changed functions', body: 'Functions deprecated in one release are removed in a later one, and stricter type handling turns old warnings into errors.' },
          { title: 'Extensions', body: 'Every extension the code relies on has to be available, and maintained, for the new version on the target server.' },
          { title: 'Sessions and authentication', body: 'Session handlers, serialization settings, cookies and password hashing are where users notice a regression first.' },
          { title: 'Database drivers', body: 'Older drivers and connection options may be missing or behave differently on a newer runtime.' },
          { title: 'Payments and third-party APIs', body: 'Payment SDKs and vendor API clients have their own PHP requirements, and a change in HTTP client behavior can break a call that worked before.' },
          { title: 'Queues and cron jobs', body: 'Workers and scheduled jobs often run under a different PHP binary or configuration from the web server, and are easy to miss.' },
          { title: 'Web server configuration', body: 'PHP-FPM pools, Apache modules, Nginx settings and php.ini values have to be carried across and reviewed.' },
          { title: 'Regression risk', body: 'Without tests, the first sign of a broken path is often a customer report. Tests around the critical paths come before the switch.' },
        ],
        after: [
          'None of this means an upgrade has to be large. It means the work starts with an inventory, so the size of the job is known before production is touched.',
        ],
      },
      {
        id: 'php-support-status',
        placement: 'build',
        label: 'PHP support status',
        heading: 'Which PHP Versions Are Still Supported?',
        paragraphs: [
          `The PHP project publishes the support window of each branch on its [supported versions page](${PHP.supported}). As shown there on October 27, 2026:`,
        ],
        table: {
          columns: ['PHP branch', 'Active support until', 'Security support until', 'Status on October 27, 2026'],
          rows: [
            ['8.5', 'December 31, 2027', 'December 31, 2029', 'Active support'],
            ['8.4', 'December 31, 2026', 'December 31, 2028', 'Active support'],
            ['8.3', 'December 31, 2025', 'December 31, 2027', 'Security fixes only'],
            ['8.2', 'December 31, 2024', 'December 31, 2026', 'Security fixes only. Upcoming: security support ends December 31, 2026'],
          ],
        },
        after: [
          `PHP 8.2 is still supported today, and it received the October 21, 2026 security fixes in [PHP 8.2.35](${PHP.archive}). After December 31, 2026 the PHP project stops publishing security releases for it, so an application on 8.2 needs a plan for the move; our [PHP 8.2 end-of-life upgrade guide](/blog/php-8-2-end-of-life-upgrade-guide) compares 8.3, 8.4 and 8.5 as targets. PHP 8.6 is still a [release candidate](${PHP.archive}), not a production release, and [PHP 8.1 and older no longer receive updates](${PHP.archive}) from the PHP project.`,
          'For the October 2026 security releases, which versions are patched and what to check first, read our [PHP2Shell guide](/blog/php2shell-php-security-vulnerabilities-2026).',
        ],
        note: 'Dates read from php.net on October 27, 2026. The page changes with each release, so check it again before planning.',
      },
      {
        id: 'engagement-options',
        placement: 'start',
        label: 'Engagement options',
        heading: 'Ways to Work With Us on a PHP Upgrade',
        items: [
          { title: 'Security and upgrade assessment', body: 'A scoped review of the runtime, hosting, dependencies and code, ending in written findings: what is exposed, what blocks an upgrade and the order in which to fix it.' },
          { title: 'Defined migration project', body: 'An agreed move to a supported PHP version, and framework version where needed, delivered in tested steps with a rollback plan for each release.' },
          { title: 'Ongoing maintenance', body: 'Runtime and dependency updates, security patch coordination and release support after the application is current.' },
        ],
        after: [
          'Engagements are fixed-scope projects, monthly retainers, or a combination, agreed after the discovery call. The first step is a 30-minute technical discovery call with an engineer.',
        ],
      },
      {
        id: 'what-we-need',
        placement: 'start',
        label: 'Before the call',
        heading: 'What to Send Us',
        paragraphs: [
          'Send whatever you know. Incomplete is fine: anything missing becomes the first item on the call.',
        ],
        list: [
          'The website or application URL',
          'The PHP version, if you know it',
          'The framework or CMS and its version, for example Laravel 10 or WordPress',
          'Where it is hosted: shared hosting, a managed host, a VPS or a cloud provider',
          'Whether a staging environment exists that we could use later',
          'Known issues, errors or updates that are blocked',
          'Any deadline, such as a support end date or a notice from your host',
        ],
        note: 'Please do not send passwords, server credentials or code through the form. Access is arranged securely after the scope is agreed.',
      },
    ],
    process: [
      { title: 'Inventory what is running', body: 'Record the PHP version and build on every server, container and worker, plus the web server, extensions, framework, and Composer or plugin versions. For example, production on PHP-FPM, a queue worker on a different image, and a cron server nobody has listed.' },
      { title: 'Check advisories, support status and compatibility', body: 'Compare those versions with the PHP project\'s security releases and support dates, your host\'s or distribution\'s package status, and the PHP range each framework and package supports.' },
      { title: 'Map the blockers', body: 'List what stops the move: framework constraints, missing or unmaintained extensions, packages with no compatible release, and code that uses removed functions. For example, an abandoned PDF library or a plugin last updated for PHP 7.' },
      { title: 'Prepare a safe path', body: 'Add regression tests around the critical paths, confirm backups can be restored, set up a staging environment that matches production, and write down how each step is rolled back.' },
      { title: 'Patch or migrate in controlled steps', body: 'Apply the patched runtime, or move one version and one group of dependencies at a time, releasing each step through staging before production.' },
      { title: 'Validate and set up maintenance', body: 'Check the critical paths in production, watch error logs and monitoring, then agree how future PHP and dependency updates are planned and released.' },
    ],
    decision: {
      id: 'upgrade-or-migrate',
      label: 'Upgrade or migrate',
      heading: 'Upgrade or Migrate?',
      intro: 'The right first move depends on where the application stands today. This table shows how we would usually start in common situations. It is an aid for the conversation, not a prescription: the inventory of your system decides.',
      columns: ['Situation', 'Likely first action', 'Longer-term direction', 'What needs investigation'],
      rows: [
        ['Supported PHP branch with a patch available', 'Apply the patched release, or your host\'s or distribution\'s patched package, after a check in staging', 'Keep to a regular update schedule and plan the next branch before support ends', 'Whether the package you run includes the fix: vendor version numbers can differ from upstream ones'],
        ['Older release with vendor backports', 'Apply the vendor\'s backported package and confirm it covers the specific advisories', 'Move to a branch the PHP project still supports', 'What the backports cover and for how long'],
        ['End-of-life PHP with no suitable supported patch', `Reduce exposure: restrict or isolate the system, or take it offline until it is fixed, as [CISA](${CISA}) and the [UK NCSC](${NCSC}) advise for systems that cannot be updated`, 'Migrate to a supported PHP version, in stages if the code is far behind', 'Which code, extensions and packages block the move'],
        ['Legacy Laravel with abandoned dependencies', 'Find which packages block the next Laravel and PHP version, and their replacements', 'Upgrade in place one major version at a time, or replace parts in stages', 'Test coverage, changes made to framework code, and what each abandoned package does'],
        ['Custom PHP without reliable tests', 'Write tests around the critical paths before changing the runtime', 'Upgrade in steps, refactoring where the code is being changed anyway', 'Which paths matter most to the business, and which code uses removed or changed functions'],
        ['WordPress with incompatible themes or plugins', 'List each theme and plugin with its tested PHP range, and run the site on the target version in staging', 'Update, replace or rewrite what blocks the move, then keep core, plugins and PHP on a schedule', 'Custom plugin code, abandoned plugins and the PHP versions your host offers'],
      ],
      note: 'Typical starting points only. What applies to your application depends on what the inventory finds.',
    },
    references: {
      heading: 'What the PHP, Laravel and WordPress Projects Publish',
      intro: 'The version facts on this page come from the projects themselves. Each item links to its source, read on October 27, 2026.',
      items: [
        { text: 'On October 21, 2026 the PHP project released PHP 8.5.12, 8.4.27, 8.3.36 and 8.2.35 to fix two critical vulnerabilities that can allow unauthenticated remote code execution. PHP 8.1 and older no longer receive updates from the PHP project.', source: 'PHP: 2026 news archive', href: PHP.archive },
        { text: 'Laravel 12 supports PHP 8.2 to 8.5 and Laravel 13 supports PHP 8.3 to 8.5. Laravel provides bug fixes for 18 months and security fixes for 2 years after each release.', source: 'Laravel: Release notes', href: LARAVEL_RELEASES },
        { text: 'WordPress recommends PHP 8.3 or greater. It can run on PHP 7.4 or later in legacy environments, which are past end of life.', source: 'WordPress: Requirements', href: WP_REQUIREMENTS },
      ],
    },
    stack: ['PHP', 'Laravel', 'WordPress', 'Composer', 'PHPUnit', 'MySQL', 'PostgreSQL', 'Nginx', 'Apache', 'Docker', 'AWS'],
    caseStudies: [],
    guides: ['laravel-upgrade-checklist', 'php2shell-php-security-vulnerabilities-2026'],
    answers: {
      includes:
        'Peregrine\'s PHP upgrade and migration service covers three kinds of work: assessing an urgent security patch against your runtime and hosting, moving a legacy PHP, Laravel or WordPress application to a supported PHP release in controlled steps, and maintaining the runtime, dependencies and release process once the application is current.',
      timeline:
        'Peregrine does not quote a timeline before the inventory, because two applications on the same PHP version can need very different amounts of work. An urgent patch assessment is scoped to the patch. A migration is planned in steps that can each be released on their own, and larger work runs in two-week sprints with weekly demos.',
      cost:
        'Peregrine takes on PHP upgrades as fixed-scope projects, monthly retainers, or a combination, agreed after the discovery call. Cost depends on how far behind the versions are, the packages, plugins and integrations involved, and existing tests. We publish no price list. For the framework side, read [[guide]].',
      work:
        'Peregrine has not published a PHP upgrade case study, so this page makes no project claims about PHP work. Every published case study lists Node.js in its stack. Ask about your PHP version, framework and hosting on the discovery call, and an engineer will tell you plainly whether we are the right team.',
    },
    glance: {
      delivered: 'Security patch assessments, compatibility reviews, staged PHP and framework upgrades, regression testing, production release planning and ongoing maintenance',
      // TODO(owner): no timeline is stated; the inventory sets it.
    },
    updated: '2026-10-28',
    faq: [
      {
        question: 'Can you upgrade an application from PHP 5 or PHP 7?',
        answer: 'Yes, though usually not in one jump. Code written for PHP 5 or 7 often uses functions and behavior that later versions removed or changed, and its packages may have no release for current PHP. We inventory what blocks each step, add tests around the critical paths, and move in stages to a version the PHP project still supports.',
      },
      {
        question: 'Do we have to rewrite our Laravel application?',
        answer: 'Usually not. Most Laravel applications can be upgraded in place, one major version at a time, with tests written first. Replacing parts in stages makes sense when abandoned packages or heavily modified framework code block every step. A full rewrite is the riskiest route and the last resort.',
      },
      {
        question: 'Can you patch a security issue without rebuilding the application?',
        answer: 'Often, yes. If your PHP branch is still supported, the fix is a patched PHP release or your host\'s or distribution\'s patched package, checked against the application in staging first. Applying a runtime patch does not require a rebuild. The harder case is an end-of-life PHP version with no patch, where reducing exposure and a migration plan come first.',
      },
      {
        question: 'How do you avoid breaking production?',
        answer: 'By keeping every change small, tested and reversible: regression tests around the critical paths, a staging environment that matches production, backups that have been restored, a written rollback plan, and releases in steps. We check the critical paths again in production after each release. No upgrade is free of risk, so the plan is built to catch problems early.',
      },
      {
        question: 'Is PHP 8.2 safe to keep using until December 31, 2026?',
        answer: 'PHP 8.2 is in security-only support until December 31, 2026, according to php.net, and it received the October 21, 2026 security fixes in PHP 8.2.35. Running the patched 8.2 release is reasonable for now, but after that date the PHP project stops publishing security fixes for 8.2, so plan the move to a newer branch.',
      },
      {
        question: 'Should we move to PHP 8.4 or PHP 8.5?',
        answer: 'It depends on what your framework, extensions, plugins and host support. According to Laravel\'s release notes, Laravel 12 supports PHP 8.2 to 8.5 and Laravel 13 supports 8.3 to 8.5, and WordPress recommends PHP 8.3 or greater. We choose the newest version that every part of your stack supports, not the newest version for its own sake.',
      },
      {
        question: 'Will our WordPress plugins and theme work on a newer PHP version?',
        answer: 'WordPress itself recommends PHP 8.3 or greater, but each plugin and theme has its own compatibility. We list them with the PHP versions they are tested on, run the site on the target version in staging, and update, replace or fix whatever breaks before production is switched.',
      },
      {
        question: 'How is a PHP upgrade estimated?',
        answer: 'From the inventory: how far behind the PHP and framework versions are, how many packages, plugins and extensions are involved, how much of the code is covered by tests, and how hosting and deployment work. The scope is agreed after the discovery call as a fixed-scope project, a monthly retainer or a combination. We do not publish a price list.',
      },
      {
        question: 'Can we keep our current host?',
        answer: 'Often, yes, if the host offers a supported PHP version and lets you choose it. Some shared hosts limit versions or extensions, and managed hosts may patch PHP on their own schedule, so we check what yours supports first. If the host cannot run a supported version, moving is part of the plan and is agreed with you.',
      },
    ],
    cta: {
      heading: 'Planning a PHP Upgrade or Concerned About an Existing Application?',
      text: 'Tell us what you\'re running. We\'ll discuss the risks, compatibility requirements and a practical upgrade path.',
    },
    icon: 'ri-refresh-line',
  },
  {
    // Hiring-intent page for Laravel engineering (owner-approved content release, 2026-10-28).
    // Public-claim contract: engagement models, discovery call, Noida office and the four client
    // countries are owner-confirmed. No rates, availability, developer counts, profiles, trials,
    // time-zone hours or allocation guarantees. A more continuous allocation of engineering time
    // is only something that can be discussed and agreed. No Laravel case study is published, so
    // the page makes no project claims. Third-party facts: Laravel release notes and php.net,
    // read 2026-10-28 (docs/content/sources/services-hire-laravel-developers.md).
    slug: 'hire-laravel-developers',
    name: 'Laravel Engineering Support',
    serviceType: 'Laravel application development',
    title: 'Hire Laravel Developers for Your Project',
    metaDescription:
      'Need Laravel engineering support? Discuss SaaS backends, APIs, integrations, existing applications and ongoing development with Peregrine IT.',
    h1: 'Hire Laravel Developers for Your Next Project',
    offer: 'Laravel engineers for SaaS backends, APIs, integrations and existing applications, on a defined project or ongoing basis.',
    intro: [
      'Need reliable Laravel engineering capacity? Peregrine helps businesses build, improve and maintain Laravel applications through project-based and ongoing development engagements.',
      'The work is mostly SaaS development, APIs, integrations and ongoing engineering support, arranged as fixed-scope projects, monthly retainers, or a combination agreed after the discovery call. We work with SaaS founders, engineering teams, digital agencies and businesses that run on Laravel, including teams in the US, UK, Canada and Australia, from our office in Noida, India.',
    ],
    heroCta: {
      primary: 'Discuss Laravel Developer Requirements',
      secondary: 'Explore Laravel Development Services',
      secondaryHref: '/services/laravel-development',
      note: 'Your first conversation is a 30-minute technical discovery call with an engineer. The button opens a short form; please do not send passwords, server credentials or code through it.',
    },
    whatWeBuild: [
      { title: 'SaaS backends', body: 'Multi-tenant data models, roles, subscription billing with Stripe, and the background jobs a SaaS product needs for email, reports and imports.' },
      { title: 'REST APIs', body: 'Versioned REST APIs with authentication and rate limiting, serving a React or Next.js frontend, a mobile app or partner systems.' },
      { title: 'CRM and workflow integrations', body: 'Connections between a Laravel application and the CRM or workflow tools around it, with retries and checks that keep records in agreement on both sides.' },
      { title: 'Payments', body: 'Stripe subscriptions and one-time payments, with webhook handling that keeps access, invoices and renewals in sync and retries failed events.' },
      { title: 'Third-party services and webhooks', body: 'Email, SMS, file storage and vendor APIs, with verified webhook handling, safe reprocessing of repeated events and logging for calls that fail.' },
      { title: 'Authentication and permissions', body: 'Login, token-based API authentication, roles and permissions, and the policies that decide who can see and change each record.' },
      { title: 'Multi-tenant applications', body: 'Per-customer data scoping, configuration and roles, so one customer\'s data or settings cannot appear in another customer\'s account.' },
      { title: 'Queues and background jobs', body: 'Queued jobs with retries for slow or unreliable work, scheduled tasks, and a clear view of the jobs that fail.' },
      { title: 'Custom web applications', body: 'Portals, admin panels and internal tools built on Laravel, with audit logs and role-based access.' },
      { title: 'Database performance', body: 'Finding slow queries, missing indexes and repeated queries in MySQL or PostgreSQL, and adding Redis caching where it helps.' },
      { title: 'Legacy application maintenance', body: 'Fixes, dependency updates and small features for a Laravel application in production, released in steps that can each be rolled back. Older custom PHP systems are covered on our PHP engineering support page.' },
      { title: 'Laravel modernization', body: 'Moving an older Laravel version to a supported release one major version at a time, with tests added first. Runtime upgrades are covered by our PHP upgrade and migration service.' },
    ],
    sections: [
      {
        id: 'codebase-review',
        placement: 'start',
        label: 'Taking over a codebase',
        heading: 'What We Review When Taking Over a Laravel Codebase',
        paragraphs: [
          'Before changing an application someone else wrote, we look at what it runs on and how it reaches production. These are the areas we check.',
        ],
        items: [
          { title: 'Laravel version', body: `Which major version the application is on and whether it still receives security fixes, according to [Laravel's release notes](${LARAVEL_RELEASES}).` },
          { title: 'PHP runtime and patch status', body: `The PHP version on every server and worker, and whether it includes the latest security release for its branch. The PHP project lists each branch's dates on its [supported versions page](${PHP.supported}).` },
          { title: 'Composer packages', body: 'Each package\'s supported Laravel and PHP range, abandoned packages, and any package that has been modified in place.' },
          { title: 'Test coverage', body: 'Which critical paths have feature or integration tests, and which would show a regression only through a customer report.' },
          { title: 'Migrations', body: 'Whether the migrations rebuild the schema from scratch, and which schema changes need planning on a large table.' },
          { title: 'Queues and scheduled tasks', body: 'Workers, failed-job handling and scheduled tasks, which often run under a different process or server from the web application.' },
          { title: 'Authentication', body: 'How users and API clients sign in, how roles and permissions are enforced, and how sessions and tokens are stored.' },
          { title: 'Integrations', body: 'Payment, CRM, email and vendor APIs the application calls, the webhooks it receives, and what happens when one of them fails.' },
          { title: 'Deployment', body: 'Whether a staging environment and a deployment pipeline exist, or releases are made by hand on the server.' },
          { title: 'Error monitoring', body: 'Where errors and failed jobs are logged, who sees them, and whether anyone is alerted.' },
        ],
        after: [
          'The review ends in a written list of findings and an order of work. For applications several versions behind, our [Laravel upgrade checklist](/blog/laravel-upgrade-checklist) sets out the phases of an upgrade.',
        ],
      },
      {
        id: 'remote-collaboration',
        placement: 'start',
        label: 'Remote collaboration',
        heading: 'How Remote Collaboration Works',
        paragraphs: [
          'Our engineers work from our office in Noida, India. These are the working arrangements we agree with you at the start of an engagement.',
        ],
        list: [
          'Written requirements for each piece of work, so both sides agree what is being built before it starts.',
          'An agreed cadence for planning, progress updates and demos.',
          'Repository access arranged after the scope is agreed, in your repository or one agreed with you.',
          'Code review and testing before each change is merged and released.',
          'Milestones that can each be checked against the agreed scope.',
          'Meeting times are agreed with you.',
          'Documentation and a handover of what the scope lists, so your team can run and extend the application.',
        ],
      },
    ],
    process: [
      { title: 'Understand your goals', body: 'On the discovery call we go through what the application does, what you need from it next and the kind of help you are looking for.' },
      { title: 'Review the Laravel and PHP environment', body: 'Laravel and PHP versions, Composer packages, tests, queues and hosting, using the checklist on this page.' },
      { title: 'Identify code and deployment constraints', body: 'What limits change today: missing tests, abandoned packages, manual releases or parts of the code that nobody owns.' },
      { title: 'Agree scope, responsibilities and communication', body: 'What we work on, what your team keeps, who reviews and approves changes, and how and when we communicate.' },
      { title: 'Establish delivery and testing', body: 'How work moves from a branch to production: code review, the tests each change needs, staging and release.' },
      { title: 'Review milestones and next steps', body: 'Check each milestone against the scope, then agree the next piece of work, a handover or ongoing development.' },
    ],
    decision: {
      id: 'engagement-options',
      label: 'Engagement options',
      heading: 'Choose the Engagement That Fits the Work',
      intro: 'Laravel work can be arranged in several ways. This table shows what each option suits; the arrangement is agreed with you after the discovery call.',
      columns: ['Engagement', 'Suits', 'How it is arranged'],
      rows: [
        ['Defined project', 'A piece of work that can be written down: a new feature, an API, an integration or an upgrade', 'A fixed scope agreed after the discovery call; larger work runs in two-week sprints with weekly demos and ends in testing and handover'],
        ['Ongoing development retainer', 'An application in production with a steady flow of features, fixes and updates', 'A monthly retainer, with priorities reviewed at an agreed cadence'],
        ['Engineering capacity discussion', 'Teams exploring a more continuous allocation of engineering time, subject to an agreed arrangement', 'Discussed on the call and set out in writing if it suits both sides; nothing about allocation is assumed in advance'],
        ['White-label development', 'Agencies delivering a Laravel project to their own client', 'Delivered under your agency\'s brand on terms agreed per project; see [white-label development](/services/white-label-development)'],
      ],
      note: 'Engagements are fixed-scope projects, monthly retainers, or a combination, agreed after the discovery call.',
    },
    references: {
      heading: 'What Laravel and PHP Publish About Supported Versions',
      intro: 'Version facts on this page come from the projects themselves. Each item links to its source, read on October 28, 2026.',
      items: [
        { text: 'Laravel 11 supports PHP 8.2 to 8.4, and its security fixes ended on March 12, 2026. Laravel 12 supports PHP 8.2 to 8.5 and Laravel 13 supports PHP 8.3 to 8.5. Each release gets bug fixes for 18 months and security fixes for 2 years.', source: 'Laravel: Release notes', href: LARAVEL_RELEASES },
        { text: 'PHP 8.2 receives security fixes until December 31, 2026, PHP 8.3 until December 31, 2027 and PHP 8.4 until December 31, 2028.', source: 'PHP: Supported versions', href: PHP.supported },
      ],
    },
    stack: ['Laravel', 'PHP', 'MySQL', 'PostgreSQL', 'Redis', 'Laravel queues', 'Composer', 'PHPUnit', 'Stripe', 'Docker', 'AWS'],
    caseStudies: [],
    guides: ['laravel-upgrade-checklist', 'php-8-2-end-of-life-upgrade-guide'],
    answers: {
      includes:
        'Peregrine\'s Laravel engineering support covers SaaS backends, custom applications, REST APIs, CRM and payment integrations, authentication and permissions, queues, database performance, and the maintenance and modernization of existing Laravel applications. It can be a defined project, ongoing development on a monthly retainer, or a combination agreed after the discovery call.',
      timeline:
        'Peregrine sets the timeline after the discovery call and, for an existing application, after reviewing the codebase, because the work depends on the Laravel and PHP versions, the tests and how releases reach production. Joining an existing project follows the six steps below; larger work runs in two-week sprints with weekly demos.',
      cost:
        'Peregrine scopes Laravel work as fixed-scope projects, monthly retainers, or a combination, agreed after the discovery call. Cost depends on the scope, how long the work continues, the experience it needs, the codebase and its tests, and coordination with your team. We publish no rates. Upgrades: [[guide]].',
      work:
        'Peregrine has not published a Laravel case study yet, so this page makes no project claims about Laravel work. Every published case study lists Node.js in its stack. Ask about your Laravel application on the discovery call, and an engineer will tell you plainly whether we are the right team for it.',
    },
    glance: {
      delivered: 'Laravel engineering for new and existing applications: SaaS backends, APIs, integrations, maintenance and modernization, as a defined project, ongoing development or a combination',
    },
    updated: '2026-10-28',
    faq: [
      {
        question: 'Can you build APIs and integrations in Laravel?',
        answer: 'Yes. We build REST APIs with authentication, rate limiting and versioning for web and mobile frontends, and integrations with payment providers, CRMs and other third-party services, with queued retries and webhook handling for the calls that fail.',
      },
      {
        question: 'Can you provide ongoing Laravel support?',
        answer: 'Yes. Features, fixes and dependency updates can continue as a monthly retainer, with priorities reviewed at an agreed cadence. Ongoing work can follow a defined project or start on its own once we have reviewed the application.',
      },
      {
        question: 'Can your developers work with our in-house team?',
        answer: 'Yes. We agree at the start how the work fits your process: which repository we work in, how code is reviewed, how testing and releases work, and who sets priorities. Meeting times are agreed with you.',
      },
      {
        question: 'Can you work on our existing Laravel application?',
        answer: 'Yes. We start with a review of the Laravel and PHP versions, Composer packages, tests, queues and deployment, then agree what to change first. The application stays in use while changes are released in steps.',
      },
      {
        question: 'How is Laravel work estimated?',
        answer: 'Work is scoped as a fixed-scope project, a monthly retainer or a combination, agreed after the discovery call. The estimate depends on the scope, how long the work continues, the experience it needs, the condition of the codebase and its tests, and the coordination involved with your team. Existing applications are reviewed first. We do not publish rates.',
      },
      {
        question: 'Can we arrange a more dedicated engagement?',
        answer: 'It can be discussed. If your team is looking for a more continuous allocation of engineering time, raise it on the discovery call. Whether it suits both sides, and on what terms, is agreed in writing; nothing about allocation or availability is guaranteed in advance.',
      },
      {
        question: 'How are code access and confidentiality handled?',
        answer: 'Confidentiality and access are governed by the executed client agreement. Repository and server access is arranged after the scope is agreed, limited to what the work needs. Please do not send passwords, credentials or code through the contact form.',
      },
      {
        question: 'Can you upgrade older Laravel versions?',
        answer: 'Yes, usually one major version at a time, with tests added first. According to Laravel\'s release notes, Laravel 11 supports PHP 8.2 to 8.4 and its security fixes ended on March 12, 2026; Laravel 12 supports PHP 8.2 to 8.5 and Laravel 13 supports PHP 8.3 to 8.5. Our Laravel upgrade checklist, linked on this page, sets out the phases, and PHP runtime moves are covered by our PHP upgrade and migration service.',
      },
      {
        question: 'Do you provide maintenance after delivery?',
        answer: 'Yes, if you need it. What is handed over at the end, such as code, documentation and access, is listed in the scope. Fixes, updates and new features after delivery can continue as a monthly retainer.',
      },
    ],
    ipAnswer: 'IP ownership and assignment are governed by the executed client agreement.',
    cta: {
      heading: 'Need More Laravel Engineering Capacity?',
      text: 'Tell us what you\'re building, your current Laravel version if known, and the kind of assistance you need.',
    },
    icon: 'ri-user-add-line',
  },
  {
    // Hiring-intent page for PHP engineering (owner-approved content release, 2026-10-28). Led by
    // legacy applications, maintenance, modernization and migrations; new builds and Laravel are
    // secondary and point to /services/hire-laravel-developers. Same public-claim contract as
    // that page. No PHP case study is published, so no project claims. Third-party facts:
    // php.net and wordpress.org, read 2026-10-28 (docs/content/sources/services-hire-php-developers.md).
    slug: 'hire-php-developers',
    name: 'PHP Engineering Support',
    serviceType: 'PHP application development and maintenance',
    title: 'Hire PHP Developers for Custom & Legacy Apps',
    metaDescription:
      'Need PHP engineering support for custom applications, legacy platforms, integrations or ongoing development? Discuss your requirements with Peregrine IT.',
    h1: 'Hire PHP Developers for Your Application',
    offer: 'PHP engineers for legacy applications, maintenance, modernization and migrations, plus new custom PHP work.',
    intro: [
      'Running a PHP application that your business depends on? Peregrine maintains, stabilizes and modernizes custom and legacy PHP applications, moves them to supported PHP versions, and builds new features on them.',
      'Work is arranged as fixed-scope projects, monthly retainers, or a combination agreed after the discovery call. We work with businesses and agencies, including teams in the US, UK, Canada and Australia, from our office in Noida, India.',
    ],
    heroCta: {
      primary: 'Discuss PHP Developer Requirements',
      secondary: 'Explore PHP Upgrade Services',
      secondaryHref: '/services/php-upgrade-migration',
      note: 'Your first conversation is a 30-minute technical discovery call with an engineer. The button opens a short form; please do not send passwords, server credentials or code through it.',
    },
    whatWeBuild: [
      { title: 'Legacy maintenance', body: 'Fixes, security patches and dependency updates for applications whose original developers have moved on, released in small steps that can each be rolled back.' },
      { title: 'Runtime and framework migrations', body: 'Moving an application to a supported PHP version, and its framework or CMS with it, in tested steps while it stays in use.' },
      { title: 'Existing business portals', body: 'Customer portals, booking systems and back-office tools that staff and customers use every day, changed without long maintenance windows.' },
      { title: 'Custom PHP applications', body: 'Applications in plain PHP or a smaller framework, extended with new features within the structure the code already has.' },
      { title: 'Performance', body: 'Slow pages and reports traced to queries, missing indexes, caching or server configuration, measured before and after each change.' },
      { title: 'Integrations', body: 'Payment providers, CRMs, email services and vendor APIs connected to an existing PHP application, with retries and logging for the calls that fail.' },
      { title: 'PHP APIs', body: 'APIs that serve mobile apps, JavaScript frontends and partner systems, where the responses other systems depend on must not change by accident.' },
      { title: 'Custom WordPress functionality', body: 'Custom plugins, blocks and integrations where WordPress needs behavior that off-the-shelf plugins do not provide.' },
      { title: 'SaaS backends', body: 'Multi-tenant data, roles, billing and background jobs for subscription products on PHP. New SaaS work on Laravel is covered on our Laravel engineering support page.' },
      { title: 'Laravel applications', body: 'Maintenance and upgrades of Laravel applications. For new Laravel features, APIs and SaaS work, see Laravel engineering support.' },
    ],
    sections: [
      {
        id: 'legacy-code',
        placement: 'build',
        label: 'Legacy PHP',
        heading: 'Understanding Legacy PHP Code Before Changing It',
        paragraphs: [
          'Older PHP applications usually work, which is why they are still running. The risk is in changing them without knowing what they depend on. These are the areas we check before the first change.',
        ],
        items: [
          { title: 'Unsupported packages', body: 'Libraries with no release for current PHP, abandoned packages, and code copied into the project instead of installed through Composer.' },
          { title: 'Version compatibility', body: 'Functions and behavior that newer PHP versions have deprecated or removed, and stricter type handling that turns old warnings into errors.' },
          { title: 'Error handling', body: 'Suppressed errors, empty catch blocks and logs nobody reads, which hide problems until a user reports them.' },
          { title: 'Database drivers', body: 'Old database extensions and connection options that are missing or behave differently on a newer runtime.' },
          { title: 'Authentication', body: 'Hand-written login code, password hashing, sessions and cookies, where a regression locks users out first.' },
          { title: 'Deployment risk', body: 'Releases copied to the server by hand, no staging environment, or configuration that exists only on the production server.' },
          { title: 'Dependency upgrades', body: 'The order in which packages, extensions and the runtime can move, since each has its own supported range.' },
          { title: 'Regression testing', body: 'Tests around the paths that matter most to the business, written before the code or runtime changes.' },
        ],
        after: [
          'The findings come back in writing before the main work is estimated. When the PHP version itself has to move, our [PHP upgrade and migration service](/services/php-upgrade-migration) covers the staged upgrade.',
        ],
      },
      {
        id: 'php-security',
        placement: 'build',
        label: 'Security and supported versions',
        heading: 'PHP Security and Supported Versions',
        paragraphs: [
          `A PHP application should run on a branch the PHP project still supports and be updated when security releases come out. The PHP project publishes each branch's support dates on its [supported versions page](${PHP.supported}).`,
          `On October 21, 2026 the PHP project [released PHP 8.5.12, 8.4.27, 8.3.36 and 8.2.35](${PHP.archive}) to fix two critical vulnerabilities. Our [PHP2Shell guide](/blog/php2shell-php-security-vulnerabilities-2026) explains which versions are patched and what to check first.`,
          `[PHP 8.2 security support ends December 31, 2026](${PHP.supported}). Our [PHP 8.2 end-of-life upgrade guide](/blog/php-8-2-end-of-life-upgrade-guide) compares the target versions.`,
        ],
        note: 'Dates read from php.net on October 28, 2026. The pages change with each release, so check them again before planning.',
      },
      {
        id: 'php-or-laravel',
        placement: 'build',
        label: 'PHP or Laravel',
        heading: 'Do You Need a PHP Developer or a Laravel Developer?',
        paragraphs: [
          'Laravel is a framework written in PHP, so a Laravel developer is a PHP developer, but not every PHP application follows Laravel\'s conventions. Work on custom or legacy PHP means reading code with hand-written routing, direct database calls and older practices that a framework would have replaced. Laravel work happens inside the framework\'s conventions for routing, the database layer, queues, scheduling and testing.',
          'If your application runs on Laravel, or you are planning a new SaaS product or API on it, see [Hire Laravel developers](/services/hire-laravel-developers). If it is custom PHP, WordPress or an older framework, this page applies. Many applications are a mix, and the codebase review shows which experience the work needs.',
        ],
      },
      {
        id: 'engagement-models',
        placement: 'start',
        label: 'Engagement options',
        heading: 'Ways to Engage PHP Engineers',
        items: [
          { title: 'Defined project', body: 'A fixed scope agreed after the discovery call, such as a stabilization, a migration to a supported PHP version or a new feature, delivered in tested steps.' },
          { title: 'Ongoing maintenance retainer', body: 'A monthly retainer for fixes, dependency and runtime updates, security patch coordination and small features, with priorities reviewed at an agreed cadence.' },
          { title: 'Engineering capacity discussion', body: 'For teams exploring a more continuous allocation of PHP engineering time, subject to an agreed arrangement. It is discussed on the call and set out in writing if it suits both sides.' },
          { title: 'White-label development', body: 'For agencies delivering a PHP or WordPress project to their own client, under the agency\'s brand. See [white-label development](/services/white-label-development).' },
        ],
        after: [
          'Engagements are fixed-scope projects, monthly retainers, or a combination, agreed after the discovery call.',
        ],
      },
    ],
    process: [
      { title: 'Discovery call', body: 'A 30-minute technical call with an engineer about what the application does, what is going wrong or needs to change, and any deadline.' },
      { title: 'Review the code and hosting', body: 'PHP version, packages, error logs, tests and how releases reach production, using the legacy checklist on this page.' },
      { title: 'Agree scope and engagement', body: 'A written scope as a defined project, a monthly retainer or a combination, with access arranged once it is agreed.' },
      { title: 'Stabilize first', body: 'Tests around the critical paths, error logging that someone reads, and a staging environment before larger changes.' },
      { title: 'Change in small releases', body: 'Fixes, upgrades and features released one step at a time, each tested in staging and able to be rolled back.' },
      { title: 'Maintain or hand over', body: 'Continue with updates on a retainer, or hand over code, documentation and access as the scope lists.' },
    ],
    decision: {
      id: 'new-or-existing',
      label: 'New or existing',
      heading: 'New Development or Work on an Existing Application?',
      intro: 'Most PHP work starts from an application that already exists. This table shows how we would usually begin in each situation and what helps us start; the review of your code decides.',
      columns: ['Situation', 'Typical first step', 'What we need from you'],
      rows: [
        ['Legacy stabilization', 'An inventory of the PHP version, packages and errors, and tests around the critical paths before anything changes', 'Error reports or logs, the hosting setup and the parts of the application that matter most to the business'],
        ['Ongoing maintenance', 'Agree an update and release routine, then work through fixes and updates on a monthly retainer', 'Known issues, who approves releases and how urgent problems reach us'],
        ['Modernization', 'A compatibility review of the runtime, framework and dependencies that ends in a staged plan; see [PHP upgrade & migration](/services/php-upgrade-migration)', 'The PHP and framework versions, your host\'s options and any support end date you are working to'],
        ['Enhancement of an existing application', 'A review of the code around the feature, then one change built, tested and released through your process', 'The feature description and how releases work today; repository access once the scope is agreed'],
        ['New custom application', 'A discovery sprint that maps requirements and designs the data model, ending in a written technical plan', 'The goal, the users and their workflows, and the systems it must connect to'],
      ],
      note: 'Typical starting points only; what applies depends on what we find in the code.',
    },
    references: {
      heading: 'What the PHP and WordPress Projects Publish',
      intro: 'Version facts on this page come from the projects themselves. Each item links to its source, read on October 28, 2026.',
      items: [
        { text: 'PHP 8.2 receives security fixes until December 31, 2026, PHP 8.3 until December 31, 2027, PHP 8.4 until December 31, 2028 and PHP 8.5 until December 31, 2029.', source: 'PHP: Supported versions', href: PHP.supported },
        { text: 'On October 21, 2026 the PHP project released PHP 8.5.12, 8.4.27, 8.3.36 and 8.2.35 to fix two critical vulnerabilities that can allow unauthenticated remote code execution.', source: 'PHP: 2026 news archive', href: PHP.archive },
        { text: 'WordPress recommends PHP 8.3 or greater.', source: 'WordPress: Requirements', href: WP_REQUIREMENTS },
      ],
    },
    stack: ['PHP', 'Composer', 'PHPUnit', 'MySQL', 'PostgreSQL', 'Laravel', 'WordPress', 'Nginx', 'Apache', 'Docker', 'AWS'],
    caseStudies: [],
    guides: ['php-8-2-end-of-life-upgrade-guide', 'php2shell-php-security-vulnerabilities-2026'],
    answers: {
      includes:
        'Peregrine\'s PHP engineering support is mainly work on existing applications: legacy maintenance, stabilization, migrations to a supported PHP version, performance fixes, integrations and new features for business portals and custom PHP code. It also covers custom WordPress functionality and new PHP applications, as fixed-scope projects, monthly retainers or a combination.',
      timeline:
        'Peregrine sets the timeline after the discovery call and a review of the code, because two PHP applications of a similar size can need very different amounts of work. Changes to existing applications are split into small releases; new applications start with a discovery sprint, and larger work runs in two-week sprints with weekly demos.',
      cost:
        'Peregrine scopes PHP work as fixed-scope projects, monthly retainers, or a combination, agreed after the discovery call. Cost depends on the codebase\'s condition and tests, its complexity, the integrations, the maintenance burden and how long work continues. We publish no rates. For PHP 8.2, read [[guide]].',
      work:
        'Peregrine has not published a PHP case study, so this page makes no project claims about PHP work. Every published case study lists Node.js in its stack. Ask about your PHP version, framework and hosting on the discovery call, and an engineer will tell you plainly whether we are the right team.',
    },
    glance: {
      delivered: 'Engineering for existing and new PHP applications: legacy maintenance, stabilization, migrations to a supported runtime, performance, integrations and new features',
    },
    updated: '2026-10-28',
    faq: [
      {
        question: 'Can you work on PHP 5 or PHP 7 systems?',
        answer: 'Yes. We start by finding what the code depends on: functions that later PHP versions removed, packages with no current release, extensions and database drivers. Tests go around the critical paths first, then the system moves in stages to a version the PHP project still supports.',
      },
      {
        question: 'Can you take over code written by another vendor?',
        answer: 'Yes. We review the code, dependencies, tests, hosting and documentation first and tell you in writing what we found before estimating the main work. A handover from the previous vendor helps, but we can start from repository and server access once the scope is agreed.',
      },
      {
        question: 'Do you work on custom PHP without Laravel?',
        answer: 'Yes. Many business applications are plain PHP or use a smaller framework. We work within the structure the code already has, add tests around the parts we change, and introduce Composer or a framework only where it makes later work safer.',
      },
      {
        question: 'Will our WordPress plugins and custom code work on a newer PHP version?',
        answer: 'Not necessarily. WordPress itself recommends PHP 8.3 or greater, according to its requirements page, but each plugin, theme and piece of custom code has its own compatibility. We list them with the PHP versions they are tested on, run the site on the target version in staging and fix or replace what breaks.',
      },
      {
        question: 'Do you offer ongoing PHP support?',
        answer: 'Yes, as a monthly retainer: fixes, dependency and runtime updates, security patch coordination and small features, with priorities reviewed at an agreed cadence. It can follow a defined project or start after a review of the application.',
      },
      {
        question: 'How do we get an estimate?',
        answer: 'Start with the 30-minute discovery call. For an existing application we usually review the code before estimating the main work, because its condition changes the effort more than its size. The scope is then agreed as a fixed-scope project, a monthly retainer or a combination. We do not publish rates.',
      },
      {
        question: 'Our PHP version needs a security update. Where should we start?',
        answer: 'With an inventory of which PHP versions run where, and whether your host or Linux distribution has shipped a patched package. Security-driven patches and upgrades are covered by our PHP upgrade and migration service, which starts with that inventory.',
      },
    ],
    ipAnswer: 'IP ownership and assignment are governed by the executed client agreement.',
    cta: {
      heading: 'Need Help Building or Maintaining a PHP Application?',
      text: 'Tell us what the application does, the PHP version and framework if you know them, and the kind of help you need.',
    },
    icon: 'ri-stack-line',
  },
];

/** Every service page: core services first, then technology pages. */
export const services: Service[] = [...coreServiceList, ...technologyServices];
export const coreServices = coreServiceList;
export { technologyServices };

export function getService(slug: string): Service {
  const service = services.find((s) => s.slug === slug);
  if (!service) throw new Error(`Unknown service: ${slug}`);
  return service;
}

// ---------------------------------------------------------------------------------------
// Buyer guidance (Sprint 2). Vendor-neutral: who a service suits, what changes the effort,
// what to prepare. These are not claims about Peregrine's past work. Where an item does
// state something about Peregrine it repeats a fact already on that page (for example
// "no case study is published") and says so in a comment.
// No prices, no durations, no named Odoo integrations, no MLS approval timelines.
// ---------------------------------------------------------------------------------------

const coreBuyerGuides: Record<string, BuyerGuide> = {
  'saas-development': {
    fit: [
      'You are building a subscription product that many customers will use from one platform, each with their own data, users and settings.',
      'An MVP works for the first customers and is starting to fail as accounts, data or traffic grow.',
      'Billing, roles, tenant isolation and integrations need to be designed together instead of added one at a time.',
      'You want to own a white-label platform that your customers run under their own brand and domain, rather than resell someone else\'s product.',
    ],
    notFit: [
      { text: 'An existing product meets the need with configuration. Buying is usually cheaper than building; our brokerage comparison shows how to weigh it:', link: { href: '/blog/custom-saas-vs-off-the-shelf-crm-for-brokerages', label: 'custom SaaS vs off-the-shelf CRM' } },
      { text: 'You need a clickable prototype to test an idea with users. A design prototype or a no-code tool gets you there for less. If you have already built one with an AI tool and it now needs to be production-ready, see', link: { href: '/services/ai-app-to-production', label: 'AI app to production' } },
    ],
    scope: [
      { factor: 'Tenancy model', effect: 'How isolated each customer\'s data must be, and whether tenants get their own configuration, branding or domain. This is the hardest decision to change later.' },
      { factor: 'Roles and permissions', effect: 'The number of roles, and whether customers define their own. Each role multiplies the screens and the access rules to test.' },
      { factor: 'Who gets paid', effect: 'Charging your tenants a subscription is a billing integration. Letting tenants take payments from their own customers through your platform adds connected payment accounts, onboarding and payouts.' },
      { factor: 'Billing', effect: 'Flat plans are small. Usage-based pricing, trials, invoicing, tax handling and split payments between parties each add work.' },
      { factor: 'Integrations', effect: 'Every third-party system your customers expect on day one is its own piece of work, sized by the quality of that system\'s API.' },
      { factor: 'Data volume and search', effect: 'Whether users filter thousands of records or millions decides if a search index and a cache are needed beside the database.' },
      { factor: 'Mobile apps', effect: 'Native iOS and Android apps beside the web app add a second client to build, test and release.' },
      { factor: 'Compliance', effect: 'Requirements such as HIPAA or SOC 2 constrain hosting, logging, access control and how data is encrypted.' },
      { factor: 'Existing product', effect: 'Rebuilding while customers stay live means staged migration and running old and new side by side.' },
    ],
    firstPhase:
      'A sensible first phase fixes the data model, tenancy and roles, then delivers one workflow a real customer can use from sign-up to payment. Features are easy to add later; tenancy and billing are costly to change once customers are on the platform.',
    bring: [
      'Who your customers are and what one customer account contains: users, data and settings.',
      'The three or four workflows the product cannot launch without.',
      'The pricing model you intend: plans, per seat, usage or a mix.',
      'For a white-label product: what each customer may brand (logo, colors, domain, email sender) and whether customers take payments through the platform.',
      'The integrations customers will expect on day one.',
      'For an existing product: the stack, hosting, customer and record counts, and where it fails today.',
      'Any regulatory requirement, such as HIPAA or SOC 2.',
    ],
  },
  'api-integration': {
    fit: [
      'Two or more systems hold the same records and staff re-key or reconcile them by hand.',
      'Your product must connect to many vendors of the same kind, such as carriers, payroll providers or MLS boards, and present one model to your users.',
      'An existing integration loses or duplicates records and nobody notices until a customer does.',
      'You need to offer your own API to partners or customers.',
    ],
    notFit: [
      { text: 'Both systems are covered by a native connector or an automation tool, and volumes are low. That route is cheaper than custom code.' },
      { text: 'One system has no API and no export, and its vendor will provide neither. Access has to be resolved before any build.' },
    ],
    scope: [
      { factor: 'Number of systems', effect: 'Each system is its own adapter. The effort per system depends on its API documentation, authentication and whether a sandbox exists.' },
      { factor: 'Direction and ownership', effect: 'One-way sync is far simpler than two-way. Two-way needs a rule for which system owns each field and how conflicts are settled.' },
      { factor: 'Volume and timing', effect: 'Records per day, and whether changes must arrive in seconds (webhooks) or can wait for a batch, decide queueing and rate-limit handling.' },
      { factor: 'Failure handling', effect: 'What must happen when a system is down: retries, duplicate protection and a reconciliation job that makes silent drift visible.' },
      { factor: 'Data mapping', effect: 'How different the two data models are, and whether records can be matched when the systems share no identifier.' },
      { factor: 'Vendor access', effect: 'Partner programs, API keys and approvals are granted by the vendor on the vendor\'s schedule.' },
    ],
    firstPhase:
      'A sensible first phase is one system and one record type moving in one direction, with retries and a reconciliation report. It proves access, data quality and error handling before the remaining systems are added.',
    bring: [
      'The list of systems, their API documentation, and whether you hold sandbox or test accounts.',
      'For each record type: which system owns it and which direction it should move.',
      'Volumes: records on a normal day and on the busiest day.',
      'A few real sample records from each system, anonymized if needed.',
      'What happens today when the systems disagree, and who fixes it.',
      'Any vendor approval or partner agreement that is in place or still needed.',
    ],
  },
  'mls-idx-integration': {
    fit: [
      'You need listings from one or more MLS boards inside a product you control: a brokerage platform, an agent-website product, a proptech app or an internal tool.',
      'You use a turnkey IDX vendor and have hit a limit: search you cannot customize, data you cannot store beside your own, or per-agent fees that grow with the business.',
      'You are moving a working RETS integration to the RESO Web API and search has to stay up while you do it.',
    ],
    notFit: [
      { text: 'You want listing search on an existing brokerage website soon, and standard search pages are enough. A turnkey IDX vendor is the faster and cheaper route:', link: { href: '/blog/idx-vendor-vs-custom-build', label: 'IDX vendor or custom build' } },
      { text: 'You have no broker or MLS relationship yet, so no path to a data license. Start with access:', link: { href: '/blog/how-to-get-mls-data-access', label: 'how to get MLS data access' } },
    ],
    scope: [
      { factor: 'Number of MLS boards', effect: 'Each board is a separate license, feed, field mapping and set of display rules, so effort grows with every board added.' },
      { factor: 'Feed type per board', effect: 'RESO Web API, legacy RETS or, in Canada, CREA DDF. Each needs its own ingestion code, and older RETS feeds are polled on a schedule.' },
      { factor: 'License type and display rules', effect: 'IDX, VOW and back-office licenses allow different fields, statuses and refresh intervals. The rules shape the schema and the sync.' },
      { factor: 'Listing volume and freshness', effect: 'The number of listings and photos, and how soon a status change must appear, drive sync design, index size and media storage.' },
      { factor: 'What sits on top', effect: 'Search alone is the smallest build. Map search, saved searches and alerts, agent websites, lead routing and valuation each add to it.' },
      { factor: 'Existing pipeline', effect: 'Taking over a feed that already runs means working with its schema and its data-quality problems instead of starting clean.' },
    ],
    firstPhase:
      'A sensible first phase is one board, end to end: ingestion, field mapping, a search index and a basic results page over real data. It exposes license and data-quality problems early, and adding the second board then shows what multi-board normalization will take.',
    bring: [
      'The MLS boards or markets you need, and which of them you already have a license or broker relationship with.',
      'Any feed credentials or vendor documentation you hold, and whether each feed is RESO Web API or RETS.',
      'The license type you have or are applying for (IDX, VOW or back office) and a copy of its display rules.',
      'What users must be able to do: filters, map search, saved searches, alerts, agent sites, lead routing.',
      'The systems the listings must feed: CRM, website, mobile app, reporting.',
      'For an existing integration: what breaks today (stale statuses, slow search, failed syncs) and rough listing counts.',
    ],
  },
  'investor-portal-development': {
    fit: [
      'Investor relations run on email, shared folders and quarterly PDF packages, and preparing them takes your team days every quarter.',
      'Investors hold positions through several funds, co-investments or SPVs, and each must see only their own holdings and documents.',
      'You need to know who opened which document, or to send capital calls and subscription documents for signature from one place.',
      'You have evaluated off-the-shelf portals and they do not fit your participation structures, calculations or the systems the portal must connect to.',
    ],
    notFit: [
      { text: 'Your fund structure and reports fit a standard investor portal product. Buying one is usually faster and cheaper than building:', link: { href: '/blog/investor-portal-vs-file-sharing', label: 'investor portal vs file sharing' } },
      { text: 'You need fund accounting or a general ledger. A portal presents and distributes figures; it does not replace the system that produces them.' },
      { text: 'You have a handful of investors in a single vehicle and no document-security requirement beyond controlled sharing.' },
    ],
    scope: [
      { factor: 'Participation structures', effect: 'Funds, co-investments, SPVs and delegates such as family office administrators define the permission model, which drives most of the work.' },
      { factor: 'Roles', effect: 'The number of role types (investors, general partners, legal, auditors, your own team) and who is allowed to grant access.' },
      { factor: 'Document controls', effect: 'Per-investor watermarking, download restrictions, versioning, audit trail and retention rules each add to the document system.' },
      { factor: 'Where calculations live', effect: 'Computing IRR, equity multiple and waterfalls inside the portal is much more work than importing figures your accounting system already produces.' },
      { factor: 'Workflows', effect: 'Capital calls, subscription documents, e-signature and distribution notices are each a workflow with its own states and notifications.' },
      { factor: 'Migration', effect: 'The years of historical documents to move, and whether investor records live in a system or in spreadsheets.' },
      { factor: 'Integrations', effect: 'Connections to accounting or fund administration, e-signature, CRM and single sign-on.' },
    ],
    firstPhase:
      'A sensible first phase is the access model plus read-only documents: investors log in and see only their own holdings and files, with every access logged. Reporting and capital call workflows build on that model, so settling it first avoids rework.',
    bring: [
      'A sketch of your structure: funds, co-investments, SPVs, and the kinds of investor and delegate in each.',
      'One anonymized example of each document investors receive: K-1, distribution notice, capital call, quarterly report.',
      'How IRR, equity multiple and waterfall figures are produced today, and in which system.',
      'The number of investors and roughly how many years of documents have to move.',
      'The systems the portal must connect to: accounting or fund administration, e-signature, CRM.',
      'Security or compliance requirements set by your investors or counsel.',
    ],
  },
  'ai-automation': {
    fit: [
      'A specific, repeated task consumes staff time: reading documents, answering the same questions, qualifying leads or searching records.',
      'You have historical data or documents for that task and can say what a correct result looks like.',
      'A person can review the uncertain cases, so the automation does not have to be right every time.',
    ],
    notFit: [
      { text: 'The goal is to "add AI" with no workflow chosen and no measure of success. Pick the problem first.' },
      { text: 'Every result must be correct with no human review, in a domain where an error is costly. Design for review or do not automate that step.' },
      { text: 'There is no data to test against and none can be collected.' },
    ],
    scope: [
      { factor: 'Task and accuracy target', effect: 'What "good enough" means and what an error costs. A higher target means more evaluation, more review tooling and more iteration.' },
      { factor: 'Data', effect: 'Volume, format and quality of the inputs, and whether examples with known correct answers exist to measure against.' },
      { factor: 'Approach', effect: 'A hosted language model, retrieval over your own documents, a trained model or plain rules differ in build effort and in running cost.' },
      { factor: 'Human review', effect: 'Confidence thresholds, a review queue and a log of every automated decision are a large part of a production build.' },
      { factor: 'Where results go', effect: 'Writing results into a CRM, claims system or other tool is integration work on top of the model.' },
      { factor: 'Data restrictions', effect: 'Whether data may be sent to a third-party model provider, and rules for personal or health data, narrow the options.' },
      { factor: 'Running cost', effect: 'Model providers charge per request, so cost scales with volume and is paid to the provider, not to the builder.' },
    ],
    firstPhase:
      'A sensible first phase is a short prototype on a sample of your own data, measured against an accuracy target agreed beforehand. It tells you whether the approach works before a production build is committed.',
    bring: [
      'One workflow described step by step, and how long it takes today.',
      'A sample of real inputs, anonymized if needed, with the correct outcome for each.',
      'What a wrong result costs, and who would review the uncertain ones.',
      'The systems the result has to be written to.',
      'What data may and may not leave your environment.',
      'Volume: items per day.',
    ],
  },
  'ai-app-to-production': {
    fit: [
      'You have a prototype or a working app built with an AI coding tool or app builder, and it now has to be ready for real users, data or payments.',
      'The app works in a demo, but something specific blocks launch: deployment, authentication, data access, payments or reliability.',
      'You want an engineering view of what to keep, fix or rebuild before spending more on the current code.',
      'You plan to keep developing after launch, with AI tools or without, and want tests and a deployment pipeline under the product.',
    ],
    notFit: [
      { text: 'You are still testing whether the idea works with users. Keep building in the AI tool; it is the cheaper way to learn.' },
      { text: 'You want a new product designed and built from the start, with no existing code to keep. That is a new build:', link: { href: '/services/saas-development', label: 'SaaS development' } },
      { text: 'You want AI features such as natural-language search, assistants or document extraction added to a product. See', link: { href: '/services/ai-automation', label: 'AI automation' } },
      { text: 'You need a formal penetration test report or a compliance attestation. That comes from a specialist security firm; this is an engineering review and remediation, not a certification.' },
    ],
    scope: [
      { factor: 'Distance from launch', effect: 'Whether the app runs only locally or in the builder\'s preview, is deployed but unused, or already has paying users. Live users add staging, migrations and staged releases.' },
      { factor: 'Size and roles', effect: 'The number of screens, workflows and user roles. Each role multiplies the access rules to write and test.' },
      { factor: 'Data and tenancy', effect: 'Whether customers share one database, and how sensitive the data is. Personal, health or financial data raises the bar for access control, logging and backups.' },
      { factor: 'Integrations', effect: 'Each payment provider, email service, AI API or other third-party system is its own piece of work, sized by how it fails and how it is called.' },
      { factor: 'How much can be kept', effect: 'The review decides how much of the code stays. Keeping more means less work, but only where the kept code can be tested and trusted.' },
      { factor: 'Hosting', effect: 'Staying on the platform the app was built on, or moving to your own hosting and database, changes the deployment and migration work.' },
      { factor: 'Launch requirements', effect: 'What must be true on launch day, and what can follow later. A short must-have list keeps the first phase small.' },
    ],
    firstPhase:
      'A sensible first phase is the scoped review, followed by the fixes that block launch: access control and data isolation, payment handling, and a deployment pipeline with tests around those paths. Further improvements can follow once real users are on the app and you can see what they actually use.',
    bring: [
      'A short overview of what the app does and who uses it.',
      'The tool or platform it was built with, such as Lovable, Cursor, Replit, Bolt, Claude Code or v0.',
      'Where it stands: running locally, on a preview link, or live with users.',
      'The main blockers, in your own words.',
      'What must work on launch day.',
      'The hosting and database, if you know them.',
      'Your timeline, and any date that cannot move.',
      'No code, passwords or API keys. Access to the repository and hosting is arranged securely after the scope is agreed.',
    ],
  },
  'cloud-devops': {
    fit: [
      'Releases are manual, slow or risky, and the team avoids deploying.',
      'The platform slows down or fails under load, or you are about to onboard far more customers or traffic.',
      'Cloud costs are rising faster than usage and nobody can say why.',
      'You have to move hosting or split environments without taking the product offline.',
    ],
    notFit: [
      // True of the site: no SLA or on-call terms are published anywhere (GO-NO-GO.md section 2).
      { text: 'You need a managed service provider with published SLA and round-the-clock on-call terms. This site publishes neither.' },
      { text: 'The application itself is the bottleneck, for example its queries or data model. Infrastructure alone will not fix that; an architecture audit comes first.' },
    ],
    scope: [
      { factor: 'Current state', effect: 'Which cloud, how many environments, and whether infrastructure is defined as code or was built by hand in a console.' },
      { factor: 'Services and data', effect: 'The number of services and databases, and how much data has to move.' },
      { factor: 'Downtime tolerance', effect: 'A migration with a maintenance window is simpler than one that must run old and new side by side with a staged switch.' },
      { factor: 'Compliance', effect: 'HIPAA, SOC 2 and similar requirements add logging, access control, encryption and evidence that has to be kept.' },
      { factor: 'Release process', effect: 'Existing automated tests make a deployment pipeline quick to add. Without tests, safe automated releases need them first.' },
      { factor: 'Traffic profile', effect: 'Steady or spiky load and the peak you expect set the scaling design and the load-test targets.' },
      { factor: 'Who runs it afterwards', effect: 'The experience of the team taking over decides how much documentation, alerting and runbook work is needed.' },
    ],
    firstPhase:
      'A sensible first phase is an assessment of hosting, release process, costs and recent incidents that ends with the few changes that matter most, in order. A deployment pipeline for one service is often the first, because it makes every later change safer.',
    bring: [
      'An architecture diagram, or a list of services and databases and where each runs.',
      'The last three months of cloud bills.',
      'How a release happens today, step by step.',
      'Recent incidents: what failed and how long recovery took.',
      'Expected growth in customers, traffic or data over the next year.',
      'Compliance requirements, and who will operate the system after handover.',
    ],
  },
  'odoo-erp': {
    fit: [
      'You run Odoo, or have decided on it, and need behavior that configuration alone does not provide.',
      'Odoo must exchange orders, stock, customers or invoices with another system, such as an online store, a warehouse or a finance tool.',
      'You are moving from spreadsheets or a legacy system and need the data cleaned, imported and the cut-over rehearsed.',
    ],
    notFit: [
      { text: 'Standard Odoo modules with default settings meet the need. A packaged implementation will cost less than custom work:', link: { href: '/blog/odoo-implementation-cost', label: 'Odoo implementation cost' } },
      { text: 'You have not chosen an ERP yet and want a vendor-neutral selection exercise. This page covers Odoo only.' },
      // Repeats the page's own statement: no Odoo case study is published.
      { text: 'You need a published Odoo reference project before shortlisting a firm. Peregrine has none published.' },
    ],
    scope: [
      { factor: 'Edition and hosting', effect: 'Community or Enterprise, and where Odoo is hosted. The hosting option and plan decide whether custom modules can be installed and whether the external API is available.' },
      { factor: 'Odoo version', effect: 'How far the installation is from the current release. Odoo\'s APIs and module structure change between versions.' },
      { factor: 'Distance from standard', effect: 'How far the requirement departs from what the module already does. Every customization is code to maintain through upgrades.' },
      { factor: 'Integrations', effect: 'For each system: whether it has an API, the direction of the sync, which system owns each record, and the volume.' },
      { factor: 'Data migration', effect: 'The number of record types, their quality, how much history comes across, and opening balances for accounting.' },
      { factor: 'Existing customizations', effect: 'Studio changes and third-party apps already installed that new work has to coexist with.' },
    ],
    firstPhase:
      'A sensible first phase is one module change or one integration, taken through a trial migration and user testing on a copy of your database. It shows how your data and existing customizations behave before a larger program is committed.',
    bring: [
      'Your Odoo version, edition (Community or Enterprise) and where it is hosted.',
      'The modules you use, and any Studio customizations or third-party apps already installed.',
      'The process you want changed, written as the steps a user takes today and the steps you want instead.',
      'For each system to connect: its name, whether it has an API, and which system should own each record.',
      'Sample exports of the data to migrate, with rough record counts.',
      'Your go-live constraint, such as a financial year end or a peak season to avoid.',
    ],
  },
  'white-label-development': {
    fit: [
      'Your agency has won, or is pitching, a client project that needs custom software beyond its current engineering capacity.',
      'The project needs work your team does not do often, such as API integrations, a SaaS backend, a mobile app or a move off a legacy system.',
      'Your agency keeps the client relationship, strategy or design, and needs the engineering delivered to an agreed scope.',
      'You want the same engineering team across successive client projects, or for ongoing changes and support after launch.',
    ],
    notFit: [
      { text: 'You want to resell an existing software product under your brand. Peregrine does not run a reseller program.' },
      { text: 'You want your own brandable, multi-tenant product to sell to many customers. That is a product build, covered on the', link: { href: '/services/saas-development', label: 'SaaS development page' } },
      { text: 'You need a fixed price before anyone has seen the brief. Pricing is scoped per project after the discovery call.' },
    ],
    scope: [
      { factor: 'State of the brief', effect: 'A specification with finished designs can be estimated directly. A client brief with open questions needs a discovery step first.' },
      { factor: 'New build or existing code', effect: 'An existing codebase needs a review before an estimate, and its condition decides whether it is extended, upgraded or partly replaced.' },
      { factor: 'Platforms', effect: 'Web only is the smallest build. iOS and Android apps add a second client to build, test and release through the app stores.' },
      { factor: 'Integrations', effect: 'Each third-party system the project depends on is its own piece of work, sized by the quality of that system\'s API and sandbox.' },
      { factor: 'Client-facing arrangement', effect: 'Who joins demos, who answers your client\'s questions and how deliverables are branded change the communication work in each sprint.' },
      { factor: 'Repository and hosting', effect: 'Whose repository and cloud accounts the project uses during the build and after launch is agreed up front, because moving it later costs time.' },
      { factor: 'Fixed dates', effect: 'A launch date fixed in your contract with your client shapes the phases: what ships first and what follows.' },
      { factor: 'After launch', effect: 'Whether the project ends at handover or continues as a monthly retainer for changes and support.' },
    ],
    firstPhase:
      'A sensible first phase turns your client\'s brief into a written scope before the build is priced: the screens and workflows, the integrations, the risks in any existing code, and what is handed over at the end. For larger builds this is the discovery sprint, which ends with a written technical plan you can take back to your client.',
    bring: [
      'Your client\'s brief, and any designs, specifications or wireframes.',
      'The deadline your client expects, and what is fixed in your contract with them.',
      'For an existing system: the stack, hosting and how access would be granted.',
      'The third-party systems the project must connect to.',
      'Your agency\'s requirements for confidentiality, client communication and branding.',
      'Who on your side owns design, project management and client sign-off.',
    ],
  },
  'hire-laravel-developers': {
    fit: [
      'You are a SaaS founder whose product runs on Laravel, and the roadmap has more backend work than your current developers can deliver.',
      'You are a CTO or engineering manager who needs a defined piece of Laravel work, such as an API, an integration or an upgrade, taken on while your team stays on the core product.',
      'You run a digital agency that has won a project built on Laravel, or for a client whose system runs on it, and need the engineering delivered.',
      'Your business depends on a Laravel application in production that needs new features, fixes and regular updates.',
      'Your company needs more backend engineering for queues, integrations or database work than it can hire for in the time available.',
      'You have inherited a Laravel codebase with few tests, outdated packages or little documentation, and want it reviewed before anyone changes it.',
    ],
    notFit: [
      { text: 'You want to hire an employee onto your own payroll. Peregrine is an engineering firm, not a recruitment agency.' },
      { text: 'You want to choose developers from profiles before the work is discussed. The first step is a 30-minute technical discovery call with an engineer.' },
      { text: 'The main need is moving off an unsupported PHP version. That is covered by our', link: { href: '/services/php-upgrade-migration', label: 'PHP upgrade and migration service' } },
    ],
    scope: [
      { factor: 'Scope of the work', effect: 'A single feature or integration, a set of features, or ongoing development of a whole application.' },
      { factor: 'Duration', effect: 'A defined project ends at handover; ongoing development continues as a monthly retainer, which changes how the work is planned.' },
      { factor: 'Experience the work needs', effect: 'Routine features need different experience from architecture, performance or security-sensitive work, and the mix changes the effort.' },
      { factor: 'Technical complexity', effect: 'Multi-tenancy, payments, heavy queue use, large databases and many integrations each add design and testing work.' },
      { factor: 'Testing', effect: 'An application without tests needs tests around its critical paths before it can be changed safely.' },
      { factor: 'Coordination', effect: 'Working inside your team\'s repository, reviews and release process takes agreed time for communication and handover.' },
    ],
    firstPhase:
      'For an existing application, a sensible first phase is a review of the codebase, its dependencies, tests and deployment that ends in a written list of risks and an order of work. For new work it is one complete feature, built, tested and released through your process, so both sides see how the collaboration runs.',
    bring: [
      'What you are building or fixing, and what the next few months of work look like.',
      'The Laravel and PHP versions, if you know them, and where the application is hosted.',
      'How your team works today: repository, code review, testing and how releases reach production.',
      'The kind of assistance you need: a defined project, ongoing development, or a discussion of a more continuous arrangement.',
      'The third-party services the application depends on.',
      'Any deadline, such as a launch date or a support end date.',
    ],
  },
  'hire-php-developers': {
    fit: [
      'A PHP application runs part of your business and nobody on your team knows the code well any more.',
      'A system on PHP 5 or PHP 7 has to keep working while a move to a supported version is planned.',
      'Your application was built by another vendor and you need a second team to review it and take it on.',
      'You need fixes, updates and security patches applied regularly, not only when something breaks.',
      'You need new features or an integration added to a custom PHP application without rewriting it.',
      'WordPress needs custom functionality or an integration that plugins do not provide.',
    ],
    notFit: [
      { text: 'You want to hire an employee onto your own payroll. Peregrine is an engineering firm, not a recruitment agency.' },
      { text: 'The site is a brochure on a stock WordPress theme. A WordPress freelancer or a site builder will cost less.' },
      { text: 'The work is mainly new SaaS features or APIs on Laravel. See', link: { href: '/services/hire-laravel-developers', label: 'Hire Laravel developers' } },
    ],
    scope: [
      { factor: 'Codebase condition', effect: 'Code with tests, current packages and documentation can be changed sooner than code without them.' },
      { factor: 'Technical complexity', effect: 'Custom frameworks, many extensions, large databases and unusual server setups each add review and testing work.' },
      { factor: 'Experience the work needs', effect: 'Routine fixes need different experience from security-sensitive changes, migrations or performance work.' },
      { factor: 'Maintenance burden', effect: 'How often things break today, how many updates are overdue and how much is changed by hand on the server.' },
      { factor: 'Integrations', effect: 'Each payment provider, CRM or vendor API has to keep working, and be retested, through every change.' },
      { factor: 'Scope and length', effect: 'A defined fix or migration ends at handover; ongoing maintenance continues as a monthly retainer.' },
      { factor: 'Testing', effect: 'Without tests, tests around the critical paths come before the code or runtime changes.' },
      { factor: 'Deployment', effect: 'Whether staging and a deployment pipeline exist, or releases are copied to the server by hand.' },
    ],
    firstPhase:
      'For an existing application, a sensible first phase is a codebase review covering the PHP version, packages, error logs, tests and deployment, ending in written findings and an order of work. For a new application it is a discovery sprint that ends in a written technical plan.',
    bring: [
      'The application URL and what it does for the business.',
      'The PHP version and the framework or CMS, if you know them.',
      'Where it is hosted and how changes reach production today.',
      'Known errors, slow areas or updates that are blocked.',
      'Who built and maintains it, and what documentation exists.',
      'Whether you need a defined project, ongoing maintenance or a combination.',
    ],
  },
};

const buyerGuides: Record<string, BuyerGuide> = { ...coreBuyerGuides, ...technologyBuyerGuides };
export const buyerGuideFor = (slug: string): BuyerGuide | undefined => buyerGuides[slug];

/** Related services per page, with one line on when the other service applies.
 *  Guidance about when to read the other page, not a claim about past work. */
const related: Record<string, [string, string][]> = {
  'saas-development': [
    ['api-integration', 'when the product has to connect to the systems your customers already use'],
    ['cloud-devops', 'for the environments, release pipeline and load testing under the product'],
    ['nextjs-development', 'for the web frontend and public pages'],
    ['react-development', 'when the product needs iOS and Android apps'],
  ],
  'api-integration': [
    ['mls-idx-integration', 'when the data source is an MLS feed, which has its own licensing and display rules'],
    ['odoo-erp', 'when one side of the integration is Odoo'],
    ['shopify-development', 'when one side is a Shopify store'],
    ['saas-development', 'when the integrations are part of a larger product build'],
  ],
  'mls-idx-integration': [
    ['saas-development', 'when listings feed a multi-tenant product such as agent or brokerage websites'],
    ['ai-automation', 'for natural-language search, valuation models or lead qualification on top of listing data'],
    ['nextjs-development', 'for the IDX pages themselves, where speed and indexing matter'],
    ['api-integration', 'for the CRM and lead-routing connections around the listing data'],
  ],
  'investor-portal-development': [
    ['api-integration', 'for e-signature, accounting and fund administration connections'],
    ['nextjs-development', 'for the portal frontend and investor dashboard'],
    ['cloud-devops', 'for encrypted storage, environments and the security review before launch'],
  ],
  'ai-automation': [
    ['api-integration', 'to write results into the CRM, claims or other system where the work happens'],
    ['mls-idx-integration', 'when the automation needs clean listing data underneath it'],
    ['saas-development', 'when the automation is a feature of a product you sell'],
  ],
  'ai-app-to-production': [
    ['saas-development', 'when the app is a multi-tenant product and the tenancy and billing design needs rework'],
    ['nextjs-development', 'when the app is a Next.js or React frontend that needs finishing or speeding up'],
    ['api-integration', 'when third-party APIs and webhooks are the unreliable part'],
    ['cloud-devops', 'for environments, the release pipeline, monitoring and backups'],
  ],
  'php-upgrade-migration': [
    ['laravel-development', 'when the application runs on Laravel and needs new features once it is current'],
    ['wordpress-development', 'when the site runs on WordPress and custom plugins or themes need rework'],
    ['cloud-devops', 'for hosting moves, deployment pipelines and monitoring around the upgrade'],
    ['hire-php-developers', 'when the application also needs ongoing maintenance or new PHP features once it is current'],
  ],
  'hire-laravel-developers': [
    ['laravel-development', 'for what Laravel development covers: APIs, SaaS backends, admin panels and upgrades'],
    ['php-upgrade-migration', 'when the PHP version under the application has to move to a supported release'],
    ['white-label-development', 'when your agency is delivering a Laravel project to its own client'],
    ['hire-php-developers', 'when the application is custom or legacy PHP rather than Laravel'],
  ],
  'hire-php-developers': [
    ['php-upgrade-migration', 'for security patch assessments and staged moves to a supported PHP version'],
    ['hire-laravel-developers', 'when the work is new SaaS features, APIs or integrations on Laravel'],
    ['wordpress-development', 'when the PHP work is a WordPress theme, plugin or migration'],
    ['white-label-development', 'when your agency is delivering a PHP project to its own client'],
  ],
  'cloud-devops': [
    ['saas-development', 'when the limit is the application\'s data model, not its hosting'],
    ['api-integration', 'when incidents come from third-party systems failing or drifting out of sync'],
    ['nextjs-development', 'for frontend performance: rendering, caching and image delivery'],
  ],
  'odoo-erp': [
    ['api-integration', 'for the adapters, retries and reconciliation between Odoo and other systems'],
    ['shopify-development', 'when the system on the other side is a Shopify store'],
  ],
  'white-label-development': [
    ['saas-development', 'when your client is launching a subscription product, or you want a brandable product of your own'],
    ['api-integration', 'when the project depends on CRMs, payment providers, ERPs or vendor APIs'],
    ['react-development', 'when the project needs iOS and Android apps in React Native'],
    ['nextjs-development', 'for the web application, portal or storefront itself'],
    ['shopify-development', 'when your client sells through a Shopify store'],
    ['wordpress-development', 'when your client\'s site runs on WordPress'],
    ['laravel-development', 'when your client\'s system is a Laravel or older PHP application'],
    ['cloud-devops', 'for hosting, deployment pipelines and monitoring'],
  ],
  'nextjs-development': [
    ['react-development', 'when the product also needs iOS and Android apps'],
    ['saas-development', 'when the frontend is part of a multi-tenant product with billing'],
    ['wordpress-development', 'when editors keep WordPress as the content system behind a Next.js frontend'],
    ['cloud-devops', 'for hosting, caching and the release pipeline'],
  ],
  'react-development': [
    ['nextjs-development', 'for the web app and public pages beside the mobile apps'],
    ['api-integration', 'when the apps depend on payment, mapping or hardware vendor APIs'],
    ['saas-development', 'when web, mobile and backend are one product build'],
  ],
  'shopify-development': [
    ['odoo-erp', 'when the ERP on the other side of the sync is Odoo'],
    ['api-integration', 'for sync design: ownership of records, retries and reconciliation'],
    ['nextjs-development', 'for a headless storefront'],
  ],
  'laravel-development': [
    ['nextjs-development', 'for a web frontend on a Laravel API'],
    ['react-development', 'for mobile apps against the same API'],
    ['cloud-devops', 'for deployment pipelines and hosting moves'],
    ['php-upgrade-migration', 'when the PHP version under the application has to move to a supported release, such as off PHP 8.2 before its security support ends'],
    ['hire-laravel-developers', 'when you need Laravel engineers for a defined project or ongoing development on your application'],
  ],
  'wordpress-development': [
    ['nextjs-development', 'for a headless frontend that reads content from WordPress'],
    ['saas-development', 'when the site has become an application and needs a purpose-built platform'],
    ['api-integration', 'for CRM, payment and internal-system connections'],
    ['php-upgrade-migration', 'when the host is retiring the PHP version the site runs on and themes, plugins and custom code need a compatibility check before the switch'],
  ],
};
export const relatedServicesFor = (slug: string): { service: Service; why: string }[] =>
  (related[slug] ?? []).map(([s, why]) => ({ service: getService(s), why }));

/** /services index: core services grouped by the buyer's need. Every core service appears once. */
export const serviceNeeds: { id: string; heading: string; blurb: string; slugs: string[] }[] = [
  {
    id: 'build',
    heading: 'Build or Rebuild a Product',
    blurb: 'A new platform, or an existing one that has stopped keeping up with its customers.',
    slugs: ['saas-development', 'investor-portal-development', 'ai-app-to-production'],
  },
  {
    id: 'connect',
    heading: 'Connect Systems and Data',
    blurb: 'Listings, orders, payroll, shipments: records that have to agree across systems you do not control.',
    slugs: ['mls-idx-integration', 'api-integration', 'odoo-erp'],
  },
  {
    id: 'operate',
    heading: 'Automate and Operate',
    blurb: 'Take repeated work off your staff, and make the platform you already run faster and safer to release.',
    slugs: ['ai-automation', 'cloud-devops', 'php-upgrade-migration'],
  },
  {
    id: 'partner',
    heading: 'Deliver Projects for Your Clients',
    blurb: 'For agencies that have sold a software project and need the engineering delivered under their brand.',
    slugs: ['white-label-development'],
  },
  {
    id: 'engineering',
    heading: 'Get Laravel and PHP Engineering',
    blurb: 'For SaaS products, APIs and integrations on Laravel, and for legacy PHP applications that need maintenance or modernization, as fixed-scope projects or monthly retainers.',
    slugs: ['hire-laravel-developers', 'hire-php-developers'],
  },
];

/** "Working with Peregrine" FAQ on /services (visible text and FAQPage JSON-LD from this array).
 *  Every answer uses owner-confirmed facts only; the source of each is named beside it. */
export const buyerFaq: { question: string; answer: string }[] = [
  {
    // Confirmed: founded 2018; founder Mukesh Swami; team of 25+; office in Noida; most clients
    // are B2B companies in the US and Canada.
    question: 'Where is Peregrine based, and who is behind it?',
    answer:
      'Peregrine IT Solutions was founded in 2018 by Mukesh Swami and has a team of 25+ working from its office in Noida, India. Most of its clients are B2B companies in the United States and Canada.',
  },
  {
    // Confirmed: 30-minute technical discovery call with an engineer; discovery sprint for
    // larger builds; two-week sprints with weekly demos.
    question: 'How does a project with an offshore team start?',
    answer:
      'With a 30-minute technical discovery call with an engineer. Larger builds then start with a discovery sprint and run in two-week sprints with weekly demos. The checklist on each service page lists what to have ready so the call can get to specifics.',
  },
  {
    // Confirmed: engagement model; no price list is published.
    question: 'What contract models does Peregrine offer?',
    answer:
      'Fixed-scope projects, monthly retainers, or a combination, agreed after the discovery call. As a general rule, a fixed scope suits work whose requirements can be written down up front, and a retainer suits ongoing work where priorities change. No price list is published; pricing is scoped per project.',
  },
  {
    // Confirmed: two-week sprints with weekly demos on larger builds.
    question: 'How will we see progress during a build?',
    answer:
      'Larger builds run in two-week sprints with a demo every week, so you see working software as it is built. The weekly demo is the point at which to change priorities or raise a concern.',
  },
  ipFaq,
  {
    // Confirmed: replies within 1 business day.
    question: 'How quickly does Peregrine reply to an enquiry?',
    answer:
      'Within 1 business day. You can send a project enquiry, send a quick project request for a single task, or book the 30-minute discovery call directly from the contact page.',
  },
];

/** Vendor-neutral checklist on /services: questions worth asking any engineering firm.
 *  `here` says where this site already answers the question, if it does. */
export const vendorQuestions: { question: string; here?: string }[] = [
  { question: 'Who will be on the first call, and who will write the code?', here: 'The first call is with an engineer.' },
  { question: 'Who owns the intellectual property, and when does it transfer?', here: 'The client, once the work is paid for.' },
  { question: 'How is progress shown, and how often?', here: 'Weekly demos within two-week sprints on larger builds.' },
  { question: 'Is the work fixed-scope, time-based or a mix, and what happens when the scope changes?', here: 'Fixed-scope, monthly retainer or a combination; raise change handling on the call.' },
  { question: 'In whose repository and cloud accounts does the code live during the build?' },
  { question: 'What access to production data does the team need, and how is it protected?' },
  { question: 'What is handed over at the end: documentation, runbooks, credentials?' },
  { question: 'Which comparable project can I read about or discuss?', here: 'Each service page lists the published case studies that apply, or says there are none.' },
];
