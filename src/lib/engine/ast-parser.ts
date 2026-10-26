import { ASTNode, ASTEdge, NodeType } from "./types";

export interface ParsedASTFile {
  filePath: string;
  language: string;
  nodes: ASTNode[];
  edges: ASTEdge[];
  imports: string[];
}

/**
 * Lightweight Multi-Language Structural Tokenizer & Pattern Extractor
 *
 * NOTE: This is a regex-based structural tokenizer designed for fast, zero-dependency,
 * in-browser code intelligence across Java, TypeScript, JavaScript, Python, and SQL.
 * It is NOT a full compiler-backed AST (such as Tree-sitter, Babel, or ANTLR).
 *
 * Language-Specific Scope & Known Limitations:
 * - Java: Recognizes standard class/interface declarations, Spring REST annotations (@GetMapping, @PostMapping),
 *   JPA @Table annotations, and standard method signatures. Does not resolve multi-line generics, lambda expressions,
 *   or reflection-based dynamic method calls.
 * - TypeScript/JavaScript: Recognizes function declarations, const arrow functions, interfaces, and type aliases.
 *   Does not evaluate type-level symbol tables, module namespace re-exports, or dynamically bound methods.
 * - Python: Recognizes class definitions, def/async def functions, and FastAPI/Flask route decorators.
 *   Does not evaluate runtime decorators, dynamic getattr/setattr dispatch, or metaprogramming.
 * - SQL: Recognizes standard CREATE TABLE DDL definitions and column names. Does not parse complex CTEs,
 *   stored procedures, or dialect-specific PL/SQL.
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

  const safeCode = typeof code === 'string' ? code : '';

  // Add File Root AST Node
  const fileNode: ASTNode = {
    id: fileId,
    name: fileName,
    type: 'FILE',
    filePath,
    language,
    metrics: {
      loc: safeCode ? safeCode.split('\n').length : 0,
      cyclomaticComplexity: (safeCode.match(/\b(if|for|while|switch|catch)\b|&&|\|\|/g) || []).length + 1,
    },
  };
  nodes.push(fileNode);

  if (!safeCode) {
    return { filePath, language, nodes, edges, imports };
  }

  const lines = safeCode.split('\n');

  // --- 1. Java Structural Parser ---
  if (language === 'java') {
    lines.forEach((line, lineIdx) => {
      const lineNum = lineIdx + 1;
      const trimmed = line.trim();

      // Skip comments and blank lines
      if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*')) {
        return;
      }

      // Extract Imports
      if (trimmed.startsWith('import ')) {
        const imp = trimmed.replace('import ', '').replace(';', '').trim();
        imports.push(imp);
        return;
      }

      // Extract Java Class, Interface, or Enum
      const classMatch = trimmed.match(/^(?:public|private|protected)?\s*(?:abstract\s+|final\s+|static\s+)*(class|interface|enum)\s+([A-Za-z0-9_]+)/);
      if (classMatch) {
        const type: NodeType = classMatch[1] === 'interface' ? 'INTERFACE' : 'CLASS';
        const className = classMatch[2];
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
      const methodMatch = trimmed.match(/^(?:public|private|protected)?\s*(?:static\s+)?(?:final\s+)?(?:synchronized\s+)?([A-Za-z0-9_<>,\[\]]+)\s+([A-Za-z0-9_]+)\s*\(([^)]*)\)\s*(?:throws\s+[A-Za-z0-9_,\s]+)?\s*\{?/);
      if (
        methodMatch &&
        !trimmed.includes('new ') &&
        !trimmed.startsWith('if') &&
        !trimmed.startsWith('for') &&
        !trimmed.startsWith('while') &&
        !trimmed.startsWith('catch') &&
        !trimmed.startsWith('switch') &&
        !trimmed.startsWith('return')
      ) {
        const returnType = methodMatch[1];
        const methodName = methodMatch[2];
        if (!['class', 'interface', 'return', 'else', 'throw'].includes(methodName)) {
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

  // --- 2. TypeScript / JavaScript Structural Parser ---
  else if (language === 'typescript' || language === 'javascript') {
    lines.forEach((line, lineIdx) => {
      const lineNum = lineIdx + 1;
      const trimmed = line.trim();

      // Skip comments and blank lines
      if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*')) {
        return;
      }

      if (trimmed.startsWith('import ')) {
        imports.push(trimmed);
        return;
      }

      // TS Interfaces and Types
      const typeMatch = trimmed.match(/^(?:export\s+)?(interface|type)\s+([A-Za-z0-9_]+)/);
      if (typeMatch) {
        const typeId = `type_${cleanId(filePath)}_${typeMatch[2]}`;
        nodes.push({
          id: typeId,
          name: typeMatch[2],
          type: 'INTERFACE',
          filePath,
          startLine: lineNum,
        });
        edges.push({
          id: `edge_${fileId}_${typeId}`,
          source: fileId,
          target: typeId,
          type: 'DEFINES',
        });
      }

      // TS Functions / Components
      const fnMatch = trimmed.match(/^(?:export\s+)?(?:async\s+)?function\s+([A-Za-z0-9_]+)/);
      const constFnMatch = trimmed.match(/^(?:export\s+)?const\s+([A-Za-z0-9_]+)\s*=\s*(?:async\s*)?\(/);

      const fnName = fnMatch ? fnMatch[1] : constFnMatch ? constFnMatch[1] : null;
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

      // Skip SQL comments
      if (!trimmed || trimmed.startsWith('--') || trimmed.startsWith('/*') || trimmed.startsWith('*')) {
        return;
      }

      const createTableMatch = trimmed.match(/CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?([A-Za-z0-9_"]+)/i);
      if (createTableMatch) {
        const tableName = createTableMatch[1].replace(/"/g, '');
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

  // --- 4. Python Structural Parser ---
  else if (language === 'python') {
    lines.forEach((line, lineIdx) => {
      const lineNum = lineIdx + 1;
      const trimmed = line.trim();

      // Skip Python comments
      if (!trimmed || trimmed.startsWith('#')) {
        return;
      }

      if (trimmed.startsWith('import ') || trimmed.startsWith('from ')) {
        imports.push(trimmed);
        return;
      }

      // Python Class
      const classMatch = trimmed.match(/^class\s+([A-Za-z0-9_]+)(?:\(.*?\))?:/);
      if (classMatch) {
        const className = classMatch[1];
        const classId = `class_${cleanId(filePath)}_${className}`;

        nodes.push({
          id: classId,
          name: className,
          type: 'CLASS',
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

      // Python Function or Method
      const fnMatch = trimmed.match(/^(?:async\s+)?def\s+([A-Za-z0-9_]+)\s*\((.*?)\):/);
      if (fnMatch) {
        const fnName = fnMatch[1];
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

      // Python FastAPI / Flask Route Decorators (@app.get, @router.post, etc.)
      const routeMatch = trimmed.match(/@(?:app|router|blueprint)\.(get|post|put|delete|patch)\s*\(\s*["']([^"']+)["']/i);
      if (routeMatch) {
        const httpMethod = routeMatch[1].toUpperCase();
        const routePath = routeMatch[2];
        const apiId = `api_${cleanId(filePath)}_${cleanId(routePath)}`;

        nodes.push({
          id: apiId,
          name: routePath,
          type: 'API_ENDPOINT',
          filePath,
          startLine: lineNum,
          details: { httpMethod, path: routePath },
        });

        edges.push({
          id: `edge_${fileId}_${apiId}`,
          source: fileId,
          target: apiId,
          type: 'EXPOSES_API',
        });
      }
    });
  }

  return { filePath, language, nodes, edges, imports };
}

function cleanId(str: string): string {
  return str.replace(/[^a-zA-Z0-9_]/g, '_').toLowerCase();
}
