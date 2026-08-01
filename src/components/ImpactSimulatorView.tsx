"use client";

import React, { useState } from "react";
import { Zap, AlertTriangle, CheckCircle2, Database, Globe, Layout, ShieldAlert, Cpu, RefreshCw, Layers } from "lucide-react";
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
    }, 600);
  };

  const getRiskBadgeColor = (level: string) => {
    switch (level) {
      case "CRITICAL":
        return "bg-accent-rose/20 text-accent-rose border-accent-rose/40";
      case "HIGH":
        return "bg-accent-amber/20 text-accent-amber border-accent-amber/40";
      case "MEDIUM":
        return "bg-primary-500/20 text-primary-500 border-primary-500/40";
      default:
        return "bg-accent-emerald/20 text-accent-emerald border-accent-emerald/40";
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header Title Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-accent-violet/30 bg-gradient-to-r from-accent-violet/10 via-surface to-background flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-lg bg-accent-violet/20 text-accent-violet border border-accent-violet/40">
              <Zap className="w-5 h-5 animate-pulse" />
            </span>
            <h2 className="text-xl font-bold text-white tracking-tight">Software Change Impact Simulator</h2>
            <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-accent-violet text-white">
              ⭐ HERO FEATURE
            </span>
          </div>
          <p className="text-xs text-gray-400 max-w-2xl">
            Simulate source code modifications and predict cascade blast radius across compilation targets, REST APIs, database schemas, frontend components, and automated unit test suites.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          <select
            value={selectedFile}
            onChange={(e) => setSelectedFile(e.target.value)}
            className="bg-card border border-surface-border text-white text-xs font-mono rounded-lg px-3 py-2 focus:outline-none focus:border-primary-500"
          >
            {repo.files.map((f) => (
              <option key={f.path} value={f.path}>
                {f.path.split("/").pop()}
              </option>
            ))}
          </select>

          <button
            onClick={handleRunSimulation}
            disabled={isSimulating}
            className="flex items-center gap-2 bg-gradient-to-r from-accent-violet to-primary-600 hover:from-accent-violet/90 hover:to-primary-500 text-white font-medium text-xs px-4 py-2 rounded-lg shadow-glow-violet transition-all"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSimulating ? "animate-spin" : ""}`} />
            <span>{isSimulating ? "Simulating Blast Radius..." : "Simulate Impact"}</span>
          </button>
        </div>
      </div>

      {/* Main Risk Gauge Scorecard */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-panel p-5 rounded-xl border border-surface-border space-y-2">
          <div className="text-xs text-gray-400 font-mono">Target Symbol</div>
          <div className="text-sm font-bold text-white font-mono truncate">{impactResult.targetSymbol}</div>
          <div className="text-[10px] text-gray-500 font-mono truncate">{impactResult.targetFile}</div>
        </div>

        <div className="glass-panel p-5 rounded-xl border border-surface-border space-y-2">
          <div className="text-xs text-gray-400 font-mono">Risk Level</div>
          <div className="flex items-center gap-2">
            <span className={`text-xs font-bold font-mono px-2.5 py-1 rounded-full border ${getRiskBadgeColor(impactResult.riskLevel)}`}>
              {impactResult.riskLevel} RISK
            </span>
            <span className="text-sm font-bold text-white">{impactResult.riskScore}%</span>
          </div>
          <div className="w-full bg-surface-border rounded-full h-1.5 overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                impactResult.riskScore > 80 ? "bg-accent-rose" : impactResult.riskScore > 60 ? "bg-accent-amber" : "bg-primary-500"
              }`}
              style={{ width: `${impactResult.riskScore}%` }}
            />
          </div>
        </div>

        <div className="glass-panel p-5 rounded-xl border border-surface-border space-y-2">
          <div className="text-xs text-gray-400 font-mono">Files Impacted</div>
          <div className="text-2xl font-bold text-white font-mono">
            {impactResult.compilationImpact.affectedFilesCount} <span className="text-xs font-normal text-gray-400">files</span>
          </div>
          <div className="text-[10px] text-accent-emerald font-mono">Direct & Indirect Callers</div>
        </div>

        <div className="glass-panel p-5 rounded-xl border border-surface-border space-y-2">
          <div className="text-xs text-gray-400 font-mono">Failed Test Suites</div>
          <div className="text-2xl font-bold text-accent-rose font-mono">
            {impactResult.testImpact.failingTestSuites.length} <span className="text-xs font-normal text-gray-400">suites</span>
          </div>
          <div className="text-[10px] text-gray-400 font-mono">Est. Fix Time: {impactResult.testImpact.estimatedTestFixTime}</div>
        </div>
      </div>

      {/* AI Synthesis Reasoning Box */}
      <div className="glass-panel p-5 rounded-xl border border-primary-500/30 bg-primary-500/5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold text-primary-500 font-mono">
          <Cpu className="w-4 h-4" />
          DevTwin AI Simulation Reasoning
        </div>
        <p className="text-xs text-gray-300 leading-relaxed font-mono">
          {impactResult.summaryReasoning}
        </p>
      </div>

      {/* 4 Quadrant Blast Radius Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Quadrant 1: Compilation Impact */}
        <div className="glass-panel p-5 rounded-xl border border-surface-border space-y-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-primary-500" />
            💥 Compilation Blast Radius ({impactResult.compilationImpact.affectedFiles.length} Files)
          </h3>
          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {impactResult.compilationImpact.affectedFiles.map((file) => (
              <div key={file} className="flex items-center justify-between p-2 rounded-lg bg-card border border-surface-border text-xs font-mono text-gray-300">
                <span className="truncate">{file}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-surface border border-surface-border text-gray-400">
                  {file.endsWith(".java") ? "Java AST" : "Schema"}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quadrant 2: REST API Breakage */}
        <div className="glass-panel p-5 rounded-xl border border-surface-border space-y-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Globe className="w-4 h-4 text-accent-violet" />
            🌐 Affected REST APIs ({impactResult.apiImpact.affectedEndpoints.length} Endpoints)
          </h3>
          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {impactResult.apiImpact.affectedEndpoints.map((ep, idx) => (
              <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-card border border-surface-border text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${ep.method === 'POST' ? 'bg-accent-violet/20 text-accent-violet' : 'bg-accent-emerald/20 text-accent-emerald'}`}>
                    {ep.method}
                  </span>
                  <span className="text-white">{ep.path}</span>
                </div>
                <span className="text-[10px] text-gray-400">{ep.handlerFile}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quadrant 3: Database & Cache Impact */}
        <div className="glass-panel p-5 rounded-xl border border-surface-border space-y-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Database className="w-4 h-4 text-accent-emerald" />
            🗄️ Database & Cache Schema Impact
          </h3>
          <div className="space-y-2 text-xs font-mono">
            <div className="text-gray-400 text-[11px]">Affected Tables & Collections:</div>
            <div className="flex flex-wrap gap-2">
              {impactResult.databaseImpact.affectedTables.map((tbl) => (
                <span key={tbl} className="px-2.5 py-1 rounded-lg bg-accent-emerald/10 border border-accent-emerald/30 text-accent-emerald font-bold">
                  {tbl}
                </span>
              ))}
            </div>
            <div className="text-gray-400 text-[11px] pt-2">Impacted Queries:</div>
            <div className="p-2 rounded-lg bg-card border border-surface-border text-gray-300 text-[11px] space-y-1">
              {impactResult.databaseImpact.affectedQueries.map((q, idx) => (
                <div key={idx} className="truncate text-gray-400">{q}</div>
              ))}
            </div>
          </div>
        </div>

        {/* Quadrant 4: Unit Test Suite Failures */}
        <div className="glass-panel p-5 rounded-xl border border-surface-border space-y-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-accent-rose" />
            🧪 Failing Unit & Integration Test Suites
          </h3>
          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {impactResult.testImpact.failingTestSuites.map((suite) => (
              <div key={suite} className="flex items-center justify-between p-2 rounded-lg bg-accent-rose/5 border border-accent-rose/20 text-xs font-mono text-accent-rose">
                <span>{suite}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-accent-rose/20 text-accent-rose font-bold">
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
