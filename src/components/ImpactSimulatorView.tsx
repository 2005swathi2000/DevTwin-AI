"use client";

import React, { useState } from "react";
import { Zap, Play, ArrowRight, ShieldCheck, AlertTriangle, Layers, Clock, CheckCircle2, Sparkles, FileCode, Check } from "lucide-react";
import { analyzeSoftwareImpact } from "@/lib/engine/impact-analyzer";
import { SAMPLE_REPOSITORIES } from "@/lib/engine/sample-repos";
import { ImpactResult } from "@/lib/engine/types";

interface ImpactSimulatorViewProps {
  repoId: string;
}

export const ImpactSimulatorView: React.FC<ImpactSimulatorViewProps> = ({ repoId }) => {
  const [selectedRepoId, setSelectedRepoId] = useState(repoId);
  const repo = SAMPLE_REPOSITORIES.find((r) => r.id === selectedRepoId) || SAMPLE_REPOSITORIES[0];
  
  const [selectedFile, setSelectedFile] = useState(repo.files[1]?.path || repo.files[0]?.path);
  const [isSimulating, setIsSimulating] = useState(false);
  const [hasAnalyzed, setHasAnalyzed] = useState(true);
  const [activeSubTab, setActiveSubTab] = useState<"components" | "graph" | "history">("components");

  const [impactResult, setImpactResult] = useState<ImpactResult>(() =>
    analyzeSoftwareImpact(selectedFile, repo.graph)
  );

  const handleRunSimulation = () => {
    setIsSimulating(true);
    setTimeout(() => {
      const res = analyzeSoftwareImpact(selectedFile, repo.graph);
      setImpactResult(res);
      setHasAnalyzed(true);
      setIsSimulating(false);
    }, 450);
  };

  const ti = impactResult.testImpact;

  return (
    <div className="max-w-[1280px] mx-auto px-8 py-10 space-y-10 font-sans text-[#F9FAFB]">
      {/* 1. HERO MOTTO BANNER */}
      <div className="text-center space-y-4 max-w-3xl mx-auto py-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#7C5CFC]/10 border border-[#7C5CFC]/25 text-[#7C5CFC] text-xs font-mono font-medium">
          <Sparkles className="w-3.5 h-3.5" />
          <span>DevTwin AI • Code Impact Prediction</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#F9FAFB] leading-tight">
          Understand the impact of your code <br className="hidden sm:inline" />
          <span className="text-[#7C5CFC]">before you commit it.</span>
        </h1>

        <p className="text-base sm:text-lg text-[#9CA3AF] max-w-2xl mx-auto leading-relaxed">
          DevTwin AI predicts what will break when a developer changes code. Select a file below to run instant AST impact analysis.
        </p>
      </div>

      {/* 2. CALM WORKFLOW ACTION BOX */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#111827] border border-white/[0.08] shadow-2xl space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[#F9FAFB] flex items-center gap-2.5">
            <Zap className="w-5 h-5 text-[#7C5CFC]" />
            What would you like to analyze today?
          </h2>
          <span className="text-xs font-mono text-[#6B7280]">Step-by-step impact workflow</span>
        </div>

        {/* 3-Step Action Bar */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Step 1: Select Repository */}
          <div className="md:col-span-4 space-y-1.5">
            <label className="text-xs font-mono uppercase text-[#6B7280]">1. Select Repository</label>
            <div className="bg-[#09090B] border border-white/[0.1] px-4 py-3 rounded-2xl flex items-center gap-3">
              <Layers className="w-4 h-4 text-[#7C5CFC] shrink-0" />
              <select
                value={selectedRepoId}
                onChange={(e) => {
                  setSelectedRepoId(e.target.value);
                  const newRepo = SAMPLE_REPOSITORIES.find((r) => r.id === e.target.value) || SAMPLE_REPOSITORIES[0];
                  setSelectedFile(newRepo.files[0]?.path || "");
                }}
                className="bg-transparent text-[#F9FAFB] text-sm font-semibold focus:outline-none w-full cursor-pointer truncate"
              >
                {SAMPLE_REPOSITORIES.map((r) => (
                  <option key={r.id} value={r.id} className="bg-[#111827] text-[#F9FAFB]">
                    {r.name} ({r.language})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Step 2: Select File */}
          <div className="md:col-span-5 space-y-1.5">
            <label className="text-xs font-mono uppercase text-[#6B7280]">2. Select Target File</label>
            <div className="bg-[#09090B] border border-white/[0.1] px-4 py-3 rounded-2xl flex items-center gap-3">
              <FileCode className="w-4 h-4 text-[#7C5CFC] shrink-0" />
              <select
                value={selectedFile}
                onChange={(e) => setSelectedFile(e.target.value)}
                className="bg-transparent text-[#F9FAFB] text-sm font-semibold focus:outline-none w-full cursor-pointer truncate"
              >
                {repo.files.map((f) => (
                  <option key={f.path} value={f.path} className="bg-[#111827] text-[#F9FAFB]">
                    {f.path.split("/").pop()}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Step 3: Analyze Button */}
          <div className="md:col-span-3 space-y-1.5 flex flex-col justify-end">
            <label className="text-xs font-mono uppercase text-transparent hidden md:block">Action</label>
            <button
              onClick={handleRunSimulation}
              disabled={isSimulating}
              className="w-full h-[48px] px-6 rounded-2xl bg-[#7C5CFC] hover:bg-[#6b4ce6] text-white font-bold text-sm flex items-center justify-center gap-2.5 transition-all shadow-lg hover:shadow-[#7C5CFC]/25 cursor-pointer shrink-0"
            >
              {isSimulating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <span>Analyze Impact</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {hasAnalyzed && (
        <>
          {/* 3. IMPACT SUMMARY (ONLY 4 CARDS) */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-mono uppercase text-[#6B7280] tracking-wider">Impact Summary</h3>
              <span className="text-xs font-mono text-[#7C5CFC]">{selectedFile.split("/").pop()}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {/* Card 1: Risk */}
              <div className="p-6 rounded-3xl bg-[#111827] border border-white/[0.08] space-y-3 shadow-sm hover:border-[#7C5CFC]/40 transition-all">
                <div className="flex items-center justify-between text-xs font-mono text-[#9CA3AF]">
                  <span>Risk</span>
                  <span className={`px-2.5 py-0.5 rounded-full font-bold text-[11px] ${
                    impactResult.riskLevel === "HIGH" || impactResult.riskLevel === "CRITICAL"
                      ? "bg-[#EF4444]/15 text-[#EF4444] border border-[#EF4444]/30"
                      : "bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30"
                  }`}>
                    {impactResult.riskLevel}
                  </span>
                </div>
                <div className="text-3xl font-extrabold font-mono text-[#F9FAFB]">
                  {impactResult.riskScore}%
                </div>
                <p className="text-xs text-[#9CA3AF]">
                  {impactResult.riskLevel === "HIGH" || impactResult.riskLevel === "CRITICAL" ? "Breaking API & DB logic" : "Safe isolated change"}
                </p>
              </div>

              {/* Card 2: Files Impacted */}
              <div className="p-6 rounded-3xl bg-[#111827] border border-white/[0.08] space-y-3 shadow-sm hover:border-[#7C5CFC]/40 transition-all">
                <div className="text-xs font-mono text-[#9CA3AF]">Files Impacted</div>
                <div className="text-3xl font-extrabold font-mono text-[#F9FAFB]">
                  {impactResult.compilationImpact.affectedFilesCount}
                </div>
                <p className="text-xs text-[#9CA3AF]">Direct and indirect callers</p>
              </div>

              {/* Card 3: Tests Affected */}
              <div className="p-6 rounded-3xl bg-[#111827] border border-white/[0.08] space-y-3 shadow-sm hover:border-[#7C5CFC]/40 transition-all">
                <div className="text-xs font-mono text-[#9CA3AF]">Tests Affected</div>
                <div className="text-3xl font-extrabold font-mono text-[#EF4444]">
                  {ti.totalImpacted}
                </div>
                <p className="text-xs text-[#9CA3AF]">Predicted unit test breakages</p>
              </div>

              {/* Card 4: Estimated Fix Time / Confidence */}
              <div className="p-6 rounded-3xl bg-[#111827] border border-white/[0.08] space-y-3 shadow-sm hover:border-[#7C5CFC]/40 transition-all">
                <div className="text-xs font-mono text-[#9CA3AF]">Estimated Fix Time</div>
                <div className="text-3xl font-extrabold font-mono text-[#7C5CFC]">
                  {impactResult.compilationImpact.affectedFilesCount * 4 + 4} min
                </div>
                <p className="text-xs text-[#9CA3AF]">Confidence score: {ti.confidenceScore}%</p>
              </div>
            </div>
          </div>

          {/* 4. AI RECOMMENDATION ENGINE (INTELLIGENT TEAMMATE STORY) */}
          <div className="p-8 rounded-3xl bg-[#111827] border border-white/[0.08] space-y-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <h3 className="text-lg font-bold text-[#F9FAFB] flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 text-[#7C5CFC]" />
                AI Impact Recommendation
              </h3>
              <span className="text-xs font-mono text-[#10B981] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" /> High Confidence Reasoning
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              {/* Left Story: Affected Components */}
              <div className="md:col-span-7 space-y-4">
                <h4 className="text-sm font-semibold text-[#F9FAFB]">
                  Changing <span className="font-mono text-[#7C5CFC]">{selectedFile.split("/").pop()}</span> will affect:
                </h4>

                <div className="space-y-2.5 font-mono text-sm">
                  {impactResult.compilationImpact.affectedFiles.slice(0, 4).map((file) => (
                    <div key={file} className="p-3.5 rounded-2xl bg-[#09090B] border border-white/[0.08] flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-[#7C5CFC]" />
                      <span className="text-[#F9FAFB] font-medium">{file.split("/").pop()}</span>
                      <span className="text-xs text-[#6B7280] ml-auto">{file.endsWith(".java") ? "Caller API" : "Component"}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Action: Suggested Action Box */}
              <div className="md:col-span-5 p-6 rounded-2xl bg-[#7C5CFC]/10 border border-[#7C5CFC]/25 space-y-4">
                <div className="text-xs font-mono uppercase text-[#7C5CFC] font-semibold">Suggested Action</div>
                <p className="text-sm text-[#F9FAFB] leading-relaxed">
                  Run the payment & authentication test suite before merging. Update method signatures in dependent controllers.
                </p>
                <div className="pt-2 border-t border-[#7C5CFC]/20 text-xs font-mono text-[#9CA3AF] flex items-center justify-between">
                  <span>Target Class: {impactResult.targetSymbol}</span>
                  <span className="text-[#10B981] font-bold">Recommended</span>
                </div>
              </div>
            </div>
          </div>

          {/* 5. SECONDARY EXPANDABLE DETAILS */}
          <div className="p-8 rounded-3xl bg-[#111827] border border-white/[0.08] space-y-6">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-4 text-sm font-mono">
                <button
                  onClick={() => setActiveSubTab("components")}
                  className={`pb-1 border-b-2 transition-all font-semibold ${
                    activeSubTab === "components"
                      ? "border-[#7C5CFC] text-[#F9FAFB]"
                      : "border-transparent text-[#6B7280] hover:text-[#9CA3AF]"
                  }`}
                >
                  All Affected Components ({impactResult.compilationImpact.affectedFilesCount})
                </button>
                <button
                  onClick={() => setActiveSubTab("graph")}
                  className={`pb-1 border-b-2 transition-all font-semibold ${
                    activeSubTab === "graph"
                      ? "border-[#7C5CFC] text-[#F9FAFB]"
                      : "border-transparent text-[#6B7280] hover:text-[#9CA3AF]"
                  }`}
                >
                  Dependency Topology
                </button>
                <button
                  onClick={() => setActiveSubTab("history")}
                  className={`pb-1 border-b-2 transition-all font-semibold ${
                    activeSubTab === "history"
                      ? "border-[#7C5CFC] text-[#F9FAFB]"
                      : "border-transparent text-[#6B7280] hover:text-[#9CA3AF]"
                  }`}
                >
                  Recent Git Log
                </button>
              </div>
            </div>

            {activeSubTab === "components" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
                {impactResult.compilationImpact.affectedFiles.map((f) => (
                  <div key={f} className="p-3.5 rounded-xl bg-[#09090B] border border-white/[0.08] flex items-center justify-between">
                    <span className="text-[#F9FAFB] font-medium">{f}</span>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-white/[0.06] text-[#9CA3AF]">
                      {f.endsWith(".java") ? "AST Symbol" : "Source File"}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {activeSubTab === "graph" && (
              <div className="grid grid-cols-3 gap-4 font-mono text-xs">
                <div className="p-4 rounded-2xl bg-[#09090B] border border-white/[0.08] space-y-2">
                  <div className="text-[#7C5CFC] font-bold uppercase text-[11px]">Caller Entrypoint</div>
                  <div className="font-semibold text-[#F9FAFB] text-sm truncate">PaymentController.java</div>
                  <div className="text-[#6B7280]">POST /api/v1/payments</div>
                </div>
                <div className="p-4 rounded-2xl bg-[#09090B] border border-[#7C5CFC]/40 space-y-2">
                  <div className="text-[#7C5CFC] font-bold uppercase text-[11px]">Target Modification</div>
                  <div className="font-semibold text-[#F9FAFB] text-sm truncate">{impactResult.targetSymbol}</div>
                  <div className="text-[#6B7280]">executePayment()</div>
                </div>
                <div className="p-4 rounded-2xl bg-[#09090B] border border-white/[0.08] space-y-2">
                  <div className="text-[#10B981] font-bold uppercase text-[11px]">Cascading Persistence</div>
                  <div className="font-semibold text-[#F9FAFB] text-sm truncate">PaymentRepository.java</div>
                  <div className="text-[#6B7280]">payments table</div>
                </div>
              </div>
            )}

            {activeSubTab === "history" && (
              <div className="space-y-2 text-xs font-mono">
                <div className="p-3 rounded-xl bg-[#09090B] border border-white/[0.08] flex items-center justify-between">
                  <span className="text-[#F9FAFB] font-medium">refactor: update Stripe SDK token</span>
                  <span className="text-[#6B7280]">2m ago</span>
                </div>
                <div className="p-3 rounded-xl bg-[#09090B] border border-white/[0.08] flex items-center justify-between">
                  <span className="text-[#F9FAFB] font-medium">fix: null check in payment retry</span>
                  <span className="text-[#6B7280]">1h ago</span>
                </div>
                <div className="p-3 rounded-xl bg-[#09090B] border border-white/[0.08] flex items-center justify-between">
                  <span className="text-[#F9FAFB] font-medium">feat: add idempotency key header</span>
                  <span className="text-[#6B7280]">3h ago</span>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

