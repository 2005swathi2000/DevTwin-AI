"use client";

import React, { useState, useMemo, useCallback, useRef, useEffect } from "react";
import {
  ReactFlow,
  Controls,
  Background,
  BackgroundVariant,
  MiniMap,
  useNodesState,
  useEdgesState,
  Node,
  Edge,
  MarkerType,
  Handle,
  Position,
  NodeProps,
  useReactFlow,
  ReactFlowProvider,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import {
  Search,
  Filter,
  FileCode,
  Box,
  Code,
  Link as LinkIcon,
  Database,
  FileText,
  Radio,
  Plus,
  Minus,
  Maximize,
  Minimize,
  Lock,
  Unlock,
  Target,
  Sparkles,
  X,
  ArrowDownRight,
  ArrowUpRight,
  Info,
  RotateCcw,
  Download,
  ExternalLink,
  Zap,
  Bot,
  Check,
} from "lucide-react";
import { SAMPLE_REPOSITORIES } from "@/lib/engine/sample-repos";
import { ASTNode } from "@/lib/engine/types";
import { ModuleTab } from "./Sidebar";

interface KnowledgeGraphViewProps {
  repoId: string;
  onNavigateTab?: (tab: ModuleTab) => void;
}

const NODE_COLOR_SCHEMES: Record<
  string,
  {
    label: string;
    bg: string;
    border: string;
    icon: React.ElementType;
    badgeText: string;
    colorHex: string;
    dotColor: string;
  }
> = {
  FILE: {
    label: "File",
    bg: "bg-[#1E3A8A]",
    border: "border-[#3B82F6]",
    icon: FileCode,
    badgeText: "FILE",
    colorHex: "#3B82F6",
    dotColor: "bg-[#3B82F6]",
  },
  CLASS: {
    label: "Class",
    bg: "bg-[#4C1D95]",
    border: "border-[#8B5CF6]",
    icon: Box,
    badgeText: "CLASS",
    colorHex: "#8B5CF6",
    dotColor: "bg-[#8B5CF6]",
  },
  METHOD: {
    label: "Method",
    bg: "bg-[#14532D]",
    border: "border-[#22C55E]",
    icon: Code,
    badgeText: "METHOD",
    colorHex: "#22C55E",
    dotColor: "bg-[#22C55E]",
  },
  API_ENDPOINT: {
    label: "API",
    bg: "bg-[#7C2D12]",
    border: "border-[#F97316]",
    icon: LinkIcon,
    badgeText: "API_ENDPOINT",
    colorHex: "#F97316",
    dotColor: "bg-[#F97316]",
  },
  REDIS_KEY: {
    label: "Redis",
    bg: "bg-[#881337]",
    border: "border-[#F43F5E]",
    icon: Database,
    badgeText: "REDIS_KEY",
    colorHex: "#F43F5E",
    dotColor: "bg-[#F43F5E]",
  },
  ENTITY: {
    label: "Entity",
    bg: "bg-[#713F12]",
    border: "border-[#FACC15]",
    icon: FileText,
    badgeText: "ENTITY",
    colorHex: "#FACC15",
    dotColor: "bg-[#FACC15]",
  },
  KAFKA_TOPIC: {
    label: "Kafka",
    bg: "bg-[#164E63]",
    border: "border-[#22D3EE]",
    icon: Radio,
    badgeText: "KAFKA_TOPIC",
    colorHex: "#22D3EE",
    dotColor: "bg-[#22D3EE]",
  },
  DB_TABLE: {
    label: "Database",
    bg: "bg-[#0F4C81]",
    border: "border-[#38BDF8]",
    icon: Database,
    badgeText: "DB_TABLE",
    colorHex: "#38BDF8",
    dotColor: "bg-[#38BDF8]",
  },
};

const CustomArchitectureNode: React.FC<NodeProps> = ({ data, selected }) => {
  const raw = data.rawNode as ASTNode;
  const isHovered = Boolean(data.isHovered);
  const isDimmed = Boolean(data.isDimmed);

  const scheme = NODE_COLOR_SCHEMES[raw.type] || NODE_COLOR_SCHEMES.FILE;
  const Icon = scheme.icon;

  return (
    <div
      className={`relative w-[220px] h-[72px] rounded-[16px] p-3.5 ${scheme.bg} border ${
        scheme.border
      } flex items-center gap-3 transition-all duration-200 shadow-[0_8px_30px_rgba(0,0,0,0.25)] ${
        selected ? "ring-2 ring-white scale-[1.02]" : isHovered ? "ring-1 ring-white/50 scale-[1.02]" : ""
      } ${isDimmed ? "opacity-25" : "opacity-100"} cursor-pointer select-none`}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-white/80 !w-2.5 !h-2.5 !border-0 !-top-1.5"
      />

      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0">
        <Icon className="w-5 h-5" />
      </div>

      <div className="flex-1 min-w-0 font-sans">
        <div className="text-[11px] font-bold tracking-wider text-white/60 uppercase truncate">
          {scheme.badgeText}
        </div>
        <div className="text-[13px] font-bold text-white truncate leading-snug font-mono">
          {raw.name}
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-white/80 !w-2.5 !h-2.5 !border-0 !-bottom-1.5"
      />
    </div>
  );
};

const KnowledgeGraphInner: React.FC<KnowledgeGraphViewProps> = ({ repoId, onNavigateTab }) => {
  const repo = SAMPLE_REPOSITORIES.find((r) => r.id === repoId) || SAMPLE_REPOSITORIES[0];
  const containerRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [filterType, setFilterType] = useState<string>("ALL");
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [isLocked, setIsLocked] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const { zoomIn, zoomOut, fitView, setCenter, getZoom } = useReactFlow();

  const nodeTypes = useMemo(() => ({ customNode: CustomArchitectureNode }), []);

  const defaultPositions: Record<string, { x: number; y: number }> = useMemo(() => ({
    node_1: { x: 300, y: 30 },   // PaymentController.java
    node_2: { x: 300, y: 170 },  // PaymentController
    node_3: { x: 580, y: 170 },  // /api/v1/payments/process
    node_11: { x: 840, y: 170 }, // Redis Cache
    node_4: { x: 300, y: 350 },  // PaymentService.java
    node_8: { x: 840, y: 350 },  // PaymentRecord.java
    node_5: { x: 300, y: 520 },  // PaymentService
    node_6: { x: 580, y: 520 },  // executePayment()
    node_9: { x: 840, y: 520 },  // PaymentRecord Entity
    node_7: { x: 300, y: 700 },  // PaymentRepository.java
    node_12: { x: 580, y: 700 }, // Kafka Event
    node_10: { x: 840, y: 700 }, // payments table
  }), []);

  const initialNodes: Node[] = useMemo(() => {
    return repo.graph.nodes.map((n) => ({
      id: n.id,
      type: "customNode",
      position: defaultPositions[n.id] || { x: 100, y: 100 },
      data: {
        rawNode: n,
        isHovered: false,
        isDimmed: false,
      },
    }));
  }, [repo, defaultPositions]);

  const initialEdges: Edge[] = useMemo(() => {
    return repo.graph.edges.map((e) => ({
      id: e.id,
      source: e.source,
      target: e.target,
      label: e.type,
      type: "smoothstep",
      animated: true,
      labelStyle: { fill: "#9CA3AF", fontSize: 11, fontFamily: "monospace", fontWeight: "600" },
      labelBgStyle: { fill: "#161B22", fillOpacity: 1 },
      labelBgPadding: [8, 4],
      labelBgBorderRadius: 999,
      style: { stroke: "rgba(180, 180, 200, 0.45)", strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed, color: "rgba(180, 180, 200, 0.6)" },
    }));
  }, [repo]);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Fullscreen change listener
  useEffect(() => {
    const handleFullscreenChange = () => {
      const active = Boolean(document.fullscreenElement);
      setIsFullscreen(active);
      setTimeout(() => fitView({ padding: 0.15, duration: 300 }), 250);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, [fitView]);

  // Toggle Fullscreen & Fit Graph
  const handleToggleFullscreen = () => {
    if (!containerRef.current) {
      fitView({ padding: 0.15, duration: 300 });
      return;
    }

    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => {
        setIsFullscreen(true);
        setTimeout(() => fitView({ padding: 0.15, duration: 300 }), 250);
      }).catch((err) => {
        console.error("Fullscreen error:", err);
        fitView({ padding: 0.15, duration: 300 });
      });
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false);
        setTimeout(() => fitView({ padding: 0.15, duration: 300 }), 250);
      }).catch((err) => {
        console.error("Exit fullscreen error:", err);
        fitView({ padding: 0.15, duration: 300 });
      });
    }
  };

  // Zoom Controls
  const handleZoomIn = () => zoomIn({ duration: 200 });
  const handleZoomOut = () => zoomOut({ duration: 200 });

  // Center Graph on root or selection
  const handleCenterGraph = () => {
    const targetNodeId = selectedNodeId || "node_1";
    const targetNode = nodes.find((n) => n.id === targetNodeId);
    if (targetNode) {
      setCenter(targetNode.position.x + 110, targetNode.position.y + 36, { duration: 300, zoom: getZoom() || 1 });
    } else {
      fitView({ duration: 300 });
    }
  };

  // Reset Layout
  const handleResetLayout = () => {
    setNodes((prevNodes) =>
      prevNodes.map((n) => ({
        ...n,
        position: defaultPositions[n.id] || { x: 100, y: 100 },
      }))
    );
    fitView({ padding: 0.15, duration: 300 });
  };

  // Export Graph JSON
  const handleExportJSON = () => {
    const graphData = JSON.stringify({ nodes: repo.graph.nodes, edges: repo.graph.edges }, null, 2);
    const blob = new Blob([graphData], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `DevTwin_KnowledgeGraph_${repo.name}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Filter & Dimming state
  const processedNodes = useMemo(() => {
    const connectedIds = new Set<string>();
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
    if (!selectedNodeId) return null;
    const found = nodes.find((n) => n.id === selectedNodeId);
    return (found?.data.rawNode as ASTNode) || null;
  }, [nodes, selectedNodeId]);

  const incomingEdges = useMemo(() => {
    if (!selectedNodeId) return [];
    return edges.filter((e) => e.target === selectedNodeId);
  }, [edges, selectedNodeId]);

  const outgoingEdges = useMemo(() => {
    if (!selectedNodeId) return [];
    return edges.filter((e) => e.source === selectedNodeId);
  }, [edges, selectedNodeId]);

  return (
    <div className="max-w-[1700px] mx-auto p-6 space-y-4 font-sans text-white bg-[#09090B]">
      {/* 1. TOP TITLE & TOOLBAR HEADER */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-extrabold text-white flex items-center gap-3 font-sans tracking-tight">
            14-Level Codebase Knowledge Graph
            <span className="text-xs font-mono font-medium text-[#9CA3AF]">
              (12 Nodes, 10 Edges)
            </span>
          </h1>
        </div>

        {/* Toolbar Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Search AST symbols input */}
          <div className="bg-[#111827] border border-white/10 px-3.5 py-2 rounded-xl flex items-center gap-2 text-xs focus-within:border-[#7C5CFC]/60 transition-all">
            <Search className="w-4 h-4 text-[#9CA3AF]" />
            <input
              type="text"
              placeholder="Search AST symbols..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-white focus:outline-none w-44 text-xs font-mono"
            />
          </div>

          {/* Node Type Filter dropdown */}
          <div className="bg-[#111827] border border-white/10 px-3.5 py-2 rounded-xl flex items-center gap-2 text-xs font-medium">
            <Filter className="w-4 h-4 text-[#7C5CFC]" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="bg-transparent text-white focus:outline-none cursor-pointer text-xs pr-1"
            >
              <option value="ALL" className="bg-[#111827]">All Node Types</option>
              <option value="FILE" className="bg-[#111827]">Files</option>
              <option value="CLASS" className="bg-[#111827]">Classes</option>
              <option value="METHOD" className="bg-[#111827]">Methods</option>
              <option value="API_ENDPOINT" className="bg-[#111827]">APIs</option>
              <option value="REDIS_KEY" className="bg-[#111827]">Redis</option>
              <option value="ENTITY" className="bg-[#111827]">Entities</option>
              <option value="KAFKA_TOPIC" className="bg-[#111827]">Kafka</option>
              <option value="DB_TABLE" className="bg-[#111827]">Database</option>
            </select>
          </div>

          {/* Fit / Fullscreen button */}
          <button
            onClick={handleToggleFullscreen}
            className="px-3.5 py-2 rounded-xl bg-[#7C5CFC]/20 hover:bg-[#7C5CFC]/30 border border-[#7C5CFC]/40 text-xs font-mono font-bold text-[#7C5CFC] flex items-center gap-2 cursor-pointer transition-all shadow-glow"
            title="Fit Graph Fullscreen"
          >
            {isFullscreen ? <Minimize className="w-3.5 h-3.5" /> : <Maximize className="w-3.5 h-3.5" />}
            <span>{isFullscreen ? "Exit Fullscreen" : "Fit Fullscreen"}</span>
          </button>

          {/* Reset Layout button */}
          <button
            onClick={handleResetLayout}
            className="px-3.5 py-2 rounded-xl bg-[#111827] hover:bg-white/[0.05] border border-white/10 text-xs font-medium text-white flex items-center gap-2 cursor-pointer transition-all"
            title="Reset Layout"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#7C5CFC]" />
            <span>Reset</span>
          </button>

          {/* Export JSON button */}
          <button
            onClick={handleExportJSON}
            className="px-3.5 py-2 rounded-xl bg-[#111827] hover:bg-white/[0.05] border border-white/10 text-xs font-medium text-white flex items-center gap-2 cursor-pointer transition-all"
            title="Export Graph JSON"
          >
            <Download className="w-3.5 h-3.5 text-[#10B981]" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* 2. GRAPH CANVAS & SIDE DRAWER WRAPPER */}
      <div
        ref={containerRef}
        className={`relative ${
          isFullscreen ? "fixed inset-0 z-[100] h-screen w-screen rounded-none border-0 bg-[#09090B]" : "h-[calc(100vh-175px)] min-h-[600px] w-full rounded-[20px] border border-white/[0.06] bg-[#0D1117]"
        } overflow-hidden shadow-2xl flex transition-all duration-300`}
      >
        {/* ReactFlow Canvas */}
        <div className="flex-1 h-full relative">
          <ReactFlow
            nodes={processedNodes}
            edges={edges}
            nodeTypes={nodeTypes}
            nodesDraggable={!isLocked}
            minZoom={0.3}
            maxZoom={3.0}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onNodeClick={(_, node) => setSelectedNodeId(node.id)}
            onNodeMouseEnter={(_, node) => setHoveredNodeId(node.id)}
            onNodeMouseLeave={() => setHoveredNodeId(null)}
            fitView
            fitViewOptions={{ padding: 0.15 }}
            className="bg-[#0D1117]"
          >
            <Background
              color="#1F2937"
              variant={BackgroundVariant.Dots}
              gap={24}
              size={1}
            />

            {/* Left Floating Interactive Controls Toolbar */}
            <div className="absolute top-5 left-5 z-20 flex flex-col gap-1.5 p-1.5 rounded-2xl bg-[#111827]/90 backdrop-blur-md border border-white/10 shadow-2xl text-white">
              {/* Zoom In (+20%) */}
              <button
                onClick={handleZoomIn}
                className="w-9 h-9 rounded-xl hover:bg-white/10 flex items-center justify-center transition-all cursor-pointer text-white"
                title="Zoom In (+20%)"
              >
                <Plus className="w-4 h-4" />
              </button>

              {/* Zoom Out (-20%) */}
              <button
                onClick={handleZoomOut}
                className="w-9 h-9 rounded-xl hover:bg-white/10 flex items-center justify-center transition-all cursor-pointer text-white"
                title="Zoom Out (-20%)"
              >
                <Minus className="w-4 h-4" />
              </button>

              {/* Fit Graph / Fullscreen Toggle */}
              <button
                onClick={handleToggleFullscreen}
                className="w-9 h-9 rounded-xl hover:bg-[#7C5CFC]/30 bg-[#7C5CFC]/10 flex items-center justify-center transition-all cursor-pointer text-[#7C5CFC]"
                title="Fit Graph Fullscreen Mode"
              >
                {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
              </button>

              {/* Lock / Unlock Layout */}
              <button
                onClick={() => setIsLocked(!isLocked)}
                className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all cursor-pointer ${
                  isLocked ? "hover:bg-white/10 text-[#9CA3AF]" : "bg-[#7C5CFC] text-white shadow-glow"
                }`}
                title={isLocked ? "Unlock Layout (Enable Dragging)" : "Lock Layout (Disable Dragging)"}
              >
                {isLocked ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
              </button>

              {/* Center Graph */}
              <button
                onClick={handleCenterGraph}
                className="w-9 h-9 rounded-xl hover:bg-white/10 flex items-center justify-center transition-all cursor-pointer text-white"
                title="Center Graph"
              >
                <Target className="w-4 h-4 text-[#10B981]" />
              </button>
            </div>

            {/* Bottom-Left MiniMap */}
            <div className="absolute bottom-5 left-5 z-20">
              <MiniMap
                style={{
                  backgroundColor: "#070913",
                  borderRadius: "14px",
                  border: "1px solid rgba(255,255,255,0.08)",
                  width: 140,
                  height: 90,
                }}
                nodeColor={(n) => {
                  const raw = n.data.rawNode as ASTNode;
                  return NODE_COLOR_SCHEMES[raw?.type]?.colorHex || "#3B82F6";
                }}
                maskColor="rgba(13, 17, 23, 0.7)"
              />
            </div>

            {/* Bottom-Center Legend Bar */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 hidden sm:flex items-center gap-4 px-4 py-2 rounded-full bg-[#111827]/90 border border-white/10 backdrop-blur-md shadow-2xl text-xs font-medium">
              {Object.entries(NODE_COLOR_SCHEMES).map(([type, scheme]) => (
                <div key={type} className="flex items-center gap-1.5">
                  <span className={`w-2.5 h-2.5 rounded-full ${scheme.dotColor}`} />
                  <span className="text-[#9CA3AF] text-[11px] font-sans">{scheme.label}</span>
                </div>
              ))}
            </div>
          </ReactFlow>
        </div>

        {/* 3. RIGHT SIDE INSPECTOR DRAWER (ON NODE CLICK) */}
        {selectedNode && (
          <div className="w-96 border-l border-white/10 bg-[#0d1020]/95 backdrop-blur-md p-6 space-y-5 overflow-y-auto z-30 shadow-2xl shrink-0">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4 text-[#7C5CFC]" />
                <span className="font-bold text-sm text-white font-sans uppercase tracking-wider">Node Inspector</span>
              </div>
              <button
                onClick={() => setSelectedNodeId(null)}
                className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-[#9CA3AF] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Node Info Header Card */}
            <div className="p-4 rounded-2xl bg-[#111827] border border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#7C5CFC]">
                  {selectedNode.type}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#7C5CFC]/15 text-[#7C5CFC] border border-[#7C5CFC]/30">
                  AST Node
                </span>
              </div>
              <h3 className="font-extrabold text-base text-white font-mono">{selectedNode.name}</h3>
              {selectedNode.filePath && (
                <div className="text-xs text-[#9CA3AF] font-mono break-all opacity-80 flex items-center gap-1.5 pt-1">
                  <FileCode className="w-3.5 h-3.5 text-[#7C5CFC]" />
                  <span>{selectedNode.filePath}</span>
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-2 font-mono text-xs">
              <button
                onClick={() => onNavigateTab && onNavigateTab("chat")}
                className="p-2.5 rounded-xl bg-[#7C5CFC]/15 hover:bg-[#7C5CFC]/30 border border-[#7C5CFC]/30 text-[#7C5CFC] hover:text-white font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Bot className="w-3.5 h-3.5" />
                <span>Explain with AI</span>
              </button>
              <button
                onClick={() => onNavigateTab && onNavigateTab("simulator")}
                className="p-2.5 rounded-xl bg-[#4F46E5]/15 hover:bg-[#4F46E5]/30 border border-[#4F46E5]/30 text-[#4F46E5] hover:text-white font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Impact Check</span>
              </button>
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#9CA3AF]">Description</label>
              <p className="text-xs text-white/90 leading-relaxed bg-[#111827] p-3 rounded-xl border border-white/5 font-sans">
                AST Node representing <span className="font-semibold text-[#7C5CFC]">{selectedNode.name}</span> in the payment orchestration microservice graph topology.
              </p>
            </div>

            {/* Incoming Relations */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#9CA3AF] flex items-center gap-1.5">
                <ArrowDownRight className="w-3.5 h-3.5 text-[#10B981]" />
                Incoming Dependencies ({incomingEdges.length})
              </label>
              {incomingEdges.length === 0 ? (
                <div className="text-xs text-[#9CA3AF] italic px-3 py-2 bg-[#111827] rounded-xl border border-white/5">None</div>
              ) : (
                <div className="space-y-1.5">
                  {incomingEdges.map((e) => {
                    const srcNode = nodes.find((n) => n.id === e.source)?.data.rawNode as ASTNode;
                    return (
                      <div key={e.id} className="p-2.5 rounded-xl bg-[#111827] border border-white/5 flex items-center justify-between text-xs">
                        <span className="font-mono text-white truncate max-w-[170px]">{srcNode?.name || e.source}</span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#161B22] text-[#9CA3AF]">
                          {e.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Outgoing Relations */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#9CA3AF] flex items-center gap-1.5">
                <ArrowUpRight className="w-3.5 h-3.5 text-[#7C5CFC]" />
                Outgoing Dependencies ({outgoingEdges.length})
              </label>
              {outgoingEdges.length === 0 ? (
                <div className="text-xs text-[#9CA3AF] italic px-3 py-2 bg-[#111827] rounded-xl border border-white/5">None</div>
              ) : (
                <div className="space-y-1.5">
                  {outgoingEdges.map((e) => {
                    const tgtNode = nodes.find((n) => n.id === e.target)?.data.rawNode as ASTNode;
                    return (
                      <div key={e.id} className="p-2.5 rounded-xl bg-[#111827] border border-white/5 flex items-center justify-between text-xs">
                        <span className="font-mono text-white truncate max-w-[170px]">{tgtNode?.name || e.target}</span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#161B22] text-[#7C5CFC]">
                          {e.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const KnowledgeGraphView: React.FC<KnowledgeGraphViewProps> = (props) => {
  return (
    <ReactFlowProvider>
      <KnowledgeGraphInner {...props} />
    </ReactFlowProvider>
  );
};
