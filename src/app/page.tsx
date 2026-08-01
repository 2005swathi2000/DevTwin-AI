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
  Code2,
  Activity,
  Layers,
  Sparkles,
  Terminal,
  CheckCircle2,
} from "lucide-react";

export default function LandingPage() {
  const [repoUrl, setRepoUrl] = useState("https://github.com/2005swathi2000/DevTwin-AI");

  return (
    <div className="min-h-screen bg-[#030712] text-white selection:bg-primary-500/30 selection:text-primary-500 overflow-x-hidden font-sans">
      {/* Top Navbar */}
      <header className="h-[72px] border-b border-white/[0.08] bg-[#030712]/80 backdrop-blur-xl px-8 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary-600 via-accent-violet to-accent-cyan p-[1px] shadow-glow">
            <div className="w-full h-full bg-[#030712] rounded-[11px] flex items-center justify-center">
              <Cpu className="w-5 h-5 text-primary-500 animate-pulse" />
            </div>
          </div>
          <span className="font-extrabold text-lg tracking-tight">
            DevTwin <span className="text-primary-500 font-mono text-xs px-1.5 py-0.5 rounded bg-primary-500/10 border border-primary-500/30">AI</span>
          </span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/2005swathi2000/DevTwin-AI"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs font-mono text-text-secondary hover:text-white px-4 py-2 rounded-xl border border-white/[0.08] hover:border-white/[0.2] transition-all"
          >
            <Github className="w-4 h-4" />
            <span>GitHub</span>
          </a>

          <Link
            href="/dashboard"
            className="flex items-center gap-2 bg-primary-600 hover:bg-primary-500 text-white font-semibold text-xs px-5 py-2.5 rounded-xl shadow-glow transition-all"
          >
            <span>Launch Workspace</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 px-6 max-w-6xl mx-auto text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-violet/10 border border-accent-violet/30 text-accent-violet text-xs font-mono"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Autonomous Software Intelligence Platform</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] text-white max-w-5xl mx-auto"
        >
          Understand Any Codebase Like a <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 via-accent-violet to-accent-emerald">Principal Engineer</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-sm md:text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed"
        >
          An AI Software Engineer that indexes repositories using AST parsing, Knowledge Graphs, Hybrid RAG, and simulates the cascade blast radius of software changes.
        </motion.p>

        {/* Repository Import Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-xl mx-auto glass-panel p-2 rounded-2xl border border-white/[0.12] flex items-center gap-3 shadow-2xl"
        >
          <Github className="w-5 h-5 text-text-muted ml-2" />
          <input
            type="text"
            value={repoUrl}
            onChange={(e) => setRepoUrl(e.target.value)}
            className="flex-1 bg-transparent text-xs font-mono text-white placeholder-text-muted focus:outline-none"
            placeholder="https://github.com/company/repository"
          />
          <Link
            href="/dashboard"
            className="flex items-center gap-2 bg-gradient-to-r from-primary-600 to-accent-violet hover:opacity-90 text-white font-semibold text-xs px-5 py-3 rounded-xl shadow-glow transition-all"
          >
            <span>Index Codebase</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>

      {/* Animated Architecture Canvas Visualization */}
      <section className="px-6 max-w-6xl mx-auto pb-20">
        <div className="glass-panel p-6 rounded-3xl border border-white/[0.12] space-y-6 shadow-2xl relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
            <div className="flex items-center gap-2 text-xs font-mono text-text-secondary">
              <Terminal className="w-4 h-4 text-primary-500" />
              <span>LIVE KNOWLEDGE GRAPH ENGINE</span>
            </div>
            <span className="text-xs font-mono font-bold text-accent-emerald flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-accent-emerald animate-ping" />
              14-Level AST Graph Active
            </span>
          </div>

          {/* Graphical Mock Node Graph */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 py-4 text-xs font-mono">
            <div className="glass-panel p-4 rounded-xl border border-primary-500/40 bg-primary-500/10 space-y-1">
              <div className="text-[10px] text-primary-500 uppercase font-bold">Controller</div>
              <div className="font-bold text-white">PaymentController.java</div>
              <div className="text-[10px] text-text-muted">EXPOSES /api/v1/payments</div>
            </div>

            <div className="glass-panel p-4 rounded-xl border border-accent-violet/40 bg-accent-violet/10 space-y-1">
              <div className="text-[10px] text-accent-violet uppercase font-bold">Service Domain</div>
              <div className="font-bold text-white">PaymentService.java</div>
              <div className="text-[10px] text-text-muted">CALLS executePayment()</div>
            </div>

            <div className="glass-panel p-4 rounded-xl border border-accent-emerald/40 bg-accent-emerald/10 space-y-1">
              <div className="text-[10px] text-accent-emerald uppercase font-bold">Database Entity</div>
              <div className="font-bold text-white">payments table</div>
              <div className="text-[10px] text-text-muted">PERSISTS PaymentRecord</div>
            </div>

            <div className="glass-panel p-4 rounded-xl border border-accent-amber/40 bg-accent-amber/10 space-y-1">
              <div className="text-[10px] text-accent-amber uppercase font-bold">Redis & Kafka</div>
              <div className="text-bold text-white">PaymentRedisCache</div>
              <div className="text-[10px] text-text-muted">EMITS payment-events</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Hero Features Cards Only */}
      <section className="py-16 px-6 max-w-6xl mx-auto space-y-10 border-t border-white/[0.08]">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold text-white tracking-tight">Enterprise Core Capabilities</h2>
          <p className="text-xs text-text-secondary font-mono">Architected for engineering teams at scale.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Hero Feature 1 */}
          <div className="glass-panel p-8 rounded-3xl border border-accent-violet/40 bg-gradient-to-br from-accent-violet/10 via-card to-background space-y-4 shadow-glow-violet hover:border-accent-violet/60 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-accent-violet/20 border border-accent-violet/40 flex items-center justify-center text-accent-violet shadow-glow">
              <Zap className="w-6 h-6 animate-pulse" />
            </div>
            <div className="text-xs font-mono font-bold text-accent-violet uppercase">HERO FEATURE 1 ⭐</div>
            <h3 className="text-xl font-bold text-white">Software Change Impact Simulator</h3>
            <p className="text-xs text-text-secondary leading-relaxed font-sans">
              Predict compilation failures, REST API breakages, database schema cascades, frontend component impacts, and failing unit test suites before committing code.
            </p>
          </div>

          {/* Hero Feature 2 */}
          <div className="glass-panel p-8 rounded-3xl border border-white/[0.08] hover:border-primary-500/50 space-y-4 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-primary-500/20 border border-primary-500/40 flex items-center justify-center text-primary-500">
              <Bot className="w-6 h-6" />
            </div>
            <div className="text-xs font-mono font-bold text-primary-500 uppercase">HERO FEATURE 2 ⭐</div>
            <h3 className="text-xl font-bold text-white">Repository Intelligence RAG Chat</h3>
            <p className="text-xs text-text-secondary leading-relaxed font-sans">
              Conversational code intelligence powered by Gemini API streaming answers with exact file paths and line range citations (<code className="text-primary-500">PaymentService.java:L24-35</code>).
            </p>
          </div>

          {/* Hero Feature 3 */}
          <div className="glass-panel p-8 rounded-3xl border border-white/[0.08] hover:border-accent-emerald/50 space-y-4 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-accent-emerald/20 border border-accent-emerald/40 flex items-center justify-center text-accent-emerald">
              <GitGraph className="w-6 h-6" />
            </div>
            <div className="text-xs font-mono font-bold text-accent-emerald uppercase">HERO FEATURE 3 ⭐</div>
            <h3 className="text-xl font-bold text-white">14-Level Codebase Knowledge Graph</h3>
            <p className="text-xs text-text-secondary leading-relaxed font-sans">
              Interconnects Repositories, Files, Classes, Methods, APIs, DTOs, Entities, Database Tables, Columns, Redis Keys, and Kafka Topics in interactive React Flow canvas.
            </p>
          </div>

          {/* Hero Feature 4 */}
          <div className="glass-panel p-8 rounded-3xl border border-white/[0.08] hover:border-accent-amber/50 space-y-4 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-accent-amber/20 border border-accent-amber/40 flex items-center justify-center text-accent-amber">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="text-xs font-mono font-bold text-accent-amber uppercase">HERO FEATURE 4 ⭐</div>
            <h3 className="text-xl font-bold text-white">AI PR Reviewer & Decision Replay</h3>
            <p className="text-xs text-text-secondary leading-relaxed font-sans">
              Automated git diff analysis, SOLID compliance checking, security scanning, and historical decision context ("Why was Redis introduced?").
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/[0.08] text-center text-xs font-mono text-text-muted">
        DevTwin AI — Autonomous Software Intelligence Platform • Built for Tier-1 Engineering Teams
      </footer>
    </div>
  );
}
