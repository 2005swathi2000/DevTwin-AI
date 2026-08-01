# DevTwin AI — Autonomous Software Intelligence Platform
> **Digital Twin of a Software Engineer for Enterprise Repositories**

[![Next.js 15](https://img.shields.io/badge/Next.js-15.1.7-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.0.0-blue?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7.3-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.17-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![React Flow](https://img.shields.io/badge/React_Flow-12.4.2-FF007A?style=flat-square)](https://reactflow.dev/)
[![Monaco Editor](https://img.shields.io/badge/Monaco_Editor-4.7.0-1E1E1E?style=flat-square)](https://microsoft.github.io/monaco-editor/)
[![Google Gemini API](https://img.shields.io/badge/Google_Gemini-2.5_Flash-8E75FF?style=flat-square&logo=google)](https://ai.google.dev/)

---

## 🎯 What is DevTwin AI?

DevTwin AI creates a **Digital Twin** of any software repository. Instead of spending weeks reading thousands of source files, developers and engineering leaders use DevTwin AI to understand code architecture, simulate the cascade blast radius of software changes, automate pull request reviews, and trace architectural decisions.

```
                      ┌──────────────────────────────────────────────┐
                      │    Next.js 15 Enterprise Frontend Studio     │
                      │  Linear / Apple / Vercel Aesthetic | React 19 │
                      │ Monaco Editor | React Flow | Framer Motion   │
                      └──────────────────────┬───────────────────────┘
                                             │ WebSocket / SSE / gRPC
                      ┌──────────────────────▼───────────────────────┐
                      │             API Gateway & Rate Limiter       │
                      └──────────────────────┬───────────────────────┘
                                             │
                      ┌──────────────────────▼───────────────────────┐
                      │    Event Bus (Apache Kafka / Redis Queue)    │
                      └───┬──────────────────┬───────────────────┬───┘
                          │                  │                   │
         ┌────────────────▼───┐    ┌─────────▼──────────┐   ┌────▼────────────────┐
         │ AST & Parser Worker│    │ Graph Builder      │   │ Vector Hybrid RAG   │
         │ Service (TreeSitter│    │ Service (Neo4j)    │   │ Service (Qdrant)    │
         └────────────────────┘    └────────────────────┘   └─────────────────────┘
                                             │
                               ┌─────────────▼─────────────┐
                               │ Parallel AI Agent Mesh    │
                               └─────────────┬─────────────┘
                                             │
      ┌────────────────────┬─────────────────┼─────────────────┬────────────────────┐
┌─────▼───────┐      ┌─────▼───────┐   ┌─────▼───────┐   ┌─────▼───────┐      ┌─────▼───────┐
│ Security    │      │ Testing     │   │ Architecture│   │ Performance │      │ Change      │
│ Agent       │      │ Agent       │   │ Agent       │   │ Agent       │      │ Simulator   │
│             │      │             │   │             │   │             │      │ Agent ⭐    │
└─────┬───────┘      └─────┬───────┘   └─────┬───────┘   └─────┬───────┘      └─────┬───────┘
      │                    │                 │                 │                    │
      └────────────────────┴─────────────────┼─────────────────┴────────────────────┘
                                             │
                               ┌─────────────▼─────────────┐
                               │     Synthesizer Agent     │
                               └─────────────┬─────────────┘
                                             │
                               ┌─────────────▼─────────────┐
                               │ OpenTelemetry / Metrics   │
                               │  Prometheus + Grafana     │
                               └───────────────────────────┘
```

---

## 🌟 5 Hero Features

### 1. Software Change Impact Simulator ⭐ *(Hero Feature)*
Predicts the precise cascade blast radius before committing code (e.g. `Delete UserService.java`):
- 💥 **Compilation Impact**: Number of impacted Java/TypeScript AST files
- 🌐 **REST API Breakage**: `/api/v1/payments/process` (POST), `/api/v1/payments/{id}` (GET)
- 🗄️ **Database Table Cascade**: `payments` table, `user_roles`, Redis cache key invalidation
- 🎨 **Frontend UI Component Impact**: `PaymentCheckoutForm.tsx`, `UserProfileModal.tsx`
- 🧪 **Unit/Integration Test Suite Failures**: Failing test suite list with estimated fix time
- 📊 **Calculated Risk Score**: Risk level (0-100%) with AI-generated reasoning.

### 2. Repository Intelligence RAG Chat
Conversational code intelligence powered by Google Gemini API integration:
- Answers queries (*"Explain payment execution architecture"*, *"Where is database caching handled?"*)
- Streams responses with **exact file path and line number range citations** (`PaymentService.java:L24-35`)
- Displays real-time status badges for parallel agents (`Planner`, `Knowledge Graph`, `Hybrid RAG`, `Synthesizer`).

### 3. 14-Level Codebase Knowledge Graph
Interactive graph visualizer rendered via `@xyflow/react` (React Flow):
- Connects AST symbols across 14 levels: `Repository -> File -> Class -> Method -> API -> Entity -> DB Table -> Column -> Redis Key -> Kafka Topic`.
- Node search, category filter toggles, and live AST Node Inspector drawer.

### 4. AI Pull Request Reviewer & Verdict
Automated git diff analysis evaluating code changes against SOLID principles, clean architecture, and security vulnerabilities:
- Outputs inline diff code comments and an **Approve / Request Changes** verdict.

### 5. Engineering Decision Replay
Answers *"Why was this library or architectural choice made?"* (e.g., *"Why was Redis introduced?"*):
- Traces commit hash history, PR discussions, performance bottlenecks solved (e.g. 145ms to 1.8ms latency reduction), modified files, and affected services.

---

## ⚖️ Technology Stack & Tradeoff Justification

| Layer | Technology | Why This Specific Technology? (Tradeoff Rationale) |
| :--- | :--- | :--- |
| **Frontend** | **Next.js 15 + React 19** | App Router with React Server Components provides fast rendering and clean client state transitions. |
| **Canvas Graph** | **React Flow (`@xyflow/react`)** | Hardware-accelerated interactive canvas canvas experience for 500+ graph nodes. |
| **Code Editor** | **Monaco Editor** | Enterprise-grade code editor (VS Code core) for side-by-side source code and test suite preview. |
| **Real-time AI Stream** | **Server-Sent Events (SSE)** | Unidirectional HTTP streaming is lightweight, firewall-friendly, and perfect for LLM token streaming. |
| **Graph Queries** | **Neo4j Cypher Graph** | Graph DB handles N-depth transitive dependency queries in sub-milliseconds ($O(1)$ lookup vs $O(N^k)$ SQL joins). |
| **Vector Search** | **Qdrant Vector DB** | Purpose-built vector search engine with HNSW indexing and payload metadata filtering for code chunk RAG. |

---

## 🚦 Quickstart & Local Setup

### Prerequisites
- **Node.js**: `v20.x` or `v22.x`
- **npm**: `v10.x`

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/2005swathi2000/DevTwin-AI.git
cd DevTwin-AI

# 2. Install dependencies
npm install

# 3. Start the Next.js development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to explore the platform studio!

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

**DevTwin AI — Autonomous Software Intelligence Platform** • Engineered for Tier-1 Developer Teams
