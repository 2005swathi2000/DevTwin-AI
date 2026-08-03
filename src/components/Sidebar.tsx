import React from "react";
import {
  Home,
  Zap,
  Bot,
  GitGraph,
  FlaskConical,
  GitPullRequest,
  ShieldCheck,
  Settings,
  HelpCircle,
  Sparkles,
  Star,
} from "lucide-react";

export type ModuleTab =
  | "overview"
  | "simulator"
  | "chat"
  | "pr-review"
  | "testgen"
  | "scorecard"
  | "graph"
  | "observability"
  | "help"
  | "plans-roadmap";

interface SidebarProps {
  activeTab: ModuleTab;
  onTabChange: (tab: ModuleTab) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const mainNavItems = [
    { id: "overview" as ModuleTab, label: "Home", icon: Home },
    { id: "simulator" as ModuleTab, label: "Analyze", icon: Zap },
    { id: "chat" as ModuleTab, label: "AI Assistant", icon: Bot },
    { id: "pr-review" as ModuleTab, label: "Code Review", icon: GitPullRequest },
    { id: "testgen" as ModuleTab, label: "Unit Tests", icon: FlaskConical },
    { id: "scorecard" as ModuleTab, label: "Security", icon: ShieldCheck },
    { id: "graph" as ModuleTab, label: "Architecture", icon: GitGraph },
  ];

  const secondaryNavItems = [
    { id: "observability" as ModuleTab, label: "Settings", icon: Settings },
    { id: "help" as ModuleTab, label: "Help & Docs", icon: HelpCircle },
    { id: "plans-roadmap" as ModuleTab, label: "Plans & Roadmap", icon: Star },
  ];

  return (
    <aside className="w-64 border-r border-white/[0.08] bg-[#070913] p-4 flex flex-col justify-between h-[calc(100vh-68px)] sticky top-[68px] z-40 shrink-0 hidden md:flex">
      <div className="space-y-6">
        {/* Main Navigation */}
        <nav className="space-y-1">
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full h-11 flex items-center px-3.5 rounded-xl text-sm font-medium transition-all duration-150 cursor-pointer ${
                  isActive
                    ? "bg-[#7C5CFC] text-white font-semibold shadow-md shadow-[#7C5CFC]/30"
                    : "text-[#9CA3AF] hover:text-white hover:bg-white/[0.05]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-[#9CA3AF]"}`} />
                  <span>{item.label}</span>
                </div>
              </button>
            );
          })}
        </nav>

        <div className="h-[1px] bg-white/[0.08] my-2" />

        {/* Secondary Navigation */}
        <nav className="space-y-1">
          {secondaryNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full h-11 flex items-center gap-3 px-3.5 rounded-xl text-sm font-medium transition-all duration-150 cursor-pointer ${
                  isActive
                    ? "bg-[#7C5CFC] text-white font-semibold"
                    : "text-[#9CA3AF] hover:text-white hover:bg-white/[0.05]"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-[#9CA3AF]"}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Upgrade Pro Card at Bottom */}
      <div className="p-4 rounded-2xl bg-gradient-to-b from-[#13172b] to-[#0d1020] border border-[#7C5CFC]/20 text-center space-y-3 shadow-lg">
        <div className="w-8 h-8 rounded-lg bg-[#7C5CFC]/20 border border-[#7C5CFC]/40 flex items-center justify-center text-[#7C5CFC] mx-auto">
          <Sparkles className="w-4 h-4" />
        </div>
        <div className="space-y-1">
          <div className="font-bold text-sm text-white">DevTwin AI Pro</div>
          <p className="text-xs text-[#9CA3AF] leading-relaxed">
            Unlock advanced insights, custom models & roadmap.
          </p>
        </div>
        <button
          onClick={() => onTabChange("plans-roadmap")}
          className="w-full py-2 px-3 rounded-xl bg-[#7C5CFC] hover:bg-[#6344E7] text-white text-xs font-bold transition-all shadow-md cursor-pointer"
        >
          Upgrade Plan
        </button>
      </div>
    </aside>
  );
};
