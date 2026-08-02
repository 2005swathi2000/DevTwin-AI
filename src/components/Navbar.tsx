"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Cpu, GitBranch, Key, ShieldCheck, Zap, Search, User, Command } from "lucide-react";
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
  const [keyInput, setKeyInput] = useState(apiKey);
  const activeRepo = SAMPLE_REPOSITORIES.find((r) => r.id === activeRepoId) || SAMPLE_REPOSITORIES[0];

  return (
    <header className="h-[72px] border-b border-white/[0.08] bg-[#09090B] px-8 flex items-center justify-between sticky top-0 z-50 shrink-0">
      {/* Left: Brand Logo & Repository Selector (420px) */}
      <div className="flex items-center gap-6">
        <Link href="/" className="flex items-center gap-3 group cursor-pointer shrink-0">
          <div className="w-9 h-9 rounded-[10px] bg-[#7C5CFC]/20 border border-[#7C5CFC]/40 flex items-center justify-center text-[#7C5CFC] group-hover:bg-[#7C5CFC] group-hover:text-white transition-all">
            <Cpu className="w-5 h-5" />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg tracking-tight text-[#F9FAFB] font-sans">
              DevTwin <span className="text-[#7C5CFC] font-mono text-xs px-1.5 py-0.5 rounded bg-[#7C5CFC]/10 border border-[#7C5CFC]/30">AI</span>
            </span>
          </div>
        </Link>

        <div className="h-5 w-[1px] bg-white/[0.08]" />

        {/* Repository Selector (420px Width) */}
        <div className="w-[420px] flex items-center gap-2.5 bg-[#111827] border border-white/[0.08] px-3.5 py-2 rounded-[12px] text-sm text-[#9CA3AF] hover:border-white/[0.15] transition-all cursor-pointer">
          <GitBranch className="w-4 h-4 text-[#7C5CFC] shrink-0" />
          <span className="text-xs font-mono uppercase text-[#6B7280]">Repo:</span>
          <select
            value={activeRepoId}
            onChange={(e) => onSelectRepo(e.target.value)}
            className="bg-transparent text-[#F9FAFB] text-sm font-semibold focus:outline-none cursor-pointer flex-1 truncate pr-2"
          >
            {SAMPLE_REPOSITORIES.map((repo) => (
              <option key={repo.id} value={repo.id} className="bg-[#111827] text-[#F9FAFB] text-sm">
                {repo.name} ({repo.language})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Global Search Bar (480px Width) */}
      <div className="hidden lg:flex items-center gap-2.5 bg-[#111827] border border-white/[0.08] px-3.5 py-2 rounded-[12px] w-[480px] text-sm text-[#9CA3AF] focus-within:border-[#7C5CFC]/60 transition-all">
        <Search className="w-4 h-4 text-[#6B7280] shrink-0" />
        <input
          type="text"
          placeholder="Search AST symbols, REST endpoints, source files... (⌘K)"
          className="bg-transparent text-[#F9FAFB] text-sm placeholder-[#6B7280] focus:outline-none flex-1 font-sans"
        />
        <div className="flex items-center gap-1 bg-[#09090B] px-2 py-0.5 rounded border border-white/[0.08] text-[11px] font-mono text-[#6B7280]">
          <Command className="w-3 h-3" />
          <span>K</span>
        </div>
      </div>

      {/* Right Controls: LLM Selector (180px), API Key, User Menu (48px) */}
      <div className="flex items-center gap-3">
        {/* LLM Selector Badge (180px Width) */}
        <div className="w-[180px] flex items-center justify-center gap-2 px-3 py-2 rounded-[12px] bg-[#111827] border border-white/[0.08] text-xs text-[#9CA3AF] font-mono">
          <Zap className="w-3.5 h-3.5 text-[#10B981]" />
          <span className="truncate">Gemini 2.5 Flash</span>
        </div>

        <button
          onClick={() => setShowKeyModal(true)}
          className={`flex items-center gap-2 text-xs font-semibold px-3.5 py-2 rounded-[12px] transition-all border font-mono ${
            apiKey
              ? "bg-[#10B981]/10 text-[#10B981] border-[#10B981]/30"
              : "bg-[#111827] text-[#9CA3AF] border-white/[0.08] hover:border-white/[0.15] hover:text-[#F9FAFB]"
          }`}
        >
          <Key className="w-3.5 h-3.5" />
          <span>{apiKey ? "Connected" : "Gemini Key"}</span>
        </button>

        {/* User Menu Button (48px x 48px) */}
        <div className="w-[48px] h-[48px] rounded-[14px] bg-[#111827] border border-white/[0.08] flex items-center justify-center text-[#F9FAFB] hover:border-white/[0.2] transition-all cursor-pointer shadow-subtle shrink-0">
          <User className="w-5 h-5 text-[#9CA3AF]" />
        </div>
      </div>

      {/* API Key Modal */}
      {showKeyModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-6">
          <div className="glass-panel p-8 rounded-3xl max-w-xl w-full border border-[#20293A] space-y-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-white text-[30px] flex items-center gap-3 font-heading">
                <ShieldCheck className="w-7 h-7 text-primary-500" />
                Configure Gemini Key
              </h3>
              <button onClick={() => setShowKeyModal(false)} className="text-text-muted hover:text-white text-lg font-bold">✕</button>
            </div>
            <p className="text-[18px] text-text-secondary leading-relaxed font-sans">
              Provide your Google Gemini API key to enable live codebase RAG reasoning with exact line citations.
            </p>
            <input
              type="password"
              placeholder="AIzaSy..."
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              className="w-full bg-[#070B14] border border-[#20293A] rounded-xl px-5 py-3.5 text-[18px] text-white font-mono focus:outline-none focus:border-primary-500"
            />
            <div className="flex justify-end gap-4 pt-2">
              <button
                onClick={() => setShowKeyModal(false)}
                className="px-6 py-3 rounded-xl text-[17px] font-semibold text-text-secondary hover:text-white bg-[#111827]"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onSaveApiKey(keyInput);
                  setShowKeyModal(false);
                }}
                className="px-6 py-3 rounded-xl text-[17px] font-bold text-white bg-gradient-to-r from-primary-600 to-accent-violet hover:opacity-90 shadow-glow"
              >
                Save API Key
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
