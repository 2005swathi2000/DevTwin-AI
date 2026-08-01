"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Cpu, Zap, GitGraph, Bot, ShieldCheck, ArrowRight, Github, Code2, Layers, Activity } from "lucide-react";

export default function LandingPage() {
  const [repoUrl, setRepoUrl] = useState("https://github.com/2005swathi2000/DevTwin-AI");

  return (
    <div className="min-h-screen bg-background text-white selection:bg-primary-500/30 selection:text-primary-500 overflow-x-hidden">
      {/* Navbar */}
      <header className="h-16 border-b border-surface-border bg-surface/50 backdrop-blur-md px-8 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary-600 to-accent-violet p-[1px]">
            <div className="w-full h-full bg-background rounded-[11px] flex items-center justify-center">
              <Cpu className="w-5 h-5 text-primary-500" />
            </div>
          </div>
          <span className="font-bold text-lg tracking-tight">DevTwin <span className="text-primary-500 font-mono text-xs px-1.5 py-0.5 rounded bg-primary-500/10 border border-primary-500/30">AI</span></span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/2005swathi2000/DevTwin-AI"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs font-mono text-gray-300 hover:text-white px-3 py-1.5 rounded-lg border border-surface-border hover:border-gray-500 transition-all"
          >
            <Github className="w-4 h-4" />
            <span>GitHub Repository</span>
          </a>

          <Link
            href="/dashboard"
            className="flex items-center gap-2 bg-primary-600 hover:bg-primary-500 text-white font-medium text-xs px-4 py-2 rounded-lg shadow-glow transition-all"
          >
            <span>Launch Platform Studio</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 px-6 max-w-6xl mx-auto text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-violet/10 border border-accent-violet/30 text-accent-violet text-xs font-mono">
          <Zap className="w-3.5 h-3.5" />
          <span>DevTwin AI — Digital Twin of a Software Engineer</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight text-white max-w-4xl mx-auto">
          An AI Software Engineer That Understands Codebases Like a <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 via-accent-violet to-accent-emerald">Principal Architect</span>
        </h1>

        <p className="text-sm md:text-base text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Parse source code, construct 14-level Knowledge Graphs, run Software Change Impact Simulations ⭐, perform multi-agent code reviews, and automate test generation.
        </p>

        {/* GitHub Import Bar */}
        <div className="max-w-xl mx-auto glass-panel p-2 rounded-2xl border border-surface-border flex items-center gap-3 shadow-2xl">
          <Github className="w-5 h-5 text-gray-400 ml-2" />
          <input
            type="text"
            value={repoUrl}
            onChange={(e) => setRepoUrl(e.target.value)}
            className="flex-1 bg-transparent text-xs font-mono text-white placeholder-gray-500 focus:outline-none"
            placeholder="https://github.com/company/repository"
          />
          <Link
            href="/dashboard"
            className="flex items-center gap-2 bg-gradient-to-r from-primary-600 to-accent-violet hover:opacity-90 text-white font-medium text-xs px-4 py-2.5 rounded-xl shadow-glow transition-all"
          >
            <span>Index Repository</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Live Demo Quick Link */}
        <div className="pt-4 flex justify-center items-center gap-6 text-xs font-mono text-gray-400">
          <span>✔ Pre-Indexed Enterprise Repositories Included</span>
          <span>•</span>
          <span>✔ Zero External DB Requirements for Instant Local Run</span>
        </div>
      </section>

      {/* 5 Pillar Feature Grid */}
      <section className="py-16 px-6 max-w-6xl mx-auto space-y-10 border-t border-surface-border/50">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-white tracking-tight">Enterprise Code Intelligence Architecture</h2>
          <p className="text-xs text-gray-400 font-mono">Powered by Tree-sitter AST parsing, Neo4j Knowledge Graphs, Qdrant Hybrid RAG, and Parallel Multi-Agent Execution.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel p-6 rounded-2xl border border-accent-violet/40 bg-accent-violet/5 space-y-3 shadow-glow-violet">
            <div className="w-10 h-10 rounded-xl bg-accent-violet/20 border border-accent-violet/40 flex items-center justify-center text-accent-violet">
              <Zap className="w-5 h-5" />
            </div>
            <div className="text-xs font-mono font-bold text-accent-violet">HERO FEATURE ⭐</div>
            <h3 className="font-bold text-white text-base">Software Change Impact Simulator</h3>
            <p className="text-xs text-gray-400 leading-relaxed font-sans">
              Predict compilation failures, REST API breakages, database schema cascades, frontend component impacts, and failing unit test suites before committing code.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-surface-border space-y-3">
            <div className="w-10 h-10 rounded-xl bg-primary-500/20 border border-primary-500/40 flex items-center justify-center text-primary-500">
              <GitGraph className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-base">14-Level Knowledge Graph</h3>
            <p className="text-xs text-gray-400 leading-relaxed font-sans">
              Interconnects Repositories, Files, Classes, Methods, APIs, DTOs, Entities, Database Tables, Columns, Redis Keys, and Kafka Topics in interactive React Flow canvas.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-surface-border space-y-3">
            <div className="w-10 h-10 rounded-xl bg-accent-emerald/20 border border-accent-emerald/40 flex items-center justify-center text-accent-emerald">
              <Bot className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-base">Multi-Agent RAG Digital Twin</h3>
            <p className="text-xs text-gray-400 leading-relaxed font-sans">
              Conversational RAG pipeline streaming answers with exact file paths and line citations (<code className="text-primary-500">PaymentService.java:L24-35</code>).
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-surface-border space-y-3">
            <div className="w-10 h-10 rounded-xl bg-accent-amber/20 border border-accent-amber/40 flex items-center justify-center text-accent-amber">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-base">AI PR Reviewer & Decision Replay</h3>
            <p className="text-xs text-gray-400 leading-relaxed font-sans">
              Automated git diff analysis, SOLID compliance checking, security scanning, and historical decision context ("Why was Redis introduced?").
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-surface-border space-y-3">
            <div className="w-10 h-10 rounded-xl bg-primary-500/20 border border-primary-500/40 flex items-center justify-center text-primary-500">
              <Code2 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-base">Monaco Unit Test Generator</h3>
            <p className="text-xs text-gray-400 leading-relaxed font-sans">
              Side-by-side Monaco Code Editor for automated production unit test generation across JUnit 5, Mockito, Jest, and PyTest.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-surface-border space-y-3">
            <div className="w-10 h-10 rounded-xl bg-accent-emerald/20 border border-accent-emerald/40 flex items-center justify-center text-accent-emerald">
              <Activity className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-base">Telemetry & Cost Optimizer</h3>
            <p className="text-xs text-gray-400 leading-relaxed font-sans">
              Real-time OpenTelemetry metrics (TTFT, TPS, Neo4j traversal latency) and AI spending budget tracking with 94%+ semantic cache hit ratios.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-surface-border text-center text-xs font-mono text-gray-500">
        DevTwin AI — Enterprise Autonomous Software Intelligence Platform • Built for Tier-1 Engineering Teams
      </footer>
    </div>
  );
}
