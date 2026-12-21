export type Kind = "io" | "ai" | "store" | "core" | "ctrl";
export type LNode = { id: string; x: number; y: number; label: string; sub?: string; kind: Kind; desc: string };
export type LEdge = { a: string; b: string; kind: "data" | "control"; mode?: "h" | "v"; label?: string };
export type Group = { label: string; x: number; y: number; w: number; h: number };
export type Diagram = { note?: string; id: string; title: string; short: string; blurb: string; h: number; nodes: LNode[]; edges: LEdge[]; groups?: Group[] };

const d = (a: string, b: string, mode?: "h" | "v", label?: string): LEdge => ({ a, b, kind: "data", mode, label });
const c = (a: string, b: string, mode?: "h" | "v", label?: string): LEdge => ({ a, b, kind: "control", mode, label });

export const diagrams: Diagram[] = [
  {
    id: "rag", title: "Enterprise RAG", short: "RAG", h: 470,
    blurb: "Ingest once, re-embed only what changed, and retrieve strictly inside the tenant boundary.",
    nodes: [
      { id: "doc", x: 90, y: 60, label: "Document", sub: "source content", kind: "io", desc: "Enterprise documents enter the pipeline for ingestion." },
      { id: "chunk", x: 270, y: 60, label: "Chunking", sub: "paragraphs + titles", kind: "core", desc: "Paragraph-based chunks, each carrying its section title so it keeps context." },
      { id: "hash", x: 360, y: 180, label: "Hash check", sub: "SHA-256 per chunk", kind: "ctrl", desc: "Control step: a SHA-256 hash per chunk decides whether a chunk has changed. Unchanged chunks are skipped, so only changed content is re-embedded." },
      { id: "emb", x: 450, y: 60, label: "Embeddings", sub: "batch generation", kind: "ai", desc: "Changed chunks are turned into vector embeddings in batches." },
      { id: "vec", x: 630, y: 60, label: "pgvector", sub: "HNSW · cosine", kind: "store", desc: "Vectors are stored in PostgreSQL with pgvector and searched with an HNSW index using cosine similarity." },
      { id: "q", x: 90, y: 300, label: "Question", sub: "user query", kind: "io", desc: "A user asks a question inside their organisation." },
      { id: "qe", x: 270, y: 300, label: "Query embedding", sub: "same model", kind: "ai", desc: "The question is embedded so it can be compared with stored chunks." },
      { id: "ret", x: 450, y: 300, label: "Retrieval", sub: "org-scoped · cut-off", kind: "core", desc: "Similarity search is restricted to the caller's organisation, so tenants never mix. A configurable similarity cut-off drops weak matches." },
      { id: "llm", x: 630, y: 300, label: "LLM", sub: "Spring AI", kind: "ai", desc: "The model answers from the retrieved context using Spring AI." },
      { id: "mem", x: 630, y: 420, label: "Chat memory", sub: "PostgreSQL", kind: "store", desc: "Conversation history persisted in PostgreSQL, from my Spring AI prototype." },
      { id: "resp", x: 810, y: 300, label: "Response", sub: "grounded answer", kind: "io", desc: "The answer returned to the user, grounded in retrieved context." },
    ],
    edges: [d("doc", "chunk"), d("chunk", "emb"), d("emb", "vec"), c("chunk", "hash", "v", "changed?"), c("hash", "emb", "v", "re-embed only if changed"), d("q", "qe"), d("qe", "ret"), d("vec", "ret", "v"), d("ret", "llm"), d("llm", "resp"), d("llm", "mem", "v")],
  },
  {
    id: "mcp", title: "MCP architecture", short: "MCP", h: 360,
    blurb: "An AI assistant gets structured access to the issue tracker. People keep the final call.",
    nodes: [
      { id: "user", x: 90, y: 70, label: "User", sub: "engineer", kind: "io", desc: "The engineer frames the task and owns the decision." },
      { id: "ai", x: 270, y: 70, label: "AI assistant", sub: "LLM", kind: "ai", desc: "An LLM-based assistant that reasons over the task and decides which tools to call." },
      { id: "cli", x: 450, y: 70, label: "MCP client", sub: "protocol", kind: "core", desc: "Model Context Protocol (MCP) connects the assistant to tools in a standard way." },
      { id: "srv", x: 630, y: 70, label: "MCP server", sub: "tool host", kind: "core", desc: "An MCP server exposes tools to any MCP-capable client." },
      { id: "tools", x: 810, y: 70, label: "Tools", sub: "14 Jira tools", kind: "core", desc: "Tools the assistant can call: read, search (JQL), create, update, transition and comment on issues, link them, manage sprints and the backlog." },
      { id: "hum", x: 90, y: 262, label: "Human review", sub: "judgment stays here", kind: "ctrl", desc: "Control step: AI output is reviewed by engineers. AI amplifies engineering judgment, it does not replace it." },
      { id: "repo", x: 450, y: 262, label: "Issues & search", sub: "read · JQL · create", kind: "store", desc: "Fetch and search issues with JQL, create and update them, add comments and attachments." },
      { id: "mr", x: 630, y: 262, label: "Workflow", sub: "transitions · links", kind: "store", desc: "List and apply workflow transitions, and link related issues." },
      { id: "sch", x: 810, y: 262, label: "Sprints & backlog", sub: "plan · move", kind: "store", desc: "Read a board backlog, move issues to the backlog and add them to a sprint." },
    ],
    groups: [{ label: "Self-hosted Jira (REST)", x: 368, y: 196, w: 524, h: 132 }],
    edges: [d("user", "ai"), d("ai", "cli"), d("cli", "srv"), d("srv", "tools"), d("tools", "repo", "v"), d("tools", "mr", "v"), d("tools", "sch", "v"), c("ai", "hum", "v", "proposes"), c("hum", "user", "v", "approves")],
  },
  {
    id: "agents", note: "Illustrative pattern, not a deployed system", title: "AI agent workflow", short: "Agents", h: 360,
    blurb: "A planner calls tools in a loop, with memory, limits and a human approval step around it.",
    nodes: [
      { id: "goal", x: 90, y: 70, label: "Goal", sub: "task from a user", kind: "io", desc: "A user states a task. The agent works toward it step by step." },
      { id: "plan", x: 270, y: 70, label: "LLM planner", sub: "decides next step", kind: "ai", desc: "The model chooses the next action: call a tool, ask for input, or finish." },
      { id: "tool", x: 450, y: 70, label: "Tool call", sub: "MCP or API", kind: "core", desc: "A tool exposed through MCP or a direct API call does the work, such as searching or updating a ticket." },
      { id: "obs", x: 630, y: 70, label: "Observation", sub: "result returned", kind: "core", desc: "The tool result goes back to the planner, which decides whether to continue." },
      { id: "res", x: 810, y: 70, label: "Result", sub: "answer or action", kind: "io", desc: "The final answer or completed action returned to the user." },
      { id: "hum", x: 270, y: 262, label: "Human approval", sub: "for risky actions", kind: "ctrl", desc: "Control step: actions that change data wait for a person to approve them." },
      { id: "mem", x: 450, y: 262, label: "Memory & context", sub: "conversation state", kind: "store", desc: "Conversation history and retrieved context kept between steps." },
      { id: "grd", x: 630, y: 262, label: "Limits & guardrails", sub: "steps · scope", kind: "ctrl", desc: "Control step: a cap on steps, least-privilege tool access and output checks." },
    ],
    edges: [d("goal", "plan"), d("plan", "tool"), d("tool", "obs"), d("obs", "res"), c("hum", "plan", "v", "approves"), c("mem", "tool", "v", "context"), c("grd", "obs", "v", "checks")],
  },
  {
    id: "docs", note: "From the extraction service's code", title: "Document intelligence", short: "Documents", h: 360,
    blurb: "Queues decouple upload from processing; text comes from the PDF when it can, and from OCR only when it must.",
    nodes: [
      { id: "ev", x: 90, y: 70, label: "Upload event", sub: "from file service", kind: "io", desc: "The file service publishes an event when a document is uploaded, changed or deleted." },
      { id: "sqs", x: 270, y: 70, label: "EventBridge → SQS", sub: "claim once", kind: "core", desc: "EventBridge routes the event to a PDF or general queue. Each event is claimed by document and version, so retries and duplicates do not index twice." },
      { id: "ext", x: 450, y: 70, label: "Text extraction", sub: "PDFBox · LibreOffice", kind: "core", desc: "PDF pages use native text when it is rich enough. Office files are converted to PDF through pooled LibreOffice processes first." },
      { id: "ocr", x: 630, y: 70, label: "OCR fallback", sub: "Tesseract pool", kind: "ai", desc: "Pages without enough native text are rendered at 300 DPI and read by Tesseract. A fixed pool of instances bounds parallelism; several documents run at once." },
      { id: "s3", x: 810, y: 70, label: "S3", sub: "text + thumbnails", kind: "store", desc: "Extracted text and thumbnails are stored in S3, then a completed event is published." },
      { id: "bf", x: 90, y: 262, label: "Backfill lane", sub: "own queue + gate", kind: "ctrl", desc: "Bulk reindexing has its own queue and a concurrency gate, so it does not compete with live uploads. A Lambda can also reindex from the files database." },
      { id: "dlq", x: 270, y: 262, label: "Dead-letter queue", sub: "after 3 tries", kind: "ctrl", desc: "Messages that keep failing move to a dead-letter queue, and failures trigger an email alert." },
      { id: "vis", x: 450, y: 262, label: "Visibility renewal", sub: "long-running jobs", kind: "ctrl", desc: "Control step: a scheduled renewal extends the message visibility every two minutes so a long job is not redelivered mid-flight." },
      { id: "srch", x: 630, y: 262, label: "Search", sub: "full-text queries", kind: "io", desc: "Users and services search document content through the search endpoints." },
      { id: "os", x: 810, y: 262, label: "OpenSearch", sub: "per-page index", kind: "store", desc: "Content is indexed as full text, with a nested record per page that notes whether it came from native text or OCR." },
    ],
    edges: [d("ev", "sqs"), d("sqs", "ext"), d("ext", "ocr"), d("ocr", "s3"), d("s3", "os", "v"), d("os", "srch"), c("bf", "ev", "v", "bulk lane"), c("sqs", "dlq", "v", "failures"), c("vis", "ext", "v", "renews")],
  },
  {
    id: "services", note: "From the platform's code", title: "Enterprise microservices", short: "Services", h: 360,
    blurb: "Domain services behind one token issuer, with shared security filters and events between services.",
    nodes: [
      { id: "web", x: 90, y: 70, label: "Web apps", sub: "Agreements · DMS", kind: "io", desc: "Next.js front ends. The Agreements app is a Module Federation remote that the DMS host embeds." },
      { id: "auth", x: 270, y: 70, label: "Authentication", sub: "in-house JWT", kind: "core", desc: "Logs users in through the platform identity provider, issues the JWTs the other services trust, and handles token exchange and organisation switching." },
      { id: "apps", x: 450, y: 70, label: "Domain services", sub: "Agreements · Files", kind: "core", desc: "DDD and hexagonal services with command handlers: the agreement service and the file service, plus notifications and integrations." },
      { id: "sub", x: 630, y: 70, label: "Subscriptions", sub: "plans · licences", kind: "core", desc: "Plans, entitlements, seat checks and licence assignment. Domain services consult plan status before allowing actions." },
      { id: "lib", x: 450, y: 262, label: "Shared starter", sub: "filters · rate limit", kind: "ctrl", desc: "A shared library adds header decoding, role-based permission checks that re-read the caller's current role, request filtering, security headers and Redis rate limiting." },
      { id: "bus", x: 630, y: 262, label: "EventBridge + SQS", sub: "domain events", kind: "ctrl", desc: "Services publish domain events and consume them through SQS listeners with idempotency. An audit-trail pipeline of Lambdas stores events in DynamoDB." },
      { id: "org", x: 810, y: 262, label: "Organisations", sub: "members · roles", kind: "core", desc: "Organisations, members, groups and per-product roles. It reacts to licence events from subscriptions." },
    ],
    edges: [d("web", "auth", "h", "login"), d("auth", "apps", "h", "JWT"), d("apps", "sub", "h", "plan check"), c("lib", "apps", "v", "security"), c("sub", "bus", "v", "licence events"), c("bus", "org", "h")],
  },
  {
    id: "tenant", note: "Sketch from the public sample code", title: "Multi-tenant architecture", short: "Multi-tenant", h: 380,
    blurb: "Tenant from the host name, a Keycloak realm per tenant, and a separate database per tenant.",
    nodes: [
      { id: "cl", x: 90, y: 170, label: "Client", sub: "tenant user or app", kind: "io", desc: "A caller from one of many tenants, addressing the platform on the tenant's own host name." },
      { id: "gw", x: 270, y: 170, label: "Gateway", sub: "tenant from host", kind: "core", desc: "Reads the tenant from the host name, checks the caller's key and secret against that tenant's stored config, then adds a token for the backend." },
      { id: "svc", x: 450, y: 170, label: "Backend service", sub: "per-tenant issuer", kind: "core", desc: "Validates the JWT against the issuer of that tenant's own realm, with one cached decoder per tenant." },
      { id: "dbf", x: 630, y: 170, label: "Tenant DB factory", sub: "tenant_database", kind: "core", desc: "Maps the tenant to a database named for that tenant on a shared MongoDB server." },
      { id: "a", x: 810, y: 85, label: "Tenant A", sub: "database", kind: "store", desc: "Isolated data for tenant A." },
      { id: "b", x: 810, y: 175, label: "Tenant B", sub: "database", kind: "store", desc: "Isolated data for tenant B." },
      { id: "t", x: 810, y: 265, label: "Tenant C", sub: "database", kind: "store", desc: "Isolated data for tenant C." },
      { id: "cfg", x: 270, y: 310, label: "Tenant config", sub: "MongoDB · Redis cache", kind: "ctrl", desc: "Control: per-tenant API credentials (stored hashed) in MongoDB. Backend tokens are cached in Redis for five minutes." },
      { id: "kc", x: 450, y: 310, label: "Keycloak", sub: "realm per tenant", kind: "ctrl", desc: "Control: one realm per tenant. The gateway gets a client-credentials token from the tenant's realm." },
      { id: "opa", x: 630, y: 310, label: "OPA client", sub: "present, not wired", kind: "ctrl", desc: "A client that would ask Open Policy Agent for allow decisions. It exists in the code, but nothing calls it yet and there are no policies." },
    ],
    groups: [{ label: "Per-tenant databases", x: 722, y: 18, w: 176, h: 296 }],
    edges: [d("cl", "gw"), d("gw", "svc"), d("svc", "dbf"), d("dbf", "a", "h"), d("dbf", "b", "h"), d("dbf", "t", "h"), c("cfg", "gw", "v", "tenant config"), c("kc", "svc", "v", "issuer"), c("opa", "dbf", "v", "not yet wired")],
  },
];
