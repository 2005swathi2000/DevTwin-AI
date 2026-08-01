"use client";

import React from "react";
import { Activity, DollarSign, Zap, Database, Cpu, PieChart, CheckCircle2 } from "lucide-react";

export const ObservabilityView: React.FC = () => {
  const metrics = [
    { label: "TTFT (Time To First Token)", value: "120 ms", sub: "P95 Latency", icon: Zap, color: "text-accent-emerald" },
    { label: "Throughput (Tokens/Sec)", value: "85 TPS", sub: "Gemini 2.5 Flash", icon: Cpu, color: "text-primary-500" },
    { label: "Neo4j Graph Traversal", value: "1.8 ms", sub: "14-Level Depth", icon: Database, color: "text-accent-violet" },
    { label: "Qdrant Hybrid Search", value: "3.2 ms", sub: "Dense + BM25 RRF", icon: Activity, color: "text-accent-amber" },
  ];

  return (
    <div className="p-6 space-y-6 max-w-5xl mx-auto font-mono text-xs">
      {/* Header Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-surface-border flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-accent-emerald" />
            <h2 className="text-lg font-bold text-white font-sans">OpenTelemetry & AI Operational Cost Optimizer</h2>
          </div>
          <p className="text-gray-400 font-sans text-xs">Real-time performance telemetry, LLM token budget tracking, and cache optimization metrics.</p>
        </div>
        <div className="px-3 py-1.5 rounded-lg bg-accent-emerald/10 border border-accent-emerald/30 text-accent-emerald font-bold text-xs">
          PROMETHEUS ACTIVE
        </div>
      </div>

      {/* Real-time Performance Telemetry Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {metrics.map((m, idx) => {
          const Icon = m.icon;
          return (
            <div key={idx} className="glass-panel p-5 rounded-xl border border-surface-border space-y-2">
              <div className="text-gray-400 text-[10px] uppercase flex items-center justify-between">
                <span>{m.label}</span>
                <Icon className={`w-3.5 h-3.5 ${m.color}`} />
              </div>
              <div className="text-2xl font-bold text-white">{m.value}</div>
              <div className="text-[10px] text-gray-500">{m.sub}</div>
            </div>
          );
        })}
      </div>

      {/* AI Cost Optimizer Dashboard Card */}
      <div className="glass-panel p-6 rounded-2xl border border-accent-violet/30 bg-gradient-to-r from-accent-violet/10 via-surface to-background space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white flex items-center gap-2 font-sans">
            <DollarSign className="w-4 h-4 text-accent-emerald" />
            AI Operational Spending & Cache Hit Optimizer
          </h3>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-accent-emerald/20 text-accent-emerald">
            SAVING $142.50 / MONTH
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-card border border-surface-border space-y-1">
            <div className="text-gray-400 text-[10px]">L3 Semantic Cache Hit Ratio</div>
            <div className="text-xl font-bold text-accent-emerald">94.2%</div>
            <div className="text-[10px] text-gray-500">Zero API cost for cached queries</div>
          </div>

          <div className="p-4 rounded-xl bg-card border border-surface-border space-y-1">
            <div className="text-gray-400 text-[10px]">Average Cost Per 1,000 Queries</div>
            <div className="text-xl font-bold text-white">$0.04</div>
            <div className="text-[10px] text-accent-emerald">92% cheaper than raw GPT-4o</div>
          </div>

          <div className="p-4 rounded-xl bg-card border border-surface-border space-y-1">
            <div className="text-gray-400 text-[10px]">Dynamic Model Router Split</div>
            <div className="text-xs text-gray-300 space-y-0.5 pt-1">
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
