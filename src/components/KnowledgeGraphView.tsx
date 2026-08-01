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

  // Convert engine graph nodes to React Flow format
  const initialNodes: Node[] = useMemo(() => {
    const layoutPositions: Record<string, { x: number; y: number }> = {
      node_1: { x: 50, y: 50 },
      node_2: { x: 50, y: 180 },
      node_3: { x: 320, y: 180 },
      node_4: { x: 50, y: 350 },
      node_5: { x: 50, y: 480 },
      node_6: { x: 320, y: 480 },
      node_7: { x: 50, y: 650 },
      node_8: { x: 600, y: 350 },
      node_9: { x: 600, y: 480 },
      node_10: { x: 600, y: 650 },
      node_11: { x: 600, y: 180 },
      node_12: { x: 320, y: 650 },
    };

    return repo.graph.nodes.map((n) => {
      let colorClass = "border-primary-500/50 bg-card text-white";
      if (n.type === "API_ENDPOINT") colorClass = "border-accent-violet/60 bg-accent-violet/10 text-accent-violet font-bold";
      if (n.type === "DB_TABLE" || n.type === "ENTITY") colorClass = "border-accent-emerald/60 bg-accent-emerald/10 text-accent-emerald font-bold";
      if (n.type === "REDIS_KEY") colorClass = "border-accent-amber/60 bg-accent-amber/10 text-accent-amber font-bold";
      if (n.type === "KAFKA_TOPIC") colorClass = "border-accent-rose/60 bg-accent-rose/10 text-accent-rose font-bold";

      return {
        id: n.id,
        position: layoutPositions[n.id] || { x: Math.random() * 600, y: Math.random() * 500 },
        data: {
          label: (
            <div className="p-2 space-y-1 font-mono text-xs">
              <div className="text-[10px] text-gray-400 uppercase tracking-wider">{n.type}</div>
              <div className="font-bold">{n.name}</div>
            </div>
          ),
          rawNode: n,
        },
        style: {
          borderRadius: "12px",
          padding: "4px",
          width: 210,
          borderWidth: "1px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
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
      labelStyle: { fill: "#9CA3AF", fontSize: 10, fontFamily: "monospace" },
      labelBgStyle: { fill: "#0F1420", fillOpacity: 0.8 },
      style: { stroke: "#374151", strokeWidth: 1.5 },
      markerEnd: { type: MarkerType.ArrowClosed, color: "#06B6D4" },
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
    <div className="h-[calc(100vh-4rem)] flex flex-col">
      {/* Top Filter Bar */}
      <div className="p-4 border-b border-surface-border bg-surface/70 backdrop-blur-md flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <GitGraph className="w-5 h-5 text-primary-500" />
          <h2 className="font-bold text-white text-sm">14-Level Codebase Knowledge Graph</h2>
          <span className="text-xs text-gray-400 font-mono">({repo.graph.nodes.length} Nodes, {repo.graph.edges.length} Edges)</span>
        </div>

        <div className="flex items-center gap-3">
          {/* Node Search */}
          <div className="flex items-center gap-2 bg-card border border-surface-border px-3 py-1.5 rounded-lg text-xs font-mono">
            <Search className="w-3.5 h-3.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search AST symbols..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-white focus:outline-none w-40"
            />
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2 bg-card border border-surface-border px-3 py-1.5 rounded-lg text-xs font-mono">
            <Filter className="w-3.5 h-3.5 text-primary-500" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="bg-transparent text-white focus:outline-none cursor-pointer"
            >
              <option value="ALL" className="bg-card">All Node Types</option>
              <option value="CLASS" className="bg-card">Classes</option>
              <option value="API_ENDPOINT" className="bg-card">API Endpoints</option>
              <option value="DB_TABLE" className="bg-card">DB Tables</option>
              <option value="REDIS_KEY" className="bg-card">Redis Cache</option>
              <option value="KAFKA_TOPIC" className="bg-card">Kafka Topics</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Canvas & Details Sidebar Split */}
      <div className="flex-1 flex relative overflow-hidden">
        <div className="flex-1 h-full bg-[#080B11]">
          <ReactFlow
            nodes={filteredNodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onNodeClick={(_, node) => setSelectedNode(node)}
            fitView
          >
            <Background color="#1E2638" gap={24} size={1} />
            <Controls className="!bg-card !border-surface-border !text-white" />
          </ReactFlow>
        </div>

        {/* Selected Node Details Drawer */}
        {selectedNode && (
          <div className="w-80 border-l border-surface-border bg-card/95 backdrop-blur-md p-5 space-y-4 shadow-2xl z-20 overflow-y-auto">
            <div className="flex items-center justify-between border-b border-surface-border pb-3">
              <h3 className="font-bold text-white text-sm flex items-center gap-2">
                <Info className="w-4 h-4 text-primary-500" />
                AST Node Inspector
              </h3>
              <button onClick={() => setSelectedNode(null)} className="text-gray-400 hover:text-white text-xs">✕</button>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div>
                <span className="text-gray-500 uppercase text-[10px]">Symbol Name</span>
                <div className="text-sm font-bold text-primary-500 font-mono mt-0.5">{selectedNode.data.rawNode?.name}</div>
              </div>
              <div>
                <span className="text-gray-500 uppercase text-[10px]">Node Category</span>
                <div className="text-white font-bold mt-0.5">{selectedNode.data.rawNode?.type}</div>
              </div>
              <div>
                <span className="text-gray-500 uppercase text-[10px]">Source File</span>
                <div className="text-gray-300 break-all text-[11px] mt-0.5">{selectedNode.data.rawNode?.filePath}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
