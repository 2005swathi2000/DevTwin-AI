"use client";

import React, { useState, useMemo, useCallback } from "react";
import {
  ReactFlow,
  Controls,
  Background,
  MiniMap,
  useNodesState,
  useEdgesState,
  Node,
  Edge,
  MarkerType,
  Handle,
  Position,
  NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import {
  GitGraph,
  Search,
  Filter,
  Sparkles,
  RotateCcw,
  Focus,
  FileCode,
  Code2,
  Zap,
  Globe,
  Database,
  Box,
  Cpu,
  Layers,
  ShieldAlert,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Info,
} from "lucide-react";
import { SAMPLE_REPOSITORIES } from "@/lib/engine/sample-repos";
import { ASTNode } from "@/lib/engine/types";

interface KnowledgeGraphViewProps {
  repoId: string;
}

// Color Configuration and Icons for Node Types
const NODE_TYPE_CONFIG: Record<
  string,
  {
    label: string;
    bg: string;
    border: string;
    text: string;
    badgeBg: string;
    glow: string;
    icon: React.ElementType;
    colorHex: string;
  }
> = {
  FILE: {
    label: "File",
    bg: "bg-[#0a1224]",
    border: "border-[#3B82F6]/50",
    text: "text-[#60A5FA]",
    badgeBg: "bg-[#3B82F6]/20 text-[#60A5FA] border-[#3B82F6]/40",
    glow: "shadow-[#3B82F6]/20",
    icon: FileCode,
    colorHex: "#3B82F6",
  },
  CLASS: {
    label: "Class",
    bg: "bg-[#140e28]",
    border: "border-[#8B5CF6]/50",
    text: "text-[#A78BFA]",
    badgeBg: "bg-[#8B5CF6]/20 text-[#A78BFA] border-[#8B5CF6]/40",
    glow: "shadow-[#8B5CF6]/20",
    icon: Code2,
    colorHex: "#8B5CF6",
  },
  METHOD: {
    label: "Method",
    bg: "bg-[#091f18]",
    border: "border-[#10B981]/50",
    text: "text-[#34D399]",
    badgeBg: "bg-[#10B981]/20 text-[#34D399] border-[#10B981]/40",
    glow: "shadow-[#10B981]/20",
    icon: Zap,
    colorHex: "#10B981",
  },
  API_ENDPOINT: {
    label: "API Endpoint",
    bg: "bg-[#221408]",
    border: "border-[#F97316]/50",
    text: "text-[#FB923C]",
    badgeBg: "bg-[#F97316]/20 text-[#FB923C] border-[#F97316]/40",
    glow: "shadow-[#F97316]/20",
    icon: Globe,
    colorHex: "#F97316",
  },
  DB_TABLE: {
    label: "Database",
    bg: "bg-[#071c26]",
    border: "border-[#06B6D4]/50",
    text: "text-[#22D3EE]",
    badgeBg: "bg-[#06B6D4]/20 text-[#22D3EE] border-[#06B6D4]/40",
    glow: "shadow-[#06B6D4]/20",
    icon: Database,
    colorHex: "#06B6D4",
  },
  ENTITY: {
    label: "Entity",
    bg: "bg-[#20180a]",
    border: "border-[#F59E0B]/50",
    text: "text-[#FBBF24]",
    badgeBg: "bg-[#F59E0B]/20 text-[#FBBF24] border-[#F59E0B]/40",
    glow: "shadow-[#F59E0B]/20",
    icon: Box,
    colorHex: "#F59E0B",
  },
  REDIS_KEY: {
    label: "Redis Cache",
    bg: "bg-[#220a0d]",
    border: "border-[#EF4444]/50",
    text: "text-[#F87171]",
    badgeBg: "bg-[#EF4444]/20 text-[#F87171] border-[#EF4444]/40",
    glow: "shadow-[#EF4444]/20",
    icon: Cpu,
    colorHex: "#EF4444",
  },
  KAFKA_TOPIC: {
    label: "Kafka Event",
    bg: "bg-[#0a2016]",
    border: "border-[#10B981]/50",
    text: "text-[#34D399]",
    badgeBg: "bg-[#10B981]/20 text-[#34D399] border-[#10B981]/40",
    glow: "shadow-[#10B981]/20",
    icon: Layers,
    colorHex: "#10B981",
  },
};

// Custom ReactFlow Rich Card Node Component
const CustomArchitectureNode: React.FC<NodeProps> = ({ data, selected }) => {
  const raw = data.rawNode as ASTNode;
  const isHovered = Boolean(data.isHovered);
  const isDimmed = Boolean(data.isDimmed);

  const config = NODE_TYPE_CONFIG[raw.type] || NODE_TYPE_CONFIG.FILE;
  const Icon = config.icon;

  return (
    <div
      className={`relative p-3.5 rounded-2xl border ${config.bg} ${config.border} transition-all duration-200 ${
        selected
          ? `ring-2 ring-[#6366F1] shadow-2xl ${config.glow} scale-[1.02]`
          : isHovered
          ? `ring-1 ring-white/40 shadow-xl scale-[1.01]`
          : "shadow-md hover:border-white/30"
      } ${isDimmed ? "opacity-25 filter blur-[0.5px]" : "opacity-100"} cursor-pointer min-w-[250px] max-w-[280px]`}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-[#6366F1] !w-3 !h-3 !border-2 !border-[#09090B] !-top-1.5"
      />

      <div className="space-y-2.5">
        {/* Header Badges */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className={`w-7 h-7 rounded-xl ${config.bg} border ${config.border} flex items-center justify-center ${config.text} shrink-0`}>
              <Icon className="w-3.5 h-3.5" />
            </div>
            <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md border ${config.badgeBg}`}>
              {config.label}
            </span>
          </div>
        </div>

        {/* Title & File Path */}
        <div>
          <div className="font-extrabold text-sm text-white font-mono truncate tracking-tight">{raw.name}</div>
          {raw.filePath && (
            <div className="text-[11px] text-[#9CA3AF] truncate mt-0.5 font-mono opacity-80">
              {raw.filePath.split("/").slice(-2).join("/")}
            </div>
          )}
        </div>

        {/* Metadata Bar */}
        <div className="flex items-center justify-between pt-2 border-t border-white/[0.08] text-[10px] text-[#9CA3AF] font-mono">
          <span>{raw.type === "CLASS" ? "15 Methods" : raw.type === "FILE" ? "120 LOC" : "Active Node"}</span>
          <span>•</span>
          <span className="text-[#818CF8]">4 Connections</span>
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-[#6366F1] !w-3 !h-3 !border-2 !border-[#09090B] !-bottom-1.5"
      />
    </div>
  );
};

export const KnowledgeGraphView: React.FC<KnowledgeGraphViewProps> = ({ repoId }) => {
  const repo = SAMPLE_REPOSITORIES.find((r) => r.id === repoId) || SAMPLE_REPOSITORIES[0];
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [filterType, setFilterType] = useState<string>("ALL");
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  // Register custom node type
  const nodeTypes = useMemo(() => ({ customNode: CustomArchitectureNode }), []);

  // Pre-calculated clean layout grid positions
  const initialNodes: Node[] = useMemo(() => {
    const layoutPositions: Record<string, { x: number; y: number }> = {
      node_1: { x: 50, y: 40 },
      node_2: { x: 50, y: 220 },
      node_3: { x: 420, y: 220 },
      node_4: { x: 50, y: 440 },
      node_5: { x: 50, y: 620 },
      node_6: { x: 420, y: 620 },
      node_7: { x: 50, y: 800 },
      node_8: { x: 790, y: 440 },
      node_9: { x: 790, y: 620 },
      node_10: { x: 790, y: 800 },
      node_11: { x: 790, y: 220 },
      node_12: { x: 420, y: 800 },
    };

    return repo.graph.nodes.map((n) => ({
      id: n.id,
      type: "customNode",
      position: layoutPositions[n.id] || { x: 100, y: 100 },
      data: {
        rawNode: n,
        isHovered: false,
        isDimmed: false,
      },
    }));
  }, [repo]);

  const initialEdges: Edge[] = useMemo(() => {
    return repo.graph.edges.map((e) => ({
      id: e.id,
      source: e.source,
      target: e.target,
      label: e.type,
      type: "smoothstep",
      animated: true,
      labelStyle: { fill: "#818CF8", fontSize: 10, fontFamily: "monospace", fontWeight: "700" },
      labelBgStyle: { fill: "#070913", fillOpacity: 0.95 },
      labelBgPadding: [6, 4],
      labelBgBorderRadius: 6,
      style: { stroke: "#6366F1", strokeWidth: 1.5, opacity: 0.7 },
      markerEnd: { type: MarkerType.ArrowClosed, color: "#6366F1" },
    }));
  }, [repo]);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNodeId, setSelectedNodeId] = useState<string>("node_5"); // Default selected node PaymentService

  // Filter nodes & calculate dimming based on hover / search / filter
  const processedNodes = useMemo(() => {
    let connectedIds = new Set<string>();
    if (hoveredNodeId) {
      connectedIds.add(hoveredNodeId);
      edges.forEach((e) => {
        if (e.source === hoveredNodeId) connectedIds.add(e.target);
        if (e.target === hoveredNodeId) connectedIds.add(e.source);
      });
    }

    return nodes.map((node) => {
      const raw = node.data.rawNode as ASTNode;
      const matchesType = filterType === "ALL" || raw.type === filterType;
      const matchesSearch =
        !searchQuery ||
        raw.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        raw.filePath?.toLowerCase().includes(searchQuery.toLowerCase());

      const isVisible = matchesType && matchesSearch;
      const isDimmed = (hoveredNodeId !== null && !connectedIds.has(node.id)) || !isVisible;

      return {
        ...node,
        data: {
          ...node.data,
          isHovered: hoveredNodeId === node.id,
          isDimmed,
        },
      };
    });
  }, [nodes, edges, filterType, searchQuery, hoveredNodeId]);

  const selectedNode = useMemo(() => {
    const found = nodes.find((n) => n.id === selectedNodeId);
    return (found?.data.rawNode as ASTNode) || (nodes[0]?.data.rawNode as ASTNode);
  }, [nodes, selectedNodeId]);

  const nodeConfig = NODE_TYPE_CONFIG[selectedNode?.type || "CLASS"] || NODE_TYPE_CONFIG.CLASS;
  const SelectedIcon = nodeConfig.icon;

  const handleResetGraph = useCallback(() => {
    setFilterType("ALL");
    setSearchQuery("");
    setHoveredNodeId(null);
    setSelectedNodeId("node_5");
  }, []);

  return (
    <div className="h-[calc(100vh-68px)] flex flex-col bg-[#09090B] font-sans text-white overflow-hidden">
      {/* 1. TOP ARCHITECTURE TOOLBAR */}
      <div className="p-4 border-b border-white/[0.08] bg-[#070913] flex flex-wrap items-center justify-between gap-4 shrink-0 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#6366F1]/20 border border-[#6366F1]/40 flex items-center justify-center text-[#818CF8]">
            <GitGraph className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-extrabold text-white text-base tracking-tight flex items-center gap-2">
              Architecture Explorer
            </h2>
            <p className="text-xs text-[#9CA3AF]">
              Interactive AST graph ({repo.graph.nodes.length} Nodes • {repo.graph.edges.length} Dependencies)
            </p>
          </div>
        </div>

        {/* Toolbar Controls */}
        <div className="flex items-center flex-wrap gap-2.5">
          {/* Search Node Input */}
          <div className="bg-[#0d1020] border border-white/[0.1] px-3 py-1.5 rounded-xl flex items-center gap-2 text-xs">
            <Search className="w-3.5 h-3.5 text-[#9CA3AF]" />
            <input
              type="text"
              placeholder="Search AST node... (⌘F)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-white focus:outline-none w-44 text-xs font-mono"
            />
          </div>

          {/* Filter Dropdown */}
          <div className="bg-[#0d1020] border border-white/[0.1] px-3 py-1.5 rounded-xl flex items-center gap-2 text-xs font-semibold">
            <Filter className="w-3.5 h-3.5 text-[#818CF8]" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="bg-transparent text-white focus:outline-none cursor-pointer text-xs pr-1"
            >
              <option value="ALL" className="bg-[#0d1020]">All Node Types</option>
              <option value="FILE" className="bg-[#0d1020]">Files</option>
              <option value="CLASS" className="bg-[#0d1020]">Classes</option>
              <option value="METHOD" className="bg-[#0d1020]">Methods</option>
              <option value="API_ENDPOINT" className="bg-[#0d1020]">API Endpoints</option>
              <option value="DB_TABLE" className="bg-[#0d1020]">Database Tables</option>
              <option value="REDIS_KEY" className="bg-[#0d1020]">Redis Cache</option>
              <option value="KAFKA_TOPIC" className="bg-[#0d1020]">Kafka Topics</option>
            </select>
          </div>

          <div className="h-4 w-[1px] bg-white/[0.1]" />

          {/* Action Buttons */}
          <button
            onClick={() => setSelectedNodeId("node_5")}
            className="px-3 py-1.5 rounded-xl bg-[#0d1020] hover:bg-white/[0.08] border border-white/[0.1] text-xs font-semibold text-white flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Focus className="w-3.5 h-3.5 text-[#818CF8]" />
            <span>Focus Core</span>
          </button>

          <button
            onClick={handleResetGraph}
            className="px-3 py-1.5 rounded-xl bg-[#0d1020] hover:bg-white/[0.08] border border-white/[0.1] text-xs font-semibold text-white flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#9CA3AF]" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* 2. THREE-PANEL STUDIO BODY */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* LEFT PANEL: Selected Node Details Inspector */}
        <div className="w-80 border-r border-white/[0.08] bg-[#070913] p-5 space-y-5 overflow-y-auto shrink-0 shadow-lg hidden lg:block">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#9CA3AF] uppercase tracking-wider">Node Details</span>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${nodeConfig.badgeBg}`}>
              {nodeConfig.label}
            </span>
          </div>

          {/* Selected Node Header */}
          <div className="space-y-2 p-4 rounded-2xl bg-[#0d1020] border border-white/[0.08]">
            <div className="flex items-center gap-2.5">
              <div className={`w-9 h-9 rounded-xl ${nodeConfig.bg} border ${nodeConfig.border} flex items-center justify-center ${nodeConfig.text} shrink-0 shadow-sm`}>
                <SelectedIcon className="w-5 h-5" />
              </div>
              <div className="truncate">
                <h3 className="font-extrabold text-base text-white font-mono truncate">{selectedNode?.name}</h3>
                <div className="text-[11px] text-[#9CA3AF] truncate font-mono">
                  {selectedNode?.filePath?.split("/").pop()}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-2 border-t border-white/[0.08]">
              <span className="text-[#9CA3AF]">Impact Risk</span>
              <span className="px-2 py-0.5 rounded bg-[#EF4444]/20 text-[#EF4444] font-bold border border-[#EF4444]/30 text-[10px]">
                High Risk (90%)
              </span>
            </div>
          </div>

          {/* Source Location */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#9CA3AF]">Source Location</label>
            <div className="p-3 rounded-xl bg-[#0d1020] border border-white/[0.08] text-xs font-mono text-[#818CF8] break-all">
              {selectedNode?.filePath || "src/main/java/com/devtwin/payment/service/PaymentService.java"}
            </div>
          </div>

          {/* Connected Dependencies & Usages */}
          <div className="space-y-3">
            <label className="text-xs font-semibold text-[#9CA3AF]">Architectural Relationships</label>

            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-xl bg-[#0d1020] border border-white/[0.08] space-y-1">
                <div className="text-[11px] text-[#9CA3AF] font-semibold">Called By</div>
                <div className="flex items-center justify-between text-white font-mono font-medium">
                  <span>PaymentController.java</span>
                  <span className="text-[10px] text-[#818CF8] px-1.5 py-0.5 rounded bg-[#6366F1]/10">EXPOSES</span>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-[#0d1020] border border-white/[0.08] space-y-1">
                <div className="text-[11px] text-[#9CA3AF] font-semibold">Uses & Persists</div>
                <div className="space-y-1 font-mono text-white">
                  <div className="flex items-center justify-between">
                    <span>PaymentRepository</span>
                    <span className="text-[10px] text-[#22D3EE] px-1.5 py-0.5 rounded bg-[#06B6D4]/10">DB</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>PaymentRedisCache</span>
                    <span className="text-[10px] text-[#F87171] px-1.5 py-0.5 rounded bg-[#EF4444]/10">CACHE</span>
                  </div>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-[#0d1020] border border-white/[0.08] space-y-1">
                <div className="text-[11px] text-[#9CA3AF] font-semibold">Events Emitted</div>
                <div className="flex items-center justify-between text-white font-mono font-medium">
                  <span>payment-events</span>
                  <span className="text-[10px] text-[#34D399] px-1.5 py-0.5 rounded bg-[#10B981]/10">KAFKA</span>
                </div>
              </div>
            </div>
          </div>

          {/* Open File Button */}
          <button className="w-full py-2.5 px-4 rounded-xl bg-[#6366F1] hover:bg-[#4F46E5] text-white text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer">
            <span>Open File</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* CENTER PANEL: Interactive Graph Canvas */}
        <div className="flex-1 h-full bg-[#09090B] relative">
          <ReactFlow
            nodes={processedNodes}
            edges={edges}
            nodeTypes={nodeTypes}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onNodeClick={(_, node) => setSelectedNodeId(node.id)}
            onNodeMouseEnter={(_, node) => setHoveredNodeId(node.id)}
            onNodeMouseLeave={() => setHoveredNodeId(null)}
            fitView
            className="bg-[#09090B]"
          >
            <Background color="#1F2937" gap={32} size={1} />
            <Controls className="!bg-[#070913] !border-white/[0.1] !text-white !rounded-xl overflow-hidden shadow-xl" />
            <MiniMap
              style={{ backgroundColor: "#070913", borderRadius: "14px", border: "1px solid rgba(255,255,255,0.08)" }}
              nodeColor={(n) => {
                const raw = n.data.rawNode as ASTNode;
                return NODE_TYPE_CONFIG[raw?.type]?.colorHex || "#6366F1";
              }}
              maskColor="rgba(9, 9, 11, 0.7)"
            />
          </ReactFlow>

          {/* Floating Legend Overlay (Bottom-Left) */}
          <div className="absolute bottom-6 left-6 p-3 rounded-2xl bg-[#070913]/90 border border-white/[0.1] backdrop-blur-md hidden sm:flex items-center gap-3 text-[11px] shadow-xl z-10 font-mono">
            {Object.entries(NODE_TYPE_CONFIG).slice(0, 5).map(([key, cfg]) => (
              <div key={key} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cfg.colorHex }} />
                <span className="text-[#9CA3AF] font-semibold">{cfg.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT PANEL: AI Architecture Explanation & Blast Radius */}
        <div className="w-84 border-l border-white/[0.08] bg-[#070913] p-5 space-y-5 overflow-y-auto shrink-0 shadow-lg hidden xl:block">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-white flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#818CF8]" />
              AI Architecture Insight
            </span>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#6366F1]/15 text-[#818CF8] border border-[#6366F1]/30">
              Live AI Analysis
            </span>
          </div>

          {/* AI Explanation Card */}
          <div className="p-4 rounded-2xl bg-[#0d1020] border border-white/[0.08] space-y-3 shadow-md">
            <h4 className="text-xs font-bold text-[#818CF8] flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5" />
              Role in Architecture
            </h4>
            <p className="text-xs text-[#9CA3AF] leading-relaxed">
              <span className="font-semibold text-white">{selectedNode?.name}</span> is the core business orchestration layer. It communicates with <span className="font-semibold text-white">PaymentRepository</span>, publishes Kafka events to <span className="font-semibold text-white">payment-events</span>, caches records in Redis, and exposes payment REST endpoints through <span className="font-semibold text-white">PaymentController</span>.
            </p>
          </div>

          {/* Change Impact Prediction */}
          <div className="p-4 rounded-2xl bg-[#0d1020] border border-white/[0.08] space-y-3 shadow-md">
            <h4 className="text-xs font-bold text-[#EF4444] flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5" />
              Change Impact Prediction
            </h4>
            <p className="text-xs text-[#9CA3AF] leading-relaxed">
              Modifying method signatures or transactional annotations in this node will cascade across <span className="font-semibold text-white">3 downstream classes</span>, <span className="font-semibold text-white">2 REST APIs</span>, and trigger test failures in <span className="font-semibold text-white">PaymentServiceTest.java</span>.
            </p>
          </div>

          {/* Recommendations */}
          <div className="p-4 rounded-2xl bg-[#0d1020] border border-white/[0.08] space-y-3 shadow-md">
            <h4 className="text-xs font-bold text-[#10B981] flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              AI Recommendations
            </h4>
            <ul className="text-xs text-[#9CA3AF] space-y-2 leading-relaxed">
              <li className="flex items-start gap-1.5">
                <ChevronRight className="w-3.5 h-3.5 text-[#818CF8] shrink-0 mt-0.5" />
                <span>Ensure `@Transactional` boundary remains isolated around repository calls.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <ChevronRight className="w-3.5 h-3.5 text-[#818CF8] shrink-0 mt-0.5" />
                <span>Update corresponding integration test suites after signature changes.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
