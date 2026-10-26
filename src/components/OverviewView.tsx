"use client";

import React, { useState } from "react";
import {
  Sparkles,
  ShieldAlert,
  FileText,
  FlaskConical,
  TrendingUp,
  Clock,
  Zap,
  ChevronRight,
  CheckCircle2,
  XCircle,
  GitPullRequest,
  Code2,
  Database,
  Server,
  Box,
  Layers,
  FileCode,
  ShieldCheck,
  ArrowRight
} from "lucide-react";
import { SAMPLE_REPOSITORIES } from "@/lib/engine/sample-repos";
import { analyzeSoftwareImpact } from "@/lib/engine/impact-analyzer";
import { ModuleTab } from "@/components/Sidebar";

interface OverviewViewProps {
  repoId: string;
  onNavigateTab?: (tab: ModuleTab) => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({ repoId, onNavigateTab }) => {
  const [selectedRepoId, setSelectedRepoId] = useState(repoId || SAMPLE_REPOSITORIES[0].id);
  const repo = SAMPLE_REPOSITORIES.find((r) => r.id === selectedRepoId) || SAMPLE_REPOSITORIES[0];
  
  const [selectedFile, setSelectedFile] = useState(repo.files[1]?.path || repo.files[0]?.path || "PaymentService.java");
  const [selectedBranch, setSelectedBranch] = useState("main");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [greeting, setGreeting] = useState<string>("Good morning");

  React.useEffect(() => {
    const updateGreeting = () => {
      const hour = new Date().getHours();
      if (hour >= 5 && hour < 12) {
        setGreeting("Good morning");
      } else if (hour >= 12 && hour < 17) {
        setGreeting("Good afternoon");
      } else {
        setGreeting("Good evening");
      }
    };
    updateGreeting();
    const interval = setInterval(updateGreeting, 60000);
    return () => clearInterval(interval);
  }, []);

  // Compute REAL AST impact graph analysis dynamically from repository & target file
  const impactResult = analyzeSoftwareImpact(selectedFile, repo.graph);
  
  const directCallersCount = Math.max(1, Math.floor(impactResult.compilationImpact.affectedFilesCount * 0.4));
  const indirectCallersCount = Math.max(0, impactResult.compilationImpact.affectedFilesCount - directCallersCount);
  
  const totalTests = impactResult.testImpact.totalImpacted;
  const failingTests = impactResult.testImpact.highRiskCount;
  const flakyTests = impactResult.testImpact.mediumRiskCount;

  const fileName = selectedFile.split("/").pop() || selectedFile;

  const handleRunAnalysis = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      onNavigateTab?.("simulator");
    }, 450);
  };

  return (
    <div className="p-6 md:p-8 max-w-[1600px] mx-auto space-y-6 font-sans text-white">
      {/* 1. GREETING HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight flex items-center gap-2 text-white">
            {greeting}, Swathi! 👋
          </h1>
          <p className="text-sm text-[#9CA3AF] mt-1">
            Let&apos;s analyze your codebase and predict what&apos;s next.
          </p>
        </div>

        {/* Active Twin Badge */}
        <div className="flex items-center gap-3 bg-[#0d1020] border border-white/[0.08] px-4 py-2.5 rounded-2xl shrink-0 self-start sm:self-auto shadow-sm">
          <div className="space-y-0.5 text-right">
            <div className="text-xs font-semibold text-white flex items-center gap-1.5 justify-end">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              Active Twin
            </div>
            <div className="text-[11px] text-[#9CA3AF]">Last synced <span className="font-semibold text-white">2 min ago</span></div>
          </div>
          <div className="w-9 h-9 rounded-xl bg-[#6366F1]/20 border border-[#6366F1]/40 flex items-center justify-center text-[#818CF8]">
            <Layers className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* 2. TOP ANALYSIS INPUT CARD */}
      <div className="p-6 rounded-3xl bg-[#0d1020] border border-white/[0.08] space-y-4 shadow-xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
          {/* Repository */}
          <div className="lg:col-span-4 space-y-1.5">
            <label className="text-xs font-semibold text-[#9CA3AF]">Repository</label>
            <div className="bg-[#070913] border border-white/[0.1] px-4 py-2.5 rounded-xl flex items-center gap-2">
              <select
                value={selectedRepoId}
                onChange={(e) => {
                  setSelectedRepoId(e.target.value);
                  const r = SAMPLE_REPOSITORIES.find((repo) => repo.id === e.target.value) || SAMPLE_REPOSITORIES[0];
                  if (r.files.length > 0) setSelectedFile(r.files[0].path);
                }}
                className="bg-transparent text-white text-xs font-semibold focus:outline-none w-full cursor-pointer truncate"
              >
                {SAMPLE_REPOSITORIES.map((r) => (
                  <option key={r.id} value={r.id} className="bg-[#0d1020] text-white">
                    {r.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Target File */}
          <div className="lg:col-span-4 space-y-1.5">
            <label className="text-xs font-semibold text-[#9CA3AF]">Target File</label>
            <div className="bg-[#070913] border border-white/[0.1] px-4 py-2.5 rounded-xl flex items-center gap-2">
              <FileCode className="w-3.5 h-3.5 text-[#818CF8] shrink-0" />
              <select
                value={selectedFile}
                onChange={(e) => setSelectedFile(e.target.value)}
                className="bg-transparent text-white text-xs font-semibold focus:outline-none w-full cursor-pointer truncate"
              >
                {repo.files.map((f) => (
                  <option key={f.path} value={f.path} className="bg-[#0d1020] text-white">
                    {f.path.split("/").pop()}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Base Branch */}
          <div className="lg:col-span-2 space-y-1.5">
            <label className="text-xs font-semibold text-[#9CA3AF]">Base Branch (Optional)</label>
            <div className="bg-[#070913] border border-white/[0.1] px-4 py-2.5 rounded-xl flex items-center gap-2">
              <select
                value={selectedBranch}
                onChange={(e) => setSelectedBranch(e.target.value)}
                className="bg-transparent text-white text-xs font-semibold focus:outline-none w-full cursor-pointer"
              >
                <option value="main" className="bg-[#0d1020] text-white">main</option>
                <option value="develop" className="bg-[#0d1020] text-white">develop</option>
              </select>
            </div>
          </div>

          {/* Analyze Impact Button */}
          <div className="lg:col-span-2">
            <button
              onClick={handleRunAnalysis}
              disabled={isAnalyzing}
              className="w-full h-[42px] px-4 rounded-xl bg-[#6366F1] hover:bg-[#4F46E5] text-white text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-md shadow-[#6366F1]/20 cursor-pointer shrink-0"
            >
              {isAnalyzing ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Analyze Impact</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-[#9CA3AF] pt-1">
          <ShieldCheck className="w-4 h-4 text-[#818CF8]" />
          <span>AI will analyze code changes and predict potential impacts</span>
        </div>
      </div>

      {/* 3. METRIC CARDS ROW (REAL AST COUNTS) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1: Risk Level */}
        <div
          onClick={() => onNavigateTab?.("simulator")}
          className="p-5 rounded-3xl bg-[#0d1020] border border-white/[0.08] flex items-center gap-4 shadow-md hover:border-[#6366F1]/40 transition-all cursor-pointer"
        >
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
            impactResult.riskLevel === "CRITICAL" || impactResult.riskLevel === "HIGH"
              ? "bg-[#EF4444]/15 border border-[#EF4444]/30 text-[#EF4444]"
              : "bg-[#10B981]/15 border border-[#10B981]/30 text-[#10B981]"
          }`}>
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div className="space-y-0.5">
            <div className="text-xs font-medium text-[#9CA3AF]">Risk Level</div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-extrabold text-white capitalize">
                {impactResult.riskLevel.toLowerCase()}
              </span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                impactResult.riskLevel === "CRITICAL" || impactResult.riskLevel === "HIGH"
                  ? "bg-[#EF4444]/20 text-[#EF4444] border border-[#EF4444]/30"
                  : "bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/30"
              }`}>
                {impactResult.riskScore}%
              </span>
            </div>
            <div className="text-[11px] text-[#9CA3AF]">
              {impactResult.riskLevel === "CRITICAL" || impactResult.riskLevel === "HIGH"
                ? "High chance of impact"
                : "Low chance of impact"}
            </div>
          </div>
        </div>

        {/* Card 2: Files Impacted */}
        <div
          onClick={() => onNavigateTab?.("graph")}
          className="p-5 rounded-3xl bg-[#0d1020] border border-white/[0.08] flex items-center gap-4 shadow-md hover:border-[#6366F1]/40 transition-all cursor-pointer"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#6366F1]/15 border border-[#6366F1]/30 flex items-center justify-center text-[#818CF8] shrink-0">
            <FileText className="w-6 h-6" />
          </div>
          <div className="space-y-0.5">
            <div className="text-xs font-medium text-[#9CA3AF]">Files Impacted</div>
            <div className="text-2xl font-extrabold text-white">
              {impactResult.compilationImpact.affectedFilesCount}
            </div>
            <div className="text-[11px] text-[#9CA3AF]">
              {directCallersCount} direct • {indirectCallersCount} indirect
            </div>
          </div>
        </div>

        {/* Card 3: Tests Affected */}
        <div
          onClick={() => onNavigateTab?.("testgen")}
          className="p-5 rounded-3xl bg-[#0d1020] border border-white/[0.08] flex items-center gap-4 shadow-md hover:border-[#6366F1]/40 transition-all cursor-pointer"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#F59E0B]/15 border border-[#F59E0B]/30 flex items-center justify-center text-[#F59E0B] shrink-0">
            <FlaskConical className="w-6 h-6" />
          </div>
          <div className="space-y-0.5">
            <div className="text-xs font-medium text-[#9CA3AF]">Tests Affected</div>
            <div className="text-2xl font-extrabold text-white">{totalTests}</div>
            <div className="text-[11px] text-[#9CA3AF]">
              {failingTests} failing • {flakyTests} flaky
            </div>
          </div>
        </div>

        {/* Card 4: Build Confidence */}
        <div
          onClick={() => onNavigateTab?.("scorecard")}
          className="p-5 rounded-3xl bg-[#0d1020] border border-white/[0.08] flex items-center gap-4 shadow-md hover:border-[#6366F1]/40 transition-all cursor-pointer"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#10B981]/15 border border-[#10B981]/30 flex items-center justify-center text-[#10B981] shrink-0">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div className="space-y-0.5">
            <div className="text-xs font-medium text-[#9CA3AF]">Build Confidence</div>
            <div className="text-2xl font-extrabold text-white">{impactResult.testImpact.confidenceScore}%</div>
            <div className="text-[11px] text-[#9CA3AF]">
              {impactResult.testImpact.confidenceScore < 95 ? "Likely to fail" : "Passing"}
            </div>
          </div>
        </div>
      </div>

      {/* 4. THREE-COLUMN SECTION (AI IMPACT SUMMARY | RECENT ACTIVITY | QUICK ACTIONS) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (6 Cols): AI Impact Summary */}
        <div className="lg:col-span-6 p-6 rounded-3xl bg-[#0d1020] border border-white/[0.08] flex flex-col justify-between space-y-6 shadow-xl">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#818CF8]" />
                AI Impact Summary
              </h3>
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#6366F1]/15 text-[#818CF8] border border-[#6366F1]/30">
                Generated by AI
              </span>
            </div>

            <p className="text-xs text-[#9CA3AF] leading-relaxed">
              Changing <span className="font-semibold text-white">{fileName}</span> will likely impact the payment flow and related services.
            </p>

            {/* Top Affected Components + Circular Network Graphic */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center pt-2">
              {/* Left Affected List */}
              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-[#9CA3AF]">Top Affected Components</div>

                {impactResult.compilationImpact.affectedFiles.slice(0, 3).map((file, idx) => {
                  const compName = file.split("/").pop() || file;
                  const isHigh = idx < 2;
                  return (
                    <div key={file} className="p-2.5 rounded-xl bg-[#070913] border border-white/[0.08] flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        {compName.includes("Controller") ? (
                          <Code2 className="w-3.5 h-3.5 text-[#818CF8]" />
                        ) : compName.includes("Repository") ? (
                          <Database className="w-3.5 h-3.5 text-[#818CF8]" />
                        ) : (
                          <Server className="w-3.5 h-3.5 text-[#818CF8]" />
                        )}
                        <span className="font-medium text-white truncate max-w-[130px]">{compName.replace(/\.[^/.]+$/, "")}</span>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        isHigh
                          ? "bg-[#EF4444]/20 text-[#EF4444]"
                          : "bg-[#F59E0B]/20 text-[#F59E0B]"
                      }`}>
                        {isHigh ? "High Impact" : "Medium Impact"}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Right Orbit Diagram */}
              <div className="flex items-center justify-center p-4">
                <div className="relative w-36 h-36 flex items-center justify-center cursor-pointer" onClick={() => onNavigateTab?.("graph")}>
                  {/* Orbit Ring */}
                  <div className="absolute inset-0 rounded-full border border-dashed border-[#6366F1]/40 animate-orbit" />

                  {/* Central Core Node */}
                  <div className="w-12 h-12 rounded-2xl bg-[#6366F1] flex items-center justify-center text-white font-mono font-bold shadow-xl shadow-[#6366F1]/50 z-20 text-xs">
                    &lt;/&gt;
                  </div>

                  {/* Orbiting Satellite Container */}
                  <div className="absolute inset-0 animate-orbit">
                    <div className="absolute top-1 left-12 w-6 h-6 rounded-lg bg-[#0d1020] border border-[#6366F1]/60 flex items-center justify-center text-[#818CF8] shadow-md">
                      <div className="animate-counter-orbit">
                        <Database className="w-3 h-3" />
                      </div>
                    </div>

                    <div className="absolute top-10 right-0 w-6 h-6 rounded-lg bg-[#0d1020] border border-[#6366F1]/60 flex items-center justify-center text-[#818CF8] shadow-md">
                      <div className="animate-counter-orbit">
                        <Box className="w-3 h-3" />
                      </div>
                    </div>

                    <div className="absolute bottom-10 right-0 w-6 h-6 rounded-lg bg-[#0d1020] border border-[#6366F1]/60 flex items-center justify-center text-[#818CF8] shadow-md">
                      <div className="animate-counter-orbit">
                        <Server className="w-3 h-3" />
                      </div>
                    </div>

                    <div className="absolute bottom-1 left-12 w-6 h-6 rounded-lg bg-[#0d1020] border border-[#6366F1]/60 flex items-center justify-center text-[#818CF8] shadow-md">
                      <div className="animate-counter-orbit">
                        <Code2 className="w-3 h-3" />
                      </div>
                    </div>

                    <div className="absolute bottom-10 left-0 w-6 h-6 rounded-lg bg-[#0d1020] border border-[#6366F1]/60 flex items-center justify-center text-[#818CF8] shadow-md">
                      <div className="animate-counter-orbit">
                        <Layers className="w-3 h-3" />
                      </div>
                    </div>

                    <div className="absolute top-10 left-0 w-6 h-6 rounded-lg bg-[#0d1020] border border-[#6366F1]/60 flex items-center justify-center text-[#818CF8] shadow-md">
                      <div className="animate-counter-orbit">
                        <FileText className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => onNavigateTab?.("simulator")}
            className="text-xs font-semibold text-[#818CF8] hover:text-white flex items-center gap-1 transition-all pt-2 cursor-pointer"
          >
            <span>View full impact analysis</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Center Column (3 Cols): Recent Activity */}
        <div className="lg:col-span-3 p-6 rounded-3xl bg-[#0d1020] border border-white/[0.08] flex flex-col justify-between space-y-4 shadow-xl">
          <div className="space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#818CF8]" />
              Recent Activity
            </h3>

            <div className="space-y-3">
              <div className="flex items-start gap-3 text-xs">
                <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <div className="font-semibold text-white">Code analysis completed</div>
                  <div className="text-[11px] text-[#9CA3AF]">2 min ago</div>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs">
                <XCircle className="w-4 h-4 text-[#EF4444] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <div className="font-semibold text-white">{totalTests} tests failed</div>
                  <div className="text-[11px] text-[#9CA3AF]">5 min ago</div>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs">
                <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <div className="font-semibold text-white">Dependency scan completed</div>
                  <div className="text-[11px] text-[#9CA3AF]">15 min ago</div>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs">
                <GitPullRequest className="w-4 h-4 text-[#818CF8] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <div className="font-semibold text-white">Pull request #142 updated</div>
                  <div className="text-[11px] text-[#9CA3AF]">1 hour ago</div>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => onNavigateTab?.("pr-review")}
            className="text-xs font-semibold text-[#818CF8] hover:text-white flex items-center gap-1 transition-all pt-2 cursor-pointer"
          >
            <span>View all activity</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Right Column (3 Cols): Quick Actions (Navigates to dedicated pages) */}
        <div className="lg:col-span-3 p-6 rounded-3xl bg-[#0d1020] border border-white/[0.08] flex flex-col justify-between space-y-4 shadow-xl">
          <div className="space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#818CF8]" />
              Quick Actions
            </h3>

            <div className="space-y-2 text-xs">
              <button
                onClick={() => onNavigateTab?.("pr-review")}
                className="w-full p-2.5 rounded-xl bg-[#070913] hover:bg-white/[0.05] border border-white/[0.08] flex items-center justify-between text-white font-medium transition-all cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#818CF8]" />
                  <span>AI Code Review</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-[#6B7280]" />
              </button>

              <button
                onClick={() => onNavigateTab?.("testgen")}
                className="w-full p-2.5 rounded-xl bg-[#070913] hover:bg-white/[0.05] border border-white/[0.08] flex items-center justify-between text-white font-medium transition-all cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <FlaskConical className="w-3.5 h-3.5 text-[#818CF8]" />
                  <span>Generate Unit Tests</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-[#6B7280]" />
              </button>

              <button
                onClick={() => onNavigateTab?.("chat")}
                className="w-full p-2.5 rounded-xl bg-[#070913] hover:bg-white/[0.05] border border-white/[0.08] flex items-center justify-between text-white font-medium transition-all cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5 text-[#818CF8]" />
                  <span>Explain This Code</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-[#6B7280]" />
              </button>

              <button
                onClick={() => onNavigateTab?.("scorecard")}
                className="w-full p-2.5 rounded-xl bg-[#070913] hover:bg-white/[0.05] border border-white/[0.08] flex items-center justify-between text-white font-medium transition-all cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#818CF8]" />
                  <span>Find Security Issues</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-[#6B7280]" />
              </button>

              <button
                onClick={() => onNavigateTab?.("graph")}
                className="w-full p-2.5 rounded-xl bg-[#070913] hover:bg-white/[0.05] border border-white/[0.08] flex items-center justify-between text-white font-medium transition-all cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-[#818CF8]" />
                  <span>View Architecture</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-[#6B7280]" />
              </button>
            </div>
          </div>

          <button
            onClick={() => onNavigateTab?.("chat")}
            className="text-xs font-semibold text-[#818CF8] hover:text-white flex items-center gap-1 transition-all pt-2 cursor-pointer"
          >
            <span>Explore all actions</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 5. BOTTOM METRIC BAR (REAL SCORECARD METRICS) */}
      <div className="p-5 rounded-3xl bg-[#0d1020] border border-white/[0.08] grid grid-cols-2 md:grid-cols-4 gap-4 items-center text-xs shadow-lg">
        {/* Repository Health */}
        <div className="flex items-center gap-3">
          <span className="text-[#9CA3AF]">Repository Health</span>
          <span className="px-2.5 py-0.5 rounded-full font-bold bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/30">
            {repo.scorecard.overallGrade === "A+" || repo.scorecard.overallGrade === "A" ? "Good" : "Warning"}
          </span>
        </div>

        {/* Test Coverage */}
        <div className="flex items-center gap-3">
          <span className="text-[#9CA3AF]">Test Coverage</span>
          <span className="font-bold text-white">{repo.scorecard.testCoverage}%</span>
          <div className="w-24 bg-[#070913] h-1.5 rounded-full overflow-hidden border border-white/[0.08]">
            <div className="bg-[#10B981] h-full rounded-full" style={{ width: `${repo.scorecard.testCoverage}%` }} />
          </div>
        </div>

        {/* Code Quality */}
        <div className="flex items-center gap-3">
          <span className="text-[#9CA3AF]">Code Quality</span>
          <span className="w-6 h-6 rounded-full bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/30 flex items-center justify-center font-bold">
            {repo.scorecard.overallGrade.charAt(0)}
          </span>
        </div>

        {/* Technical Debt */}
        <div className="flex items-center gap-3">
          <span className="text-[#9CA3AF]">Technical Debt</span>
          <span className="px-2.5 py-0.5 rounded-full font-bold bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/30">
            {repo.scorecard.techDebtRatio < 10 ? "Low" : "Moderate"}
          </span>
        </div>
      </div>
    </div>
  );
};



