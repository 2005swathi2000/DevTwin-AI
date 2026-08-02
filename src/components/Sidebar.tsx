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
  const [sidebarWidth, setSidebarWidth] = useState<number>(260);
  const [isResizing, setIsResizing] = useState<boolean>(false);
  const sidebarRef = useRef<HTMLElement>(null);

  // Mouse Drag Resize Logic for Left Sidebar
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing) return;
      const newWidth = Math.min(360, Math.max(220, e.clientX));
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
      label: "Home",
      icon: Layers,
    },
    {
      id: "simulator" as ModuleTab,
      label: "Analyze",
      icon: Zap,
      highlight: true,
    },
    {
      id: "chat" as ModuleTab,
      label: "AI Assistant",
      icon: Bot,
    },
    {
      id: "graph" as ModuleTab,
      label: "Architecture",
      icon: GitGraph,
    },
    {
      id: "testgen" as ModuleTab,
      label: "Tests",
      icon: Code2,
    },
    {
      id: "observability" as ModuleTab,
      label: "Settings",
      icon: Settings,
    },
  ];

  return (
    <aside
      ref={sidebarRef}
      style={{ width: `${sidebarWidth}px` }}
      className="border-r border-white/[0.08] bg-[#09090B] p-4 flex flex-col justify-between h-[calc(100vh-72px)] sticky top-[72px] z-40 shrink-0 relative transition-none"
    >
      {/* Drag Handle on Right Border */}
      <div
        onMouseDown={() => setIsResizing(true)}
        className="absolute top-0 right-0 w-1.5 h-full hover:bg-[#7C5CFC]/40 cursor-col-resize flex items-center justify-center group z-50"
        title="Click & Drag to Resize Sidebar"
      >
        <div className="w-1 h-8 rounded-full bg-white/[0.1] group-hover:bg-[#7C5CFC] transition-colors" />
      </div>

      <div className="space-y-4">
        <div className="px-3 py-1 text-[12px] uppercase font-semibold text-[#6B7280] tracking-wider font-mono flex items-center justify-between">
          <span>NAVIGATION</span>
          <span className="text-[#7C5CFC] font-normal text-[11px]">{sidebarWidth}px</span>
        </div>

        <nav className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full h-[52px] flex items-center justify-between px-3.5 rounded-[14px] text-[16px] transition-all duration-150 group ${
                  isActive
                    ? "bg-[#7C5CFC]/15 text-[#7C5CFC] border border-[#7C5CFC]/30 font-semibold"
                    : item.highlight
                    ? "bg-[#7C5CFC]/10 text-[#F9FAFB] border border-[#7C5CFC]/20 hover:border-[#7C5CFC]/40 font-medium"
                    : "text-[#9CA3AF] hover:text-[#F9FAFB] hover:bg-white/[0.04] border border-transparent font-medium"
                }`}
              >
                <div className="flex items-center gap-3 truncate">
                  <Icon
                    className={`w-5 h-5 shrink-0 transition-colors ${
                      isActive
                        ? "text-[#7C5CFC]"
                        : item.highlight
                        ? "text-[#7C5CFC]"
                        : "text-[#6B7280] group-hover:text-[#F9FAFB]"
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </div>
                {item.badge && sidebarWidth > 240 && (
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full font-mono font-bold shrink-0 ${
                      isActive
                        ? "bg-[#7C5CFC]/20 text-[#7C5CFC]"
                        : "bg-[#7C5CFC]/20 text-[#7C5CFC] border border-[#7C5CFC]/30"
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

      {/* User Profile Card */}
      <div className="pt-3 border-t border-white/[0.08]">
        <div className="p-2.5 rounded-[14px] bg-[#111827] border border-white/[0.08] flex items-center justify-between hover:border-white/[0.15] transition-all cursor-pointer">
          <div className="flex items-center gap-3 truncate">
            <div className="w-8 h-8 rounded-[10px] bg-[#7C5CFC] flex items-center justify-center font-bold text-xs text-white shrink-0">
              S
            </div>
            {sidebarWidth > 230 && (
              <div className="truncate">
                <div className="font-semibold text-xs text-[#F9FAFB] truncate">Swathi H</div>
                <div className="text-[11px] text-[#6B7280] font-mono truncate">Principal Architect</div>
              </div>
            )}
          </div>
          <Settings className="w-4 h-4 text-[#6B7280] hover:text-[#F9FAFB] shrink-0" />
        </div>
      </div>
    </aside>
  );
};
