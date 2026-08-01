export type NodeType = 
  | 'REPOSITORY' 
  | 'FOLDER' 
  | 'FILE' 
  | 'CLASS' 
  | 'INTERFACE' 
  | 'METHOD' 
  | 'FIELD' 
  | 'API_ENDPOINT' 
  | 'DTO' 
  | 'ENTITY' 
  | 'DB_TABLE' 
  | 'COLUMN' 
  | 'REDIS_KEY' 
  | 'KAFKA_TOPIC' 
  | 'EXTERNAL_API';

export interface ASTNode {
  id: string;
  name: string;
  type: NodeType;
  filePath: string;
  startLine?: number;
  endLine?: number;
  language?: string;
  metrics?: {
    loc: number;
    cyclomaticComplexity: number;
  };
  details?: Record<string, any>;
}

export type EdgeType = 
  | 'CONTAINS' 
  | 'DEFINES' 
  | 'CALLS' 
  | 'IMPORTS' 
  | 'EXTENDS' 
  | 'IMPLEMENTS' 
  | 'EXPOSES_API' 
  | 'USES_DTO' 
  | 'PERSISTS_TO' 
  | 'READS_TABLE' 
  | 'CACHE_IN' 
  | 'EMITS_EVENT';

export interface ASTEdge {
  id: string;
  source: string;
  target: string;
  type: EdgeType;
  label?: string;
}

export interface CodeGraph {
  repositoryName: string;
  nodes: ASTNode[];
  edges: ASTEdge[];
  stats: {
    totalFiles: number;
    totalClasses: number;
    totalMethods: number;
    totalAPIs: number;
    totalTables: number;
    loc: number;
    healthScore: number;
  };
}

export interface ImpactResult {
  targetFile: string;
  targetSymbol?: string;
  riskScore: number; // 0 - 100
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  compilationImpact: {
    affectedFilesCount: number;
    affectedFiles: string[];
  };
  apiImpact: {
    affectedEndpoints: Array<{
      method: string;
      path: string;
      handlerFile: string;
    }>;
  };
  databaseImpact: {
    affectedTables: string[];
    affectedQueries: string[];
  };
  frontendImpact: {
    affectedComponents: string[];
  };
  testImpact: {
    totalImpacted: number;
    highRiskCount: number;
    mediumRiskCount: number;
    lowRiskCount: number;
    confidenceScore: number;
    predictedFailureRate: number;
    failingTestSuites: string[];
    failingTestDetails: Array<{
      name: string;
      type: 'Unit Test' | 'Integration Test' | 'Database Test';
      risk: 'HIGH' | 'MEDIUM' | 'LOW';
      reason: string;
      estimatedFix: string;
    }>;
    estimatedTestFixTime: string;
  };
  summaryReasoning: string;
}

export interface CodeReviewResult {
  file: string;
  overallRating: string;
  solidViolations: Array<{
    principle: 'S' | 'O' | 'L' | 'I' | 'D';
    title: string;
    description: string;
    line: number;
  }>;
  securityIssues: Array<{
    severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
    title: string;
    cveCategory: string;
    line: number;
    recommendation: string;
  }>;
  performanceIssues: Array<{
    title: string;
    impact: string;
    line: number;
    suggestion: string;
  }>;
  refactoringDiff?: {
    original: string;
    improved: string;
  };
}

export interface TestGenResult {
  targetFile: string;
  testFramework: 'JUnit' | 'Jest' | 'PyTest' | 'Mockito';
  generatedCode: string;
  coverageEstimate: string;
}

export interface PRReviewResult {
  prId: string;
  title: string;
  author: string;
  verdict: 'APPROVE' | 'REQUEST_CHANGES' | 'COMMENT';
  riskScore: number;
  summary: string;
  architectureNotes: string[];
  securityAlerts: string[];
  inlineComments: Array<{
    file: string;
    line: number;
    comment: string;
    type: 'SECURITY' | 'PERFORMANCE' | 'CLEAN_CODE';
  }>;
}

export interface RepoScorecard {
  overallGrade: string;
  securityScore: number;
  performanceScore: number;
  maintainabilityScore: number;
  solidScore: number;
  cleanArchScore: number;
  techDebtRatio: number;
  testCoverage: number;
}
