"use client";

import React, { useState } from "react";
import { Cpu, GitBranch, Key, ShieldCheck, Zap, Layers } from "lucide-react";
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
    <header className="h-16 border-b border-surface-border bg-surface/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-40">
      {/* Brand Logo */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary-600 via-accent-violet to-primary-500 p-[1px] flex items-center justify-center shadow-glow">
          <div className="w-full h-full bg-background rounded-[11px] flex items-center justify-center">
            <Cpu className="w-5 h-5 text-primary-500 animate-pulse" />
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-bold text-lg tracking-tight text-white flex items-center gap-1.5">
              DevTwin <span className="text-primary-500 font-mono text-sm px-1.5 py-0.5 rounded bg-primary-500/10 border border-primary-500/30">AI</span>
            </h1>
            <span className="text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-accent-violet/20 text-accent-violet border border-accent-violet/30">
              Enterprise v1.0
            </span>
          </div>
          <p className="text-xs text-gray-400 font-mono">Digital Twin of a Software Engineer</p>
        </div>
      </div>

      {/* Repo Selector & Actions */}
      <div className="flex items-center gap-4">
        {/* Active Repository Picker */}
        <div className="flex items-center gap-2 bg-card border border-surface-border px-3 py-1.5 rounded-lg text-xs font-mono text-gray-300">
          <GitBranch className="w-4 h-4 text-primary-500" />
          <select
            value={activeRepoId}
            onChange={(e) => onSelectRepo(e.target.value)}
            className="bg-transparent text-white focus:outline-none cursor-pointer"
          >
            {SAMPLE_REPOSITORIES.map((repo) => (
              <option key={repo.id} value={repo.id} className="bg-card text-white">
                {repo.name}
              </option>
            ))}
          </select>
        </div>

        {/* AI Model Indicator */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface border border-surface-border text-xs text-gray-300 font-mono">
          <Zap className="w-3.5 h-3.5 text-accent-emerald" />
          <span>Model: <span className="text-white font-semibold">Gemini 2.5 Flash</span></span>
        </div>

        {/* API Key Config Modal Trigger */}
        <button
          onClick={() => setShowKeyModal(true)}
          className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-all border ${
            apiKey
              ? "bg-accent-emerald/10 text-accent-emerald border-accent-emerald/30"
              : "bg-surface border-surface-border text-gray-300 hover:border-primary-500/50"
          }`}
        >
          <Key className="w-3.5 h-3.5" />
          <span>{apiKey ? "API Key Connected" : "Add Gemini Key"}</span>
        </button>
      </div>

      {/* API Key Modal */}
      {showKeyModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card border border-surface-border rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-primary-500" />
                Configure Google Gemini API Key
              </h3>
              <button onClick={() => setShowKeyModal(false)} className="text-gray-400 hover:text-white text-sm">✕</button>
            </div>
            <p className="text-xs text-gray-400">
              Provide your Google Gemini API key to enable live AI Digital Twin chat with full repository context.
            </p>
            <input
              type="password"
              placeholder="AIzaSy..."
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              className="w-full bg-background border border-surface-border rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none focus:border-primary-500"
            />
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setShowKeyModal(false)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-gray-400 hover:text-white bg-surface"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onSaveApiKey(keyInput);
                  setShowKeyModal(false);
                }}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-primary-600 hover:bg-primary-500 shadow-glow"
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
