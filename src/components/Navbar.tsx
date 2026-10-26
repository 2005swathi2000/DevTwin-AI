import React, { useState } from "react";
import Link from "next/link";
import { Code2, GitBranch, Search, Bell, Command, ChevronDown, Key, Sparkles, X, ShieldCheck } from "lucide-react";
import { SAMPLE_REPOSITORIES } from "@/lib/engine/sample-repos";

interface NavbarProps {
  activeRepoId: string;
  onSelectRepo: (id: string) => void;
  apiKey: string;
  onSaveApiKey: (key: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeRepoId,
  onSelectRepo,
  apiKey,
  onSaveApiKey,
}) => {
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [tempKey, setTempKey] = useState(apiKey);

  const handleSave = () => {
    onSaveApiKey(tempKey.trim());
    setShowKeyModal(false);
  };

  const handleClear = () => {
    setTempKey("");
    onSaveApiKey("");
    setShowKeyModal(false);
  };

  return (
    <>
      <header className="h-[68px] border-b border-white/[0.08] bg-[#070913] px-6 flex items-center justify-between sticky top-0 z-50 shrink-0">
        {/* Left: Brand Logo & Repo Selector */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2.5 group cursor-pointer shrink-0">
            <div className="w-8 h-8 rounded-lg bg-[#6366F1] flex items-center justify-center text-white font-bold shadow-md shadow-[#6366F1]/30">
              <Code2 className="w-4 h-4" />
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-base tracking-tight text-white font-sans">
                DevTwin AI
              </span>
              <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#6366F1]/20 text-[#818CF8] border border-[#6366F1]/30">
                Enterprise
              </span>
            </div>
          </Link>
        </div>

        {/* Center: Repo Selector & Search Bar */}
        <div className="hidden md:flex items-center gap-4 flex-1 max-w-2xl mx-8">
          {/* Repo Selector Pill */}
          <div className="flex items-center gap-2 bg-[#0d1020] border border-white/[0.08] px-3.5 py-2 rounded-xl text-xs text-[#9CA3AF] hover:border-white/[0.15] transition-all cursor-pointer">
            <GitBranch className="w-3.5 h-3.5 text-[#818CF8] shrink-0" />
            <select
              value={activeRepoId}
              onChange={(e) => onSelectRepo(e.target.value)}
              className="bg-transparent text-white font-semibold focus:outline-none cursor-pointer text-xs truncate"
            >
              {SAMPLE_REPOSITORIES.map((repo) => (
                <option key={repo.id} value={repo.id} className="bg-[#0d1020] text-white">
                  2005swathi2000/{repo.name}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#6B7280]" />
          </div>

          {/* Global Search Bar */}
          <div className="flex-1 flex items-center gap-2.5 bg-[#0d1020] border border-white/[0.08] px-3.5 py-2 rounded-xl text-xs text-[#9CA3AF] focus-within:border-[#6366F1]/60 transition-all">
            <Search className="w-3.5 h-3.5 text-[#6B7280] shrink-0" />
            <input
              type="text"
              placeholder="Search files, classes, APIs..."
              className="bg-transparent text-white text-xs placeholder-[#6B7280] focus:outline-none flex-1 font-sans"
            />
            <div className="flex items-center gap-0.5 bg-[#070913] px-1.5 py-0.5 rounded border border-white/[0.08] text-[10px] font-mono text-[#6B7280]">
              <Command className="w-2.5 h-2.5" />
              <span>K</span>
            </div>
          </div>
        </div>

        {/* Right Controls: Engine Mode, Notifications & User Profile */}
        <div className="flex items-center gap-3">
          {/* AI Engine Status Badge / Key Config */}
          <button
            onClick={() => {
              setTempKey(apiKey);
              setShowKeyModal(true);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono border transition-all cursor-pointer ${
              apiKey
                ? "bg-[#10B981]/10 text-[#10B981] border-[#10B981]/30 hover:bg-[#10B981]/20"
                : "bg-[#7C5CFC]/10 text-[#7C5CFC] border-[#7C5CFC]/30 hover:bg-[#7C5CFC]/20"
            }`}
            title="Configure optional Gemini API Key or Local Engine"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{apiKey ? "Gemini Active" : "Local Engine"}</span>
          </button>

          <button className="w-9 h-9 rounded-xl bg-[#0d1020] border border-white/[0.08] flex items-center justify-center text-[#9CA3AF] hover:text-white relative transition-all">
            <Bell className="w-4 h-4" />
            <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-[#6366F1]" />
          </button>

          <div className="flex items-center gap-2.5 pl-2 border-l border-white/[0.08]">
            <div className="w-8 h-8 rounded-full bg-[#6366F1] flex items-center justify-center text-white text-xs font-bold shadow-sm">
              S
            </div>
            <div className="hidden sm:block text-left">
              <div className="text-xs font-bold text-white leading-tight">Swathi H</div>
              <div className="text-[10px] text-[#9CA3AF] leading-tight">Admin</div>
            </div>
          </div>
        </div>
      </header>

      {/* API Key & Privacy Configuration Modal */}
      {showKeyModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#111827] border border-white/[0.1] rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
              <div className="flex items-center gap-2 text-white font-bold text-base">
                <Key className="w-4 h-4 text-[#7C5CFC]" />
                <span>AI Provider Configuration</span>
              </div>
              <button
                onClick={() => setShowKeyModal(false)}
                className="text-[#9CA3AF] hover:text-white p-1 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#9CA3AF] leading-relaxed">
              DevTwin AI runs with an <strong>offline, deterministic expert rule engine</strong> by default. You may optionally provide a Google Gemini API key for dynamic conversational code reviews.
            </p>

            <div className="space-y-2">
              <label className="text-xs font-mono text-[#D1D5DB] block">Google Gemini API Key (Optional):</label>
              <input
                type="password"
                placeholder="AIzaSy..."
                value={tempKey}
                onChange={(e) => setTempKey(e.target.value)}
                className="w-full bg-[#070913] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-[#6B7280] focus:outline-none focus:border-[#7C5CFC]/60 font-mono"
              />
            </div>

            <div className="p-3 rounded-xl bg-[#070913] border border-white/[0.06] text-[11px] text-[#9CA3AF] space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-white">
                <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
                <span>Privacy & Cloud Boundary</span>
              </div>
              <p>• <strong>Local Engine Mode:</strong> 100% in-browser deterministic AST processing with 0 network calls.</p>
              <p>• <strong>Gemini Mode:</strong> Prompt data is transmitted over HTTPS to Google Gemini with a 10s auto-abort timeout.</p>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={handleClear}
                className="text-xs text-[#EF4444] hover:underline cursor-pointer"
              >
                Clear Key (Use Local)
              </button>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowKeyModal(false)}
                  className="px-3 py-1.5 rounded-xl text-xs bg-white/[0.06] hover:bg-white/[0.1] text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-4 py-1.5 rounded-xl text-xs bg-[#7C5CFC] hover:bg-[#6344E7] text-white font-medium cursor-pointer"
                >
                  Save Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

