"use client";

import React, { useState } from "react";
import {
  Search,
  BookOpen,
  GitBranch,
  Bot,
  Zap,
  ShieldCheck,
  Keyboard,
  HelpCircle,
  MessageSquare,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  FileCode,
  ArrowRight,
  Code,
} from "lucide-react";
import { ModuleTab } from "./Sidebar";

interface HelpDocsViewProps {
  onNavigateTab: (tab: ModuleTab) => void;
}

export const HelpDocsView: React.FC<HelpDocsViewProps> = ({ onNavigateTab }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const samplePrompts = [
    "Explain PaymentService.java",
    "Show database schema",
    "Generate unit tests",
    "Review this code",
    "Explain project architecture",
    "Find security issues",
    "Predict impact of changing UserService",
    "Explain API flow",
  ];

  const modulesList = [
    { id: "overview" as ModuleTab, title: "Repository Overview", desc: "High-level codebase health, AST node counts, and dependency statistics." },
    { id: "chat" as ModuleTab, title: "AI Assistant", desc: "Conversational AI Digital Twin trained on your repository architecture and code." },
    { id: "simulator" as ModuleTab, title: "Impact Simulator", desc: "Simulate cascade blast radius before committing software changes." },
    { id: "graph" as ModuleTab, title: "Knowledge Graph", desc: "14-Level interactive React Flow dependency topology canvas." },
    { id: "graph" as ModuleTab, title: "Architecture", desc: "Multi-service REST API, DB table, Redis cache, and Kafka stream flow." },
    { id: "pr-review" as ModuleTab, title: "Code Review", desc: "Automated git diff analysis, SOLID compliance, and security scanning." },
    { id: "testgen" as ModuleTab, title: "Unit Tests", desc: "JUnit 5 & Mockito test suite generator for methods and controllers." },
    { id: "scorecard" as ModuleTab, title: "Security Scanner", desc: "OWASP vulnerability audit and static code security scorecards." },
  ];

  const faqs = [
    {
      q: "How long does codebase indexing take?",
      a: "Indexing typical repositories (50K–500K AST nodes) takes between 10 to 45 seconds. AST parsing and graph edge creation run asynchronously in the background."
    },
    {
      q: "Does DevTwin AI modify my code?",
      a: "No! DevTwin AI operates in read-only mode for codebase analysis. Code recommendations and unit test cases are provided as diff previews for you to review and apply."
    },
    {
      q: "Can I connect private repositories?",
      a: "Yes. DevTwin AI supports private repositories on GitHub, GitLab, and Bitbucket using OAuth tokens or Personal Access Tokens with strict read permissions."
    },
    {
      q: "How accurate is Impact Simulation?",
      a: "DevTwin AI calculates blast radius using Neo4j dependency edges up to 2-hop traversals, giving >95% accuracy in detecting breaking REST API changes, SQL cascades, and failing unit tests."
    },
    {
      q: "Which programming languages and frameworks are supported?",
      a: "DevTwin AI natively parses Java (Spring Boot), TypeScript/JavaScript (React, Next.js, Node.js), Python, Go, SQL schema files, and Docker/Kafka configurations."
    }
  ];

  const filteredFaqs = faqs.filter(f => f.q.toLowerCase().includes(searchQuery.toLowerCase()) || f.a.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto space-y-12 text-[#F8FAFC]">
      {/* Header & Search */}
      <div className="space-y-4 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#7C5CFC]/10 border border-[#7C5CFC]/30 text-[#7C5CFC] text-xs font-mono">
          <BookOpen className="w-3.5 h-3.5" />
          <span>DevTwin AI Documentation & Knowledge Base</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold font-heading tracking-tight text-[#F8FAFC]">
          Help & Documentation Center
        </h1>
        <p className="text-base text-[#94A3B8]">
          Learn how to index repositories, simulate change blast radius, and interact with your AI Digital Twin.
        </p>

        {/* Search Documentation Bar */}
        <div className="relative max-w-xl mx-auto pt-2">
          <Search className="w-5 h-5 text-[#64748B] absolute left-4 top-5" />
          <input
            type="text"
            placeholder="Search documentation, topics, FAQs, or shortcuts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#111827] border border-white/[0.08] rounded-2xl pl-12 pr-4 py-3.5 text-sm text-white placeholder-[#64748B] focus:outline-none focus:border-[#7C5CFC]/60 shadow-xl"
          />
        </div>
      </div>

      {/* 🚀 Section 1: Getting Started */}
      <section className="space-y-6">
        <div className="flex items-center gap-3 border-b border-white/[0.08] pb-3">
          <Sparkles className="w-5 h-5 text-[#7C5CFC]" />
          <h2 className="text-xl font-bold font-heading text-[#F8FAFC]">🚀 Getting Started</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-panel p-6 rounded-2xl border border-white/[0.08] space-y-3 bg-[#111827]">
            <h3 className="font-bold text-base text-white">What is DevTwin AI?</h3>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              DevTwin AI is an Autonomous Software Intelligence Platform that creates a Digital Twin of your engineering codebase using AST parsing, Neo4j Knowledge Graphs, and Hybrid RAG.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-white/[0.08] space-y-3 bg-[#111827]">
            <h3 className="font-bold text-base text-white">How Codebase Indexing Works</h3>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              When you connect a repository, DevTwin AI parses classes, methods, annotations, database entities, and API endpoints into an interconnected graph topology for sub-second query lookup.
            </p>
          </div>
        </div>
      </section>

      {/* 🧠 Section 2: AI Assistant Prompt Guide */}
      <section className="space-y-6">
        <div className="flex items-center gap-3 border-b border-white/[0.08] pb-3">
          <Bot className="w-5 h-5 text-[#7C5CFC]" />
          <h2 className="text-xl font-bold font-heading text-[#F8FAFC]">🧠 AI Assistant Prompt Guide</h2>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-white/[0.08] bg-[#111827] space-y-4">
          <p className="text-sm text-[#94A3B8]">
            Click any sample prompt below to open the AI Assistant and start exploring your codebase:
          </p>
          <div className="flex flex-wrap gap-3">
            {samplePrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => onNavigateTab("chat")}
                className="text-xs font-mono px-3.5 py-2 rounded-xl bg-[#09090B] border border-[#7C5CFC]/30 text-[#7C5CFC] hover:bg-[#7C5CFC]/15 hover:text-white transition-all flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#7C5CFC]" />
                <span>{prompt}</span>
                <ArrowRight className="w-3 h-3 text-[#64748B]" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 📊 Section 3: Modules Documentation */}
      <section className="space-y-6">
        <div className="flex items-center gap-3 border-b border-white/[0.08] pb-3">
          <Zap className="w-5 h-5 text-[#7C5CFC]" />
          <h2 className="text-xl font-bold font-heading text-[#F8FAFC]">📊 Platform Modules Documentation</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {modulesList.map((m, idx) => (
            <div
              key={idx}
              onClick={() => onNavigateTab(m.id)}
              className="glass-panel-interactive p-5 rounded-2xl border border-white/[0.08] bg-[#111827] space-y-3 cursor-pointer flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="font-bold text-base text-white flex items-center justify-between">
                  <span>{m.title}</span>
                  <ArrowRight className="w-4 h-4 text-[#7C5CFC]" />
                </div>
                <p className="text-xs text-[#94A3B8] leading-relaxed">{m.desc}</p>
              </div>
              <span className="text-[11px] font-mono text-[#7C5CFC] font-semibold">Open Module →</span>
            </div>
          ))}
        </div>
      </section>

      {/* ❓ Section 4: FAQ */}
      <section className="space-y-6">
        <div className="flex items-center gap-3 border-b border-white/[0.08] pb-3">
          <HelpCircle className="w-5 h-5 text-[#7C5CFC]" />
          <h2 className="text-xl font-bold font-heading text-[#F8FAFC]">❓ Frequently Asked Questions</h2>
        </div>

        <div className="space-y-3">
          {filteredFaqs.map((faq, idx) => {
            const isExpanded = expandedFaq === idx;
            return (
              <div
                key={idx}
                className="glass-panel rounded-2xl border border-white/[0.08] bg-[#111827] overflow-hidden transition-all"
              >
                <button
                  onClick={() => setExpandedFaq(isExpanded ? null : idx)}
                  className="w-full p-5 flex items-center justify-between text-left font-bold text-sm text-white hover:text-[#7C5CFC] transition-colors"
                >
                  <span>{faq.q}</span>
                  {isExpanded ? <ChevronDown className="w-4 h-4 text-[#7C5CFC]" /> : <ChevronRight className="w-4 h-4 text-[#64748B]" />}
                </button>
                {isExpanded && (
                  <div className="px-5 pb-5 text-xs text-[#94A3B8] leading-relaxed border-t border-white/[0.06] pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 📖 Section 5: Keyboard Shortcuts */}
      <section className="space-y-6">
        <div className="flex items-center gap-3 border-b border-white/[0.08] pb-3">
          <Keyboard className="w-5 h-5 text-[#7C5CFC]" />
          <h2 className="text-xl font-bold font-heading text-[#F8FAFC]">📖 Keyboard Shortcuts</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-mono text-xs">
          <div className="glass-panel p-4 rounded-xl border border-white/[0.08] bg-[#111827] flex items-center justify-between">
            <span className="text-[#94A3B8]">Global Search</span>
            <kbd className="px-2 py-1 rounded bg-[#09090B] border border-white/[0.08] text-white">Ctrl + K</kbd>
          </div>
          <div className="glass-panel p-4 rounded-xl border border-white/[0.08] bg-[#111827] flex items-center justify-between">
            <span className="text-[#94A3B8]">Focus AI Chat</span>
            <kbd className="px-2 py-1 rounded bg-[#09090B] border border-white/[0.08] text-white">/</kbd>
          </div>
          <div className="glass-panel p-4 rounded-xl border border-white/[0.08] bg-[#111827] flex items-center justify-between">
            <span className="text-[#94A3B8]">Send Message</span>
            <kbd className="px-2 py-1 rounded bg-[#09090B] border border-white/[0.08] text-white">Ctrl + Enter</kbd>
          </div>
          <div className="glass-panel p-4 rounded-xl border border-white/[0.08] bg-[#111827] flex items-center justify-between">
            <span className="text-[#94A3B8]">Close Dialog</span>
            <kbd className="px-2 py-1 rounded bg-[#09090B] border border-white/[0.08] text-white">Esc</kbd>
          </div>
        </div>
      </section>

      {/* 💬 Section 6: Contact & Support */}
      <section className="glass-panel p-8 rounded-3xl border border-[#7C5CFC]/30 bg-gradient-to-r from-[#7C5CFC]/10 to-[#111827] flex flex-wrap items-center justify-between gap-6">
        <div className="space-y-1">
          <h3 className="font-bold text-lg text-white">Need Additional Assistance?</h3>
          <p className="text-xs text-[#94A3B8]">Our engineering support team is here to help with custom enterprise integrations.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
          <a
            href="https://github.com/2005swathi2000/DevTwin-AI/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-white border border-white/[0.08] transition-all flex items-center gap-2"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>GitHub Issues</span>
          </a>
          <a
            href="mailto:support@devtwin.ai"
            className="px-4 py-2.5 rounded-xl bg-[#7C5CFC] hover:bg-[#6344E7] text-white font-bold transition-all flex items-center gap-2 shadow-glow"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Contact Support</span>
          </a>
        </div>
      </section>
    </div>
  );
};
