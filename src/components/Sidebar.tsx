"use client";

import React from "react";
import {
  Bot,
  GitGraph,
  Zap,
  GitPullRequest,
  ShieldAlert,
  Code2,
  Activity,
  FileCode,
  Layers,
  Sparkles,
} from "lucide-react";

export type ModuleTab =
  | "overview"
  | "chat"
  | "graph"
  | "simulator"
  | "pr-review"
  | "scorecard"
  | "testgen"
  | "observability";

interface SidebarProps {
  activeTab: ModuleTab;
  onTabChange: (tab: ModuleTab) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const menuItems = [
    {
      id: "overview" as ModuleTab,
      label: "Repository Overview",
      icon: Layers,
      badge: null,
    },
    {
      id: "chat" as ModuleTab,
      label: "AI Digital Twin Chat",
      icon: Bot,
      badge: "RAG Engine",
    },
    {
      id: "graph" as ModuleTab,
      label: "14-Level Knowledge Graph",
      icon: GitGraph,
      badge: "Neo4j",
    },
    {
      id: "simulator" as ModuleTab,
      label: "Software Impact Simulator",
      icon: Zap,
      badge: "⭐ Hero Feature",
      highlight: true,
    },
    {
      id: "pr-review" as ModuleTab,
      label: "AI PR Review & Replay",
      icon: GitPullRequest,
      badge: "Decision History",
    },
    {
      id: "scorecard" as ModuleTab,
      label: "Architecture Scorecard",
      icon: ShieldAlert,
      badge: "Grade A+",
    },
    {
      id: "testgen" as ModuleTab,
      label: "Unit Test Generator",
      icon: Code2,
      badge: "Monaco",
    },
    {
      id: "observability" as ModuleTab,
      label: "Telemetry & Cost Optimizer",
      icon: Activity,
      badge: "Metrics",
    },
  ];

  return (
    <aside className="w-64 border-r border-surface-border bg-surface/50 p-4 flex flex-col justify-between h-[calc(100vh-4rem)] sticky top-16">
      <div className="space-y-1">
        <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-gray-500 font-mono">
          Intelligence Platform
        </div>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                isActive
                  ? "bg-primary-600/15 text-primary-500 border border-primary-500/30 shadow-glow font-semibold"
                  : item.highlight
                  ? "bg-accent-violet/10 text-white border border-accent-violet/30 hover:border-accent-violet/60"
                  : "text-gray-400 hover:text-white hover:bg-card/50"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon className={`w-4 h-4 ${isActive ? "text-primary-500" : item.highlight ? "text-accent-violet animate-pulse" : "text-gray-400"}`} />
                <span className="truncate">{item.label}</span>
              </div>
              {item.badge && (
                <span
                  className={`text-[9px] px-1.5 py-0.5 rounded font-mono font-semibold ${
                    item.highlight
                      ? "bg-accent-violet/20 text-accent-violet border border-accent-violet/40"
                      : isActive
                      ? "bg-primary-500/20 text-primary-500"
                      : "bg-surface-border text-gray-400"
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Footer Status Widget */}
      <div className="p-3 rounded-xl bg-card border border-surface-border space-y-2 text-xs">
        <div className="flex items-center justify-between text-gray-400">
          <span className="flex items-center gap-1.5 text-[11px] font-mono">
            <span className="w-2 h-2 rounded-full bg-accent-emerald animate-ping" />
            System Status
          </span>
          <span className="text-[10px] text-accent-emerald font-mono">ALL OPERATIONAL</span>
        </div>
        <div className="text-[11px] text-gray-400 font-mono flex justify-between">
          <span>Graph Nodes: <strong className="text-white">12 Nodes</strong></span>
          <span>Latency: <strong className="text-accent-emerald">1.8ms</strong></span>
        </div>
      </div>
    </aside>
  );
};
