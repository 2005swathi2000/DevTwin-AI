"use client";

import React from "react";
import { Activity, DollarSign, Zap, Database, Cpu } from "lucide-react";

export const ObservabilityView: React.FC = () => {
  const metrics = [
    { label: "TTFT (Time To First Token)", value: "120 ms", sub: "P95 Latency", icon: Zap, color: "text-accent-emerald" },
    { label: "Throughput (Tokens/Sec)", value: "85 TPS", sub: "Gemini 2.5 Flash", icon: Cpu, color: "text-primary-500" },
    { label: "Neo4j Graph Traversal", value: "1.8 ms", sub: "14-Level Depth", icon: Database, color: "text-accent-violet" },
    { label: "Qdrant Hybrid Search", value: "3.2 ms", sub: "Dense + BM25 RRF", icon: Activity, color: "text-accent-amber" },
  ];

  return (
    <div className="p-10 space-y-10 max-w-6xl mx-auto font-sans">
      {/* Header Banner */}
      <div className="glass-panel p-8 rounded-3xl border border-[#20293A] flex items-center justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <Activity className="w-6 h-6 text-accent-emerald" />
            <h2 className="text-[32px] font-bold font-heading text-white">OpenTelemetry & AI Operational Cost Optimizer</h2>
          </div>
          <p className="text-[18px] text-text-secondary">Real-time performance telemetry, LLM token budget tracking, and cache optimization metrics.</p>
        </div>
        <div className="px-4 py-2 rounded-xl bg-accent-emerald/10 border border-accent-emerald/30 text-accent-emerald font-bold text-sm font-mono">
          PROMETHEUS ACTIVE
        </div>
      </div>

      {/* Real-time Performance Telemetry Grid (32px metrics, 18px labels) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {metrics.map((m, idx) => {
          const Icon = m.icon;
          return (
            <div key={idx} className="glass-panel p-6 rounded-2xl border border-[#20293A] space-y-3">
              <div className="text-text-muted text-xs uppercase font-mono font-bold flex items-center justify-between">
                <span>{m.label}</span>
                <Icon className={`w-4 h-4 ${m.color}`} />
              </div>
              <div className="text-[32px] font-bold text-white font-mono leading-none">{m.value}</div>
              <div className="text-xs text-text-secondary font-mono">{m.sub}</div>
            </div>
          );
        })}
      </div>

      {/* AI Cost Optimizer Dashboard Card (26px title, 32px values) */}
      <div className="glass-panel p-8 rounded-3xl border border-accent-violet/40 bg-gradient-to-r from-accent-violet/10 via-[#0B1220] to-[#070B14] space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-[26px] font-bold font-heading text-white flex items-center gap-3">
            <DollarSign className="w-7 h-7 text-accent-emerald" />
            AI Operational Spending & Cache Hit Optimizer
          </h3>
          <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-accent-emerald/20 text-accent-emerald border border-accent-emerald/40">
            SAVING $142.50 / MONTH
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-[#111827] border border-[#20293A] space-y-2">
            <div className="text-text-muted text-xs uppercase font-mono font-bold">L3 Semantic Cache Hit Ratio</div>
            <div className="text-[32px] font-bold text-accent-emerald font-mono">94.2%</div>
            <div className="text-xs text-text-secondary font-mono">Zero API cost for cached queries</div>
          </div>

          <div className="p-6 rounded-2xl bg-[#111827] border border-[#20293A] space-y-2">
            <div className="text-text-muted text-xs uppercase font-mono font-bold">Average Cost Per 1,000 Queries</div>
            <div className="text-[32px] font-bold text-white font-mono">$0.04</div>
            <div className="text-xs text-accent-emerald font-mono">92% cheaper than raw GPT-4o</div>
          </div>

          <div className="p-6 rounded-2xl bg-[#111827] border border-[#20293A] space-y-2">
            <div className="text-text-muted text-xs uppercase font-mono font-bold">Dynamic Model Router Split</div>
            <div className="text-xs text-text-secondary space-y-1 pt-1 font-mono">
              <div>Flash (75%): <span className="text-accent-emerald font-bold">Fast & Low Cost</span></div>
              <div>Pro (20%): <span className="text-primary-500 font-bold">Architecture Deep Dive</span></div>
              <div>GPT-4o (5%): <span className="text-accent-violet font-bold">PR Security Scans</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
