"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Bot,
  GitGraph,
  Zap,
  GitPullRequest,
  ShieldAlert,
  Code2,
  Activity,
  Layers,
  Settings,
  GripVertical,
  Cpu,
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
  const [sidebarWidth, setSidebarWidth] = useState<number>(310);
  const [isResizing, setIsResizing] = useState<boolean>(false);
  const sidebarRef = useRef<HTMLElement>(null);

  // Mouse Drag Resize Logic for Left Sidebar
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing) return;
      const newWidth = Math.min(480, Math.max(240, e.clientX));
      setSidebarWidth(newWidth);
    };

    const handleMouseUp = () => {
      setIsResizing(false);
      document.body.style.cursor = "default";
      document.body.style.userSelect = "auto";
    };

    if (isResizing) {
      document.body.style.cursor = "col-resize";
      document.body.style.userSelect = "none";
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isResizing]);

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
    <aside
      ref={sidebarRef}
      style={{ width: `${sidebarWidth}px` }}
      className="border-r border-[#20293A] bg-[#070B14]/90 backdrop-blur-xl p-6 flex flex-col justify-between h-[calc(100vh-84px)] sticky top-[84px] z-40 shrink-0 relative transition-none"
    >
      {/* Drag Handle on Right Border */}
      <div
        onMouseDown={() => setIsResizing(true)}
        className="absolute top-0 right-0 w-2 h-full hover:bg-primary-500/50 cursor-col-resize flex items-center justify-center group z-50"
        title="Click & Drag to Push/Pull Resize Sidebar"
      >
        <div className="w-1 h-12 rounded-full bg-[#20293A] group-hover:bg-primary-500 transition-colors flex items-center justify-center">
          <GripVertical className="w-3 h-3 text-text-muted opacity-0 group-hover:opacity-100" />
        </div>
      </div>

      <div className="space-y-6">
        {/* Logo Link to Landing Page */}
        <Link href="/" className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#111827] transition-all group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary-600 to-accent-violet p-[1px]">
            <div className="w-full h-full bg-[#070B14] rounded-[11px] flex items-center justify-center">
              <Cpu className="w-4 h-4 text-primary-500" />
            </div>
          </div>
          <div>
            <div className="font-bold text-base text-white font-heading group-hover:text-primary-500 transition-colors">
              DevTwin AI
            </div>
            <div className="text-[11px] text-text-muted font-mono">← Back to Landing Page</div>
          </div>
        </Link>

        <div className="space-y-3">
          <div className="px-3 py-1.5 text-[14px] font-bold uppercase tracking-wider text-text-muted font-mono flex items-center justify-between">
            <span>MODULES</span>
            <span className="text-primary-500 font-normal text-xs">{sidebarWidth}px</span>
          </div>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl text-[18px] transition-all group ${
                    isActive
                      ? "bg-primary-600/15 text-primary-500 border border-primary-500/40 shadow-glow font-bold"
                      : item.highlight
                      ? "bg-accent-violet/10 text-white border border-accent-violet/40 hover:border-accent-violet/70 font-semibold"
                      : "text-text-secondary hover:text-white hover:bg-[#111827] font-medium"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <Icon
                      className={`w-6 h-6 transition-transform group-hover:scale-110 ${
                        isActive
                          ? "text-primary-500"
                          : item.highlight
                          ? "text-accent-violet animate-pulse"
                          : "text-text-muted group-hover:text-white"
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </div>
                  {item.badge && sidebarWidth > 270 && (
                    <span
                      className={`text-[11px] px-2.5 py-0.5 rounded-full font-mono font-bold ${
                        item.highlight
                          ? "bg-accent-violet/20 text-accent-violet border border-accent-violet/40"
                          : isActive
                          ? "bg-primary-500/20 text-primary-500"
                          : "bg-[#0B1220] text-text-muted border border-[#20293A]"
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

      {/* User Profile Card */}
      <div className="pt-4 border-t border-[#20293A]">
        <div className="p-4 rounded-2xl bg-[#111827] border border-[#20293A] flex items-center justify-between hover:border-white/[0.2] transition-all cursor-pointer shadow-md">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-primary-600 to-accent-violet p-[1.5px]">
              <div className="w-full h-full bg-[#070B14] rounded-[13px] flex items-center justify-center font-bold text-base text-white">
                S
              </div>
            </div>
            {sidebarWidth > 260 && (
              <div>
                <div className="font-bold text-base text-white font-heading">Swathi H</div>
                <div className="text-xs text-text-muted font-mono">Principal Architect</div>
              </div>
            )}
          </div>
          <Settings className="w-5 h-5 text-text-muted hover:text-white" />
        </div>
      </div>
    </aside>
  );
};
