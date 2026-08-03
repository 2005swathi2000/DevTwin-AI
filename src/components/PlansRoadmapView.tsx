"use client";

import React, { useState } from "react";
import { Sparkles, Check, ArrowRight, Zap, Shield, Crown, Clock, Rocket, RefreshCw } from "lucide-react";

export const PlansRoadmapView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"plans" | "roadmap">("plans");
  const [isUpgraded, setIsUpgraded] = useState(false);

  const handleUpgrade = () => {
    setIsUpgraded(true);
    setTimeout(() => {
      alert("🎉 Welcome to DevTwin AI Pro! Your plan has been successfully upgraded.");
      setIsUpgraded(false);
    }, 1000);
  };

  const roadmapItems = [
    { title: "AI Assistant Digital Twin", status: "LIVE", desc: "Conversational code intelligence with line-level citations." },
    { title: "14-Level Knowledge Graph", status: "LIVE", desc: "Interactive Neo4j React Flow dependency topology canvas." },
    { title: "Software Impact Simulator", status: "LIVE", desc: "Cascade blast radius simulation & API breakage detection." },
    { title: "Automated Code Review", status: "LIVE", desc: "Git diff analysis & SOLID principle compliance audit." },
    { title: "VS Code & Cursor Extension", status: "IN DEVELOPMENT", desc: "Inline IDE blast radius badges & AI inline code chat." },
    { title: "GitHub Actions Integration", status: "IN DEVELOPMENT", desc: "Automated PR impact checks directly inside pull requests." },
    { title: "CI/CD Pipeline Guardrails", status: "IN DEVELOPMENT", desc: "Fail builds automatically when risk score exceeds threshold." },
    { title: "Team Collaboration & Workspace", status: "PLANNED", desc: "Shared repository memory, team comments, and role permissions." },
    { title: "AI Code Generation Engine", status: "PLANNED", desc: "Full feature refactoring and automated migration script generation." },
    { title: "Jira & Slack Notifications", status: "PLANNED", desc: "Real-time Slack alerts for high-impact architecture changes." },
  ];

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto space-y-10 text-[#F8FAFC]">
      {/* Header Bar */}
      <div className="space-y-4 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#7C5CFC]/10 border border-[#7C5CFC]/30 text-[#7C5CFC] text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>DevTwin AI Subscription & Product Vision</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold font-heading tracking-tight text-[#F8FAFC]">
          Plans & Product Roadmap
        </h1>
        <p className="text-base text-[#94A3B8]">
          Choose the right plan for your engineering team or explore upcoming platform capabilities.
        </p>

        {/* Tab Switcher */}
        <div className="flex items-center justify-center pt-2">
          <div className="bg-[#111827] border border-white/[0.08] p-1.5 rounded-2xl flex items-center gap-2 shadow-xl">
            <button
              onClick={() => setActiveTab("plans")}
              className={`px-6 py-2.5 rounded-xl font-mono text-xs font-bold transition-all cursor-pointer ${
                activeTab === "plans"
                  ? "bg-[#7C5CFC] text-white shadow-glow"
                  : "text-[#94A3B8] hover:text-white"
              }`}
            >
              ⭐ Tab 1 — Plans
            </button>
            <button
              onClick={() => setActiveTab("roadmap")}
              className={`px-6 py-2.5 rounded-xl font-mono text-xs font-bold transition-all cursor-pointer ${
                activeTab === "roadmap"
                  ? "bg-[#7C5CFC] text-white shadow-glow"
                  : "text-[#94A3B8] hover:text-white"
              }`}
            >
              🚀 Tab 2 — Roadmap
            </button>
          </div>
        </div>
      </div>

      {/* TAB 1: PLANS */}
      {activeTab === "plans" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
          {/* Card 1: Free Plan */}
          <div className="glass-panel p-8 rounded-3xl border border-white/[0.08] bg-[#111827] flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="text-xs font-mono text-[#64748B] uppercase font-bold tracking-wider">Developer</div>
                <h3 className="text-2xl font-bold font-heading text-white">Free</h3>
                <div className="text-3xl font-extrabold font-mono text-white pt-2">$0 <span className="text-xs font-normal text-[#64748B]">/ month</span></div>
              </div>

              <div className="h-[1px] bg-white/[0.06]" />

              <ul className="space-y-3 text-xs text-[#94A3B8] font-sans">
                <li className="flex items-center gap-2.5 text-white">
                  <Check className="w-4 h-4 text-[#10B981]" /> 1 Repository
                </li>
                <li className="flex items-center gap-2.5 text-white">
                  <Check className="w-4 h-4 text-[#10B981]" /> AI Assistant
                </li>
                <li className="flex items-center gap-2.5 text-white">
                  <Check className="w-4 h-4 text-[#10B981]" /> Repository Overview
                </li>
                <li className="flex items-center gap-2.5 text-white">
                  <Check className="w-4 h-4 text-[#10B981]" /> Knowledge Graph
                </li>
                <li className="flex items-center gap-2.5 text-[#64748B]">
                  <Check className="w-4 h-4 text-[#10B981]" /> Basic Code Review
                </li>
                <li className="flex items-center gap-2.5 text-[#64748B]">
                  <Check className="w-4 h-4 text-[#10B981]" /> Basic Impact Analysis
                </li>
              </ul>
            </div>

            <button disabled className="w-full py-3 rounded-xl bg-white/[0.05] border border-white/[0.08] text-[#94A3B8] text-xs font-mono font-bold cursor-not-allowed text-center">
              Current Plan
            </button>
          </div>

          {/* Card 2: Pro Plan (Featured) */}
          <div className="glass-panel p-8 rounded-3xl border border-[#7C5CFC]/50 bg-gradient-to-b from-[#7C5CFC]/15 via-[#111827] to-[#111827] flex flex-col justify-between space-y-6 relative shadow-[0_0_40px_rgba(124,92,252,0.2)]">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#7C5CFC] text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-md">
              ⭐ Most Popular
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <div className="text-xs font-mono text-[#7C5CFC] uppercase font-bold tracking-wider">Professional</div>
                <h3 className="text-2xl font-bold font-heading text-white">Pro</h3>
                <div className="text-3xl font-extrabold font-mono text-white pt-2">$19 <span className="text-xs font-normal text-[#94A3B8]">/ month</span></div>
              </div>

              <div className="h-[1px] bg-white/[0.08]" />

              <ul className="space-y-3 text-xs text-[#F8FAFC] font-sans">
                <li className="flex items-center gap-2.5 font-medium">
                  <Check className="w-4 h-4 text-[#7C5CFC]" /> Unlimited Repositories
                </li>
                <li className="flex items-center gap-2.5 font-medium">
                  <Check className="w-4 h-4 text-[#7C5CFC]" /> Advanced AI Models (Gemini Flash & Pro)
                </li>
                <li className="flex items-center gap-2.5 font-medium">
                  <Check className="w-4 h-4 text-[#7C5CFC]" /> Repository Memory
                </li>
                <li className="flex items-center gap-2.5 font-medium">
                  <Check className="w-4 h-4 text-[#7C5CFC]" /> Unlimited AI Chat
                </li>
                <li className="flex items-center gap-2.5 font-medium">
                  <Check className="w-4 h-4 text-[#7C5CFC]" /> Architecture Insights
                </li>
                <li className="flex items-center gap-2.5 font-medium">
                  <Check className="w-4 h-4 text-[#7C5CFC]" /> Advanced Impact Simulator
                </li>
                <li className="flex items-center gap-2.5 font-medium">
                  <Check className="w-4 h-4 text-[#7C5CFC]" /> Unlimited Unit Test Generation
                </li>
                <li className="flex items-center gap-2.5 font-medium">
                  <Check className="w-4 h-4 text-[#7C5CFC]" /> Security Scanner
                </li>
                <li className="flex items-center gap-2.5 font-medium">
                  <Check className="w-4 h-4 text-[#7C5CFC]" /> Priority AI Responses
                </li>
              </ul>
            </div>

            <button
              onClick={handleUpgrade}
              disabled={isUpgraded}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#7C5CFC] to-[#4F46E5] hover:opacity-95 text-white text-xs font-mono font-bold transition-all shadow-glow flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.02]"
            >
              {isUpgraded ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>{isUpgraded ? "Processing Upgrade..." : "Upgrade to Pro"}</span>
            </button>
          </div>

          {/* Card 3: Enterprise Plan */}
          <div className="glass-panel p-8 rounded-3xl border border-white/[0.08] bg-[#111827] flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="text-xs font-mono text-[#64748B] uppercase font-bold tracking-wider">Organization</div>
                <h3 className="text-2xl font-bold font-heading text-white">Enterprise</h3>
                <div className="text-2xl font-extrabold font-mono text-white pt-2">Custom Pricing</div>
              </div>

              <div className="h-[1px] bg-white/[0.06]" />

              <ul className="space-y-3 text-xs text-[#94A3B8] font-sans">
                <li className="flex items-center gap-2.5 text-white">
                  <Check className="w-4 h-4 text-[#10B981]" /> Everything in Pro
                </li>
                <li className="flex items-center gap-2.5 text-white">
                  <Check className="w-4 h-4 text-[#10B981]" /> Team Workspace
                </li>
                <li className="flex items-center gap-2.5 text-white">
                  <Check className="w-4 h-4 text-[#10B981]" /> Organization Management
                </li>
                <li className="flex items-center gap-2.5 text-white">
                  <Check className="w-4 h-4 text-[#10B981]" /> SSO Login & SAML
                </li>
                <li className="flex items-center gap-2.5 text-white">
                  <Check className="w-4 h-4 text-[#10B981]" /> Role Permissions & Audit Logs
                </li>
                <li className="flex items-center gap-2.5 text-white">
                  <Check className="w-4 h-4 text-[#10B981]" /> Private AI Models & Self-Hosting
                </li>
                <li className="flex items-center gap-2.5 text-white">
                  <Check className="w-4 h-4 text-[#10B981]" /> Custom Integrations & Dedicated Support
                </li>
              </ul>
            </div>

            <a
              href="mailto:enterprise@devtwin.ai"
              className="w-full py-3 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.08] text-white text-xs font-mono font-bold transition-all text-center block cursor-pointer"
            >
              Contact Sales
            </a>
          </div>
        </div>
      )}

      {/* TAB 2: ROADMAP */}
      {activeTab === "roadmap" && (
        <div className="space-y-6 pt-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {roadmapItems.map((item, idx) => {
              const isLive = item.status === "LIVE";
              const isInDev = item.status === "IN DEVELOPMENT";
              return (
                <div
                  key={idx}
                  className="glass-panel p-5 rounded-2xl border border-white/[0.08] bg-[#111827] space-y-2 hover:border-[#7C5CFC]/40 transition-all flex items-start gap-4"
                >
                  <div className="pt-0.5">
                    {isLive && <Check className="w-5 h-5 text-[#10B981]" />}
                    {isInDev && <RefreshCw className="w-5 h-5 text-[#7C5CFC] animate-spin" />}
                    {!isLive && !isInDev && <Clock className="w-5 h-5 text-[#64748B]" />}
                  </div>

                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-white">{item.title}</span>
                      <span
                        className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                          isLive
                            ? "bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30"
                            : isInDev
                            ? "bg-[#7C5CFC]/15 text-[#7C5CFC] border border-[#7C5CFC]/30"
                            : "bg-white/[0.06] text-[#64748B] border border-white/[0.08]"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <p className="text-xs text-[#94A3B8] font-sans">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
