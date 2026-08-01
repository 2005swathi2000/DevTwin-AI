import { parseSourceCode } from "./ast-parser";
import { CodeGraph, ASTNode, ASTEdge } from "./types";

export interface FileInput {
  path: string;
  content: string;
}

/**
 * Real Dynamic Repository Scanner Engine
 * Scans a collection of source files, runs AST parsing, builds relationships, and generates Knowledge Graph.
 */
export function buildGraphFromFiles(repoName: string, files: FileInput[]): CodeGraph {
  const allNodes: ASTNode[] = [];
  const allEdges: ASTEdge[] = [];
  let totalLoc = 0;

  files.forEach((file) => {
    const parsed = parseSourceCode(file.path, file.content);
    totalLoc += file.content.split("\n").length;

    allNodes.push(...parsed.nodes);
    allEdges.push(...parsed.edges);
  });

  // Dynamic Cross-File Dependency Linker
  // e.g. If Controller references PaymentService, link Controller Node to Service Node
  allNodes.forEach((node) => {
    if (node.type === 'CLASS' || node.type === 'METHOD') {
      allNodes.forEach((targetNode) => {
        if (node.id !== targetNode.id && targetNode.type === 'METHOD') {
          // Check if method is called in file content
          const fileObj = files.find(f => f.path === node.filePath);
          if (fileObj && fileObj.content.includes(targetNode.name.replace('()', ''))) {
            allEdges.push({
              id: `edge_call_${node.id}_${targetNode.id}`,
              source: node.id,
              target: targetNode.id,
              type: 'CALLS',
            });
          }
        }
      });
    }
  });

  const totalClasses = allNodes.filter((n) => n.type === 'CLASS' || n.type === 'INTERFACE').length;
  const totalMethods = allNodes.filter((n) => n.type === 'METHOD').length;
  const totalAPIs = allNodes.filter((n) => n.type === 'API_ENDPOINT').length;
  const totalTables = allNodes.filter((n) => n.type === 'DB_TABLE').length;

  return {
    repositoryName: repoName,
    stats: {
      totalFiles: files.length,
      totalClasses,
      totalMethods,
      totalAPIs,
      totalTables,
      loc: totalLoc,
      healthScore: Math.min(98, Math.max(70, 100 - (allNodes.length * 0.2))),
    },
    nodes: deduplicateNodes(allNodes),
    edges: deduplicateEdges(allEdges),
  };
}

function deduplicateNodes(nodes: ASTNode[]): ASTNode[] {
  const seen = new Set<string>();
  return nodes.filter((n) => {
    if (seen.has(n.id)) return false;
    seen.add(n.id);
    return true;
  });
}

function deduplicateEdges(edges: ASTEdge[]): ASTEdge[] {
  const seen = new Set<string>();
  return edges.filter((e) => {
    if (seen.has(e.id)) return false;
    seen.add(e.id);
    return true;
  });
}
