"use client";

import React, { useState, useMemo } from "react";
import {
  ReactFlow,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  Node,
  Edge,
  MarkerType,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { GitGraph, Filter, Search, Info } from "lucide-react";
import { SAMPLE_REPOSITORIES } from "@/lib/engine/sample-repos";

interface KnowledgeGraphViewProps {
  repoId: string;
}

export const KnowledgeGraphView: React.FC<KnowledgeGraphViewProps> = ({ repoId }) => {
  const repo = SAMPLE_REPOSITORIES.find((r) => r.id === repoId) || SAMPLE_REPOSITORIES[0];
  const [filterType, setFilterType] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);

  // Convert engine graph nodes to React Flow format with 17px node labels
  const initialNodes: Node[] = useMemo(() => {
    const layoutPositions: Record<string, { x: number; y: number }> = {
      node_1: { x: 50, y: 50 },
      node_2: { x: 50, y: 200 },
      node_3: { x: 380, y: 200 },
      node_4: { x: 50, y: 400 },
      node_5: { x: 50, y: 550 },
      node_6: { x: 380, y: 550 },
      node_7: { x: 50, y: 750 },
      node_8: { x: 720, y: 400 },
      node_9: { x: 720, y: 550 },
      node_10: { x: 720, y: 750 },
      node_11: { x: 720, y: 200 },
      node_12: { x: 380, y: 750 },
    };

    return repo.graph.nodes.map((n) => {
      let colorClass = "border-primary-500/50 bg-[#111827] text-white";
      if (n.type === "API_ENDPOINT") colorClass = "border-accent-violet/60 bg-accent-violet/10 text-accent-violet font-bold";
      if (n.type === "DB_TABLE" || n.type === "ENTITY") colorClass = "border-accent-emerald/60 bg-accent-emerald/10 text-accent-emerald font-bold";
      if (n.type === "REDIS_KEY") colorClass = "border-accent-amber/60 bg-accent-amber/10 text-accent-amber font-bold";
      if (n.type === "KAFKA_TOPIC") colorClass = "border-accent-rose/60 bg-accent-rose/10 text-accent-rose font-bold";

      return {
        id: n.id,
        position: layoutPositions[n.id] || { x: Math.random() * 700, y: Math.random() * 600 },
        data: {
          label: (
            <div className="p-3 space-y-1.5 font-mono">
              <div className="text-xs text-text-muted uppercase tracking-wider font-bold">{n.type}</div>
              <div className="font-bold text-[17px] leading-tight">{n.name}</div>
            </div>
          ),
          rawNode: n,
        },
        style: {
          borderRadius: "16px",
          padding: "6px",
          width: 250,
          borderWidth: "1.5px",
          boxShadow: "0 8px 30px rgba(0,0,0,0.6)",
        },
        className: colorClass,
      };
    });
  }, [repo]);

  const initialEdges: Edge[] = useMemo(() => {
    return repo.graph.edges.map((e) => ({
      id: e.id,
      source: e.source,
      target: e.target,
      label: e.type,
      labelStyle: { fill: "#9CA3AF", fontSize: 12, fontFamily: "monospace", fontWeight: "bold" },
      labelBgStyle: { fill: "#070B14", fillOpacity: 0.9 },
      style: { stroke: "#374151", strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed, color: "#3B82F6" },
    }));
  }, [repo]);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Filter nodes based on type and query
  const filteredNodes = useMemo(() => {
    return nodes.filter((node) => {
      const raw = node.data.rawNode as any;
      const matchesType = filterType === "ALL" || raw.type === filterType;
      const matchesQuery = !searchQuery || raw.name.toLowerCase().includes(searchQuery.toLowerCase()) || raw.filePath?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesType && matchesQuery;
    });
  }, [nodes, filterType, searchQuery]);

  return (
    <div className="h-[calc(100vh-84px)] flex flex-col">
      {/* Top Filter Bar */}
      <div className="p-5 border-b border-[#20293A] bg-[#070B14]/80 backdrop-blur-md flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <GitGraph className="w-6 h-6 text-primary-500" />
          <h2 className="font-bold text-white text-lg font-heading">14-Level Codebase Knowledge Graph</h2>
          <span className="text-sm text-text-secondary font-mono">({repo.graph.nodes.length} Nodes, {repo.graph.edges.length} Edges)</span>
        </div>

        <div className="flex items-center gap-4">
          {/* Node Search */}
          <div className="flex items-center gap-2 bg-[#111827] border border-[#20293A] px-4 py-2.5 rounded-xl text-sm font-mono">
            <Search className="w-4 h-4 text-text-muted" />
            <input
              type="text"
              placeholder="Search AST symbols..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-white focus:outline-none w-48 text-sm"
            />
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2 bg-[#111827] border border-[#20293A] px-4 py-2.5 rounded-xl text-sm font-mono">
            <Filter className="w-4 h-4 text-primary-500" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="bg-transparent text-white focus:outline-none cursor-pointer text-sm font-bold pr-2"
            >
              <option value="ALL" className="bg-[#111827]">All Node Types</option>
              <option value="CLASS" className="bg-[#111827]">Classes</option>
              <option value="API_ENDPOINT" className="bg-[#111827]">API Endpoints</option>
              <option value="DB_TABLE" className="bg-[#111827]">DB Tables</option>
              <option value="REDIS_KEY" className="bg-[#111827]">Redis Cache</option>
              <option value="KAFKA_TOPIC" className="bg-[#111827]">Kafka Topics</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Canvas & Details Sidebar Split */}
      <div className="flex-1 flex relative overflow-hidden">
        <div className="flex-1 h-full bg-[#070B14]">
          <ReactFlow
            nodes={filteredNodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onNodeClick={(_, node) => setSelectedNode(node)}
            fitView
          >
            <Background color="#20293A" gap={28} size={1.5} />
            <Controls className="!bg-[#111827] !border-[#20293A] !text-white" />
          </ReactFlow>
        </div>

        {/* Selected Node Details Drawer (24px Title, 18px text) */}
        {selectedNode && (
          <div className="w-96 border-l border-[#20293A] bg-[#111827]/95 backdrop-blur-md p-8 space-y-6 shadow-2xl z-20 overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#20293A] pb-4">
              <h3 className="font-bold text-white text-lg flex items-center gap-2 font-heading">
                <Info className="w-5 h-5 text-primary-500" />
                AST Node Inspector
              </h3>
              <button onClick={() => setSelectedNode(null)} className="text-text-muted hover:text-white text-sm font-bold">✕</button>
            </div>

            <div className="space-y-4 font-mono text-[18px]">
              <div>
                <span className="text-text-muted uppercase text-xs font-bold">Symbol Name</span>
                <div className="text-[24px] font-bold text-primary-500 font-heading mt-1">{selectedNode.data.rawNode?.name}</div>
              </div>
              <div>
                <span className="text-text-muted uppercase text-xs font-bold">Node Category</span>
                <div className="text-white font-bold mt-1 text-base">{selectedNode.data.rawNode?.type}</div>
              </div>
              <div>
                <span className="text-text-muted uppercase text-xs font-bold">Source File</span>
                <div className="text-text-secondary break-all text-sm mt-1">{selectedNode.data.rawNode?.filePath}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
