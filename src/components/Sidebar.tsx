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
  Layers,
  Sparkles,
  User,
  Settings,
  ChevronRight,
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
      id: "simulator" as ModuleTab,
      label: "Impact Simulator",
      icon: Zap,
      badge: "⭐ Hero Feature",
      highlight: true,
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
    <aside className="w-[280px] border-r border-white/[0.08] bg-[#030712]/90 backdrop-blur-xl p-4 flex flex-col justify-between h-[calc(100vh-72px)] sticky top-[72px] z-40 shrink-0">
      <div className="space-y-6">
        {/* Navigation Group Header */}
        <div className="space-y-1">
          <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-text-muted font-mono flex items-center justify-between">
            <span>PLATFORM MODULES</span>
            <span className="text-primary-500 font-normal">8 Modules</span>
          </div>

          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-medium transition-all group ${
                    isActive
                      ? "bg-primary-600/15 text-primary-500 border border-primary-500/30 shadow-glow font-semibold"
                      : item.highlight
                      ? "bg-accent-violet/10 text-white border border-accent-violet/30 hover:border-accent-violet/60"
                      : "text-text-secondary hover:text-white hover:bg-[#111827]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                        isActive
                          ? "text-primary-500"
                          : item.highlight
                          ? "text-accent-violet animate-pulse"
                          : "text-text-muted group-hover:text-white"
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-[9px] px-2 py-0.5 rounded-full font-mono font-semibold ${
                        item.highlight
                          ? "bg-accent-violet/20 text-accent-violet border border-accent-violet/40"
                          : isActive
                          ? "bg-primary-500/20 text-primary-500"
                          : "bg-[#0B1220] text-text-muted border border-white/[0.08]"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* User Profile Card at Bottom */}
      <div className="space-y-3">
        <div className="p-3.5 rounded-2xl bg-[#111827] border border-white/[0.08] flex items-center justify-between hover:border-white/[0.16] transition-all cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary-600 to-accent-violet p-[1px]">
              <div className="w-full h-full bg-[#030712] rounded-[11px] flex items-center justify-center font-bold text-xs text-white">
                S
              </div>
            </div>
            <div>
              <div className="font-bold text-xs text-white">Swathi H</div>
              <div className="text-[10px] text-text-muted font-mono">Principal Architect</div>
            </div>
          </div>
          <Settings className="w-4 h-4 text-text-muted hover:text-white" />
        </div>
      </div>
    </aside>
  );
};
