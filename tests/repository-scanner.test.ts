import { describe, it, expect } from "vitest";
import { buildGraphFromFiles } from "../src/lib/engine/repository-scanner";
import { SAMPLE_REPOSITORIES } from "../src/lib/engine/sample-repos";
import { getSamplePRReviews, getDecisionReplays } from "../src/lib/engine/pr-reviewer";

describe("Repository Scanner & Knowledge Graph Engine", () => {
  describe("Multi-File Graph Assembly", () => {
    const files = [
      {
        path: "OrderController.java",
        content: `
package com.example;
import org.springframework.web.bind.annotation.PostMapping;

public class OrderController {
    private OrderService orderService;

    @PostMapping("/api/v1/orders")
    public void createOrder() {
        orderService.processOrder();
    }
}
`,
      },
      {
        path: "OrderService.java",
        content: `
package com.example;

public class OrderService {
    public void processOrder() {
        System.out.println("Processing");
    }

    public void internalHelper() {
        System.out.println("Helper");
    }
}
`,
      },
      {
        path: "schema.sql",
        content: `CREATE TABLE orders (id INT PRIMARY KEY, total DECIMAL);`,
      },
    ];

    it("scans files, generates AST nodes, and calculates repository statistics", () => {
      const graph = buildGraphFromFiles("TestRepo", files);

      expect(graph.repositoryName).toBe("TestRepo");
      expect(graph.stats.totalFiles).toBe(3);
      expect(graph.stats.totalClasses).toBeGreaterThanOrEqual(2);
      expect(graph.stats.totalMethods).toBeGreaterThanOrEqual(2);
      expect(graph.stats.totalAPIs).toBe(1);
      expect(graph.stats.totalTables).toBe(1);
      expect(graph.stats.loc).toBeGreaterThan(10);
      expect(graph.stats.healthScore).toBeGreaterThan(0);
    });

    it("links cross-file CALLS edges between callers and callees across different files", () => {
      const graph = buildGraphFromFiles("TestRepo", files);
      const callEdges = graph.edges.filter((e) => e.type === "CALLS");

      expect(callEdges.length).toBeGreaterThan(0);
      expect(callEdges.some((e) => e.target.toLowerCase().includes("processorder"))).toBe(true);

      // Verify no self-referential cross-file edges exist between methods in the same file
      const sameFileCall = callEdges.find((e) => {
        const sourceNode = graph.nodes.find((n) => n.id === e.source);
        const targetNode = graph.nodes.find((n) => n.id === e.target);
        return sourceNode && targetNode && sourceNode.filePath === targetNode.filePath;
      });
      expect(sameFileCall).toBeUndefined();
    });

    it("deduplicates nodes and edges to maintain graph DAG integrity", () => {
      const graph = buildGraphFromFiles("TestRepo", files);
      const nodeIds = graph.nodes.map((n) => n.id);
      const uniqueNodeIds = new Set(nodeIds);

      expect(nodeIds.length).toBe(uniqueNodeIds.size);

      const edgeIds = graph.edges.map((e) => e.id);
      const uniqueEdgeIds = new Set(edgeIds);
      expect(edgeIds.length).toBe(uniqueEdgeIds.size);
    });
  });

  describe("Complex Graph Edge Cases", () => {
    it("handles empty repository file arrays gracefully", () => {
      const graph = buildGraphFromFiles("EmptyRepo", []);

      expect(graph.repositoryName).toBe("EmptyRepo");
      expect(graph.stats.totalFiles).toBe(0);
      expect(graph.stats.totalClasses).toBe(0);
      expect(graph.stats.totalMethods).toBe(0);
      expect(graph.stats.loc).toBe(0);
      expect(graph.stats.healthScore).toBe(100);
      expect(graph.nodes.length).toBe(0);
      expect(graph.edges.length).toBe(0);
    });

    it("handles cyclic cross-file dependencies without infinite loops or crashes", () => {
      const cyclicFiles = [
        {
          path: "ServiceA.java",
          content: `
public class ServiceA {
    private ServiceB b;
    public void methodA() {
        b.methodB();
    }
}
`,
        },
        {
          path: "ServiceB.java",
          content: `
public class ServiceB {
    private ServiceA a;
    public void methodB() {
        a.methodA();
    }
}
`,
        },
      ];

      const graph = buildGraphFromFiles("CyclicRepo", cyclicFiles);
      const callEdges = graph.edges.filter((e) => e.type === "CALLS");

      // Both A->B and B->A edges should be recorded
      expect(callEdges.length).toBeGreaterThanOrEqual(2);
      expect(callEdges.some((e) => e.target.includes("methodB"))).toBe(true);
      expect(callEdges.some((e) => e.target.includes("methodA"))).toBe(true);
    });

    it("prevents partial substring false-positive method matching", () => {
      const filesWithSubstrings = [
        {
          path: "Caller.java",
          content: `
public class Caller {
    public void execute() {
        // Contains substrings together and prune without invoking target methods
        String msg = "altogether prune";
    }
}
`,
        },
        {
          path: "Target.java",
          content: `
public class Target {
    public void get() {}
    public void run() {}
}
`,
        },
      ];

      const graph = buildGraphFromFiles("SubstringRepo", filesWithSubstrings);
      const callEdges = graph.edges.filter((e) => e.type === "CALLS");

      // Since Caller.java does NOT call get() or run(), no CALLS edges should be created
      expect(callEdges.length).toBe(0);
    });

    it("gracefully ignores unresolved references to undefined external methods", () => {
      const fileWithExternalCalls = [
        {
          path: "Standalone.java",
          content: `
public class Standalone {
    public void doWork() {
        ExternalLibrary.doSomethingExternal();
    }
}
`,
        },
      ];

      const graph = buildGraphFromFiles("ExternalRepo", fileWithExternalCalls);
      const callEdges = graph.edges.filter((e) => e.type === "CALLS");

      // ExternalLibrary is not in files, so no broken edge is created
      expect(callEdges.length).toBe(0);
    });
  });

  describe("Pre-Indexed Sample Repositories Integrity", () => {
    it("ensures all sample repositories are well-formed and indexed", () => {
      expect(SAMPLE_REPOSITORIES.length).toBeGreaterThanOrEqual(1);

      SAMPLE_REPOSITORIES.forEach((repo) => {
        expect(repo.id).toBeDefined();
        expect(repo.name).toBeDefined();
        expect(repo.graph).toBeDefined();
        expect(repo.graph.nodes.length).toBeGreaterThan(0);
        expect(repo.graph.edges.length).toBeGreaterThan(0);
        expect(repo.files.length).toBeGreaterThan(0);
      });
    });
  });

  describe("PR Reviews and Architectural Decision Replays", () => {
    it("provides structured PR reviews with verdicts and security alerts", () => {
      const reviews = getSamplePRReviews();
      expect(reviews.length).toBeGreaterThan(0);

      const sample = reviews[0];
      expect(sample.prId).toBe("PR-402");
      expect(["APPROVE", "REQUEST_CHANGES", "COMMENT"]).toContain(sample.verdict);
      expect(sample.inlineComments.length).toBeGreaterThan(0);
    });

    it("provides historical decision replays with quantitative latency metrics", () => {
      const decisions = getDecisionReplays();
      expect(decisions.length).toBeGreaterThan(0);

      const redisDecision = decisions.find((d) => d.id === "dec-01");
      expect(redisDecision).toBeDefined();
      expect(redisDecision?.topic).toContain("Redis");
      expect(redisDecision?.problemSolved).toContain("145ms");
      expect(redisDecision?.decisionRationale).toContain("1.8ms");
    });
  });
});
