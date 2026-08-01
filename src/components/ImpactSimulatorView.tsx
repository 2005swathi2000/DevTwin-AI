"use client";

import React, { useState } from "react";
import { Zap, AlertTriangle, CheckCircle2, Database, Globe, Layout, ShieldAlert, Cpu, RefreshCw, Layers, ArrowRight } from "lucide-react";
import { analyzeSoftwareImpact } from "@/lib/engine/impact-analyzer";
import { SAMPLE_REPOSITORIES } from "@/lib/engine/sample-repos";
import { ImpactResult } from "@/lib/engine/types";

interface ImpactSimulatorViewProps {
  repoId: string;
}

export const ImpactSimulatorView: React.FC<ImpactSimulatorViewProps> = ({ repoId }) => {
  const repo = SAMPLE_REPOSITORIES.find((r) => r.id === repoId) || SAMPLE_REPOSITORIES[0];
  const [selectedFile, setSelectedFile] = useState(repo.files[1]?.path || "PaymentService.java");
  const [isSimulating, setIsSimulating] = useState(false);
  const [impactResult, setImpactResult] = useState<ImpactResult>(() =>
    analyzeSoftwareImpact(selectedFile, repo.graph)
  );

  const handleRunSimulation = () => {
    setIsSimulating(true);
    setTimeout(() => {
      const res = analyzeSoftwareImpact(selectedFile, repo.graph);
      setImpactResult(res);
      setIsSimulating(false);
    }, 500);
  };

  const getRiskBadgeColor = (level: string) => {
    switch (level) {
      case "CRITICAL":
        return "bg-accent-rose/20 text-accent-rose border-accent-rose/40 shadow-glow";
      case "HIGH":
        return "bg-accent-amber/20 text-accent-amber border-accent-amber/40";
      case "MEDIUM":
        return "bg-primary-500/20 text-primary-500 border-primary-500/40";
      default:
        return "bg-accent-emerald/20 text-accent-emerald border-accent-emerald/40";
    }
  };

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="glass-panel p-8 rounded-3xl border border-accent-violet/40 bg-gradient-to-r from-accent-violet/10 via-[#0B1220] to-[#030712] flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-glow-violet">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="p-2.5 rounded-xl bg-accent-violet/20 text-accent-violet border border-accent-violet/40 shadow-glow">
              <Zap className="w-6 h-6 animate-pulse" />
            </span>
            <h2 className="text-2xl font-black text-white tracking-tight">Software Change Impact Simulator</h2>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-accent-violet text-white shadow-glow">
              ⭐ HERO FEATURE
            </span>
          </div>
          <p className="text-xs text-text-secondary max-w-2xl leading-relaxed">
            Simulate source code modifications and predict cascade blast radiuses across compilation targets, REST APIs, database schemas, frontend components, and automated unit test suites.
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3 bg-[#030712] p-2 rounded-2xl border border-white/[0.08]">
          <select
            value={selectedFile}
            onChange={(e) => setSelectedFile(e.target.value)}
            className="bg-[#111827] border border-white/[0.08] text-white text-xs font-mono rounded-xl px-4 py-2.5 focus:outline-none focus:border-primary-500 cursor-pointer"
          >
            {repo.files.map((f) => (
              <option key={f.path} value={f.path} className="bg-[#111827] text-white">
                {f.path.split("/").pop()}
              </option>
            ))}
          </select>

          <button
            onClick={handleRunSimulation}
            disabled={isSimulating}
            className="flex items-center gap-2 bg-gradient-to-r from-accent-violet to-primary-600 hover:from-accent-violet/90 hover:to-primary-500 text-white font-semibold text-xs px-5 py-2.5 rounded-xl shadow-glow-violet transition-all cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${isSimulating ? "animate-spin" : ""}`} />
            <span>{isSimulating ? "Simulating..." : "Simulate Impact"}</span>
          </button>
        </div>
      </div>

      {/* Risk Assessment Scorecard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <div className="glass-panel p-6 rounded-2xl border border-white/[0.08] space-y-2">
          <div className="text-xs text-text-muted font-mono uppercase tracking-wider">Target Symbol</div>
          <div className="text-base font-bold text-white font-mono truncate">{impactResult.targetSymbol}</div>
          <div className="text-[10px] text-text-secondary font-mono truncate">{impactResult.targetFile}</div>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-white/[0.08] space-y-2">
          <div className="text-xs text-text-muted font-mono uppercase tracking-wider">Risk Level</div>
          <div className="flex items-center gap-3">
            <span className={`text-xs font-bold font-mono px-3 py-1 rounded-full border ${getRiskBadgeColor(impactResult.riskLevel)}`}>
              {impactResult.riskLevel} RISK
            </span>
            <span className="text-xl font-bold text-white font-mono">{impactResult.riskScore}%</span>
          </div>
          <div className="w-full bg-[#0B1220] rounded-full h-1.5 overflow-hidden">
            <div
              className={`h-full transition-all duration-700 ${
                impactResult.riskScore > 80 ? "bg-accent-rose" : impactResult.riskScore > 60 ? "bg-accent-amber" : "bg-primary-500"
              }`}
              style={{ width: `${impactResult.riskScore}%` }}
            />
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-white/[0.08] space-y-2">
          <div className="text-xs text-text-muted font-mono uppercase tracking-wider">Files Impacted</div>
          <div className="text-3xl font-black text-white font-mono">
            {impactResult.compilationImpact.affectedFilesCount} <span className="text-xs font-normal text-text-muted">files</span>
          </div>
          <div className="text-[11px] text-accent-emerald font-mono">Direct & Indirect Callers</div>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-white/[0.08] space-y-2">
          <div className="text-xs text-text-muted font-mono uppercase tracking-wider">Failed Test Suites</div>
          <div className="text-3xl font-black text-accent-rose font-mono">
            {impactResult.testImpact.failingTestSuites.length} <span className="text-xs font-normal text-text-muted">suites</span>
          </div>
          <div className="text-[11px] text-text-secondary font-mono">Est. Fix Time: {impactResult.testImpact.estimatedTestFixTime}</div>
        </div>
      </div>

      {/* AI Synthesis Reasoning */}
      <div className="glass-panel p-6 rounded-2xl border border-primary-500/40 bg-primary-500/10 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold text-primary-500 font-mono uppercase tracking-wider">
          <Cpu className="w-4 h-4" />
          DevTwin AI Blast Radius Synthesis
        </div>
        <p className="text-xs text-text-secondary leading-relaxed font-mono">
          {impactResult.summaryReasoning}
        </p>
      </div>

      {/* 4 Quadrants Blast Radius Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Quadrant 1: Compilation Impact */}
        <div className="glass-panel p-6 rounded-2xl border border-white/[0.08] space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2 font-mono">
            <Layers className="w-4 h-4 text-primary-500" />
            💥 Compilation Blast Radius ({impactResult.compilationImpact.affectedFiles.length} Files)
          </h3>
          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {impactResult.compilationImpact.affectedFiles.map((file) => (
              <div key={file} className="flex items-center justify-between p-3 rounded-xl bg-[#111827] border border-white/[0.08] text-xs font-mono text-text-secondary">
                <span className="truncate">{file}</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-[#0B1220] border border-white/[0.08] text-text-muted font-bold">
                  {file.endsWith(".java") ? "Java AST" : "Schema"}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quadrant 2: REST APIs Breakage */}
        <div className="glass-panel p-6 rounded-2xl border border-white/[0.08] space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2 font-mono">
            <Globe className="w-4 h-4 text-accent-violet" />
            🌐 Affected REST APIs ({impactResult.apiImpact.affectedEndpoints.length} Endpoints)
          </h3>
          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {impactResult.apiImpact.affectedEndpoints.map((ep, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-[#111827] border border-white/[0.08] text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${ep.method === 'POST' ? 'bg-accent-violet/20 text-accent-violet' : 'bg-accent-emerald/20 text-accent-emerald'}`}>
                    {ep.method}
                  </span>
                  <span className="text-white font-bold">{ep.path}</span>
                </div>
                <span className="text-[10px] text-text-muted">{ep.handlerFile}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quadrant 3: Database & Cache Impact */}
        <div className="glass-panel p-6 rounded-2xl border border-white/[0.08] space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2 font-mono">
            <Database className="w-4 h-4 text-accent-emerald" />
            🗄️ Database & Cache Schema Impact
          </h3>
          <div className="space-y-3 text-xs font-mono">
            <div className="text-text-muted text-[11px]">Affected Tables:</div>
            <div className="flex flex-wrap gap-2">
              {impactResult.databaseImpact.affectedTables.map((tbl) => (
                <span key={tbl} className="px-3 py-1 rounded-xl bg-accent-emerald/10 border border-accent-emerald/30 text-accent-emerald font-bold">
                  {tbl}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Quadrant 4: Test Failures */}
        <div className="glass-panel p-6 rounded-2xl border border-white/[0.08] space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2 font-mono">
            <ShieldAlert className="w-4 h-4 text-accent-rose" />
            🧪 Failing Unit & Integration Test Suites
          </h3>
          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {impactResult.testImpact.failingTestSuites.map((suite) => (
              <div key={suite} className="flex items-center justify-between p-3 rounded-xl bg-accent-rose/5 border border-accent-rose/20 text-xs font-mono text-accent-rose">
                <span>{suite}</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-accent-rose/20 font-bold">
                  FAILED
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
