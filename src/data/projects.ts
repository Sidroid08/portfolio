/**
 * Project data — the single source of truth for both the Featured Projects
 * cards and the /projects/[slug] case-study pages.
 *
 * HONESTY RULES (enforced by the UI layer):
 *  - Unknown links are `null`. The UI hides the control or shows neutral copy
 *    ("Demo being prepared"). Never render raw bracket placeholders publicly.
 *  - No fabricated metrics, user counts, revenue, or production claims.
 *  - Use TODO comments below to track values that should be filled in later.
 */

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface ProjectLinks {
  /** Internal case-study route is always available. */
  github: string | null;
  liveDemo: string | null;
  readme: string | null;
  apiDocs: string | null;
}

export interface DiagramNode {
  id: string;
  label: string;
  sublabel?: string;
  /** Visually emphasise external/AI services. */
  variant?: "default" | "ai" | "store" | "edge";
}

export interface DiagramTier {
  /** Short label shown to the left of the tier (e.g. "Client", "API"). */
  label: string;
  nodes: DiagramNode[];
}

export interface ArchitectureDiagram {
  /** Top-to-bottom tiers of the system. */
  tiers: DiagramTier[];
  /** Neutral caption shown under the diagram. */
  note?: string;
}

export interface ApiEndpoint {
  method: HttpMethod;
  path: string;
  description: string;
}

export interface DataModel {
  name: string;
  fields: string[];
}

export interface KeyFeature {
  title: string;
  description: string;
}

export interface Project {
  slug: string;
  title: string;
  /** 1-line summary for the card. */
  summary: string;
  /** Slightly longer positioning line for the case-study header. */
  tagline: string;
  techStack: string[];
  /** 3–5 proof bullets for the card. */
  proofBullets: string[];
  links: ProjectLinks;

  // ---- Case-study content ----
  overview: string;
  problem: string;
  whatIBuilt: string[];
  architecture: ArchitectureDiagram;
  keyFeatures: KeyFeature[];
  backendDesign: string[];
  apiEndpoints: ApiEndpoint[];
  dataModels: DataModel[];
  /** Null when AI is not part of the system. */
  aiWorkflow: string[] | null;
  /** What Siddhant personally built / owned. */
  personalWork: string[];
  improveNext: string[];
  /** Neutral note shown in the Screenshots / Demo area. */
  demoNote: string;
}

export const projects: Project[] = [
  // ──────────────────────────────────────────────────────────────────────
  // 1. Multi-Tenant System Monitoring Platform
  // ──────────────────────────────────────────────────────────────────────
  {
    slug: "multi-tenant-monitoring-platform",
    title: "Multi-Tenant System Monitoring Platform",
    summary:
      "A production-style monitoring SaaS backend for organizations to track services, uptime, alerts, incidents, logs, and metrics across tenants.",
    tagline:
      "A production-style monitoring SaaS backend for organizations to track services, uptime checks, alerts, incidents, logs, metrics, and observability data across tenants.",
    techStack: [
      "Node.js",
      "Express.js",
      "Prisma",
      "MySQL",
      "Redis",
      "BullMQ",
      "Docker Compose",
      "JWT",
      "RBAC",
      "API Keys",
      "Zod",
      "VictoriaMetrics",
      "Grafana",
    ],
    proofBullets: [
      "Multi-tenant organization model with JWT authentication, RBAC, and hashed API-key access control.",
      "Redis/BullMQ worker architecture for scheduled uptime checks and background processing.",
      "Alert rules, cooldowns, deduplication, and incident lifecycle tracking.",
      "API-key-authenticated log and metric ingestion with validation, redaction, and query APIs.",
      "Docker Compose local stack with VictoriaMetrics and Grafana; known build limitations documented.",
    ],
    links: {
      // TODO: Add verified repository URL.
      github: null,
      // TODO: Add live demo URL once deployed.
      liveDemo: null,
      // TODO: Link README once repo is public.
      readme: null,
      // TODO: Link hosted API docs (OpenAPI/Swagger) once available.
      apiDocs: null,
    },

    overview:
      "A backend-focused monitoring platform that lets multiple organizations independently track the health of their services. Each tenant manages its own services, uptime checks, alerts, and incidents, with access scoped by role and API key. The project is structured as a production-style SaaS backend rather than a demo script.",
    problem:
      "Teams running several services need a single place to watch uptime, ingest metrics and logs, and respond to incidents — without one organization's data leaking into another's. The challenge is combining strict tenant isolation, role-based access, and reliable background checking into one coherent backend.",
    whatIBuilt: [
      "A multi-tenant organization model where core records are scoped to an organization.",
      "JWT authentication with bcrypt password hashing, RBAC, and organization-scoped API keys.",
      "A monitored service registry with manual and scheduled uptime checks.",
      "Redis/BullMQ worker architecture for scheduled checks and background processing.",
      "Alert rules, cooldowns, deduplication, notification channels, and incident lifecycle tracking.",
      "API-key-authenticated log and metric ingestion with validation, redaction, rate limits, and query APIs.",
      "Dashboard-ready observability APIs for overview data, service summaries, logs, metrics, and VictoriaMetrics health.",
    ],
    architecture: {
      tiers: [
        {
          label: "Client",
          nodes: [
            { id: "dashboard", label: "Client / API Consumer", variant: "edge" },
          ],
        },
        {
          label: "API",
          nodes: [
            { id: "auth", label: "JWT Auth + RBAC", sublabel: "API Keys" },
            { id: "api", label: "Express API", sublabel: "REST endpoints" },
          ],
        },
        {
          label: "Async",
          nodes: [
            { id: "queue", label: "Redis / BullMQ Queue", sublabel: "Uptime Scheduler", variant: "store" },
            { id: "worker", label: "Uptime Worker", sublabel: "Background checks" },
          ],
        },
        {
          label: "Data",
          nodes: [
            { id: "db", label: "MySQL via Prisma", sublabel: "Tenant-scoped data", variant: "store" },
            { id: "metrics", label: "Logs & Metrics Store", sublabel: "VictoriaMetrics", variant: "store" },
            { id: "grafana", label: "Grafana Dashboards", sublabel: "Observability UI", variant: "store" },
          ],
        },
      ],
      note: "Architecture diagram simplified for portfolio view.",
    },
    keyFeatures: [
      {
        title: "Multi-tenant isolation",
        description:
          "Every service, check, alert, and incident is scoped to an organization so tenants never see each other's data.",
      },
      {
        title: "RBAC + API keys",
        description:
          "Role-based permissions for users and scoped API keys for machine-to-machine access.",
      },
      {
        title: "Uptime checks",
        description:
          "Scheduled checks run in the background and record availability and response state per service.",
      },
      {
        title: "Alerts & incidents",
        description:
          "Alert rules evaluate service state and open or resolve incidents automatically.",
      },
      {
        title: "Observability APIs",
        description:
          "Endpoints expose logs, metrics, and service health for dashboards and integrations.",
      },
      {
        title: "Docker Compose local stack",
        description:
          "Documented local stack for MySQL, Redis, VictoriaMetrics, vmagent, and Grafana, with backend Dockerfile and known build/audit limitations documented.",
      },
    ],
    backendDesign: [
      "REST API built with Node.js and Express, organized around auth, API keys, services, checks, alerts, incidents, telemetry, and observability.",
      "Tenant context applied through organization-scoped records and protected route access.",
      "Request validation handled with Zod at API boundaries.",
      "Redis/BullMQ used to decouple scheduled uptime work from the API process.",
      "Prisma used for MySQL schema modeling, migrations, and query access.",
      "Security hardening includes Helmet, CORS configuration, rate limiting, API-key hashing, RBAC, tenant scoping, and audit logging.",
    ],
    apiEndpoints: [
      { method: "POST", path: "/api/auth/register", description: "Register user and organization." },
      { method: "POST", path: "/api/auth/login", description: "Authenticate user and issue JWT." },
      { method: "GET", path: "/api/auth/me", description: "Fetch current authenticated user." },
      { method: "POST", path: "/api/api-keys", description: "Create a scoped API key." },
      { method: "GET", path: "/api/services", description: "List monitored services for the tenant." },
      { method: "POST", path: "/api/services", description: "Register a monitored service." },
      { method: "POST", path: "/api/services/{id}/check", description: "Trigger a manual uptime check." },
      { method: "POST", path: "/api/ingest/logs", description: "Ingest logs with API-key auth." },
      { method: "POST", path: "/api/ingest/metrics", description: "Ingest metrics with API-key auth." },
      { method: "GET", path: "/api/incidents", description: "List incidents." },
      { method: "GET", path: "/api/observability/overview", description: "Get dashboard summary data." },
    ],
    dataModels: [
      { name: "Organization", fields: ["id", "name", "slug", "createdAt", "updatedAt"] },
      { name: "User", fields: ["id", "organizationId", "name", "email", "passwordHash", "role", "isActive"] },
      { name: "OrganizationMember", fields: ["id", "organizationId", "userId", "role", "status"] },
      { name: "ApiKey", fields: ["id", "organizationId", "name", "prefix", "keyHash", "scopes", "isActive", "lastUsedAt", "revokedAt"] },
      { name: "MonitoredService", fields: ["id", "organizationId", "name", "slug", "type", "environment", "url", "healthPath", "intervalSeconds", "currentStatus", "consecutiveFailures"] },
      { name: "UptimeCheck", fields: ["id", "organizationId", "serviceId", "status", "httpStatusCode", "responseTimeMs", "checkedAt", "checkSource"] },
      { name: "Incident", fields: ["id", "organizationId", "serviceId", "title", "severity", "status", "source", "acknowledgedAt", "resolvedAt", "closedAt"] },
    ],
    aiWorkflow: null,
    personalWork: [
      "Designed the multi-tenant schema and organization-scoping strategy.",
      "Implemented JWT authentication, RBAC, hashed API keys, and protected backend routes.",
      "Built monitored-service APIs, manual uptime checks, and scheduled Redis/BullMQ worker flows.",
      "Implemented alert rules, alert lifecycle handling, incident management, and timeline events.",
      "Added API-key-authenticated logs and metrics ingestion with validation, caps, redaction, and query endpoints.",
      "Wrote observability APIs for dashboard summaries, service health, log statistics, metric aggregation, and VictoriaMetrics health.",
      "Added Docker Compose setup, CI checks, tests, migration verification, and production-readiness documentation.",
    ],
    improveNext: [
      "Fix Docker image build and npm audit certificate issues before claiming clean production deployment.",
      "Add a frontend dashboard for services, incidents, logs, and metrics.",
      "Add verified load testing and publish latency/throughput benchmarks.",
      "Add persistent retention/rollup workers for long-term telemetry storage.",
      "Add managed secrets, TLS/reverse proxy, backups, restore runbooks, and cloud IaC.",
      "Add billing/quotas and per-organization usage limits.",
      "Add AI incident summaries after the core observability workflow is stable.",
    ],
    demoNote:
      "Screenshots and a hosted demo are being prepared. The architecture diagram above reflects the system design.",
  },

  // ──────────────────────────────────────────────────────────────────────
  // 2. Invoice IQ
  // ──────────────────────────────────────────────────────────────────────
  {
    slug: "invoice-iq",
    title: "Invoice IQ",
    summary:
      "An AI-powered invoice intelligence platform that ingests invoice PDFs, extracts validated structured data, classifies documents with a trained PyTorch model, supports RAG-based invoice Q&A, and exposes the workflow through FastAPI.",
    tagline:
      "An AI-powered invoice intelligence platform that ingests invoice PDFs, extracts validated structured data, classifies documents with a trained PyTorch model, supports RAG-based invoice Q&A, and exposes the workflow through FastAPI.",
    techStack: [
      "Python",
      "FastAPI",
      "Pydantic",
      "OCR",
      "PyTorch",
      "RAG",
      "Chroma",
      "LangGraph",
      "MiniLM",
      "Docker",
      "GCP Vertex AI",
    ],
    proofBullets: [
      "OCR-based PDF ingestion with deterministic extraction and an optional Claude/LLM extraction path.",
      "Trained PyTorch document classifier for invoice, receipt, contract, and unknown document types.",
      "RAG pipeline using MiniLM embeddings and Chroma retrieval for invoice Q&A with citations.",
      "LangGraph workflow orchestrating classify → extract → retrieve → answer → recommend.",
      "FastAPI endpoints with health checks, metrics counters, Docker support, and CI tooling.",
    ],
    links: {
      // TODO: Add verified repository URL.
      github: null,
      // TODO: Add live demo URL once deployed.
      liveDemo: null,
      // TODO: Link README once repo is public.
      readme: null,
      // TODO: Link hosted API docs once available.
      apiDocs: null,
    },

    overview:
      "Invoice IQ turns invoice PDFs into validated structured data through a local-first document-AI pipeline. The system combines OCR, deterministic and optional LLM extraction, Pydantic validation, a trained PyTorch document classifier, RAG-based invoice Q&A, and a LangGraph workflow served through FastAPI. The focus is on building a reliable AI backend pipeline with MLOps-style components — not just wrapping a single LLM call. Everything runs locally with zero cloud spend; GCP and Vertex AI swap-ins are gated behind provider flags.",
    problem:
      "Invoices arrive in inconsistent layouts, making manual data entry slow and error-prone. The system needs to extract the right fields reliably through rule-based and AI paths, validate the result, classify the document type, and answer questions about the invoice — all within a coherent, testable backend pipeline.",
    whatIBuilt: [
      "A PDF ingestion pipeline that converts invoice documents into OCR/layout text.",
      "Validated Pydantic v2 schemas for invoices, vendors, money values, line items, and OCR results, with cross-field consistency rules.",
      "Deterministic rule-based extraction with an optional Claude/LLM extraction path.",
      "A trained PyTorch classifier for invoice, receipt, contract, and unknown document types.",
      "A RAG pipeline using MiniLM embeddings and Chroma retrieval for invoice Q&A with citations.",
      "A LangGraph workflow that orchestrates classify → extract → retrieve → answer → recommend.",
      "FastAPI endpoints for ingestion, classification, extraction, Q&A, agent execution, health, and metrics.",
      "Docker/CI setup with pytest, mypy, and ruff.",
    ],
    architecture: {
      tiers: [
        {
          label: "Client",
          nodes: [{ id: "client", label: "Client / API Consumer", variant: "edge" }],
        },
        {
          label: "API",
          nodes: [
            { id: "api", label: "FastAPI Gateway", sublabel: "/ingest /classify /extract /ask /agent" },
          ],
        },
        {
          label: "Pipeline",
          nodes: [
            { id: "ocr", label: "OCR + Layout Parser", sublabel: "pdfplumber" },
            { id: "classifier", label: "PyTorch Classifier", sublabel: "Document type", variant: "ai" },
            { id: "extractor", label: "Rule-Based / LLM Extractor", sublabel: "Pydantic validated", variant: "ai" },
          ],
        },
        {
          label: "RAG",
          nodes: [
            { id: "embeddings", label: "MiniLM Embeddings", sublabel: "Sentence Transformers", variant: "ai" },
            { id: "chroma", label: "Chroma Vector Store", sublabel: "Field-aware chunks", variant: "store" },
          ],
        },
        {
          label: "Agent",
          nodes: [
            { id: "langgraph", label: "LangGraph Agent", sublabel: "Classify → Extract → RAG → Recommend", variant: "ai" },
          ],
        },
      ],
      note: "Architecture diagram simplified for portfolio view.",
    },
    keyFeatures: [
      {
        title: "PDF ingestion + OCR",
        description: "Accepts invoice PDFs and converts them into text and layout data through a local OCR pipeline.",
      },
      {
        title: "PyTorch document classifier",
        description: "A trained classifier identifies invoice, receipt, contract, and unknown document types before extraction runs.",
      },
      {
        title: "Dual extraction path",
        description: "Deterministic rule-based extraction runs by default; an optional Claude/LLM path can be enabled per-request.",
      },
      {
        title: "Pydantic v2 validation",
        description: "Every field — money values, vendors, line items, dates — is validated and cross-checked for consistency before the result is returned.",
      },
      {
        title: "RAG invoice Q&A",
        description: "Field-aware invoice chunks are embedded with MiniLM and indexed in Chroma; questions return cited answers.",
      },
      {
        title: "LangGraph agentic workflow",
        description: "A LangGraph agent routes each document through classification, extraction, retrieval, answering, and recommendation in a single orchestrated run.",
      },
    ],
    backendDesign: [
      "FastAPI gateway with dedicated endpoints for ingestion, classification, extraction, Q&A, agent execution, health, and metrics.",
      "Every pipeline stage exchanges validated Pydantic v2 models; no untyped dictionaries cross stage boundaries.",
      "Classifier, extractor, and RAG pipeline are isolated services so each can be tested and swapped independently.",
      "LangGraph orchestrates the multi-step agent workflow with explicit state, typed trace events, and error capture.",
      "GCP Document AI and Vertex AI providers are gated behind feature flags so the default path requires zero cloud spend.",
      "CI tooling enforces pytest, mypy strict mode, and ruff across the full pipeline.",
    ],
    apiEndpoints: [
      { method: "GET", path: "/health", description: "Service status, provider wiring, and vector count." },
      { method: "POST", path: "/ingest", description: "Upload PDF and return raw document and OCR result." },
      { method: "POST", path: "/classify", description: "Upload PDF and classify document type." },
      { method: "POST", path: "/extract", description: "Upload invoice PDF and return validated invoice data." },
      { method: "POST", path: "/ask", description: "Upload invoice PDF and ask a RAG-backed question with citations." },
      { method: "POST", path: "/agent", description: "Run the full LangGraph classify → extract → RAG → recommend workflow." },
      { method: "GET", path: "/metrics", description: "Return latency, error-rate, endpoint, and prediction counters." },
    ],
    dataModels: [
      { name: "RawDocument", fields: ["doc_id", "filename", "text", "metadata"] },
      { name: "OCRResult", fields: ["doc_id", "text", "pages", "confidence"] },
      { name: "DocumentType", fields: ["invoice", "receipt", "contract", "unknown"] },
      { name: "Vendor", fields: ["name", "email", "address"] },
      { name: "Money", fields: ["amount", "currency"] },
      { name: "LineItem", fields: ["description", "quantity", "unit_price", "line_total"] },
      { name: "Invoice", fields: ["invoice_number", "vendor", "invoice_date", "due_date", "currency", "subtotal", "tax", "total", "line_items"] },
      { name: "AgentResult", fields: ["document_type", "extracted_invoice", "answer", "recommendation", "trace_events", "errors"] },
    ],
    aiWorkflow: [
      "PDF is ingested through a local OCR/layout pipeline, producing text and page metadata.",
      "The document is classified using a trained PyTorch classifier into invoice, receipt, contract, or unknown.",
      "If it is an invoice, extraction runs through deterministic rules first; an optional LLM path can be enabled.",
      "Extracted fields are validated through Pydantic v2 models and cross-field consistency rules (currency, subtotal, total, due date).",
      "The invoice is chunked into field-aware sections, embedded with MiniLM, and indexed into Chroma.",
      "RAG retrieves relevant invoice chunks and returns answers with citations.",
      "LangGraph orchestrates the full classify → extract → retrieve → answer → recommend workflow with typed trace events.",
    ],
    personalWork: [
      "Designed the local-first document-AI pipeline for invoice ingestion, extraction, classification, RAG, and agentic workflow execution.",
      "Built validated Pydantic v2 schemas for invoice fields, money values, vendors, line items, OCR output, and agent results.",
      "Implemented OCR-based PDF ingestion with deterministic extraction and an optional Claude/LLM extraction path.",
      "Trained and served a PyTorch document classifier for invoice, receipt, and contract classification.",
      "Built the RAG pipeline using field-aware chunks, MiniLM embeddings, Chroma retrieval, and cited answers.",
      "Implemented the LangGraph workflow that routes documents through classification, extraction, retrieval, answering, and recommendations.",
      "Exposed the system through FastAPI endpoints with health checks, metrics counters, Docker support, and CI-ready tooling.",
    ],
    improveNext: [
      "Add persistent storage for uploaded documents, extracted invoices, and processing history.",
      "Add a human-review UI for failed or low-confidence extractions.",
      "Evaluate extraction quality on real-world labeled invoices, not only synthetic samples.",
      "Add per-vendor layout strategies and confidence scoring.",
      "Add authentication, usage limits, and API-key access for multi-user use.",
      "Add cloud deployment with gated GCP Document AI and Vertex AI providers.",
      "Add batch upload and async processing for larger document sets.",
    ],
    demoNote:
      "Screenshots and a hosted demo are being prepared. The architecture diagram above reflects the pipeline.",
  },

  // ──────────────────────────────────────────────────────────────────────
  // 3. AI-First Healthcare CRM
  // ──────────────────────────────────────────────────────────────────────
  {
    slug: "ai-first-healthcare-crm",
    title: "AI-First HCP CRM Module",
    summary:
      "An AI-assisted full-stack CRM module for healthcare field teams to log HCP interactions, manage interaction history, and generate AI-supported summaries, action items, sentiment, and next-best-action suggestions.",
    tagline:
      "An AI-assisted full-stack CRM module for healthcare field teams to log HCP interactions, manage interaction history, and generate AI-supported summaries, action items, sentiment, and next-best-action suggestions.",
    techStack: [
      "React",
      "Vite",
      "Redux Toolkit",
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "Pydantic",
      "SQLite",
      "PostgreSQL-ready",
      "LangGraph",
      "Groq",
      "Ollama",
      "Docker",
      "GitHub Actions",
    ],
    proofBullets: [
      "Full-stack HCP interaction CRM with React + Vite frontend and FastAPI backend.",
      "Structured interaction logging: HCP details, interaction type, products discussed, notes, and follow-ups.",
      "LangGraph AI workflows for conversational logging, summaries, sentiment, action items, and next-best-action suggestions.",
      "Interaction history with search, edit, delete, and dashboard metrics.",
      "Docker Compose setup and GitHub Actions CI for backend tests and frontend builds.",
    ],
    links: {
      // TODO: Add verified repository URL.
      github: null,
      // TODO: Add live demo URL once deployed.
      liveDemo: null,
      // TODO: Link README once repo is public.
      readme: null,
      // TODO: Link hosted API docs once available.
      apiDocs: null,
    },

    overview:
      "A demo-ready CRM module for healthcare field teams, built around structured Healthcare Professional interaction logging. The system supports manual CRM form entry, conversational AI-assisted logging, interaction history, search, editing, and AI-generated post-call support such as summaries, sentiment, action items, and next-best-action suggestions. The emphasis is on full-stack workflow design, FastAPI backend APIs, SQL-backed records, and responsible AI assistance — not clinical decision-making or production healthcare compliance.",
    problem:
      "Healthcare and life-science field representatives often need to record HCP meetings, summarize discussion points, track follow-ups, and identify the next best action after every interaction. The challenge is turning scattered meeting notes into structured, searchable CRM records while keeping AI outputs advisory and reviewable.",
    whatIBuilt: [
      "A full-stack HCP interaction CRM module with React + Vite frontend and FastAPI backend.",
      "Structured interaction logging for HCP name, specialty, organization, interaction type, date, products discussed, notes, follow-up details, and AI-enriched outputs.",
      "Interaction history with search, edit, delete, and dashboard metrics.",
      "SQLAlchemy-backed interaction records with SQLite local development and PostgreSQL-ready configuration.",
      "LangGraph-powered AI workflow for conversational logging, summaries, sentiment, action items, and next-best-action suggestions.",
      "Docker Compose setup and GitHub Actions checks for backend tests and frontend builds.",
    ],
    architecture: {
      tiers: [
        {
          label: "Client",
          nodes: [{ id: "frontend", label: "React + Vite Frontend", sublabel: "Redux Toolkit / React Router", variant: "edge" }],
        },
        {
          label: "API",
          nodes: [
            { id: "api", label: "FastAPI Backend", sublabel: "Interaction CRUD + AI workflow APIs" },
          ],
        },
        {
          label: "AI",
          nodes: [
            { id: "langgraph", label: "LangGraph Agent", sublabel: "Conversational logging / summaries", variant: "ai" },
            { id: "llm", label: "Groq or Ollama LLM", sublabel: "Local or cloud provider", variant: "ai" },
          ],
        },
        {
          label: "Data",
          nodes: [
            { id: "db", label: "SQLite / PostgreSQL-ready", sublabel: "SQLAlchemy + Alembic", variant: "store" },
          ],
        },
      ],
      note: "Architecture diagram simplified for portfolio view. Demo-ready module — not a clinically deployed or compliance-certified system.",
    },
    keyFeatures: [
      {
        title: "HCP interaction logging",
        description: "Structured logging for HCP name, specialty, organization, interaction type, products discussed, notes, and follow-up details.",
      },
      {
        title: "Conversational AI logging",
        description: "A LangGraph-powered chat interface lets field reps log interactions through natural conversation.",
      },
      {
        title: "AI-generated post-call support",
        description: "LangGraph tools generate summaries, sentiment, action items, and next-best-action suggestions from logged interactions.",
      },
      {
        title: "Interaction history & search",
        description: "Browse, search, edit, and delete past interactions with dashboard summary metrics.",
      },
      {
        title: "SQL-backed records",
        description: "Interaction records stored through SQLAlchemy with SQLite for local development and PostgreSQL-ready configuration.",
      },
      {
        title: "Responsible AI boundaries",
        description: "AI outputs are framed as reviewable support information — not clinical advice or compliance-certified decisions.",
      },
    ],
    backendDesign: [
      "FastAPI backend with separate routers for interaction CRUD and AI workflow endpoints.",
      "SQLAlchemy ORM with Alembic migrations; SQLite by default, PostgreSQL-ready for realistic demo runs.",
      "Pydantic models validate all interaction payloads at the API boundary.",
      "LangGraph agent orchestrates AI tools (conversational logging, summarize, extract action items, recommend next best action) as discrete, testable nodes.",
      "AI outputs are stored alongside interaction records as enrichment fields, clearly separated from structured CRM data.",
      "Backend test suite with pytest; GitHub Actions CI validates tests and frontend build on every push.",
    ],
    apiEndpoints: [
      { method: "GET", path: "/health", description: "Health check." },
      { method: "GET", path: "/api/interactions", description: "List interaction records." },
      { method: "GET", path: "/api/interactions/stats", description: "Fetch dashboard metrics." },
      { method: "GET", path: "/api/interactions/{interaction_id}", description: "Fetch a single interaction." },
      { method: "POST", path: "/api/interactions", description: "Create an interaction." },
      { method: "PUT", path: "/api/interactions/{interaction_id}", description: "Update an interaction." },
      { method: "DELETE", path: "/api/interactions/{interaction_id}", description: "Delete an interaction." },
      { method: "POST", path: "/api/ai/chat", description: "Conversational interaction logging through LangGraph." },
      { method: "POST", path: "/api/ai/tools/summarize-interaction", description: "Generate an AI summary of an interaction." },
      { method: "POST", path: "/api/ai/tools/extract-action-items", description: "Extract action items from interaction notes." },
      { method: "POST", path: "/api/ai/tools/recommend-next-best-action", description: "Generate a next-best-action suggestion." },
    ],
    dataModels: [
      {
        name: "Interaction",
        fields: [
          "id",
          "hcp_name",
          "specialty",
          "organization",
          "interaction_type",
          "interaction_date",
          "products_discussed",
          "notes",
          "ai_summary",
          "sentiment",
          "follow_up_required",
          "follow_up_date",
          "action_items",
          "next_best_action",
          "created_at",
          "updated_at",
        ],
      },
    ],
    aiWorkflow: [
      "A field representative logs an HCP interaction through a structured form or conversational AI chat.",
      "The FastAPI backend validates the interaction payload through Pydantic and stores it via SQLAlchemy.",
      "The LangGraph workflow can summarize notes, extract action items, analyze sentiment, and recommend a next best action.",
      "AI outputs are saved as enrichment fields on the interaction record and displayed as reviewable CRM support information — not as clinical advice or automated decisions.",
    ],
    personalWork: [
      "Built a full-stack HCP interaction CRM module with React, Vite, FastAPI, and SQLAlchemy.",
      "Implemented interaction CRUD APIs for creating, reading, updating, deleting, searching, and reviewing HCP interaction records.",
      "Built the dashboard, structured logging flow, and interaction history workflow.",
      "Integrated LangGraph-based AI tools for conversational logging, summaries, sentiment, action items, and next-best-action suggestions.",
      "Added SQLite local development, PostgreSQL-ready configuration, Docker Compose setup, backend tests, and GitHub Actions checks.",
      "Positioned AI outputs as reviewable support information rather than clinical or compliance-ready decisions.",
    ],
    improveNext: [
      "Add authentication and role-based access control.",
      "Add audit logging for interaction changes and AI-generated outputs.",
      "Add stricter validation and error reporting for AI workflow outputs.",
      "Add end-to-end tests for the main frontend workflows.",
      "Add production deployment instructions for Render, Railway, or a cloud VM.",
      "Add healthcare compliance controls only if the project is ever moved beyond demo scope.",
    ],
    demoNote:
      "Demo-ready module. Screenshots and a hosted demo are being prepared; the architecture diagram above reflects the system design.",
  },
];

/** Lookup helper for the case-study route. */
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
