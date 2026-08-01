"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Sidebar, ModuleTab } from "@/components/Sidebar";
import { OverviewView } from "@/components/OverviewView";
import { ChatView } from "@/components/ChatView";
import { KnowledgeGraphView } from "@/components/KnowledgeGraphView";
import { ImpactSimulatorView } from "@/components/ImpactSimulatorView";
import { PRReviewerView } from "@/components/PRReviewerView";
import { ScorecardView } from "@/components/ScorecardView";
import { TestGenView } from "@/components/TestGenView";
import { ObservabilityView } from "@/components/ObservabilityView";
import { SAMPLE_REPOSITORIES } from "@/lib/engine/sample-repos";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<ModuleTab>("simulator");
  const [activeRepoId, setActiveRepoId] = useState<string>(SAMPLE_REPOSITORIES[0].id);
  const [apiKey, setApiKey] = useState<string>("");

  return (
    <div className="min-h-screen bg-[#030712] text-white flex flex-col font-sans selection:bg-primary-500/30 selection:text-primary-500">
      {/* Header Navbar */}
      <Navbar
        activeRepoId={activeRepoId}
        onSelectRepo={setActiveRepoId}
        apiKey={apiKey}
        onSaveApiKey={setApiKey}
      />

      {/* Main Studio Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Module Sidebar */}
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Dynamic Tab View Area */}
        <main className="flex-1 overflow-y-auto bg-[#030712]/50">
          <div className="max-w-[1600px] mx-auto">
            {activeTab === "overview" && <OverviewView repoId={activeRepoId} />}
            {activeTab === "chat" && <ChatView repoId={activeRepoId} apiKey={apiKey} />}
            {activeTab === "graph" && <KnowledgeGraphView repoId={activeRepoId} />}
            {activeTab === "simulator" && <ImpactSimulatorView repoId={activeRepoId} />}
            {activeTab === "pr-review" && <PRReviewerView />}
            {activeTab === "scorecard" && <ScorecardView repoId={activeRepoId} />}
            {activeTab === "testgen" && <TestGenView repoId={activeRepoId} />}
            {activeTab === "observability" && <ObservabilityView />}
          </div>
        </main>
      </div>
    </div>
  );
}
