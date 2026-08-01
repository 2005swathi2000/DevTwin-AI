"use client";

import React, { useState } from "react";
import Editor from "@monaco-editor/react";
import { Folder, FileCode, GitBranch, Star, GitFork, Cpu, ShieldCheck } from "lucide-react";
import { SAMPLE_REPOSITORIES } from "@/lib/engine/sample-repos";

interface OverviewViewProps {
  repoId: string;
}

export const OverviewView: React.FC<OverviewViewProps> = ({ repoId }) => {
  const repo = SAMPLE_REPOSITORIES.find((r) => r.id === repoId) || SAMPLE_REPOSITORIES[0];
  const [activeFilePath, setActiveFilePath] = useState(repo.files[1]?.path || repo.files[0]?.path);

  const activeFile = repo.files.find((f) => f.path === activeFilePath) || repo.files[0];

  return (
    <div className="p-6 space-y-6">
      {/* Repository Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-surface-border space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-primary-500/20 text-primary-500 border border-primary-500/30">
                {repo.language}
              </span>
              <h2 className="text-xl font-bold text-white tracking-tight">{repo.name}</h2>
            </div>
            <p className="text-xs text-gray-400 max-w-3xl">{repo.description}</p>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <div className="flex items-center gap-1.5 text-gray-300">
              <Star className="w-4 h-4 text-accent-amber" />
              <span>{repo.stars} stars</span>
            </div>
            <div className="flex items-center gap-1.5 text-gray-300">
              <GitFork className="w-4 h-4 text-primary-500" />
              <span>{repo.forks} forks</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 pt-2 border-t border-surface-border text-xs font-mono text-gray-400">
          <div>Files: <strong className="text-white">{repo.graph.stats.totalFiles}</strong></div>
          <div>Classes: <strong className="text-white">{repo.graph.stats.totalClasses}</strong></div>
          <div>REST APIs: <strong className="text-white">{repo.graph.stats.totalAPIs}</strong></div>
          <div>DB Tables: <strong className="text-white">{repo.graph.stats.totalTables}</strong></div>
          <div>LOC: <strong className="text-white">{repo.graph.stats.loc}</strong></div>
          <div>Health Score: <strong className="text-accent-emerald">{repo.graph.stats.healthScore}/100</strong></div>
        </div>
      </div>

      {/* Codebase File Explorer & Monaco Editor Split */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[480px]">
        {/* Left: File Tree */}
        <div className="glass-panel p-4 rounded-xl border border-surface-border space-y-2 overflow-y-auto font-mono text-xs">
          <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-2">Indexed Source Files</div>
          {repo.files.map((file) => (
            <button
              key={file.path}
              onClick={() => setActiveFilePath(file.path)}
              className={`w-full text-left p-2.5 rounded-lg transition-all flex items-center gap-2 truncate ${
                activeFilePath === file.path
                  ? "bg-primary-600/20 text-primary-500 border border-primary-500/30 font-bold"
                  : "text-gray-300 hover:text-white hover:bg-card"
              }`}
            >
              <FileCode className="w-4 h-4 shrink-0" />
              <span className="truncate text-xs">{file.path.split("/").pop()}</span>
            </button>
          ))}
        </div>

        {/* Right: Monaco Editor Code Preview */}
        <div className="md:col-span-2 glass-panel rounded-xl border border-surface-border flex flex-col overflow-hidden">
          <div className="p-3 border-b border-surface-border bg-surface text-xs font-mono text-gray-300 flex items-center justify-between">
            <span className="text-white font-bold">{activeFile.path}</span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-card border border-surface-border text-gray-400">
              {activeFile.language}
            </span>
          </div>
          <div className="flex-1">
            <Editor
              height="100%"
              language={activeFile.language}
              theme="vs-dark"
              value={activeFile.content}
              options={{ readOnly: true, minimap: { enabled: false }, fontSize: 12 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
