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
    <div className="px-8 py-6 max-w-[1600px] mx-auto space-y-6">
      {/* Repository Banner Header */}
      <div className="p-6 rounded-[18px] bg-[#111827] border border-white/[0.08] space-y-6 shadow-card">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[#7C5CFC]/15 text-[#7C5CFC] border border-[#7C5CFC]/30">
                {repo.language}
              </span>
              <h1 className="text-[28px] font-bold text-[#F9FAFB] tracking-tight">{repo.name}</h1>
            </div>
            <p className="text-[15px] text-[#9CA3AF] max-w-4xl leading-normal font-sans">{repo.description}</p>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <div className="flex items-center gap-2 text-[#F9FAFB] bg-[#09090B] px-3.5 py-2 rounded-[12px] border border-white/[0.08]">
              <Star className="w-4 h-4 text-[#F59E0B]" />
              <span>{repo.stars} stars</span>
            </div>
            <div className="flex items-center gap-2 text-[#F9FAFB] bg-[#09090B] px-3.5 py-2 rounded-[12px] border border-white/[0.08]">
              <GitFork className="w-4 h-4 text-[#7C5CFC]" />
              <span>{repo.forks} forks</span>
            </div>
          </div>
        </div>

        {/* Statistics Metric Bar */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 pt-4 border-t border-white/[0.08] font-mono text-sm">
          <div className="space-y-1">
            <div className="text-[#6B7280] text-[11px] uppercase">Files</div>
            <div className="text-xl font-bold text-[#F9FAFB]">{repo.graph.stats.totalFiles}</div>
          </div>
          <div className="space-y-1">
            <div className="text-[#6B7280] text-[11px] uppercase">Classes</div>
            <div className="text-xl font-bold text-[#F9FAFB]">{repo.graph.stats.totalClasses}</div>
          </div>
          <div className="space-y-1">
            <div className="text-[#6B7280] text-[11px] uppercase">REST APIs</div>
            <div className="text-xl font-bold text-[#F9FAFB]">{repo.graph.stats.totalAPIs}</div>
          </div>
          <div className="space-y-1">
            <div className="text-[#6B7280] text-[11px] uppercase">DB Tables</div>
            <div className="text-xl font-bold text-[#F9FAFB]">{repo.graph.stats.totalTables}</div>
          </div>
          <div className="space-y-1">
            <div className="text-[#6B7280] text-[11px] uppercase">Lines of Code</div>
            <div className="text-xl font-bold text-[#F9FAFB]">{repo.graph.stats.loc}</div>
          </div>
          <div className="space-y-1">
            <div className="text-[#6B7280] text-[11px] uppercase">Health Score</div>
            <div className="text-xl font-bold text-[#10B981]">{repo.graph.stats.healthScore}/100</div>
          </div>
        </div>
      </div>

      {/* Codebase File Explorer & Monaco Editor Split (12-Column Grid) */}
      <div className="grid grid-cols-12 gap-6 h-[540px]">
        {/* Left: File Tree (4 Cols) */}
        <div className="col-span-4 p-5 rounded-[18px] bg-[#111827] border border-white/[0.08] space-y-2 overflow-y-auto font-mono text-sm shadow-card">
          <div className="text-xs text-[#6B7280] font-semibold uppercase tracking-wider mb-2">Indexed Source Files</div>
          {repo.files.map((file) => (
            <button
              key={file.path}
              onClick={() => setActiveFilePath(file.path)}
              className={`w-full text-left p-2.5 rounded-[12px] transition-all flex items-center gap-2.5 truncate ${
                activeFilePath === file.path
                  ? "bg-[#7C5CFC]/15 text-[#7C5CFC] border border-[#7C5CFC]/30 font-semibold"
                  : "text-[#9CA3AF] hover:text-[#F9FAFB] hover:bg-white/[0.04]"
              }`}
            >
              <FileCode className="w-4 h-4 shrink-0" />
              <span className="truncate">{file.path.split("/").pop()}</span>
            </button>
          ))}
        </div>

        {/* Right: Monaco Editor Code Preview (8 Cols) */}
        <div className="col-span-8 rounded-[18px] bg-[#111827] border border-white/[0.08] flex flex-col overflow-hidden shadow-card">
          <div className="p-3.5 border-b border-white/[0.08] bg-[#09090B] text-xs font-mono text-[#9CA3AF] flex items-center justify-between">
            <span className="text-[#F9FAFB] font-semibold text-sm">{activeFile.path}</span>
            <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#111827] border border-white/[0.08] text-[#6B7280] font-mono">
              {activeFile.language}
            </span>
          </div>
          <div className="flex-1">
            <Editor
              height="100%"
              language={activeFile.language}
              theme="vs-dark"
              value={activeFile.content}
              options={{ readOnly: true, minimap: { enabled: false }, fontSize: 14, lineHeight: 24 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
