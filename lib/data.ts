export const profile = {
  name: "Girija Shankar Dwivedi",
  title: "GenAI & LLM Solution Architect",
  sub: "Engineering Manager",
  location: "Noida, India",
  email: "girijadwivedi98@gmail.com",
  linkedin: "https://linkedin.com/in/girija-shankar-dwivedi-bb116a160",
  github: "https://github.com/girijashankar98",
  summary:
    "7+ years in enterprise SaaS. I own the Agreements (contract management) and document-management products at Foxit, lead the rebuild of the eSign platform, and design AI-ready pipelines on top of it: ingestion, OCR, chunking, embeddings, vector search and tool calling, with tenant isolation, security and audit built in.",
};

export const about = [
  "I started as a Java engineer building microservices for customer-facing platforms, where I learned that most hard problems are not about code. They are about boundaries: who owns the data, who is allowed to call what, and what happens when a message is lost.",
  "That thinking carried me into architecture. At Inventum I designed the gateway, identity and multi-tenancy layers that let many services share one secure front door. Today, as SDE Manager at Foxit, I own the architecture and delivery of the Agreements (contract management) and Document Management products across Dev, QA, UAT, EU and Production, lead the rebuild of the eSign platform, and decide the design direction together with product, QA and DevOps.",
  "Documents are the raw material of enterprise AI, so my current focus is making them AI-ready: extraction, OCR, chunking, embeddings, retrieval that respects tenant boundaries, and MCP tooling that lets AI work with real engineering systems. I also run the human side: sprint and capacity planning, mentoring, code and merge-request review, and the engineering standards that keep sixteen repositories consistent.",
  "I care that enterprise AI is secure, observable and measurable, and that it supports engineering judgment instead of replacing it.",
];

export const metrics = [
  { value: 7, suffix: "+", label: "Years of engineering experience", note: "Enterprise SaaS, microservices, architecture and engineering management" },
  { value: 16, suffix: "", label: "Repositories standardized", note: "Commit standard and CI quality gates introduced across the platform" },
  { value: 25, suffix: "", label: "Repositories audited", note: "To improve consistency, review quality and release safety" },
  { value: 1376, suffix: "", label: "Legacy items catalogued", note: "Actions, pages, tables, APIs, flags and jobs, each with a parity verdict, to plan a phased rebuild" },
];

export type Case = {
  id: string; n: string; title: string; tag: string; org: string;
  kind: "professional" | "personal"; overview: string; outcomes: string[]; note?: string; repo?: string;
  problem: string; challenge: string; solution: string;
  flow: string[]; decisions: string[]; tradeoffs: string[]; impact: string; stack: string[];
};

export const cases: Case[] = [
  {
    id: "clm", n: "01", title: "Agreements Platform (Contract Lifecycle Management)", tag: "Platform ownership", org: "Foxit · eSign Genie",
    kind: "professional", overview: "The contract lifecycle backend and web app: agreements, approvals, negotiation, clauses, obligations and renewals, with signing handled by the separate eSign platform.", outcomes: ["341 controllers, 83 entities", "224 database changesets", "~950 backend tests, ~560 frontend tests"],
    problem: "Contracts pass through drafting, review, approval, negotiation, signature and renewal, with many people and strict rules about who may do what and when.",
    challenge: "Model that lifecycle cleanly, keep each organisation's data and permissions separate, and tie it to plans and to the separate eSign platform without coupling the two.",
    solution: "A Java 17 / Spring Boot 4 backend in domain-driven, hexagonal style with one command handler per use case, and a Next.js web app built as a Module Federation remote that the DMS host embeds. Signing is delegated to the eSign platform through a port, and plan status gates what an organisation can do.",
    flow: ["Draft agreement", "Approval workflow", "Negotiation & collaborators", "Send for signature (eSign)", "Signed-envelope webhook", "Obligations, renewal, archive"],
    decisions: [
      "Ports and adapters: the domain has no framework code, and eSign, files and plan status sit behind interfaces.",
      "One handler per use case (about 600 handler and command classes) instead of generic service classes.",
      "Access rules in one place: organisation checks plus roles (owner, editor, viewer, approver, signer) enforced by interceptors and a permission policy.",
      "Plan gating: an annotation blocks actions on an inactive plan, and a scheduler stops in-flight envelopes when a plan expires.",
      "Embedded signing: the backend resolves an embed URL, and the web app loads it in an iframe and talks to it over postMessage.",
      "eSign status arrives by webhook, verified with an HMAC-SHA256 signature compared in constant time.",
      "Thirteen schedulers handle expiry, overdue obligations, invitations and plan expiry; per-account rate limits are configured per endpoint.",
    ],
    tradeoffs: [
      "Delegating signing to a separate platform keeps this service focused, but adds a dependency and a webhook round-trip.",
      "Handler-per-use-case gives very clear code and testing, in return for many small classes.",
    ],
    impact: "I own architecture and delivery. Across the platform I led security remediation of 9 services, standardised commits and CI quality gates across 16 repositories, and audited 25. I plan capacity and run sprints of up to 148 story points.",
    stack: ["Java 17", "Spring Boot 4", "PostgreSQL + Liquibase", "EventBridge & SQS", "Next.js", "Module Federation", "Vitest"],
  },
  {
    id: "dms", n: "02", title: "Document Management Platform (DMS)", tag: "Platform ownership", org: "Foxit · eSign Genie",
    kind: "professional", overview: "The tenant-scoped file service and web app behind the document platform: upload, folders, sharing, retention, recycle bin, PDF actions and search.", outcomes: ["146 REST controllers, 39 entities", "~136 database changesets", "15 SQS listeners with idempotency"],
    problem: "Customers need documents stored, shared, converted and retrieved reliably, with each organisation's data kept separate and heavy work kept off the request path.",
    challenge: "Handle large uploads, long-running PDF actions, sharing and retention rules, and a storage backend that is being migrated, without breaking tenants.",
    solution: "A Java 17 / Spring Boot 4 service in domain-driven, hexagonal style with command/query handlers, scoped per organisation. Uploads go through presigned S3 multipart; PDF operations run through the cloud PDF API as background jobs; a Next.js web app sits on top.",
    flow: ["Presigned S3 upload", "Command handler", "Dual-write to FolderIt (SQS)", "Background PDF actions", "Events: retention, audit, indexing", "Next.js web app"],
    decisions: [
      "Domain, application and infrastructure layers with ports and adapters, so storage, PDF, audit and search sit behind interfaces.",
      "Presigned multipart upload straight to S3, then an asynchronous copy into the legacy FolderIt store, tracked per entity so the migration can be resumed.",
      "PDF conversion, split, merge and organise run as accepted-then-processed background jobs with status polling, instead of blocking the request.",
      "About 15 SQS listeners on a shared base with message-level idempotency for retention, recycle and purge, metadata recursion and processing events.",
      "Sharing as a domain model (roles, expiry, overrides, groups), with share changes cascaded in the background.",
    ],
    tradeoffs: [
      "S3 and FolderIt coexist during migration, which adds a dual-write path to reconcile.",
      "The conversion engine is an external cloud API: faster to ship, but it adds a dependency and a polling step.",
    ],
    impact: "The platform runs across Dev, QA, UAT and Production, including EU, with about 840 test classes and a web app with 87 test files. The extraction and search engine is covered in the Document Intelligence case study.",
    stack: ["Java 17", "Spring Boot 4", "PostgreSQL + Liquibase", "AWS S3 & SQS", "OpenSearch", "Next.js 15", "Terraform"],
  },
  {
    id: "rag", kind: "personal", overview: "A Spring AI learning project that implements retrieval-augmented generation end to end: ingest, search, grounded answers, evaluation and chat memory.", outcomes: ["47 classes, 38 tests", "1536-dim embeddings, HNSW cosine index", "Quote check on every answer"], note: "Personal learning project: not deployed, no production metrics. The org id is passed by the caller, so tenant scoping is a retrieval pattern, not a security boundary.", n: "03", title: "Enterprise RAG Architecture", tag: "Applied GenAI", org: "Personal project",
    problem: "Teams want answers grounded in their own documents, but naive RAG re-embeds everything on every change and answers confidently from weak matches.",
    challenge: "Keep refresh cheap, keep retrieval scoped to one organisation, and refuse to answer when nothing relevant is found.",
    solution: "Documents are split on blank lines into paragraph chunks, each prefixed with its title. Only changed chunks are embedded, in one batch call. Chunks are stored in PostgreSQL with pgvector, searched by cosine similarity inside the organisation, filtered by a similarity cut-off, and passed to the model with a quote check on the answer.",
    flow: ["Documents", "Paragraph chunks + title", "SHA-256 hash check", "One batch embedding call", "pgvector · HNSW", "Org-scoped search + cut-off", "Answer + quote check"],
    decisions: [
      "The hash covers the model name and the chunk text, so changing the embedding model forces a full re-embed and nothing else does.",
      "Upsert by document and chunk index, and delete the stale tail when a document gets shorter.",
      "Org filter in the SQL query, with an index on org id; HNSW index on cosine distance.",
      "Configurable similarity cut-off, default 0.2, chosen from measurements on a small sample, not from a full evaluation set.",
      "A guardrail checks that quotes in the answer really appear in the retrieved text; a small evaluation handler runs five cases.",
      "Conversation memory stored in PostgreSQL through Spring AI's session support.",
    ],
    tradeoffs: [
      "No hybrid search or reranking yet; retrieval quality work (a proper evaluation set) is still open.",
      "With a filter, approximate indexes can return fewer results than asked for; fine at this size, worth testing at scale.",
      "HNSW trades exact recall for speed, with default index parameters.",
    ],
    impact: "A working reference to learn and test the patterns I apply to document platforms. Not production software.",
    stack: ["Java 25", "Spring Boot 4", "Spring AI 2.1", "PostgreSQL 17 + pgvector", "OpenAI embeddings"],
  },
  {
    id: "mcp", kind: "professional", overview: "An MCP server that lets an AI assistant work with the team's Jira directly, so tickets can be read, searched and updated from the assistant.", outcomes: ["14 tools", "Self-hosted Jira over REST"], note: "Qualitative outcome. No quantified claim is made.", n: "04", title: "MCP & Enterprise AI Integration", tag: "AI-assisted engineering", org: "Foxit",
    problem: "Ticket triage, sprint planning and status updates take engineering time, and an AI assistant cannot help if it cannot reach the tracker.",
    challenge: "Give an assistant useful write access to a self-hosted Jira without hand-built scripts for each task.",
    solution: "A Node.js MCP server, built on the official SDK, exposes 14 tools against Jira's REST API: fetch and JQL search, create and update issues, list and apply transitions, comment and attach files, find users, link issues, read a board backlog and move issues into a sprint.",
    flow: ["Engineer", "AI assistant", "MCP client", "MCP server (14 tools)", "Jira REST", "Human review"],
    decisions: [
      "MCP as the integration layer, so the same tools work with any MCP-capable assistant.",
      "Tool per task (search, transition, comment, link, sprint) instead of one generic call, so each action is explicit.",
      "Authentication with a personal access token to a self-hosted Jira, kept out of the assistant's view.",
      "AI proposes and people decide: AI-assisted review, incident analysis and legacy analysis stay under human sign-off.",
    ],
    tradeoffs: [
      "Write tools save time but need care: a mistaken transition or deletion is real, so humans confirm.",
      "A single token means the assistant acts with one person's permissions.",
    ],
    impact: "Routine Jira work can be done from the assistant. AI-assisted review, investigation and analysis are now part of how the team works. No quantified claim is made.",
    stack: ["MCP", "Node.js", "Jira REST", "LLMs", "Tool calling"],
  },
  {
    id: "docs", kind: "professional", overview: "The event-driven extraction and search service behind the document platform: text, OCR, thumbnails and full-text search.", outcomes: ["3 hours → 20 minutes large-batch OCR", "11 queue listeners, 36 test files", "12 unused EU queues removed"], n: "05", title: "Enterprise Document Intelligence Platform", tag: "Event-driven AWS", org: "Foxit",
    problem: "Large document batches took about three hours to extract and index, and bulk reindexing risked starving live uploads.",
    challenge: "Extract text from native PDFs, scanned pages, Office files and images reliably, and keep the search index correct as files change or are deleted.",
    solution: "A Spring Boot service consumes document events from SQS (routed by EventBridge), extracts text per page, stores text and thumbnails in S3 and indexes into OpenSearch. A separate Python Lambda backfills and reindexes from the files database.",
    flow: ["Upload event", "EventBridge → SQS", "Claim event once", "Native text or OCR per page", "S3 text + thumbnails", "OpenSearch index"],
    decisions: [
      "Per page, use native PDF text when it is rich enough; render at 300 DPI and OCR only the pages that need it.",
      "OCR runs from a fixed pool of Tesseract instances, so parallelism is bounded by configuration, not by load.",
      "SQS visibility is renewed on a schedule so long jobs are not redelivered mid-flight; a dead-letter queue catches repeated failures.",
      "Each event is claimed by document and version so duplicates and retries do not index twice.",
      "Bulk backfill has its own queue and a concurrency gate, so reindexing does not compete with live uploads.",
      "Office files convert to PDF through LibreOffice (pooled processes) before extraction; delete, metadata and tag changes each have their own listeners.",
    ],
    tradeoffs: [
      "Event-driven flows add operational surface (queues, retries, backfill) in return for decoupling.",
      "Pages inside one document are processed one after another; throughput comes from many documents in parallel, not page-level parallelism.",
    ],
    impact: "Large-batch OCR went from about 3 hours to 20 minutes after a redesign I drove. The queue audit removed 12 unused EU queues.",
    stack: ["Spring Boot", "AWS SQS & S3", "OpenSearch", "PDFBox", "Tesseract", "Apache Tika", "LibreOffice", "LocalStack"],
  },
  {
    id: "tenancy", kind: "personal", overview: "The tenant layer of a multi-tenant helpdesk platform: per-tenant Keycloak login validation and database-per-tenant routing on MongoDB.", outcomes: [], note: "Public code from a multi-tenant helpdesk platform build: 6 source files, no tests, no production metrics claimed. The OPA client is present but not yet wired to any endpoint.", repo: "https://github.com/girijashankar98/multitenancy-handler", n: "06", title: "Multi-Tenant Architecture", tag: "Secure by design", org: "multitenancy-handler",
    problem: "Many customers share one platform, but their identities and data must stay strictly separate.",
    challenge: "Trust a token only against its own tenant's identity provider, and send every query to that tenant's database.",
    solution: "The tenant id in the JWT selects a per-tenant Keycloak issuer, and a Mongo database factory maps it to a database named for the tenant. Signature and issuer are verified by Spring Security's resource server.",
    flow: ["Request + JWT", "Read tenant claim", "Per-tenant issuer check", "Tenant resolver", "Tenant database"],
    decisions: [
      "One JWT decoder per tenant, cached, so each tenant is verified against its own realm.",
      "Database-per-tenant on one Mongo server: physical separation without a server per customer.",
      "An OPA client that posts roles, tenant and action to a policy engine. Policy files and call sites are the unfinished part.",
    ],
    tradeoffs: [
      "The tenant claim is read before the signature is verified (the pattern in Spring's own docs). It needs an allow-list of tenants before real use.",
      "Per-tenant databases isolate strongly but cost more to operate than a shared schema.",
    ],
    impact: "A starting point for tenant isolation. It is not a production system.",
    stack: ["Java 17", "Spring Boot", "Spring Security OAuth2", "MongoDB", "Keycloak", "OPA"],
  },
  {
    id: "gateway", kind: "personal", overview: "The gateway of a multi-tenant helpdesk platform: it finds the tenant from the host name, checks API credentials, and gets a token from that tenant's own Keycloak realm.", outcomes: [], note: "Public code from a multi-tenant helpdesk platform build: 9 source files, 2 test classes, one configured route. No production metrics claimed.", repo: "https://github.com/girijashankar98/api-gateway", n: "07", title: "API Gateway Architecture", tag: "Edge security", org: "api-gateway",
    problem: "Every backend re-implementing client authentication and tenant lookup creates inconsistency and risk.",
    challenge: "Authenticate API clients once at the edge, work out the tenant, and hand the backend a token it can trust.",
    solution: "The gateway reads the tenant from the host name (acme.example.com is tenant acme), checks the caller's key and secret against per-tenant config in MongoDB, strips those headers, then gets a Keycloak client-credentials token for that tenant's realm and adds it as a bearer token. Tokens are cached in Redis for five minutes.",
    flow: ["Client key + secret", "Tenant from host", "Check against tenant config", "Keycloak token (cached)", "Backend with bearer token"],
    decisions: [
      "Secrets are stored hashed (SHA-256 with a fixed salt) and never forwarded to the backend.",
      "One Keycloak realm per tenant; the gateway mints the backend token, so services only validate JWTs.",
      "Tenant config lives in MongoDB, so onboarding a tenant is a data change.",
      "A custom filter strips the gateway base path before routing.",
    ],
    tradeoffs: [
      "The gateway issues tokens but does not validate caller JWTs; user-level authentication happens elsewhere.",
      "One configured route today: choosing the target service per tenant is the next step, not built yet.",
    ],
    impact: "Shows the edge pattern: one place for client credentials, tenant lookup and token exchange.",
    stack: ["Java 17", "Spring Cloud Gateway", "Redis", "MongoDB", "Keycloak"],
  },
  {
    id: "modern", kind: "professional", overview: "A code-level rebuild of a legacy Struts 2 and Jersey e-signature monolith as twelve Spring Boot services, with a catalogue of what is left to port.", outcomes: ["12 services, ~260 endpoints", "1,376 legacy items catalogued", "190 legacy endpoints and 301 tables mapped"], n: "08", title: "eSign Platform Rebuild", tag: "Legacy to cloud", org: "Foxit",
    problem: "A legacy e-signature monolith holds years of behaviour that customers depend on, and a rewrite without a map of that behaviour is a gamble.",
    challenge: "Know what the old system does, how risky each piece is, and which parts the Fusion platform already covers, then rebuild in an order that keeps both running.",
    solution: "A Gradle multi-project of twelve services (envelope, account, webhook, bulk, integration, payment, document, identity verification, billing, developer, reporting and an edge router), a Next.js signing and admin portal, and a strangler-fig plan with 13 cutover steps. Every legacy item (642 actions, 269 tables, 223 pages, 183 APIs, 43 flags and 16 jobs) has a parity verdict, and most carry a risk rating.",
    flow: ["Legacy monolith", "Work-item catalogue", "Risk and parity verdict", "Settings and endpoint mapping", "Service-by-service rebuild", "Edge router cutover"],
    decisions: [
      "Behaviour, not code modules, as the unit of planning: 1,376 inventory items, each with a verdict (partial, missing, covered by Fusion, retire, unsure), and most with a high, medium or low risk.",
      "Legacy surface mapped as data: 190 public endpoints, 301 tables, 44 feature flags and 88 rule gaps.",
      "Envelope service in hexagonal style; authentication delegated to the Fusion platform; services share an internal API-key filter.",
      "Settings are wired through a provider port; a 161-row baseline tracks which legacy settings still have no effect in the new app.",
      "Strangler-fig migration behind an edge router, one service at a time.",
    ],
    tradeoffs: [
      "Rebuild is in progress: many items are still marked missing or partial, and the field editor is partly ported.",
      "A phased rebuild means running old and new in parallel for a time; the plan is per-service, with account migration to Fusion organisations planned separately.",
    ],
    impact: "An evidence-based inventory of the monolith and a working rebuild of its core services, with about 380 tests, to sequence the remaining work by risk.",
    stack: ["Spring Boot 4", "Java 17", "PostgreSQL + Liquibase", "Next.js", "Playwright", "LocalStack"],
  },
  {
    id: "quality", kind: "professional", overview: "Engineering standards, security foundations and test discipline across the platform's repositories.", outcomes: ["16 repositories standardized", "25 repositories audited", "9 services security-remediated"], n: "09", title: "Engineering Quality & Standardization", tag: "Standards and security", org: "Foxit",
    problem: "Many repositories grew with different commit habits, quality gates and security coverage, so the same fix had to be repeated and quality depended on who last touched a repo.",
    challenge: "Raise a consistent floor across dozens of repositories without stopping delivery.",
    solution: "I audited 25 repositories, introduced a commit standard and CI quality gates across 16, and led remediation of known vulnerabilities across 9 services. The platform's shared starter library carries common security behaviour, and core services keep large automated test suites.",
    flow: ["Audit 25 repositories", "Find drift and gaps", "Commit standard", "CI quality gates", "Shared security foundations", "Remediate 9 services"],
    decisions: [
      "One commit standard and CI quality gates, so every repository is judged the same way.",
      "Security as shared code: a common library adds header decoding, role checks that re-read the caller's current role, request filtering, security headers and rate limiting.",
      "The audit showed the shared library pinned at versions from 1.0.6 to 3.0.0 across services, which makes version alignment part of the cleanup.",
      "Automated tests treated as part of the product: hundreds of test files in each core service, with coverage reporting and static analysis in the pipelines.",
    ],
    tradeoffs: [
      "Standards slow the first change in a repository and speed up every later one.",
      "A shared library gives one place to fix security issues, but forces upgrades across services.",
    ],
    impact: "A consistent delivery standard across 16 repositories and security remediation across 9 services. Test and version figures come from the code; the repository counts are from my own audit.",
    stack: ["GitLab CI", "SonarQube", "JaCoCo", "Vitest", "Spring Security", "Redis"],
  },
];

export type Cat = { id: string; label: string; items: string[] };
export const expertise: Cat[] = [
  { id: "ai", label: "Generative AI & LLM", items: ["RAG", "Embeddings", "Vector search", "pgvector", "OpenSearch", "Spring AI", "OpenAI", "MCP", "Tool calling", "Prompt engineering", "Persistent chat memory"] },
  { id: "arch", label: "Solution Architecture", items: ["Microservices", "DDD", "Hexagonal architecture", "HLD / LLD", "API gateway", "Event-driven systems", "Multi-tenancy", "Legacy modernisation"] },
  { id: "cloud", label: "Cloud & Infrastructure", items: ["AWS", "S3", "SQS", "SSM Parameter Store", "Secrets Manager", "Docker", "Kubernetes", "LocalStack"] },
  { id: "backend", label: "Backend Engineering", items: ["Java", "Spring Boot", "Spring Security", "Spring Cloud", "Hibernate", "REST APIs", "PostgreSQL", "MySQL", "MongoDB"] },
  { id: "sec", label: "Security & Reliability", items: ["OAuth 2.0", "JWT", "Keycloak", "SSO", "Secure SDLC", "Performance optimisation", "Resilience", "Observability"] },
  { id: "lead", label: "Engineering Leadership", items: ["Technical roadmaps", "Architecture reviews", "Sprint planning", "Mentoring", "Engineering governance", "Stakeholder management"] },
];
export const exploring = ["Python / FastAPI", "Azure AI Search", "Azure OpenAI", "Foundry agents", "Guardrails (PII redaction, prompt-injection defence)", "LLM evaluation harnesses", "Agent orchestration"];

export const jobs = [
  { role: "SDE Manager", org: "eSign Genie (Foxit)", where: "Noida", when: "Aug 2024 – Present", focus: "Owns architecture and delivery", pts: [
    "Own architecture and delivery of the Agreements (contract management) and Document Management products across Dev, QA, UAT, EU and Production, lead the rebuild of the eSign platform, and decide design direction with product, QA and DevOps.",
    "Plan capacity and run sprints of up to 148 story points.",
    "Rolled out AI-assisted engineering (code and merge-request review, root-cause analysis, legacy reverse engineering) and MCP tooling for Jira.",
    "Led remediation of known vulnerabilities across 9 services and arranged environments for external penetration testing.",
    "Introduced a commit standard and CI quality gates across 16 repositories, audited 25 repositories and led security remediation across 9 services.",
    "Assessed a legacy e-signature monolith (1,376 inventoried items) and led a phased rebuild into 12 services.",
  ]},
  { role: "Software Engineer", org: "Inventum Technologies", where: "Noida", when: "Sep 2022 – Aug 2024", focus: "Architecture and identity", pts: [
    "Designed a microservices architecture that reduced coupling, with an API Gateway and Web Gateway pattern secured by JWT.",
    "Architected multi-tenancy and identity: a tenant-aware microservice, Keycloak-based user management, OAuth with Azure and Google Cloud.",
    "Chose Kafka and RabbitMQ patterns for reliable delivery; deployed services on Docker and Kubernetes.",
    "Mentored junior engineers, led code reviews and contributed to sprint planning.",
  ]},
  { role: "Senior Software Engineer", org: "Sopra Steria", where: "Noida", when: "Sep 2021 – Sep 2022", focus: "API security", pts: [
    "Designed API security for the chopnow platform: a policy layer with throttling and rate limiting, JWT protection of personal data, SSO with Keycloak and LDAP, OAuth, API-key and basic authentication.",
  ]},
  { role: "Associate Software Engineer", org: "Torry Harris Integration Solutions", where: "Bengaluru", when: "Jul 2019 – Sep 2021", focus: "Microservices foundations", pts: [
    "Authored low-level and functional specifications and database schemas for customer-facing microservices.",
    "Delivered a WhatsApp messaging integration and a bulk notification scheduler for credit-card billing campaigns.",
    "Built the Trainee Management Portal for tracking probationary employees.",
  ]},
];

export const philosophy = [
  "Architecture must solve business problems, not just technical ones.",
  "Enterprise AI must be secure, observable and measurable.",
  "Scalability should be designed, not discovered in production.",
  "Good engineering makes complex systems understandable.",
  "AI should amplify engineering capability, not replace engineering judgment.",
  "Reliability is a feature: idempotent consumers, retries, dead-letter queues and clear ownership of every failure.",
  "Security belongs in shared foundations, so every service gets it by default.",
  "Technical debt is a decision: record it, size it, and pay it down on purpose.",
  "A team owns what it ships: standards, tests and reviews make that ownership routine.",
];

export const skills: [string, string][] = expertise.map((c) => [c.label, c.items.join(", ")]);

export const repos = [
  { name: "api-gateway", url: "https://github.com/girijashankar98/api-gateway", desc: "Multi-tenant gateway: tenant from the host name, API-key check against per-tenant config, and a per-tenant Keycloak token for the backend.", stack: "Java · Spring Cloud" },
  { name: "multitenancy-handler", url: "https://github.com/girijashankar98/multitenancy-handler", desc: "Tenant layer: per-tenant Keycloak JWT validation and a database per tenant on MongoDB. Includes an OPA client that is not yet wired.", stack: "Java · Spring Boot" },
  { name: "outlook365-integrator", url: "https://github.com/girijashankar98/outlook365-integrator", desc: "The email channel of a helpdesk (ticketing) platform: tenant OAuth onboarding, 10-second inbox polling that publishes each customer email to Kafka, and agent replies sent back through Microsoft Graph. Ticket and conversation creation live in other services.", stack: "Java 17, Spring Boot, Kafka, MongoDB" },
];
