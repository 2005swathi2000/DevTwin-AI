"use client";

import React, { useState } from "react";
import { Zap, Database, Globe, ShieldAlert, Cpu, RefreshCw, Layers, Clock, AlertTriangle, CheckCircle2 } from "lucide-react";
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
      case "HIGH":
        return "bg-accent-rose/20 text-accent-rose border-accent-rose/40 shadow-glow";
      case "MEDIUM":
        return "bg-accent-amber/20 text-accent-amber border-accent-amber/40";
      default:
        return "bg-accent-emerald/20 text-accent-emerald border-accent-emerald/40";
    }
  };

  const ti = impactResult.testImpact;

  return (
    <div className="p-10 space-y-10 max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="glass-panel p-8 rounded-3xl border border-accent-violet/40 bg-gradient-to-r from-accent-violet/10 via-[#0B1220] to-[#070B14] flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-glow-violet">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="p-3 rounded-2xl bg-accent-violet/20 text-accent-violet border border-accent-violet/40 shadow-glow">
              <Zap className="w-8 h-8 animate-pulse" />
            </span>
            <h2 className="text-[34px] font-bold font-heading text-white tracking-tight">Software Change Impact Simulator</h2>
            <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-accent-violet text-white shadow-glow">
              ⭐ HERO FEATURE
            </span>
          </div>
          <p className="text-[19px] text-text-secondary max-w-3xl leading-relaxed font-sans">
            Simulate source code modifications and predict cascade blast radiuses across compilation targets, REST APIs, database schemas, frontend components, and automated unit test suites.
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4 bg-[#070B14] p-3 rounded-2xl border border-[#20293A]">
          <select
            value={selectedFile}
            onChange={(e) => setSelectedFile(e.target.value)}
            className="bg-[#111827] border border-[#20293A] text-white text-base font-mono rounded-xl px-4 py-3 focus:outline-none focus:border-primary-500 cursor-pointer font-bold"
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
            className="flex items-center gap-2 bg-gradient-to-r from-accent-violet to-primary-600 hover:opacity-90 text-white font-bold text-[17px] px-6 py-3 rounded-xl shadow-glow-violet transition-all cursor-pointer"
          >
            <RefreshCw className={`w-5 h-5 ${isSimulating ? "animate-spin" : ""}`} />
            <span>{isSimulating ? "Simulating..." : "Simulate Impact"}</span>
          </button>
        </div>
      </div>

      {/* Risk Assessment Scorecard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass-panel p-6 rounded-2xl border border-[#20293A] space-y-2">
          <div className="text-xs text-text-muted font-mono uppercase tracking-wider font-bold">Target Symbol</div>
          <div className="text-xl font-bold text-white font-mono truncate">{impactResult.targetSymbol}</div>
          <div className="text-sm text-text-secondary font-mono truncate">{impactResult.targetFile}</div>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-[#20293A] space-y-2">
          <div className="text-xs text-text-muted font-mono uppercase tracking-wider font-bold">Risk Level</div>
          <div className="flex items-center gap-3">
            <span className={`text-sm font-bold font-mono px-3 py-1 rounded-full border ${getRiskBadgeColor(impactResult.riskLevel)}`}>
              {impactResult.riskLevel} RISK
            </span>
            <span className="text-[48px] font-black text-white font-mono leading-none">{impactResult.riskScore}%</span>
          </div>
          <div className="w-full bg-[#0B1220] rounded-full h-2 overflow-hidden mt-1">
            <div
              className={`h-full transition-all duration-700 ${
                impactResult.riskScore > 80 ? "bg-accent-rose" : impactResult.riskScore > 60 ? "bg-accent-amber" : "bg-primary-500"
              }`}
              style={{ width: `${impactResult.riskScore}%` }}
            />
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-[#20293A] space-y-2">
          <div className="text-xs text-text-muted font-mono uppercase tracking-wider font-bold">Files Impacted</div>
          <div className="text-[48px] font-black text-white font-mono leading-none">
            {impactResult.compilationImpact.affectedFilesCount} <span className="text-sm font-normal text-text-muted">files</span>
          </div>
          <div className="text-sm text-accent-emerald font-mono pt-1">Direct & Indirect Callers</div>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-[#20293A] space-y-2">
          <div className="text-xs text-text-muted font-mono uppercase tracking-wider font-bold">Predicted Test Impact</div>
          <div className="text-[48px] font-black text-accent-rose font-mono leading-none">
            {ti.totalImpacted} <span className="text-sm font-normal text-text-muted">tests</span>
          </div>
          <div className="text-sm text-text-secondary font-mono pt-1">Confidence: {ti.confidenceScore}% • Failure: {ti.predictedFailureRate}%</div>
        </div>
      </div>

      {/* AI Synthesis Reasoning */}
      <div className="glass-panel p-8 rounded-3xl border border-primary-500/40 bg-primary-500/10 space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold text-primary-500 font-mono uppercase tracking-wider">
          <Cpu className="w-5 h-5" />
          DevTwin AI Blast Radius Synthesis
        </div>
        <p className="text-[19px] text-text-secondary leading-relaxed font-mono">
          {impactResult.summaryReasoning}
        </p>
      </div>

      {/* 4 Quadrants Blast Radius Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Quadrant 1: Compilation Impact */}
        <div className="glass-panel p-8 rounded-3xl border border-[#20293A] space-y-5">
          <h3 className="text-[28px] font-bold font-heading text-white flex items-center gap-3">
            <Layers className="w-7 h-7 text-primary-500" />
            💥 Compilation Blast Radius ({impactResult.compilationImpact.affectedFiles.length} Files)
          </h3>
          <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
            {impactResult.compilationImpact.affectedFiles.map((file) => (
              <div key={file} className="flex items-center justify-between p-4 rounded-xl bg-[#111827] border border-[#20293A] text-[18px] font-mono text-text-secondary">
                <span className="truncate">{file}</span>
                <span className="text-xs px-3 py-1 rounded-full bg-[#0B1220] border border-[#20293A] text-text-muted font-bold">
                  {file.endsWith(".java") ? "Java AST" : "Schema"}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quadrant 2: REST APIs Breakage */}
        <div className="glass-panel p-8 rounded-3xl border border-[#20293A] space-y-5">
          <h3 className="text-[28px] font-bold font-heading text-white flex items-center gap-3">
            <Globe className="w-7 h-7 text-accent-violet" />
            🌐 Affected REST APIs ({impactResult.apiImpact.affectedEndpoints.length} Endpoints)
          </h3>
          <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
            {impactResult.apiImpact.affectedEndpoints.map((ep, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 rounded-xl bg-[#111827] border border-[#20293A] text-[18px] font-mono">
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded text-xs font-bold ${ep.method === 'POST' ? 'bg-accent-violet/20 text-accent-violet' : 'bg-accent-emerald/20 text-accent-emerald'}`}>
                    {ep.method}
                  </span>
                  <span className="text-white font-bold">{ep.path}</span>
                </div>
                <span className="text-xs text-text-muted">{ep.handlerFile}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quadrant 3: Database & Cache Impact */}
        <div className="glass-panel p-8 rounded-3xl border border-[#20293A] space-y-5">
          <h3 className="text-[28px] font-bold font-heading text-white flex items-center gap-3">
            <Database className="w-7 h-7 text-accent-emerald" />
            🗄️ Database & Cache Schema Impact
          </h3>
          <div className="space-y-4 font-mono text-[18px]">
            <div className="text-text-muted text-sm uppercase font-bold">Affected Tables:</div>
            <div className="flex flex-wrap gap-3">
              {impactResult.databaseImpact.affectedTables.map((tbl) => (
                <span key={tbl} className="px-4 py-2 rounded-xl bg-accent-emerald/10 border border-accent-emerald/30 text-accent-emerald font-bold">
                  {tbl}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Quadrant 4: ENRICHED PREDICTED TEST IMPACT CARD ⭐ */}
        <div className="glass-panel p-8 rounded-3xl border border-[#20293A] space-y-6">
          <div className="flex items-center justify-between border-b border-[#20293A] pb-4">
            <h3 className="text-[28px] font-bold font-heading text-white flex items-center gap-3">
              <ShieldAlert className="w-7 h-7 text-accent-rose" />
              🧪 Predicted Test Impact
            </h3>
            <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-accent-rose/20 text-accent-rose border border-accent-rose/40">
              AI Prediction: {ti.confidenceScore}% Confidence
            </span>
          </div>

          {/* Test Risk Metrics Grid */}
          <div className="grid grid-cols-4 gap-3 font-mono text-center">
            <div className="p-3 rounded-xl bg-[#111827] border border-[#20293A]">
              <div className="text-[11px] text-text-muted uppercase">Total Impacted</div>
              <div className="text-xl font-bold text-white">{ti.totalImpacted}</div>
            </div>
            <div className="p-3 rounded-xl bg-accent-rose/10 border border-accent-rose/30">
              <div className="text-[11px] text-accent-rose uppercase">High Risk</div>
              <div className="text-xl font-bold text-accent-rose">{ti.highRiskCount}</div>
            </div>
            <div className="p-3 rounded-xl bg-accent-amber/10 border border-accent-amber/30">
              <div className="text-[11px] text-accent-amber uppercase">Medium Risk</div>
              <div className="text-xl font-bold text-accent-amber">{ti.mediumRiskCount}</div>
            </div>
            <div className="p-3 rounded-xl bg-accent-emerald/10 border border-accent-emerald/30">
              <div className="text-[11px] text-accent-emerald uppercase">Low Risk</div>
              <div className="text-xl font-bold text-accent-emerald">{ti.lowRiskCount}</div>
            </div>
          </div>

          {/* Detailed Test Suite Breakdown */}
          <div className="space-y-4 max-h-72 overflow-y-auto pr-1 font-sans">
            {ti.failingTestDetails.map((test, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-[#111827] border border-[#20293A] space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 font-mono font-bold text-base text-white">
                    <span className={test.risk === 'HIGH' ? 'text-accent-rose' : 'text-accent-amber'}>
                      {test.risk === 'HIGH' ? '❌' : '⚠️'}
                    </span>
                    <span>{test.name}</span>
                  </div>
                  <span className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded-full border ${getRiskBadgeColor(test.risk)}`}>
                    {test.type} • {test.risk} RISK
                  </span>
                </div>

                <div className="text-sm text-text-secondary leading-relaxed font-sans pl-6">
                  <strong className="text-text-muted">Reason: </strong> {test.reason}
                </div>

                <div className="flex items-center justify-between text-xs font-mono text-text-muted pl-6 pt-1">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-primary-500" /> Estimated Fix: <strong className="text-white">{test.estimatedFix}</strong>
                  </span>
                  <span className="text-accent-rose font-bold">Predicted Failure: {ti.predictedFailureRate}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
