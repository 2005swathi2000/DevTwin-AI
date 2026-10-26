"use client";

import React, { useState } from "react";
import { GitPullRequest, CheckCircle2, History, MessageSquare, ShieldAlert } from "lucide-react";
import { getSamplePRReviews, getDecisionReplays } from "@/lib/engine/pr-reviewer";

export const PRReviewerView: React.FC = () => {
  const prReviews = getSamplePRReviews();
  const decisionReplays = getDecisionReplays();
  const [activeTab, setActiveTab] = useState<"pr-reviews" | "decision-replay">("pr-reviews");

  return (
    <div className="p-10 space-y-8 max-w-6xl mx-auto">
      {/* Header Tabs */}
      <div className="flex items-center justify-between border-b border-[#20293A] pb-6">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-accent-violet/20 text-accent-violet border border-accent-violet/30 shadow-glow">
            <GitPullRequest className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-[32px] font-bold font-heading text-white tracking-tight">AI Pull Request Reviewer & Decision Replay</h2>
            <p className="text-[18px] text-text-secondary">Automated git diff analysis, SOLID & security checks, plus historical engineering decision context.</p>
          </div>
        </div>

        {/* Tab Selector */}
        <div className="flex bg-[#111827] p-1.5 rounded-2xl border border-[#20293A] text-[17px] font-mono font-bold">
          <button
            onClick={() => setActiveTab("pr-reviews")}
            className={`px-5 py-2.5 rounded-xl transition-all cursor-pointer ${
              activeTab === "pr-reviews" ? "bg-accent-violet text-white shadow-glow" : "text-text-muted hover:text-white"
            }`}
          >
            PR Reviews
          </button>
          <button
            onClick={() => setActiveTab("decision-replay")}
            className={`px-5 py-2.5 rounded-xl transition-all cursor-pointer ${
              activeTab === "decision-replay" ? "bg-accent-violet text-white shadow-glow" : "text-text-muted hover:text-white"
            }`}
          >
            Decision Replay
          </button>
        </div>
      </div>

      {activeTab === "pr-reviews" ? (
        /* PR Review Card List */
        <div className="space-y-8">
          {prReviews.map((pr) => (
            <div key={pr.prId} className="glass-panel p-8 rounded-3xl border border-[#20293A] space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#20293A] pb-5">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-mono font-bold text-accent-violet px-3 py-1 rounded-full bg-accent-violet/10 border border-accent-violet/30">
                      {pr.prId}
                    </span>
                    <h3 className="font-bold font-heading text-white text-[26px]">{pr.title}</h3>
                  </div>
                  <div className="text-sm text-text-muted font-mono">Author: {pr.author}</div>
                </div>

                <div className="flex items-center gap-4">
                  {/* Verdict Badge (36px Bold) */}
                  <div className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-accent-emerald/10 border border-accent-emerald/40 text-accent-emerald font-black text-[36px] font-mono leading-none">
                    <CheckCircle2 className="w-8 h-8" />
                    {pr.verdict}
                  </div>
                </div>
              </div>

              {/* Summary & Architecture Notes (18px body) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-[18px]">
                <div className="p-6 rounded-2xl bg-[#111827] border border-[#20293A] space-y-3">
                  <div className="text-text-muted font-bold uppercase text-xs font-mono">AI Executive Summary</div>
                  <p className="text-text-secondary leading-relaxed font-sans">{pr.summary}</p>
                </div>

                <div className="p-6 rounded-2xl bg-[#111827] border border-[#20293A] space-y-3">
                  <div className="text-primary-500 font-bold uppercase text-xs font-mono">Architecture Compliance</div>
                  <ul className="space-y-2 text-text-secondary list-disc list-inside font-sans">
                    {pr.architectureNotes.map((note, idx) => (
                      <li key={idx}>{note}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Inline Code Diff Comments (18px text) */}
              <div className="space-y-4">
                <div className="text-[20px] font-bold font-heading text-white flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-accent-violet" />
                  Inline Diff Code Comments ({pr.inlineComments.length})
                </div>
                {pr.inlineComments.map((cm, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-[#111827] border border-[#20293A] space-y-2 text-[18px] font-mono">
                    <div className="flex items-center justify-between text-xs text-text-muted">
                      <span className="text-primary-500 font-bold text-sm">{cm.file} (Line {cm.line})</span>
                      <span className="px-3 py-1 rounded-full bg-accent-violet/10 text-accent-violet border border-accent-violet/30 text-xs font-bold">
                        {cm.type}
                      </span>
                    </div>
                    <p className="text-text-secondary font-sans leading-relaxed">{cm.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Decision Replay View */
        <div className="space-y-8">
          <div className="p-5 rounded-2xl bg-accent-violet/10 border border-accent-violet/30 text-[18px] font-mono text-accent-violet flex items-center gap-3">
            <History className="w-6 h-6 shrink-0" />
            Engineering Decision Replay answers &quot;Why was this code or library introduced?&quot; by synthesizing commit history and architectural context.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {decisionReplays.map((dec) => (
              <div key={dec.id} className="glass-panel p-8 rounded-3xl border border-[#20293A] space-y-5 text-[18px]">
                <div className="space-y-2 border-b border-[#20293A] pb-4">
                  <span className="text-xs px-3 py-1 rounded-full bg-primary-500/20 text-primary-500 border border-primary-500/40 font-bold font-mono">
                    {dec.topic}
                  </span>
                  <h4 className="text-[24px] font-bold font-heading text-white mt-2">{dec.question}</h4>
                </div>

                <div className="space-y-3">
                  <div className="text-text-muted text-xs uppercase font-bold font-mono">Problem Solved:</div>
                  <div className="p-4 rounded-xl bg-[#111827] border border-[#20293A] text-text-secondary font-sans leading-relaxed">
                    {dec.problemSolved}
                  </div>

                  <div className="text-accent-emerald text-xs uppercase font-bold font-mono pt-1">Decision Rationale:</div>
                  <div className="p-4 rounded-xl bg-accent-emerald/5 border border-accent-emerald/20 text-accent-emerald font-sans leading-relaxed">
                    {dec.decisionRationale}
                  </div>
                </div>

                <div className="pt-3 flex justify-between text-xs text-text-muted font-mono border-t border-[#20293A]">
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
