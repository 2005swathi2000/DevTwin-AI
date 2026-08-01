"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Cpu,
  Zap,
  GitGraph,
  Bot,
  ShieldCheck,
  ArrowRight,
  Github,
  Sparkles,
  Terminal,
  RotateCw,
  CheckCircle2,
} from "lucide-react";

export default function LandingPage() {
  const [repoUrl, setRepoUrl] = useState("https://github.com/2005swathi2000/DevTwin-AI");
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});

  const toggleFlip = (cardIndex: number) => {
    setFlippedCards((prev) => ({ ...prev, [cardIndex]: !prev[cardIndex] }));
  };

  return (
    <div className="min-h-screen bg-[#070B14] text-white selection:bg-primary-500/30 selection:text-primary-500 overflow-x-hidden font-sans">
      {/* Top Navbar */}
      <header className="h-[80px] border-b border-[#20293A] bg-[#070B14]/80 backdrop-blur-xl px-10 flex items-center justify-between sticky top-0 z-50">
        <Link href="/" className="flex items-center gap-3 group cursor-pointer">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-primary-600 via-accent-violet to-accent-cyan p-[1.5px] shadow-glow group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#070B14] rounded-[13px] flex items-center justify-center">
              <Cpu className="w-6 h-6 text-primary-500 animate-pulse" />
            </div>
          </div>
          <span className="font-extrabold text-xl tracking-tight font-heading group-hover:text-primary-500 transition-colors">
            DevTwin <span className="text-primary-500 font-mono text-xs px-2 py-0.5 rounded bg-primary-500/10 border border-primary-500/30">AI</span>
          </span>
        </Link>

        <div className="flex items-center gap-5">
          <a
            href="https://github.com/2005swathi2000/DevTwin-AI"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-btn font-mono text-text-secondary hover:text-white px-5 py-2.5 rounded-xl border border-[#20293A] hover:border-white/[0.2] transition-all"
          >
            <Github className="w-5 h-5" />
            <span>GitHub</span>
          </a>

          <Link
            href="/dashboard"
            className="flex items-center gap-2 bg-gradient-to-r from-primary-600 to-accent-violet hover:opacity-90 text-white font-bold text-btn px-6 py-3 rounded-xl shadow-glow transition-all"
          >
            <span>Launch Workspace</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-28 pb-24 px-8 max-w-6xl mx-auto text-center space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-accent-violet/10 border border-accent-violet/30 text-accent-violet text-sm font-mono"
        >
          <Sparkles className="w-4 h-4" />
          <span>Autonomous Software Intelligence Platform</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-hero font-extrabold font-heading tracking-tight leading-[1.05] text-white max-w-5xl mx-auto"
        >
          Understand Any Codebase Like a <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 via-accent-violet to-accent-emerald">Principal Engineer</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-body-lg text-text-secondary max-w-3xl mx-auto leading-relaxed font-sans"
        >
          An AI Software Engineer that indexes repositories using AST parsing, Knowledge Graphs, Hybrid RAG, and simulates the cascade blast radius of software changes.
        </motion.p>

        {/* Repository Import Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-2xl mx-auto glass-panel p-3 rounded-2xl border border-[#20293A] flex items-center gap-4 shadow-2xl"
        >
          <Github className="w-6 h-6 text-text-muted ml-3" />
          <input
            type="text"
            value={repoUrl}
            onChange={(e) => setRepoUrl(e.target.value)}
            className="flex-1 bg-transparent text-sm font-mono text-white placeholder-text-muted focus:outline-none"
            placeholder="https://github.com/company/repository"
          />
          <Link
            href="/dashboard"
            className="flex items-center gap-2 bg-gradient-to-r from-primary-600 to-accent-violet hover:opacity-90 text-white font-bold text-btn px-6 py-3.5 rounded-xl shadow-glow transition-all"
          >
            <span>Index Codebase</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </section>

      {/* Animated Architecture Canvas Tree Visualization */}
      <section className="px-8 max-w-6xl mx-auto pb-24">
        <div className="glass-panel p-8 rounded-3xl border border-[#20293A] space-y-8 shadow-2xl relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-[#20293A] pb-5">
            <div className="flex items-center gap-3 text-sm font-mono text-text-secondary">
              <Terminal className="w-5 h-5 text-primary-500" />
              <span>LIVE TREE KNOWLEDGE GRAPH ENGINE</span>
            </div>
            <span className="text-sm font-mono font-bold text-accent-emerald flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-accent-emerald animate-ping" />
              14-Level Tree Topology Active
            </span>
          </div>

          {/* Tree Model Connections */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 py-4 font-mono relative">
            <div className="glass-panel p-5 rounded-2xl border border-primary-500/40 bg-primary-500/10 space-y-2">
              <div className="text-xs text-primary-500 uppercase font-bold">1. Controller Node</div>
              <div className="font-bold text-white text-base">PaymentController.java</div>
              <div className="text-xs text-text-muted">EXPOSES /api/v1/payments</div>
            </div>

            <div className="glass-panel p-5 rounded-2xl border border-accent-violet/40 bg-accent-violet/10 space-y-2">
              <div className="text-xs text-accent-violet uppercase font-bold">2. Service Domain</div>
              <div className="font-bold text-white text-base">PaymentService.java</div>
              <div className="text-xs text-text-muted">CALLS executePayment()</div>
            </div>

            <div className="glass-panel p-5 rounded-2xl border border-accent-emerald/40 bg-accent-emerald/10 space-y-2">
              <div className="text-xs text-accent-emerald uppercase font-bold">3. Database Entity</div>
              <div className="font-bold text-white text-base">payments table</div>
              <div className="text-xs text-text-muted">PERSISTS PaymentRecord</div>
            </div>

            <div className="glass-panel p-5 rounded-2xl border border-accent-amber/40 bg-accent-amber/10 space-y-2">
              <div className="text-xs text-accent-amber uppercase font-bold">4. Redis & Kafka</div>
              <div className="font-bold text-white text-base">PaymentRedisCache</div>
              <div className="text-xs text-text-muted">EMITS payment-events</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Interactive 3D Flip/Tilt Feature Cards (Tree Model) */}
      <section className="py-20 px-8 max-w-6xl mx-auto space-y-12 border-t border-[#20293A]">
        <div className="text-center space-y-3">
          <h2 className="text-section font-bold font-heading text-white tracking-tight">Enterprise Core Capabilities</h2>
          <p className="text-body-lg text-text-secondary font-sans">
            Click any card to flip 180° and reveal deeper architectural mechanics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Impact Simulator */}
          <div
            onClick={() => toggleFlip(1)}
            className="cursor-pointer group perspective-[1000px] h-[360px]"
          >
            <div
              className={`w-full h-full relative transition-all duration-700 [transform-style:preserve-3d] ${
                flippedCards[1] ? "[transform:rotateY(180deg)]" : ""
              }`}
            >
              {/* Front Side */}
              <div className="absolute inset-0 [backface-visibility:hidden] glass-panel p-8 rounded-3xl border border-accent-violet/40 bg-gradient-to-br from-accent-violet/10 via-card to-[#070B14] flex flex-col justify-between shadow-glow-violet group-hover:border-accent-violet/60">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-accent-violet/20 border border-accent-violet/40 flex items-center justify-center text-accent-violet shadow-glow">
                      <Zap className="w-6 h-6 animate-pulse" />
                    </div>
                    <span className="text-xs font-mono font-bold text-accent-violet flex items-center gap-1">
                      <RotateCw className="w-3.5 h-3.5" /> Click to Flip Architecture
                    </span>
                  </div>
                  <div className="text-xs font-mono font-bold text-accent-violet uppercase">HERO FEATURE 1 ⭐</div>
                  <h3 className="text-card-title font-bold font-heading text-white">Software Change Impact Simulator</h3>
                  <p className="text-body-lg text-text-secondary leading-relaxed font-sans">
                    Predict compilation failures, REST API breakages, database schema cascades, frontend component impacts, and failing unit test suites before committing code.
                  </p>
                </div>
                <div className="text-xs font-mono text-accent-violet font-bold flex items-center gap-1">
                  <span>Explore Blast Radius Engine</span> →
                </div>
              </div>

              {/* Back Side (Architecture Specs) */}
              <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] glass-panel p-8 rounded-3xl border border-accent-violet/60 bg-[#0B1220] flex flex-col justify-between shadow-2xl">
                <div className="space-y-3 font-mono text-xs">
                  <div className="flex items-center justify-between text-accent-violet font-bold">
                    <span>TECHNICAL ARCHITECTURE</span>
                    <span className="text-[10px] text-text-muted">CLICK TO FLIP</span>
                  </div>
                  <h4 className="text-lg font-bold text-white font-heading">Simulator Mechanics</h4>
                  <ul className="space-y-2 text-text-secondary list-disc list-inside text-xs font-sans">
                    <li>Traverses 1-hop & 2-hop Neo4j dependency edges</li>
                    <li>Calculates target compilation blast radius in &lt;1.2s</li>
                    <li>Maps PostgreSQL foreign key cascades & SQL tables</li>
                    <li>Generates Risk Assessment Score (0-100%)</li>
                  </ul>
                </div>
                <div className="text-xs font-mono text-accent-emerald font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Real Graph Blast Calculation Verified
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: RAG Intelligence Chat */}
          <div
            onClick={() => toggleFlip(2)}
            className="cursor-pointer group perspective-[1000px] h-[360px]"
          >
            <div
              className={`w-full h-full relative transition-all duration-700 [transform-style:preserve-3d] ${
                flippedCards[2] ? "[transform:rotateY(180deg)]" : ""
              }`}
            >
              {/* Front Side */}
              <div className="absolute inset-0 [backface-visibility:hidden] glass-panel p-8 rounded-3xl border border-[#20293A] hover:border-primary-500/50 flex flex-col justify-between transition-all">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-primary-500/20 border border-primary-500/40 flex items-center justify-center text-primary-500">
                      <Bot className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-bold text-primary-500 flex items-center gap-1">
                      <RotateCw className="w-3.5 h-3.5" /> Click to Flip
                    </span>
                  </div>
                  <div className="text-xs font-mono font-bold text-primary-500 uppercase">HERO FEATURE 2 ⭐</div>
                  <h3 className="text-card-title font-bold font-heading text-white">Repository Intelligence RAG Chat</h3>
                  <p className="text-body-lg text-text-secondary leading-relaxed font-sans">
                    Conversational code intelligence powered by Gemini API streaming answers with exact file paths and line range citations (<code className="text-primary-500 font-mono text-xs">PaymentService.java:L24-35</code>).
                  </p>
                </div>
                <div className="text-xs font-mono text-primary-500 font-bold flex items-center gap-1">
                  <span>Explore RAG Pipeline</span> →
                </div>
              </div>

              {/* Back Side */}
              <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] glass-panel p-8 rounded-3xl border border-primary-500/60 bg-[#0B1220] flex flex-col justify-between shadow-2xl">
                <div className="space-y-3 font-mono text-xs">
                  <div className="flex items-center justify-between text-primary-500 font-bold">
                    <span>RAG PIPELINE MECHANICS</span>
                    <span className="text-[10px] text-text-muted">CLICK TO FLIP</span>
                  </div>
                  <h4 className="text-lg font-bold text-white font-heading">Hybrid Search & Reranking</h4>
                  <ul className="space-y-2 text-text-secondary list-disc list-inside text-xs font-sans">
                    <li>BM25 Lexical + Qdrant Dense Vector Embeddings</li>
                    <li>Reciprocal Rank Fusion (RRF) Reranker</li>
                    <li>AST-boundary chunking keeps methods intact</li>
                    <li>Exact file & line number markdown citations</li>
                  </ul>
                </div>
                <div className="text-xs font-mono text-accent-emerald font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Zero-Hallucination RAG Verified
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: 14-Level Knowledge Graph */}
          <div
            onClick={() => toggleFlip(3)}
            className="cursor-pointer group perspective-[1000px] h-[360px]"
          >
            <div
              className={`w-full h-full relative transition-all duration-700 [transform-style:preserve-3d] ${
                flippedCards[3] ? "[transform:rotateY(180deg)]" : ""
              }`}
            >
              {/* Front Side */}
              <div className="absolute inset-0 [backface-visibility:hidden] glass-panel p-8 rounded-3xl border border-[#20293A] hover:border-accent-emerald/50 flex flex-col justify-between transition-all">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-accent-emerald/20 border border-accent-emerald/40 flex items-center justify-center text-accent-emerald">
                      <GitGraph className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-bold text-accent-emerald flex items-center gap-1">
                      <RotateCw className="w-3.5 h-3.5" /> Click to Flip
                    </span>
                  </div>
                  <div className="text-xs font-mono font-bold text-accent-emerald uppercase">HERO FEATURE 3 ⭐</div>
                  <h3 className="text-card-title font-bold font-heading text-white">14-Level Codebase Knowledge Graph</h3>
                  <p className="text-body-lg text-text-secondary leading-relaxed font-sans">
                    Interconnects Repositories, Files, Classes, Methods, APIs, DTOs, Entities, Database Tables, Columns, Redis Keys, and Kafka Topics in interactive React Flow canvas.
                  </p>
                </div>
                <div className="text-xs font-mono text-accent-emerald font-bold flex items-center gap-1">
                  <span>Explore Graph Topology</span> →
                </div>
              </div>

              {/* Back Side */}
              <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] glass-panel p-8 rounded-3xl border border-accent-emerald/60 bg-[#0B1220] flex flex-col justify-between shadow-2xl">
                <div className="space-y-3 font-mono text-xs">
                  <div className="flex items-center justify-between text-accent-emerald font-bold">
                    <span>GRAPH DB TOPOLOGY</span>
                    <span className="text-[10px] text-text-muted">CLICK TO FLIP</span>
                  </div>
                  <h4 className="text-lg font-bold text-white font-heading">Neo4j Relationship Schema</h4>
                  <ul className="space-y-2 text-text-secondary list-disc list-inside text-xs font-sans">
                    <li>14-Level AST Relationship mapping</li>
                    <li>Sub-millisecond Cypher graph query traversal</li>
                    <li>Hardware accelerated React Flow renderer</li>
                    <li>Category node filter toggles & node inspector</li>
                  </ul>
                </div>
                <div className="text-xs font-mono text-accent-emerald font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Interactive Graph Canvas Verified
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: AI PR Reviewer */}
          <div
            onClick={() => toggleFlip(4)}
            className="cursor-pointer group perspective-[1000px] h-[360px]"
          >
            <div
              className={`w-full h-full relative transition-all duration-700 [transform-style:preserve-3d] ${
                flippedCards[4] ? "[transform:rotateY(180deg)]" : ""
              }`}
            >
              {/* Front Side */}
              <div className="absolute inset-0 [backface-visibility:hidden] glass-panel p-8 rounded-3xl border border-[#20293A] hover:border-accent-amber/50 flex flex-col justify-between transition-all">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-accent-amber/20 border border-accent-amber/40 flex items-center justify-center text-accent-amber">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-bold text-accent-amber flex items-center gap-1">
                      <RotateCw className="w-3.5 h-3.5" /> Click to Flip
                    </span>
                  </div>
                  <div className="text-xs font-mono font-bold text-accent-amber uppercase">HERO FEATURE 4 ⭐</div>
                  <h3 className="text-card-title font-bold font-heading text-white">AI PR Reviewer & Decision Replay</h3>
                  <p className="text-body-lg text-text-secondary leading-relaxed font-sans">
                    Automated git diff analysis, SOLID compliance checking, security scanning, and historical decision context ("Why was Redis introduced?").
                  </p>
                </div>
                <div className="text-xs font-mono text-accent-amber font-bold flex items-center gap-1">
                  <span>Explore PR Review Engine</span> →
                </div>
              </div>

              {/* Back Side */}
              <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] glass-panel p-8 rounded-3xl border border-accent-amber/60 bg-[#0B1220] flex flex-col justify-between shadow-2xl">
                <div className="space-y-3 font-mono text-xs">
                  <div className="flex items-center justify-between text-accent-amber font-bold">
                    <span>DIFF SCANNER & DECISION REPLAY</span>
                    <span className="text-[10px] text-text-muted">CLICK TO FLIP</span>
                  </div>
                  <h4 className="text-lg font-bold text-white font-heading">Automated Code Quality Audit</h4>
                  <ul className="space-y-2 text-text-secondary list-disc list-inside text-xs font-sans">
                    <li>SOLID principle compliance checks</li>
                    <li>Security vulnerability scanner (OWASP)</li>
                    <li>Inline git diff comments with line numbers</li>
                    <li>Historical Decision Replay ("Why Redis?")</li>
                  </ul>
                </div>
                <div className="text-xs font-mono text-accent-emerald font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Git Diff Review Engine Verified
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-[#20293A] text-center text-sm font-mono text-text-muted">
        DevTwin AI — Autonomous Software Intelligence Platform • Built for Tier-1 Engineering Teams
      </footer>
    </div>
  );
}
