"use client";

import React, { useState } from "react";
import Editor from "@monaco-editor/react";
import { FileCode, Star, GitFork } from "lucide-react";
import { SAMPLE_REPOSITORIES } from "@/lib/engine/sample-repos";

interface OverviewViewProps {
  repoId: string;
}

export const OverviewView: React.FC<OverviewViewProps> = ({ repoId }) => {
  const repo = SAMPLE_REPOSITORIES.find((r) => r.id === repoId) || SAMPLE_REPOSITORIES[0];
  const [activeFilePath, setActiveFilePath] = useState(repo.files[1]?.path || repo.files[0]?.path);

  const activeFile = repo.files.find((f) => f.path === activeFilePath) || repo.files[0];

  return (
    <div className="p-10 space-y-10">
      {/* Repository Banner Header */}
      <div className="glass-panel p-8 rounded-3xl border border-[#20293A] space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-sm font-mono font-bold px-3 py-1 rounded-full bg-primary-500/20 text-primary-500 border border-primary-500/30">
                {repo.language}
              </span>
              <h2 className="text-[40px] font-extrabold text-white tracking-tight font-heading leading-tight">{repo.name}</h2>
            </div>
            <p className="text-[20px] text-text-secondary max-w-4xl leading-relaxed font-sans">{repo.description}</p>
          </div>

          <div className="flex items-center gap-6 text-base font-mono">
            <div className="flex items-center gap-2 text-white bg-[#111827] px-4 py-2.5 rounded-xl border border-[#20293A]">
              <Star className="w-5 h-5 text-accent-amber" />
              <span>{repo.stars} stars</span>
            </div>
            <div className="flex items-center gap-2 text-white bg-[#111827] px-4 py-2.5 rounded-xl border border-[#20293A]">
              <GitFork className="w-5 h-5 text-primary-500" />
              <span>{repo.forks} forks</span>
            </div>
          </div>
        </div>

        {/* Statistics Metric Bar */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-6 pt-6 border-t border-[#20293A] font-mono text-[18px]">
          <div className="space-y-1">
            <div className="text-text-muted text-sm uppercase">Files</div>
            <div className="text-[22px] font-bold text-white">{repo.graph.stats.totalFiles}</div>
          </div>
          <div className="space-y-1">
            <div className="text-text-muted text-sm uppercase">Classes</div>
            <div className="text-[22px] font-bold text-white">{repo.graph.stats.totalClasses}</div>
          </div>
          <div className="space-y-1">
            <div className="text-text-muted text-sm uppercase">REST APIs</div>
            <div className="text-[22px] font-bold text-white">{repo.graph.stats.totalAPIs}</div>
          </div>
          <div className="space-y-1">
            <div className="text-text-muted text-sm uppercase">DB Tables</div>
            <div className="text-[22px] font-bold text-white">{repo.graph.stats.totalTables}</div>
          </div>
          <div className="space-y-1">
            <div className="text-text-muted text-sm uppercase">Lines of Code</div>
            <div className="text-[22px] font-bold text-white">{repo.graph.stats.loc}</div>
          </div>
          <div className="space-y-1">
            <div className="text-text-muted text-sm uppercase">Health Score</div>
            <div className="text-[22px] font-bold text-accent-emerald">{repo.graph.stats.healthScore}/100</div>
          </div>
        </div>
      </div>

      {/* Codebase File Explorer & Monaco Editor Split */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 h-[580px]">
        {/* Left: File Tree (17-18px text) */}
        <div className="glass-panel p-6 rounded-3xl border border-[#20293A] space-y-3 overflow-y-auto font-mono text-[17px]">
          <div className="text-xs text-text-muted font-bold uppercase tracking-wider mb-3">Indexed Source Files</div>
          {repo.files.map((file) => (
            <button
              key={file.path}
              onClick={() => setActiveFilePath(file.path)}
              className={`w-full text-left p-3.5 rounded-xl transition-all flex items-center gap-3 truncate ${
                activeFilePath === file.path
                  ? "bg-primary-600/20 text-primary-500 border border-primary-500/40 font-bold"
                  : "text-text-secondary hover:text-white hover:bg-[#111827]"
              }`}
            >
              <FileCode className="w-5 h-5 shrink-0" />
              <span className="truncate">{file.path.split("/").pop()}</span>
            </button>
          ))}
        </div>

        {/* Right: Monaco Editor Code Preview (16px font, 1.8 line height) */}
        <div className="md:col-span-2 glass-panel rounded-3xl border border-[#20293A] flex flex-col overflow-hidden">
          <div className="p-4 border-b border-[#20293A] bg-[#070B14] text-sm font-mono text-text-secondary flex items-center justify-between">
            <span className="text-white font-bold text-base">{activeFile.path}</span>
            <span className="text-xs px-3 py-1 rounded-full bg-[#111827] border border-[#20293A] text-text-muted font-mono">
              {activeFile.language}
            </span>
          </div>
          <div className="flex-1">
            <Editor
              height="100%"
              language={activeFile.language}
              theme="vs-dark"
              value={activeFile.content}
              options={{ readOnly: true, minimap: { enabled: false }, fontSize: 16, lineHeight: 28 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
