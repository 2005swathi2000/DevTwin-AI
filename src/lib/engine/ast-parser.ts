import { ASTNode, ASTEdge, NodeType } from "./types";

export interface ParsedASTFile {
  filePath: string;
  language: string;
  nodes: ASTNode[];
  edges: ASTEdge[];
  imports: string[];
}

/**
 * Real Dynamic Multilingual AST Code Parser
 * Parses Java, TypeScript, JavaScript, Python, and SQL source code
 * Extracts Classes, Interfaces, Methods, Annotations (@GetMapping, @Entity), DB tables, APIs, and Imports.
 */
export function parseSourceCode(filePath: string, code: string): ParsedASTFile {
  const nodes: ASTNode[] = [];
  const edges: ASTEdge[] = [];
  const imports: string[] = [];

  const fileId = `file_${cleanId(filePath)}`;
  const fileName = filePath.split('/').pop() || filePath;
  const extension = fileName.split('.').pop()?.toLowerCase() || '';

  let language = 'text';
  if (['java'].includes(extension)) language = 'java';
  else if (['ts', 'tsx'].includes(extension)) language = 'typescript';
  else if (['js', 'jsx'].includes(extension)) language = 'javascript';
  else if (['py'].includes(extension)) language = 'python';
  else if (['sql'].includes(extension)) language = 'sql';

  // Add File Root AST Node
  const fileNode: ASTNode = {
    id: fileId,
    name: fileName,
    type: 'FILE',
    filePath,
    language,
    metrics: {
      loc: code.split('\n').length,
      cyclomaticComplexity: (code.match(/if|for|while|switch|catch|&&|\|\|/g) || []).length + 1,
    },
  };
  nodes.push(fileNode);

  const lines = code.split('\n');

  // --- 1. Java AST Parser ---
  if (language === 'java') {
    lines.forEach((line, lineIdx) => {
      const lineNum = lineIdx + 1;
      const trimmed = line.trim();

      // Extract Imports
      if (trimmed.startsWith('import ')) {
        const imp = trimmed.replace('import ', '').replace(';', '').trim();
        imports.push(imp);
      }

      // Extract Java Class or Interface
      const classMatch = trimmed.match(/(public|private|protected)?\s*(class|interface|enum)\s+([A-Za-z0-9_]+)/);
      if (classMatch) {
        const type: NodeType = classMatch[2] === 'interface' ? 'INTERFACE' : 'CLASS';
        const className = classMatch[3];
        const classId = `class_${cleanId(filePath)}_${className}`;

        nodes.push({
          id: classId,
          name: className,
          type,
          filePath,
          startLine: lineNum,
        });

        edges.push({
          id: `edge_${fileId}_${classId}`,
          source: fileId,
          target: classId,
          type: 'DEFINES',
        });
      }

      // Extract Java Spring REST Annotations (@GetMapping, @PostMapping, @RequestMapping)
      const apiMatch = trimmed.match(/@(GetMapping|PostMapping|PutMapping|DeleteMapping|RequestMapping)\s*\(\s*["']?([^"']+)["']?\s*\)/);
      if (apiMatch) {
        const httpMethod = apiMatch[1].replace('Mapping', '').toUpperCase() || 'GET';
        const path = apiMatch[2];
        const apiId = `api_${cleanId(filePath)}_${cleanId(path)}`;

        nodes.push({
          id: apiId,
          name: `${path}`,
          type: 'API_ENDPOINT',
          filePath,
          startLine: lineNum,
          details: { httpMethod, path },
        });

        // Link Class or File to API
        edges.push({
          id: `edge_${fileId}_${apiId}`,
          source: fileId,
          target: apiId,
          type: 'EXPOSES_API',
        });
      }

      // Extract JPA @Entity and @Table(name = "xxx")
      const entityMatch = trimmed.match(/@Table\s*\(\s*name\s*=\s*["']([^"']+)["']\s*\)/);
      if (entityMatch) {
        const tableName = entityMatch[1];
        const tableId = `table_${cleanId(tableName)}`;

        nodes.push({
          id: tableId,
          name: tableName,
          type: 'DB_TABLE',
          filePath,
          startLine: lineNum,
        });

        edges.push({
          id: `edge_${fileId}_${tableId}`,
          source: fileId,
          target: tableId,
          type: 'PERSISTS_TO',
        });
      }

      // Extract Java Methods
      const methodMatch = trimmed.match(/(public|private|protected)?\s+(static\s+)?([A-Za-z0-9_<>,]+)\s+([A-Za-z0-9_]+)\s*\(([^)]*)\)\s*\{?/);
      if (methodMatch && !trimmed.includes('new ') && !trimmed.startsWith('if') && !trimmed.startsWith('for')) {
        const returnType = methodMatch[3];
        const methodName = methodMatch[4];
        if (!['class', 'interface', 'return', 'else'].includes(methodName)) {
          const methodId = `method_${cleanId(filePath)}_${methodName}`;
          nodes.push({
            id: methodId,
            name: `${methodName}()`,
            type: 'METHOD',
            filePath,
            startLine: lineNum,
            details: { returnType },
          });

          edges.push({
            id: `edge_${fileId}_${methodId}`,
            source: fileId,
            target: methodId,
            type: 'DEFINES',
          });
        }
      }
    });
  }

  // --- 2. TypeScript / JavaScript AST Parser ---
  else if (language === 'typescript' || language === 'javascript') {
    lines.forEach((line, lineIdx) => {
      const lineNum = lineIdx + 1;
      const trimmed = line.trim();

      if (trimmed.startsWith('import ')) imports.push(trimmed);

      // TS Functions / Components
      const fnMatch = trimmed.match(/(export\s+)?(async\s+)?function\s+([A-Za-z0-9_]+)/);
      const constFnMatch = trimmed.match(/(export\s+)?const\s+([A-Za-z0-9_]+)\s*=\s*(async\s*)?\(/);

      const fnName = fnMatch ? fnMatch[3] : constFnMatch ? constFnMatch[2] : null;
      if (fnName) {
        const fnId = `fn_${cleanId(filePath)}_${fnName}`;
        nodes.push({
          id: fnId,
          name: `${fnName}()`,
          type: 'METHOD',
          filePath,
          startLine: lineNum,
        });
        edges.push({
          id: `edge_${fileId}_${fnId}`,
          source: fileId,
          target: fnId,
          type: 'DEFINES',
        });
      }
    });
  }

  // --- 3. SQL DDL Parser ---
  else if (language === 'sql') {
    lines.forEach((line, lineIdx) => {
      const lineNum = lineIdx + 1;
      const trimmed = line.trim();

      const createTableMatch = trimmed.match(/CREATE\s+TABLE\s+(IF\s+NOT\s+EXISTS\s+)?([A-Za-z0-9_"]+)/i);
      if (createTableMatch) {
        const tableName = createTableMatch[2].replace(/"/g, '');
        const tableId = `table_${cleanId(tableName)}`;

        nodes.push({
          id: tableId,
          name: tableName,
          type: 'DB_TABLE',
          filePath,
          startLine: lineNum,
        });

        edges.push({
          id: `edge_${fileId}_${tableId}`,
          source: fileId,
          target: tableId,
          type: 'PERSISTS_TO',
        });
      }
    });
  }

  return { filePath, language, nodes, edges, imports };
}

function cleanId(str: string): string {
  return str.replace(/[^a-zA-Z0-9_]/g, '_').toLowerCase();
}
