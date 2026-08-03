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
  Database,
  Layers,
  Activity,
  Code2,
  ArrowDown,
  Server,
  Workflow,
  Check,
  ExternalLink,
  Play,
  Heart,
} from "lucide-react";
import ArchitectureIllustration from "@/components/ArchitectureIllustration";
import AIChatPreview from "@/components/AIChatPreview";

export default function LandingPage() {
  const [repoUrl, setRepoUrl] = useState("https://github.com/2005swathi2000/DevTwin-AI");
  const [isReindexing, setIsReindexing] = useState(false);

  const handleReindex = () => {
    setIsReindexing(true);
    setTimeout(() => {
      setIsReindexing(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F8FAFC] selection:bg-[#7C5CFC]/30 selection:text-[#7C5CFC] overflow-x-hidden font-sans">
      {/* ---------------------------------------------------- */}
      {/* NAVBAR (72px height, sticky) */}
      {/* ---------------------------------------------------- */}
      <header className="h-[72px] border-b border-white/[0.08] bg-[#09090B]/80 backdrop-blur-xl px-6 md:px-12 flex items-center justify-between sticky top-0 z-50 max-w-[1440px] mx-auto w-full">
        {/* Left: Logo & Enterprise Badge */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#7C5CFC] to-[#4F46E5] p-[1.5px] shadow-glow group-hover:scale-105 transition-transform duration-200">
              <div className="w-full h-full bg-[#09090B] rounded-[10.5px] flex items-center justify-center">
                <Cpu className="w-5 h-5 text-[#7C5CFC]" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xl tracking-tight text-[#F8FAFC]">
                DevTwin <span className="text-[#7C5CFC] font-mono text-xs px-2 py-0.5 rounded bg-[#7C5CFC]/10 border border-[#7C5CFC]/30">AI</span>
              </span>
            </div>
          </Link>

          <span className="hidden sm:inline-flex items-center text-[10px] font-mono font-bold uppercase tracking-wider text-[#7C5CFC] bg-[#7C5CFC]/10 border border-[#7C5CFC]/30 px-2.5 py-1 rounded-full ml-1">
            Enterprise
          </span>
        </div>

        {/* Center: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#94A3B8]">
          <a href="#features" className="hover:text-[#F8FAFC] transition-colors">
            Features
          </a>
          <a href="#how-it-works" className="hover:text-[#F8FAFC] transition-colors">
            How it Works
          </a>
          <a href="#architecture" className="hover:text-[#F8FAFC] transition-colors">
            Architecture
          </a>
          <a href="#demo" className="hover:text-[#F8FAFC] transition-colors">
            Demo
          </a>
          <a
            href="https://github.com/2005swathi2000/DevTwin-AI"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F8FAFC] transition-colors flex items-center gap-1.5"
          >
            <span>Docs</span>
            <ExternalLink className="w-3 h-3 text-[#64748B]" />
          </a>
          <a
            href="https://github.com/2005swathi2000/DevTwin-AI"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F8FAFC] transition-colors flex items-center gap-1.5"
          >
            <Github className="w-4 h-4" />
            <span>GitHub</span>
          </a>
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/2005swathi2000/DevTwin-AI"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 text-xs font-mono text-[#94A3B8] hover:text-white px-4 py-2 rounded-xl border border-white/[0.08] hover:border-white/20 transition-all hover:scale-[1.03]"
          >
            <Github className="w-4 h-4" />
            <span>GitHub</span>
          </a>

          <Link
            href="/dashboard"
            className="flex items-center gap-2 bg-gradient-to-r from-[#7C5CFC] to-[#4F46E5] hover:opacity-95 text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-glow transition-all hover:scale-[1.03]"
          >
            <span>Launch Workspace</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* ---------------------------------------------------- */}
      {/* HERO SECTION (720px Split Layout: 55% Left, 45% Right) */}
      {/* ---------------------------------------------------- */}
      <section className="relative min-h-[720px] max-w-[1440px] mx-auto px-6 md:px-12 pt-12 pb-16 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          {/* Left Column (55%) */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#7C5CFC]/10 border border-[#7C5CFC]/30 text-[#7C5CFC] text-xs font-mono font-medium"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>✨ Autonomous Software Intelligence Platform</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: 0.05 }}
              className="text-4xl sm:text-5xl lg:text-[68px] font-extrabold font-heading tracking-tight leading-[1.08] text-[#F8FAFC]"
            >
              AI That Understands Your Codebase <br className="hidden sm:inline" />
              Like a <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7C5CFC] via-[#9F7AEA] to-[#4F46E5]">Senior Engineer.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: 0.1 }}
              className="text-lg md:text-[18px] text-[#94A3B8] max-w-2xl leading-relaxed font-sans font-normal"
            >
              DevTwin AI indexes your repository, builds a Knowledge Graph, understands architecture, predicts change impact, and helps developers debug, review, and maintain software faster.
            </motion.p>

            {/* Repository Input & CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: 0.15 }}
              className="space-y-4 max-w-2xl"
            >
              <div className="glass-panel p-2.5 rounded-2xl border border-white/[0.08] flex items-center gap-3 shadow-2xl bg-[#111827]">
                <Github className="w-5 h-5 text-[#64748B] ml-3 flex-shrink-0" />
                <input
                  type="text"
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  className="flex-1 bg-transparent text-sm font-mono text-white placeholder-[#64748B] focus:outline-none min-w-0"
                  placeholder="https://github.com/company/repository"
                />
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 bg-gradient-to-r from-[#7C5CFC] to-[#4F46E5] hover:opacity-95 text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-glow transition-all hover:scale-[1.03] whitespace-nowrap"
                >
                  <span>🚀 Analyze Repository</span>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="#demo"
                  className="flex items-center gap-2 text-sm font-semibold text-[#F8FAFC] hover:text-[#7C5CFC] px-5 py-2.5 rounded-xl border border-white/[0.08] hover:border-[#7C5CFC]/40 transition-all hover:scale-[1.03] bg-[#111827]/60"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Watch Demo</span>
                </a>

                <span className="text-xs text-[#64748B] font-mono">No credit card or complex setup required</span>
              </div>
            </motion.div>

            {/* Feature Chips */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: 0.2 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <span className="px-3 py-1.5 rounded-xl bg-[#111827] border border-white/[0.08] text-xs font-mono text-[#94A3B8] flex items-center gap-2">
                <span>⚡</span> Real-Time Analysis
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-[#111827] border border-white/[0.08] text-xs font-mono text-[#94A3B8] flex items-center gap-2">
                <span>🧠</span> AI Powered
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-[#111827] border border-white/[0.08] text-xs font-mono text-[#94A3B8] flex items-center gap-2">
                <span>🔒</span> Secure & Private
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-[#111827] border border-white/[0.08] text-xs font-mono text-[#94A3B8] flex items-center gap-2">
                <span>📊</span> Deep Insights
              </span>
            </motion.div>
          </div>

          {/* Right Column (45%): 3D Architecture Illustration */}
          <div className="lg:col-span-5 w-full" id="architecture">
            <ArchitectureIllustration />
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* REPOSITORY PANEL & HEALTH CARD (Directly below Hero) */}
      {/* ---------------------------------------------------- */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 mb-24">
        <div className="glass-panel p-6 rounded-2xl border border-white/[0.08] bg-[#111827] shadow-card flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4 min-w-[240px]">
            <div className="w-11 h-11 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-[#94A3B8]">
              <Github className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-mono text-[#64748B] uppercase tracking-wider font-semibold">Connected Repository</div>
              <div className="text-base font-bold text-white font-mono flex items-center gap-2">
                <span>DevTwin-AI-PaymentService</span>
                <span className="text-[10px] font-mono font-normal px-2 py-0.5 rounded bg-white/[0.06] text-[#94A3B8] border border-white/[0.08]">
                  Private
                </span>
              </div>
            </div>
          </div>

          {/* Repository Metrics */}
          <div className="flex flex-wrap items-center gap-8 text-sm font-mono border-l border-white/[0.08] pl-6 py-1">
            <div>
              <span className="text-xs text-[#64748B] block">Indexed</span>
              <span className="font-semibold text-[#F8FAFC]">2 minutes ago</span>
            </div>
            <div>
              <span className="text-xs text-[#64748B] block">Nodes</span>
              <span className="font-semibold text-[#7C5CFC]">14</span>
            </div>
            <div>
              <span className="text-xs text-[#64748B] block">Relationships</span>
              <span className="font-semibold text-[#4F46E5]">27</span>
            </div>
            <div>
              <span className="text-xs text-[#64748B] block">Files</span>
              <span className="font-semibold text-[#F8FAFC]">132</span>
            </div>
            <div>
              <span className="text-xs text-[#64748B] block">Status</span>
              <span className="font-bold text-[#10B981] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping" />
                Healthy
              </span>
            </div>
          </div>

          {/* Re-index Action */}
          <button
            onClick={handleReindex}
            disabled={isReindexing}
            className="flex items-center gap-2 bg-white/[0.05] hover:bg-white/[0.1] text-white font-mono text-xs px-4 py-2.5 rounded-xl border border-white/[0.08] transition-all hover:scale-[1.03]"
          >
            <RotateCw className={`w-3.5 h-3.5 text-[#7C5CFC] ${isReindexing ? "animate-spin" : ""}`} />
            <span>{isReindexing ? "Re-indexing AST..." : "↻ Re-Index Now"}</span>
          </button>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* LIVE KNOWLEDGE GRAPH (Real Topology Flow) */}
      {/* ---------------------------------------------------- */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 mb-28">
        <div className="glass-panel p-8 md:p-10 rounded-[24px] border border-white/[0.08] bg-[#111827] space-y-8 shadow-card relative overflow-hidden">
          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between border-b border-white/[0.08] pb-5 gap-4">
            <div className="flex items-center gap-3 text-sm font-mono text-[#F8FAFC]">
              <GitGraph className="w-5 h-5 text-[#7C5CFC]" />
              <span className="font-bold tracking-tight text-base">Live Knowledge Graph Engine</span>
            </div>
            <span className="text-xs font-mono font-bold text-[#10B981] flex items-center gap-2 bg-[#10B981]/10 px-3 py-1.5 rounded-full border border-[#10B981]/30">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping" />
              🟢 14-Level Tree Topology Active
            </span>
          </div>

          {/* Real Graph Topology Flow Diagram */}
          <div className="py-4 space-y-8 font-mono relative max-w-4xl mx-auto">
            {/* Top Node: Controller */}
            <div className="flex justify-center">
              <div className="w-full max-w-md glass-panel p-5 rounded-2xl border border-[#7C5CFC]/40 bg-[#7C5CFC]/10 space-y-1 shadow-[0_4px_20px_rgba(124,92,252,0.15)]">
                <div className="text-xs text-[#7C5CFC] uppercase font-bold flex items-center justify-between">
                  <span>1. REST Controller</span>
                  <span className="text-[10px] bg-[#7C5CFC]/20 px-2 py-0.5 rounded text-white">HTTP ENTRYPOINT</span>
                </div>
                <div className="font-bold text-white text-base">PaymentController.java</div>
                <div className="text-xs text-[#94A3B8]">EXPOSES POST /api/v1/payments</div>
              </div>
            </div>

            {/* Connecting Arrow 1 */}
            <div className="flex justify-center -my-3">
              <div className="w-8 h-8 rounded-full bg-[#111827] border border-[#7C5CFC]/40 flex items-center justify-center text-[#7C5CFC]">
                <ArrowDown className="w-4 h-4 animate-bounce" />
              </div>
            </div>

            {/* Middle Node: Service */}
            <div className="flex justify-center">
              <div className="w-full max-w-md glass-panel p-5 rounded-2xl border border-[#4F46E5]/40 bg-[#4F46E5]/10 space-y-1 shadow-[0_4px_20px_rgba(79,70,229,0.15)]">
                <div className="text-xs text-[#4F46E5] uppercase font-bold flex items-center justify-between">
                  <span>2. Service Domain</span>
                  <span className="text-[10px] bg-[#4F46E5]/20 px-2 py-0.5 rounded text-white">BUSINESS LOGIC</span>
                </div>
                <div className="font-bold text-white text-base">PaymentService.java</div>
                <div className="text-xs text-[#94A3B8]">CALLS executePayment()</div>
              </div>
            </div>

            {/* Branching Connecting Arrows */}
            <div className="grid grid-cols-2 gap-8 max-w-2xl mx-auto -my-3">
              <div className="flex justify-center">
                <div className="w-8 h-8 rounded-full bg-[#111827] border border-[#F59E0B]/40 flex items-center justify-center text-[#F59E0B]">
                  <ArrowDown className="w-4 h-4" />
                </div>
              </div>
              <div className="flex justify-center">
                <div className="w-8 h-8 rounded-full bg-[#111827] border border-[#10B981]/40 flex items-center justify-center text-[#10B981]">
                  <ArrowDown className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Branching Nodes: Redis & Database */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              {/* Left Branch: Redis */}
              <div className="glass-panel p-5 rounded-2xl border border-[#F59E0B]/40 bg-[#F59E0B]/10 space-y-1 shadow-[0_4px_20px_rgba(245,158,11,0.15)]">
                <div className="text-xs text-[#F59E0B] uppercase font-bold flex items-center justify-between">
                  <span>3A. Cache Layer</span>
                  <span className="text-[10px] bg-[#F59E0B]/20 px-2 py-0.5 rounded text-white">REDIS</span>
                </div>
                <div className="font-bold text-white text-base">PaymentRedisCache</div>
                <div className="text-xs text-[#94A3B8]">INVALIDATES payment-key-v1</div>
              </div>

              {/* Right Branch: PostgreSQL */}
              <div className="glass-panel p-5 rounded-2xl border border-[#10B981]/40 bg-[#10B981]/10 space-y-1 shadow-[0_4px_20px_rgba(16,185,129,0.15)]">
                <div className="text-xs text-[#10B981] uppercase font-bold flex items-center justify-between">
                  <span>3B. Database Table</span>
                  <span className="text-[10px] bg-[#10B981]/20 px-2 py-0.5 rounded text-white">POSTGRESQL</span>
                </div>
                <div className="font-bold text-white text-base">payments table</div>
                <div className="text-xs text-[#94A3B8]">PERSISTS PaymentRecord</div>
              </div>
            </div>

            {/* Connecting Arrow 3 */}
            <div className="flex justify-center -my-3">
              <div className="w-8 h-8 rounded-full bg-[#111827] border border-[#06B6D4]/40 flex items-center justify-center text-[#06B6D4]">
                <ArrowDown className="w-4 h-4" />
              </div>
            </div>

            {/* Bottom Node: Kafka Event Stream */}
            <div className="flex justify-center">
              <div className="w-full max-w-md glass-panel p-5 rounded-2xl border border-[#06B6D4]/40 bg-[#06B6D4]/10 space-y-1 shadow-[0_4px_20px_rgba(6,182,212,0.15)]">
                <div className="text-xs text-[#06B6D4] uppercase font-bold flex items-center justify-between">
                  <span>4. Event Stream</span>
                  <span className="text-[10px] bg-[#06B6D4]/20 px-2 py-0.5 rounded text-white">KAFKA</span>
                </div>
                <div className="font-bold text-white text-base">payment-events topic</div>
                <div className="text-xs text-[#94A3B8]">EMITS PaymentProcessedEvent</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* FEATURES SECTION (4 Premium Cards) */}
      {/* ---------------------------------------------------- */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 mb-28" id="features">
        <div className="text-center space-y-4 mb-14">
          <h2 className="text-3xl md:text-[40px] font-bold font-heading text-[#F8FAFC] tracking-tight">
            Enterprise Core Capabilities
          </h2>
          <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto font-sans">
            Built for modern engineering teams to eliminate technical debt and prevent breaking changes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: AI Repository Understanding */}
          <div className="glass-panel-interactive h-[220px] rounded-[20px] p-7 flex flex-col justify-between border border-white/[0.08]">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#7C5CFC]/20 border border-[#7C5CFC]/40 flex items-center justify-center text-[#7C5CFC]">
                  <Bot className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono text-[#7C5CFC] font-semibold">01</span>
              </div>
              <h3 className="text-[22px] font-bold font-heading text-[#F8FAFC]">
                🧠 AI Repository Understanding
              </h3>
              <p className="text-base text-[#94A3B8] font-sans leading-relaxed">
                Predict change impact instantly across multi-file architectures and symbol dependencies.
              </p>
            </div>
            <div className="text-xs font-mono text-[#7C5CFC] font-bold flex items-center gap-1">
              <span>Explore AST Parsing Engine</span> →
            </div>
          </div>

          {/* Card 2: Software Impact Simulator */}
          <div className="glass-panel-interactive h-[220px] rounded-[20px] p-7 flex flex-col justify-between border border-white/[0.08]">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#4F46E5]/20 border border-[#4F46E5]/40 flex items-center justify-center text-[#4F46E5]">
                  <Zap className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono text-[#4F46E5] font-semibold">02</span>
              </div>
              <h3 className="text-[22px] font-bold font-heading text-[#F8FAFC]">
                ⚡ Software Impact Simulator
              </h3>
              <p className="text-base text-[#94A3B8] font-sans leading-relaxed">
                See what breaks before deployment with automated cascade blast radius calculation.
              </p>
            </div>
            <div className="text-xs font-mono text-[#4F46E5] font-bold flex items-center gap-1">
              <span>Simulate Blast Radius</span> →
            </div>
          </div>

          {/* Card 3: AI Code Assistant */}
          <div className="glass-panel-interactive h-[220px] rounded-[20px] p-7 flex flex-col justify-between border border-white/[0.08]">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#10B981]/20 border border-[#10B981]/40 flex items-center justify-center text-[#10B981]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono text-[#10B981] font-semibold">03</span>
              </div>
              <h3 className="text-[22px] font-bold font-heading text-[#F8FAFC]">
                🤖 AI Code Assistant
              </h3>
              <p className="text-base text-[#94A3B8] font-sans leading-relaxed">
                Explain any file, method, or API with zero-hallucination line-level citations.
              </p>
            </div>
            <div className="text-xs font-mono text-[#10B981] font-bold flex items-center gap-1">
              <span>Try Code RAG Chat</span> →
            </div>
          </div>

          {/* Card 4: Interactive Knowledge Graph */}
          <div className="glass-panel-interactive h-[220px] rounded-[20px] p-7 flex flex-col justify-between border border-white/[0.08]">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#F59E0B]/20 border border-[#F59E0B]/40 flex items-center justify-center text-[#F59E0B]">
                  <GitGraph className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono text-[#F59E0B] font-semibold">04</span>
              </div>
              <h3 className="text-[22px] font-bold font-heading text-[#F8FAFC]">
                🕸 Interactive Knowledge Graph
              </h3>
              <p className="text-base text-[#94A3B8] font-sans leading-relaxed">
                Visualize architecture and dependencies in real-time React Flow graph views.
              </p>
            </div>
            <div className="text-xs font-mono text-[#F59E0B] font-bold flex items-center gap-1">
              <span>View Neo4j Topology</span> →
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* ENTERPRISE WORKFLOW SECTION */}
      {/* ---------------------------------------------------- */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 mb-28" id="how-it-works">
        <div className="text-center space-y-4 mb-14">
          <h2 className="text-3xl md:text-[40px] font-bold font-heading text-[#F8FAFC] tracking-tight">
            How DevTwin AI Works
          </h2>
          <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto font-sans">
            From raw source code to actionable engineering intelligence in seconds.
          </p>
        </div>

        {/* 6-Step Workflow Pipeline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 relative">
          {/* Step 1 */}
          <div className="glass-panel p-5 rounded-2xl border border-white/[0.08] space-y-3 text-center relative hover:border-[#7C5CFC]/40 transition-all">
            <div className="w-8 h-8 rounded-full bg-[#7C5CFC]/20 text-[#7C5CFC] font-mono text-xs font-bold flex items-center justify-center mx-auto">
              1
            </div>
            <div className="text-sm font-bold text-white font-mono">GitHub Repo</div>
            <p className="text-xs text-[#94A3B8]">Connect public or private repository</p>
          </div>

          {/* Step 2 */}
          <div className="glass-panel p-5 rounded-2xl border border-white/[0.08] space-y-3 text-center relative hover:border-[#7C5CFC]/40 transition-all">
            <div className="w-8 h-8 rounded-full bg-[#7C5CFC]/20 text-[#7C5CFC] font-mono text-xs font-bold flex items-center justify-center mx-auto">
              2
            </div>
            <div className="text-sm font-bold text-white font-mono">AST Parsing</div>
            <p className="text-xs text-[#94A3B8]">Extract class, method & API symbols</p>
          </div>

          {/* Step 3 */}
          <div className="glass-panel p-5 rounded-2xl border border-white/[0.08] space-y-3 text-center relative hover:border-[#7C5CFC]/40 transition-all">
            <div className="w-8 h-8 rounded-full bg-[#7C5CFC]/20 text-[#7C5CFC] font-mono text-xs font-bold flex items-center justify-center mx-auto">
              3
            </div>
            <div className="text-sm font-bold text-white font-mono">Knowledge Graph</div>
            <p className="text-xs text-[#94A3B8]">Build 14-level relational dependency graph</p>
          </div>

          {/* Step 4 */}
          <div className="glass-panel p-5 rounded-2xl border border-white/[0.08] space-y-3 text-center relative hover:border-[#7C5CFC]/40 transition-all">
            <div className="w-8 h-8 rounded-full bg-[#7C5CFC]/20 text-[#7C5CFC] font-mono text-xs font-bold flex items-center justify-center mx-auto">
              4
            </div>
            <div className="text-sm font-bold text-white font-mono">Hybrid RAG</div>
            <p className="text-xs text-[#94A3B8]">Embed chunks with vector search & BM25</p>
          </div>

          {/* Step 5 */}
          <div className="glass-panel p-5 rounded-2xl border border-white/[0.08] space-y-3 text-center relative hover:border-[#7C5CFC]/40 transition-all">
            <div className="w-8 h-8 rounded-full bg-[#7C5CFC]/20 text-[#7C5CFC] font-mono text-xs font-bold flex items-center justify-center mx-auto">
              5
            </div>
            <div className="text-sm font-bold text-white font-mono">Gemini AI</div>
            <p className="text-xs text-[#94A3B8]">Analyze architecture with LLM reasoning</p>
          </div>

          {/* Step 6 */}
          <div className="glass-panel p-5 rounded-2xl border border-[#10B981]/40 bg-[#10B981]/10 space-y-3 text-center relative">
            <div className="w-8 h-8 rounded-full bg-[#10B981]/20 text-[#10B981] font-mono text-xs font-bold flex items-center justify-center mx-auto">
              6
            </div>
            <div className="text-sm font-bold text-white font-mono">Insights</div>
            <p className="text-xs text-[#10B981]">Instant impact prediction & code review</p>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* AI CHAT PREVIEW SECTION */}
      {/* ---------------------------------------------------- */}
      <section id="demo">
        <AIChatPreview />
      </section>

      {/* ---------------------------------------------------- */}
      {/* SUPPORTED STACK & CAPABILITIES SECTION */}
      {/* ---------------------------------------------------- */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 mb-28">
        <div className="text-center space-y-4 mb-14">
          <h2 className="text-3xl md:text-[40px] font-bold font-heading text-[#F8FAFC] tracking-tight">
            Supported Stack & Capabilities
          </h2>
          <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto font-sans">
            Deep multi-language parsing for modern microservices and backend stacks.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { title: "Java", desc: "AST & Bytecode Symbol Parsing" },
            { title: "Spring Boot", desc: "REST & JPA Dependency Mapping" },
            { title: "React", desc: "JSX & Component Tree Hierarchy" },
            { title: "PostgreSQL", desc: "Tables & Cascade Foreign Keys" },
            { title: "Redis", desc: "Cache Keys & TTL Invalidation" },
            { title: "Kafka", desc: "Topics & Event Payload Schemas" },
            { title: "Neo4j", desc: "14-Level Relational Graph Query" },
            { title: "REST APIs", desc: "Endpoint Contracts & OpenAPI Specs" },
          ].map((item, idx) => (
            <div
              key={idx}
              className="glass-panel p-5 rounded-2xl border border-white/[0.08] space-y-2 hover:border-[#7C5CFC]/40 transition-all"
            >
              <div className="flex items-center gap-2 text-[#10B981] font-mono text-sm font-bold">
                <Check className="w-4 h-4" />
                <span>{item.title}</span>
              </div>
              <p className="text-xs text-[#94A3B8] font-sans">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* BUILT WITH / TECH LOGOS SECTION */}
      {/* ---------------------------------------------------- */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 mb-28 border-t border-white/[0.08] pt-20">
        <div className="text-center space-y-4 mb-12">
          <div className="text-xs font-mono uppercase tracking-widest text-[#64748B] font-semibold">
            Built With Modern Enterprise Technology
          </div>
          <h3 className="text-2xl font-bold font-heading text-[#F8FAFC]">
            Powered by Tier-1 Infrastructure & AI Models
          </h3>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
          {[
            "Java",
            "Spring Boot",
            "PostgreSQL",
            "Redis",
            "Kafka",
            "Neo4j",
            "React",
            "Next.js",
            "Gemini AI",
          ].map((tech, idx) => (
            <span
              key={idx}
              className="px-5 py-2.5 rounded-2xl bg-[#111827] border border-white/[0.08] text-sm font-mono text-[#94A3B8] hover:text-white hover:border-[#7C5CFC]/50 hover:bg-[#7C5CFC]/10 transition-all cursor-default"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* FINAL CTA SECTION */}
      {/* ---------------------------------------------------- */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 mb-28">
        <div className="glass-panel p-12 md:p-16 rounded-[24px] border border-[#7C5CFC]/30 bg-gradient-to-b from-[#7C5CFC]/10 via-[#111827] to-[#09090B] text-center space-y-8 shadow-[0_0_50px_rgba(124,92,252,0.15)] relative overflow-hidden">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#7C5CFC]/20 border border-[#7C5CFC]/40 text-[#7C5CFC] text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Start Exploring Codebase Intelligence</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-[#F8FAFC] tracking-tight max-w-3xl mx-auto leading-tight">
            Ready to understand your codebase?
          </h2>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/dashboard"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-[#7C5CFC] to-[#4F46E5] hover:opacity-95 text-white font-bold text-base px-8 py-4 rounded-xl shadow-glow transition-all hover:scale-[1.03]"
            >
              <span>🚀 Analyze My Repository</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <p className="text-xs font-mono text-[#64748B]">No setup required • Instant graph parsing</p>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* FOOTER */}
      {/* ---------------------------------------------------- */}
      <footer className="border-t border-white/[0.08] bg-[#09090B] pt-16 pb-12">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Col 1: Logo */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#7C5CFC] flex items-center justify-center text-white font-bold">
                <Cpu className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xl text-[#F8FAFC]">DevTwin AI</span>
            </div>
            <p className="text-xs text-[#94A3B8] leading-relaxed font-sans max-w-xs">
              Autonomous Software Intelligence Platform. Indexing repositories, building knowledge graphs, and predicting change impact before deployment.
            </p>
          </div>

          {/* Col 2: Product */}
          <div className="space-y-3">
            <div className="text-xs font-mono text-[#64748B] uppercase font-bold tracking-wider">Product</div>
            <ul className="space-y-2 text-sm text-[#94A3B8]">
              <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#architecture" className="hover:text-white transition-colors">Architecture</a></li>
              <li><a href="#demo" className="hover:text-white transition-colors">AI Assistant</a></li>
              <li><a href="#architecture" className="hover:text-white transition-colors">Knowledge Graph</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">Impact Simulator</a></li>
            </ul>
          </div>

          {/* Col 3: Resources */}
          <div className="space-y-3">
            <div className="text-xs font-mono text-[#64748B] uppercase font-bold tracking-wider">Resources</div>
            <ul className="space-y-2 text-sm text-[#94A3B8]">
              <li><a href="https://github.com/2005swathi2000/DevTwin-AI" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="https://github.com/2005swathi2000/DevTwin-AI" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub Repository</a></li>
              <li><a href="https://github.com/2005swathi2000/DevTwin-AI" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">API Reference</a></li>
              <li><a href="https://github.com/2005swathi2000/DevTwin-AI" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Community</a></li>
            </ul>
          </div>

          {/* Col 4: Company */}
          <div className="space-y-3">
            <div className="text-xs font-mono text-[#64748B] uppercase font-bold tracking-wider">Company</div>
            <ul className="space-y-2 text-sm text-[#94A3B8]">
              <li><span className="cursor-pointer hover:text-white transition-colors">Privacy Policy</span></li>
              <li><span className="cursor-pointer hover:text-white transition-colors">Terms of Service</span></li>
              <li><span className="cursor-pointer hover:text-white transition-colors">Contact</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-8 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#64748B]">
          <div>
            DevTwin AI © {new Date().getFullYear()} — Built for Tier-1 Engineering Teams
          </div>
          <div className="flex items-center gap-1 text-[#94A3B8]">
            Made with <Heart className="w-3.5 h-3.5 text-[#EF4444] fill-current inline" /> for Developers
          </div>
        </div>
      </footer>
    </div>
  );
}
