"use client";

import React, { useState } from "react";
import { Cpu, GitBranch, Key, ShieldCheck, Zap, Search, Bell, User, Sparkles, Command } from "lucide-react";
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
    <header className="h-[72px] border-b border-white/[0.08] bg-[#030712]/90 backdrop-blur-xl px-8 flex items-center justify-between sticky top-0 z-50">
      {/* Brand & Repo Selector */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary-600 via-accent-violet to-accent-cyan p-[1px] shadow-glow">
            <div className="w-full h-full bg-[#030712] rounded-[11px] flex items-center justify-center">
              <Cpu className="w-5 h-5 text-primary-500 animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base tracking-tight text-white font-sans">
                DevTwin <span className="text-primary-500 font-mono text-xs px-1.5 py-0.5 rounded bg-primary-500/10 border border-primary-500/30">AI</span>
              </span>
              <span className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full bg-accent-violet/20 text-accent-violet border border-accent-violet/30 font-mono">
                Enterprise Platform
              </span>
            </div>
            <p className="text-[11px] text-text-secondary font-mono">Autonomous Software Intelligence</p>
          </div>
        </div>

        <div className="h-6 w-[1px] bg-white/[0.08]" />

        {/* Repository Selector */}
        <div className="flex items-center gap-2 bg-[#111827] border border-white/[0.08] px-3.5 py-2 rounded-xl text-xs font-mono text-text-secondary hover:border-primary-500/50 transition-all cursor-pointer">
          <GitBranch className="w-4 h-4 text-primary-500" />
          <select
            value={activeRepoId}
            onChange={(e) => onSelectRepo(e.target.value)}
            className="bg-transparent text-white font-medium focus:outline-none cursor-pointer pr-2"
          >
            {SAMPLE_REPOSITORIES.map((repo) => (
              <option key={repo.id} value={repo.id} className="bg-[#111827] text-white">
                {repo.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Global Search Bar (Linear / Raycast Style) */}
      <div className="hidden lg:flex items-center gap-3 bg-[#111827] border border-white/[0.08] px-4 py-2 rounded-xl w-96 text-xs text-text-secondary font-mono focus-within:border-primary-500/60 focus-within:shadow-glow transition-all">
        <Search className="w-4 h-4 text-text-muted" />
        <input
          type="text"
          placeholder="Search AST symbols, files, classes, APIs... (⌘K)"
          className="bg-transparent text-white placeholder-text-muted focus:outline-none flex-1 font-sans"
        />
        <div className="flex items-center gap-1 bg-[#0B1220] px-2 py-0.5 rounded border border-white/[0.08] text-[10px]">
          <Command className="w-3 h-3 text-text-muted" />
          <span>K</span>
        </div>
      </div>

      {/* Right Controls & User Profile */}
      <div className="flex items-center gap-4">
        {/* Model Indicator Badge */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0B1220] border border-white/[0.08] text-xs text-text-secondary font-mono">
          <Zap className="w-3.5 h-3.5 text-accent-emerald animate-pulse" />
          <span>LLM: <strong className="text-white">Gemini 2.5 Flash</strong></span>
        </div>

        {/* API Key Modal Trigger */}
        <button
          onClick={() => setShowKeyModal(true)}
          className={`flex items-center gap-2 text-xs px-3.5 py-2 rounded-xl transition-all border font-mono ${
            apiKey
              ? "bg-accent-emerald/10 text-accent-emerald border-accent-emerald/40"
              : "bg-[#111827] text-text-secondary border-white/[0.08] hover:border-primary-500/50 hover:text-white"
          }`}
        >
          <Key className="w-3.5 h-3.5" />
          <span>{apiKey ? "API Key Connected" : "Add Gemini Key"}</span>
        </button>

        {/* User Profile Avatar */}
        <div className="w-9 h-9 rounded-xl bg-[#111827] border border-white/[0.08] flex items-center justify-center text-white hover:border-primary-500/50 transition-all cursor-pointer">
          <User className="w-4 h-4 text-text-secondary" />
        </div>
      </div>

      {/* API Key Modal */}
      {showKeyModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="glass-panel p-6 rounded-3xl max-w-md w-full border border-white/[0.12] space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-primary-500" />
                Configure Google Gemini API Key
              </h3>
              <button onClick={() => setShowKeyModal(false)} className="text-text-muted hover:text-white text-sm">✕</button>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed font-sans">
              Provide your Google Gemini API key to enable real-time codebase RAG reasoning with live line citations.
            </p>
            <input
              type="password"
              placeholder="AIzaSy..."
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              className="w-full bg-[#030712] border border-white/[0.08] rounded-xl px-4 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-primary-500"
            />
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setShowKeyModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-text-secondary hover:text-white bg-[#111827]"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onSaveApiKey(keyInput);
                  setShowKeyModal(false);
                }}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-primary-600 hover:bg-primary-500 shadow-glow"
              >
                Save Key
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
