"use client";

import React, { useState } from "react";
import { Bot, User, Sparkles, CornerDownLeft, ShieldCheck, FileCode, CheckCircle2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function AIChatPreview() {
  const [activePrompt, setActivePrompt] = useState(0);

  const prompts = [
    {
      user: "Explain PaymentService.java",
      ai: "PaymentService handles payment processing, validation, database persistence, Redis caching, and Kafka event publishing.",
      citations: ["PaymentService.java:L24-78", "payments_db", "PaymentRedisCache", "payment-events"],
      metrics: "Blast Radius: 4 Downstream Services • Risk: Low (0%)"
    },
    {
      user: "What breaks if I rename payment_status column?",
      ai: "Renaming payment_status breaks 3 REST controllers, 2 SQL migration scripts, and invalidates 14 Neo4j dependency graph nodes in PaymentService.",
      citations: ["V2__payment_schema.sql", "PaymentController.java:L54", "PaymentDTO.java:L12"],
      metrics: "Blast Radius: High Risk (85%) • 3 Compilation Errors Detected"
    }
  ];

  const current = prompts[activePrompt];

  return (
    <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 my-[100px]">
      <div className="text-center space-y-4 mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#7C5CFC]/10 border border-[#7C5CFC]/30 text-[#7C5CFC] text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Interactive AI Code Intelligence</span>
        </div>
        <h2 className="text-3xl md:text-[40px] font-bold font-heading text-[#F8FAFC] tracking-tight">
          Ask Anything About Your Codebase
        </h2>
        <p className="text-[#94A3B8] text-lg max-w-2xl mx-auto">
          DevTwin AI combines AST parsing, graph dependency maps, and hybrid RAG to answer complex architectural questions instantly.
        </p>
      </div>

      {/* Terminal / IDE Chat Window */}
      <div className="glass-panel border border-white/[0.08] rounded-3xl overflow-hidden shadow-2xl bg-[#09090B]/90 max-w-5xl mx-auto">
        {/* Top Window Bar */}
        <div className="h-12 bg-[#111827] border-b border-white/[0.08] px-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#EF4444]/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#F59E0B]/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#10B981]/80 inline-block" />
            <span className="text-xs font-mono text-[#94A3B8] ml-3 flex items-center gap-2">
              <FileCode className="w-3.5 h-3.5 text-[#7C5CFC]" />
              DevTwin AI Assistant • PaymentService.java Context
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono text-[#10B981] bg-[#10B981]/10 px-2.5 py-1 rounded-md border border-[#10B981]/30 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-ping" />
              RAG Engine Ready
            </span>
          </div>
        </div>

        {/* Chat Thread Container */}
        <div className="p-6 md:p-8 space-y-6">
          {/* Preset Selector Tabs */}
          <div className="flex items-center gap-3 pb-4 border-b border-white/[0.06] overflow-x-auto">
            <span className="text-xs font-mono text-[#64748B] uppercase font-semibold mr-1">Sample Queries:</span>
            {prompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => setActivePrompt(idx)}
                className={`text-xs font-mono px-3.5 py-1.5 rounded-xl border transition-all whitespace-nowrap ${
                  activePrompt === idx
                    ? "bg-[#7C5CFC]/20 text-[#7C5CFC] border-[#7C5CFC]/50 shadow-sm"
                    : "bg-[#111827] text-[#94A3B8] border-white/[0.08] hover:text-white"
                }`}
              >
                &quot;{p.user}&quot;
              </button>
            ))}
          </div>

          {/* Message 1: User Prompt */}
          <motion.div
            key={`user-${activePrompt}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-4 justify-end"
          >
            <div className="bg-[#7C5CFC]/15 border border-[#7C5CFC]/30 rounded-2xl rounded-tr-none p-4 max-w-xl text-[#F8FAFC] text-sm">
              <div className="flex items-center gap-2 text-xs font-mono text-[#7C5CFC] font-semibold mb-1">
                <User className="w-3.5 h-3.5" /> You
              </div>
              <p className="font-sans font-medium text-base text-white">{current.user}</p>
            </div>
          </motion.div>

          {/* Message 2: AI Response */}
          <motion.div
            key={`ai-${activePrompt}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#7C5CFC] to-[#4F46E5] p-[1px] flex-shrink-0 shadow-glow">
              <div className="w-full h-full bg-[#111827] rounded-[15px] flex items-center justify-center text-[#7C5CFC]">
                <Bot className="w-5 h-5 animate-pulse" />
              </div>
            </div>

            <div className="bg-[#111827] border border-white/[0.08] rounded-2xl rounded-tl-none p-5 max-w-2xl space-y-4 text-sm">
              <div className="flex items-center justify-between text-xs font-mono text-[#7C5CFC]">
                <span className="flex items-center gap-1.5 font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-[#7C5CFC]" /> DevTwin AI Response
                </span>
                <span className="text-[11px] text-[#10B981] flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> 100% AST Verified
                </span>
              </div>

              <p className="text-base text-[#F8FAFC] leading-relaxed font-sans font-normal">
                {current.ai}
              </p>

              {/* Citations & Graph Node Tags */}
              <div className="pt-3 border-t border-white/[0.06] space-y-2">
                <div className="text-[11px] font-mono text-[#94A3B8] font-medium uppercase tracking-wider">
                  Relevant Citations & Graph Nodes:
                </div>
                <div className="flex flex-wrap gap-2">
                  {current.citations.map((cite, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1 text-xs font-mono px-2.5 py-1 rounded-lg bg-[#7C5CFC]/10 text-[#7C5CFC] border border-[#7C5CFC]/30"
                    >
                      <FileCode className="w-3 h-3" />
                      {cite}
                    </span>
                  ))}
                </div>
              </div>

              {/* Impact Badge */}
              <div className="p-3 rounded-xl bg-[#09090B] border border-white/[0.06] text-xs font-mono text-[#10B981] flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                  {current.metrics}
                </span>
                <span className="text-[#94A3B8] hover:text-white cursor-pointer transition-colors flex items-center gap-1">
                  Inspect in Graph <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-[#111827]/80 border-t border-white/[0.08] flex items-center gap-3 px-6">
          <input
            type="text"
            readOnly
            value="Ask DevTwin AI about methods, API routes, or blast radius..."
            className="flex-1 bg-[#09090B] border border-white/[0.08] rounded-xl px-4 py-3 text-sm font-sans text-[#94A3B8] focus:outline-none cursor-not-allowed"
          />
          <button className="bg-[#7C5CFC] hover:bg-[#6344E7] text-white p-3 rounded-xl transition-all shadow-glow flex items-center justify-center">
            <CornerDownLeft className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
