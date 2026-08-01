"use client";

import React from "react";
import { ShieldCheck, Zap, Layers, Award, AlertTriangle, Activity, Code2, CheckCircle2 } from "lucide-react";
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
    <div className="p-6 space-y-6 max-w-5xl mx-auto">
      {/* Grade Hero Card */}
      <div className="glass-panel p-6 rounded-2xl border border-primary-500/30 bg-gradient-to-r from-primary-600/10 via-surface to-background flex flex-col md:flex-row items-center justify-between gap-6 shadow-glow">
        <div className="space-y-2">
          <span className="text-xs font-mono font-bold text-primary-500 uppercase tracking-wider">
            Executive Architecture Audit
          </span>
          <h2 className="text-2xl font-bold text-white tracking-tight">{repo.name}</h2>
          <p className="text-xs text-gray-400 max-w-xl">
            Automated architecture grade evaluated across 14 Knowledge Graph levels, AST syntax trees, security vulnerability indices, and test coverage metrics.
          </p>
        </div>

        {/* Grade Badge */}
        <div className="flex items-center gap-4 bg-card p-4 rounded-2xl border border-surface-border">
          <div className="text-center">
            <div className="text-3xl font-black text-accent-emerald font-mono">{sc.overallGrade}</div>
            <div className="text-[10px] text-gray-400 font-mono">Overall Grade</div>
          </div>
          <div className="h-10 w-[1px] bg-surface-border" />
          <div className="text-center">
            <div className="text-2xl font-bold text-white font-mono">{sc.techDebtRatio}%</div>
            <div className="text-[10px] text-accent-amber font-mono">Tech Debt Ratio</div>
          </div>
        </div>
      </div>

      {/* Grid of Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {metrics.map((m, idx) => {
          const Icon = m.icon;
          return (
            <div key={idx} className="glass-panel p-5 rounded-xl border border-surface-border space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-white font-mono">
                  <Icon className={`w-4 h-4 ${m.color}`} />
                  {m.label}
                </div>
                <span className={`text-sm font-bold font-mono ${m.color}`}>{m.score}/100</span>
              </div>
              <div className="w-full bg-surface-border rounded-full h-2 overflow-hidden">
                <div
                  className={`h-full transition-all duration-700 bg-gradient-to-r from-primary-600 to-accent-violet`}
                  style={{ width: `${m.score}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* SOLID & Design Pattern Recommendations */}
      <div className="glass-panel p-5 rounded-xl border border-surface-border space-y-3 font-mono text-xs">
        <h3 className="text-sm font-bold text-white flex items-center gap-2 font-sans">
          <CheckCircle2 className="w-4 h-4 text-accent-emerald" />
          Senior Engineering Recommendations
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-300">
          <div className="p-3 rounded-lg bg-card border border-surface-border space-y-1">
            <div className="text-primary-500 font-bold">Single Responsibility Principle (SRP)</div>
            <p className="text-[11px] text-gray-400 font-sans">PaymentService delegates caching to PaymentRedisCache and events to PaymentEventProducer cleanly.</p>
          </div>
          <div className="p-3 rounded-lg bg-card border border-surface-border space-y-1">
            <div className="text-accent-emerald font-bold">Database Index Optimization</div>
            <p className="text-[11px] text-gray-400 font-sans">idx_payments_user_id index verified on PostgreSQL payments table.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
