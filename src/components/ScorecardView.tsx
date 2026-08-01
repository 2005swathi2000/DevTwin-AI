"use client";

import React from "react";
import { ShieldCheck, Zap, Layers, Award, Activity, Code2, CheckCircle2 } from "lucide-react";
import { SAMPLE_REPOSITORIES } from "@/lib/engine/sample-repos";

interface ScorecardViewProps {
  repoId: string;
}

export const ScorecardView: React.FC<ScorecardViewProps> = ({ repoId }) => {
  const repo = SAMPLE_REPOSITORIES.find((r) => r.id === repoId) || SAMPLE_REPOSITORIES[0];
  const sc = repo.scorecard;

  const metrics = [
    { label: "Security Vulnerability Index", score: sc.securityScore, color: "text-accent-emerald", icon: ShieldCheck },
    { label: "Performance & Latency Index", score: sc.performanceScore, color: "text-primary-500", icon: Zap },
    { label: "Maintainability & Code Hygiene", score: sc.maintainabilityScore, color: "text-accent-violet", icon: Layers },
    { label: "SOLID Principles Compliance", score: sc.solidScore, color: "text-accent-emerald", icon: Award },
    { label: "DDD & Clean Architecture", score: sc.cleanArchScore, color: "text-primary-500", icon: Code2 },
    { label: "Unit & Integration Test Coverage", score: sc.testCoverage, color: "text-accent-violet", icon: Activity },
  ];

  return (
    <div className="p-10 space-y-10 max-w-6xl mx-auto">
      {/* Grade Hero Card (56px Grade Title) */}
      <div className="glass-panel p-8 rounded-3xl border border-primary-500/40 bg-gradient-to-r from-primary-600/10 via-[#0B1220] to-[#070B14] flex flex-col md:flex-row items-center justify-between gap-8 shadow-glow">
        <div className="space-y-3">
          <span className="text-xs font-mono font-bold text-primary-500 uppercase tracking-wider">
            Executive Architecture Audit
          </span>
          <h2 className="text-[34px] font-bold text-white tracking-tight font-heading">{repo.name}</h2>
          <p className="text-[18px] text-text-secondary max-w-2xl leading-relaxed font-sans">
            Automated architecture grade evaluated across 14 Knowledge Graph levels, AST syntax trees, security vulnerability indices, and test coverage metrics.
          </p>
        </div>

        {/* 56px Grade Badge */}
        <div className="flex items-center gap-6 bg-[#111827] p-6 rounded-3xl border border-[#20293A] shadow-xl">
          <div className="text-center">
            <div className="text-[56px] font-black text-accent-emerald font-mono leading-none">{sc.overallGrade}</div>
            <div className="text-xs text-text-muted font-mono uppercase mt-1 font-bold">Overall Grade</div>
          </div>
          <div className="h-12 w-[1px] bg-[#20293A]" />
          <div className="text-center">
            <div className="text-[32px] font-bold text-white font-mono">{sc.techDebtRatio}%</div>
            <div className="text-xs text-accent-amber font-mono uppercase mt-1 font-bold">Tech Debt</div>
          </div>
        </div>
      </div>

      {/* Grid of Metric Cards (32px numbers, 18px labels, 12px thick progress bars) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {metrics.map((m, idx) => {
          const Icon = m.icon;
          return (
            <div key={idx} className="glass-panel p-6 rounded-2xl border border-[#20293A] space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-[18px] font-bold text-white font-heading">
                  <Icon className={`w-6 h-6 ${m.color}`} />
                  {m.label}
                </div>
                <span className={`text-[32px] font-bold font-mono ${m.color}`}>{m.score}/100</span>
              </div>
              <div className="w-full bg-[#0B1220] rounded-full h-3 overflow-hidden">
                <div
                  className={`h-full transition-all duration-700 bg-gradient-to-r from-primary-600 to-accent-violet`}
                  style={{ width: `${m.score}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Recommendations */}
      <div className="glass-panel p-8 rounded-3xl border border-[#20293A] space-y-4 text-[18px]">
        <h3 className="text-[26px] font-bold font-heading text-white flex items-center gap-3">
          <CheckCircle2 className="w-6 h-6 text-accent-emerald" />
          Senior Engineering Recommendations
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-text-secondary">
          <div className="p-5 rounded-2xl bg-[#111827] border border-[#20293A] space-y-2">
            <div className="text-primary-500 font-bold text-base">Single Responsibility Principle (SRP)</div>
            <p className="text-[18px] text-text-secondary leading-relaxed font-sans">PaymentService delegates caching to PaymentRedisCache and events to PaymentEventProducer cleanly.</p>
          </div>
          <div className="p-5 rounded-2xl bg-[#111827] border border-[#20293A] space-y-2">
            <div className="text-accent-emerald font-bold text-base">Database Index Optimization</div>
            <p className="text-[18px] text-text-secondary leading-relaxed font-sans">idx_payments_user_id index verified on PostgreSQL payments table.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
