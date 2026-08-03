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
import { HelpDocsView } from "@/components/HelpDocsView";
import { PlansRoadmapView } from "@/components/PlansRoadmapView";
import { SAMPLE_REPOSITORIES } from "@/lib/engine/sample-repos";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<ModuleTab>("overview");
  const [activeRepoId, setActiveRepoId] = useState<string>(SAMPLE_REPOSITORIES[0].id);
  const [apiKey, setApiKey] = useState<string>("");

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F9FAFB] flex flex-col font-sans selection:bg-[#7C5CFC]/30 selection:text-[#7C5CFC]">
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
        <main className="flex-1 overflow-y-auto bg-[#09090B]">
          <div className="w-full">
            {activeTab === "overview" && <OverviewView repoId={activeRepoId} onNavigateTab={setActiveTab} />}
            {activeTab === "chat" && <ChatView repoId={activeRepoId} apiKey={apiKey} />}
            {activeTab === "graph" && <KnowledgeGraphView repoId={activeRepoId} onNavigateTab={setActiveTab} />}
            {activeTab === "simulator" && <ImpactSimulatorView repoId={activeRepoId} />}
            {activeTab === "pr-review" && <PRReviewerView />}
            {activeTab === "scorecard" && <ScorecardView repoId={activeRepoId} />}
            {activeTab === "testgen" && <TestGenView repoId={activeRepoId} />}
            {activeTab === "observability" && <ObservabilityView />}
            {activeTab === "help" && <HelpDocsView onNavigateTab={setActiveTab} />}
            {activeTab === "plans-roadmap" && <PlansRoadmapView />}
          </div>
        </main>
      </div>
    </div>
  );
}
