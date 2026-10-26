import { parseSourceCode } from "./ast-parser";
import { CodeGraph, ASTNode, ASTEdge } from "./types";

export interface FileInput {
  path: string;
  content: string;
}

/**
 * Repository Scanner & Graph Assembly Engine
 * Scans a collection of source files, runs structural pattern extraction,
 * builds cross-file call relationships, and generates an in-memory CodeGraph DAG.
 */
export function buildGraphFromFiles(repoName: string, files: FileInput[]): CodeGraph {
  if (!files || files.length === 0) {
    return {
      repositoryName: repoName,
      stats: {
        totalFiles: 0,
        totalClasses: 0,
        totalMethods: 0,
        totalAPIs: 0,
        totalTables: 0,
        loc: 0,
        healthScore: 100,
      },
      nodes: [],
      edges: [],
    };
  }

  const allNodes: ASTNode[] = [];
  const allEdges: ASTEdge[] = [];
  let totalLoc = 0;

  files.forEach((file) => {
    const parsed = parseSourceCode(file.path, file.content);
    totalLoc += file.content ? file.content.split("\n").length : 0;

    allNodes.push(...parsed.nodes);
    allEdges.push(...parsed.edges);
  });

  // Dynamic Cross-File Dependency Linker with O(1) file content Map lookup
  const fileContentMap = new Map<string, string>();
  files.forEach(f => fileContentMap.set(f.path, f.content));

  // Only methods and classes can originate CALLS edges
  const callerNodes = allNodes.filter(n => n.type === 'CLASS' || n.type === 'METHOD');
  const targetMethods = allNodes.filter(n => n.type === 'METHOD');

  callerNodes.forEach((node) => {
    const fileContent = fileContentMap.get(node.filePath);
    if (!fileContent) return;

    targetMethods.forEach((targetNode) => {
      // Cross-file call resolution: target must be in a different file to prevent false self-referential cycles
      if (node.id !== targetNode.id && node.filePath !== targetNode.filePath) {
        const cleanMethodName = targetNode.name.replace('()', '').trim();
        if (cleanMethodName.length > 2) {
          const escapedName = escapeRegExp(cleanMethodName);
          // Match actual function call e.g. processOrder(...)
          const callPattern = new RegExp(`\\b${escapedName}\\s*\\(`, 'm');
          if (callPattern.test(fileContent)) {
            allEdges.push({
              id: `edge_call_${node.id}_${targetNode.id}`,
              source: node.id,
              target: targetNode.id,
              type: 'CALLS',
            });
          }
        }
      }
    });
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
      healthScore: Math.min(98, Math.max(70, Math.round(100 - (allNodes.length * 0.2)))),
    },
    nodes: deduplicateNodes(allNodes),
    edges: deduplicateEdges(allEdges),
  };
}

function escapeRegExp(string: string): string {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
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
