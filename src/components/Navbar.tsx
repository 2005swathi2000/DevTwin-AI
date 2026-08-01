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
    <header className="h-[84px] border-b border-[#20293A] bg-[#070B14]/90 backdrop-blur-xl px-8 flex items-center justify-between sticky top-0 z-50">
      {/* Brand & Repo Selector (Logo links to Landing Page /) */}
      <div className="flex items-center gap-8">
        <Link href="/" className="flex items-center gap-3.5 group cursor-pointer">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary-600 via-accent-violet to-accent-cyan p-[1.5px] shadow-glow group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#070B14] rounded-[13px] flex items-center justify-center">
              <Cpu className="w-6 h-6 text-primary-500 animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-extrabold text-[22px] tracking-tight text-white font-heading group-hover:text-primary-500 transition-colors">
                DevTwin <span className="text-primary-500 font-mono text-xs px-2 py-0.5 rounded bg-primary-500/10 border border-primary-500/30">AI</span>
              </span>
              <span className="text-[15px] font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-accent-violet/20 text-accent-violet border border-accent-violet/30 font-mono">
                Enterprise
              </span>
            </div>
            <p className="text-sm text-text-secondary font-mono">Autonomous Software Intelligence</p>
          </div>
        </Link>

        <div className="h-8 w-[1px] bg-[#20293A]" />

        {/* Repository Selector */}
        <div className="flex items-center gap-3 bg-[#111827] border border-[#20293A] px-4 py-3 rounded-xl text-base font-mono text-text-secondary hover:border-primary-500/50 transition-all cursor-pointer shadow-md">
          <GitBranch className="w-5 h-5 text-primary-500" />
          <select
            value={activeRepoId}
            onChange={(e) => onSelectRepo(e.target.value)}
            className="bg-transparent text-white text-[22px] font-bold font-heading focus:outline-none cursor-pointer pr-2"
          >
            {SAMPLE_REPOSITORIES.map((repo) => (
              <option key={repo.id} value={repo.id} className="bg-[#111827] text-white text-base">
                {repo.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Global Search Bar */}
      <div className="hidden lg:flex items-center gap-3 bg-[#111827] border border-[#20293A] px-4 py-3 rounded-2xl w-[450px] text-base text-text-secondary font-mono focus-within:border-primary-500/60 focus-within:shadow-glow transition-all">
        <Search className="w-5 h-5 text-text-muted" />
        <input
          type="text"
          placeholder="Search AST symbols, APIs, files... (⌘K)"
          className="bg-transparent text-white text-[17px] placeholder-text-muted focus:outline-none flex-1 font-sans"
        />
        <div className="flex items-center gap-1 bg-[#0B1220] px-2.5 py-1 rounded-lg border border-[#20293A] text-xs">
          <Command className="w-3.5 h-3.5 text-text-muted" />
          <span>K</span>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1220] border border-[#20293A] text-[15px] text-text-secondary font-mono">
          <Zap className="w-4 h-4 text-accent-emerald animate-pulse" />
          <span>LLM: <strong className="text-white">Gemini 2.5 Flash</strong></span>
        </div>

        <button
          onClick={() => setShowKeyModal(true)}
          className={`flex items-center gap-2 text-[17px] font-semibold px-5 py-2.5 rounded-xl transition-all border font-mono ${
            apiKey
              ? "bg-accent-emerald/10 text-accent-emerald border-accent-emerald/40"
              : "bg-[#111827] text-text-secondary border-[#20293A] hover:border-primary-500/50 hover:text-white"
          }`}
        >
          <Key className="w-4 h-4" />
          <span>{apiKey ? "API Key Connected" : "Add Gemini Key"}</span>
        </button>

        <div className="w-11 h-11 rounded-2xl bg-[#111827] border border-[#20293A] flex items-center justify-center text-white hover:border-primary-500/50 transition-all cursor-pointer shadow-md">
          <User className="w-5 h-5 text-text-secondary" />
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
