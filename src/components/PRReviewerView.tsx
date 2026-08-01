"use client";

import React, { useState } from "react";
import { GitPullRequest, ShieldCheck, AlertTriangle, CheckCircle2, History, Cpu, MessageSquare, ArrowRight } from "lucide-react";
import { getSamplePRReviews, getDecisionReplays } from "@/lib/engine/pr-reviewer";

export const PRReviewerView: React.FC = () => {
  const prReviews = getSamplePRReviews();
  const decisionReplays = getDecisionReplays();
  const [activeTab, setActiveTab] = useState<"pr-reviews" | "decision-replay">("pr-reviews");

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      {/* Header Tabs */}
      <div className="flex items-center justify-between border-b border-surface-border pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-accent-violet/20 text-accent-violet border border-accent-violet/30">
            <GitPullRequest className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white tracking-tight">AI Pull Request Reviewer & Decision Replay</h2>
            <p className="text-xs text-gray-400">Automated git diff analysis, SOLID & security checks, plus historical engineering decision context.</p>
          </div>
        </div>

        {/* Tab Selector */}
        <div className="flex bg-card p-1 rounded-xl border border-surface-border text-xs font-mono">
          <button
            onClick={() => setActiveTab("pr-reviews")}
            className={`px-4 py-1.5 rounded-lg transition-all ${
              activeTab === "pr-reviews" ? "bg-accent-violet text-white font-bold" : "text-gray-400 hover:text-white"
            }`}
          >
            Pull Request Reviews
          </button>
          <button
            onClick={() => setActiveTab("decision-replay")}
            className={`px-4 py-1.5 rounded-lg transition-all ${
              activeTab === "decision-replay" ? "bg-accent-violet text-white font-bold" : "text-gray-400 hover:text-white"
            }`}
          >
            Engineering Decision Replay
          </button>
        </div>
      </div>

      {activeTab === "pr-reviews" ? (
        /* PR Review Card List */
        <div className="space-y-6">
          {prReviews.map((pr) => (
            <div key={pr.prId} className="glass-panel p-6 rounded-2xl border border-surface-border space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-surface-border pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-accent-violet px-2 py-0.5 rounded bg-accent-violet/10 border border-accent-violet/30">
                      {pr.prId}
                    </span>
                    <h3 className="font-bold text-white text-base">{pr.title}</h3>
                  </div>
                  <div className="text-xs text-gray-400 font-mono">Author: {pr.author}</div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent-emerald/10 border border-accent-emerald/30 text-accent-emerald font-bold text-xs font-mono">
                    <CheckCircle2 className="w-4 h-4" />
                    VERDICT: {pr.verdict}
                  </div>
                  <div className="px-3 py-1.5 rounded-lg bg-card border border-surface-border text-xs font-mono text-gray-300">
                    Risk Score: <span className="text-accent-emerald font-bold">{pr.riskScore}% (Low Risk)</span>
                  </div>
                </div>
              </div>

              {/* Summary & Architecture Notes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-4 rounded-xl bg-card border border-surface-border space-y-2">
                  <div className="text-gray-400 font-bold uppercase text-[10px]">AI Executive Summary</div>
                  <p className="text-gray-300 leading-relaxed font-sans">{pr.summary}</p>
                </div>

                <div className="p-4 rounded-xl bg-card border border-surface-border space-y-2">
                  <div className="text-primary-500 font-bold uppercase text-[10px]">Architecture Compliance</div>
                  <ul className="space-y-1 text-gray-300 list-disc list-inside">
                    {pr.architectureNotes.map((note, idx) => (
                      <li key={idx}>{note}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Inline Code Diff Comments */}
              <div className="space-y-3">
                <div className="text-xs font-mono font-bold text-white flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-accent-violet" />
                  Inline Diff Code Comments ({pr.inlineComments.length})
                </div>
                {pr.inlineComments.map((cm, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-card border border-surface-border space-y-1.5 text-xs font-mono">
                    <div className="flex items-center justify-between text-[11px] text-gray-400">
                      <span className="text-primary-500 font-bold">{cm.file} (Line {cm.line})</span>
                      <span className="px-2 py-0.5 rounded bg-accent-violet/10 text-accent-violet border border-accent-violet/30 text-[9px]">
                        {cm.type}
                      </span>
                    </div>
                    <p className="text-gray-300">{cm.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Decision Replay View */
        <div className="space-y-6">
          <div className="p-4 rounded-xl bg-accent-violet/10 border border-accent-violet/30 text-xs font-mono text-accent-violet flex items-center gap-2">
            <History className="w-4 h-4" />
            Engineering Decision Replay answers "Why was this code or library introduced?" by synthesizing commit history and architectural context.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {decisionReplays.map((dec) => (
              <div key={dec.id} className="glass-panel p-5 rounded-2xl border border-surface-border space-y-4 font-mono text-xs">
                <div className="space-y-1 border-b border-surface-border pb-3">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-primary-500/20 text-primary-500 border border-primary-500/40 font-bold">
                    {dec.topic}
                  </span>
                  <h4 className="text-sm font-bold text-white font-sans mt-1">{dec.question}</h4>
                </div>

                <div className="space-y-2">
                  <div className="text-gray-400 text-[10px] uppercase font-bold">Problem Solved:</div>
                  <div className="p-2.5 rounded-lg bg-card border border-surface-border text-gray-300 font-sans">
                    {dec.problemSolved}
                  </div>

                  <div className="text-accent-emerald text-[10px] uppercase font-bold pt-1">Decision Rationale:</div>
                  <div className="p-2.5 rounded-lg bg-accent-emerald/5 border border-accent-emerald/20 text-accent-emerald font-sans">
                    {dec.decisionRationale}
                  </div>
                </div>

                <div className="pt-2 flex justify-between text-[10px] text-gray-500 border-t border-surface-border/50">
                  <span>Commit: #{dec.commitHash}</span>
                  <span>Author: {dec.author} ({dec.date})</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
