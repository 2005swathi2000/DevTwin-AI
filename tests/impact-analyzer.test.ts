import { describe, it, expect } from "vitest";
import { analyzeSoftwareImpact, sanitizeTargetFilePath } from "../src/lib/engine/impact-analyzer";
import { SAMPLE_REPOSITORIES } from "../src/lib/engine/sample-repos";

describe("Impact Analyzer Engine", () => {
  const sampleGraph = SAMPLE_REPOSITORIES[0].graph;

  describe("Blast Radius Calculation", () => {
    it("correctly analyzes impact of core service file (PaymentService.java)", () => {
      const result = analyzeSoftwareImpact("PaymentService.java", sampleGraph);

      expect(result.targetFile).toBe("PaymentService.java");
      expect(result.riskScore).toBeGreaterThanOrEqual(60);
      expect(["HIGH", "CRITICAL"]).toContain(result.riskLevel);
      expect(result.compilationImpact.affectedFilesCount).toBeGreaterThan(0);
      expect(result.apiImpact.affectedEndpoints.length).toBeGreaterThan(0);
      expect(result.databaseImpact.affectedTables).toContain("payments");
      expect(result.frontendImpact.affectedComponents).toContain("PaymentCheckoutForm.tsx");
      expect(result.testImpact.failingTestSuites.length).toBeGreaterThanOrEqual(1);
    });

    it("evaluates safe isolated files with low or medium risk", () => {
      const result = analyzeSoftwareImpact("README.md", sampleGraph);

      expect(result.targetFile).toBe("README.md");
      expect(["LOW", "MEDIUM"]).toContain(result.riskLevel);
      expect(result.riskScore).toBeLessThanOrEqual(60);
    });

    it("properly categorizes risk level thresholds based on risk score", () => {
      const highResult = analyzeSoftwareImpact("PaymentService.java", sampleGraph);
      if (highResult.riskScore > 80) {
        expect(highResult.riskLevel).toBe("CRITICAL");
      } else if (highResult.riskScore > 60) {
        expect(highResult.riskLevel).toBe("HIGH");
      }
    });

    it("predicts failure rates and estimated fix times for test suites", () => {
      const result = analyzeSoftwareImpact("PaymentService.java", sampleGraph);
      expect(result.testImpact.confidenceScore).toBe(91);
      expect(result.testImpact.predictedFailureRate).toBe(87);
      expect(result.testImpact.failingTestDetails.length).toBeGreaterThan(0);
      expect(result.testImpact.estimatedTestFixTime).toBeDefined();
    });
  });

  describe("Path Sanitization & Security Boundary", () => {
    it("strips standard Unix and Windows directory traversal sequences", () => {
      expect(sanitizeTargetFilePath("../../../etc/passwd")).toBe("etc/passwd");
      expect(sanitizeTargetFilePath("..\\..\\windows\\system32\\calc.exe")).toBe("windows/system32/calc.exe");
    });

    it("neutralizes absolute root paths and Windows drive letter paths", () => {
      expect(sanitizeTargetFilePath("/etc/shadow")).toBe("etc/shadow");
      expect(sanitizeTargetFilePath("C:\\Windows\\System32\\cmd.exe")).toBe("Windows/System32/cmd.exe");
      expect(sanitizeTargetFilePath("D:/projects/secret.key")).toBe("projects/secret.key");
    });

    it("decodes single and double URI-encoded traversal attempts", () => {
      expect(sanitizeTargetFilePath("%2e%2e%2f%2e%2e%2fetc%2fpasswd")).toBe("etc/passwd");
      expect(sanitizeTargetFilePath("%252e%252e%252fetc%252fpasswd")).toBe("etc/passwd");
    });

    it("resolves nested and collapsed traversal bypass attempts", () => {
      expect(sanitizeTargetFilePath("....//....//etc/passwd")).toBe("etc/passwd");
      expect(sanitizeTargetFilePath("foo/../../bar/baz.java")).toBe("bar/baz.java");
    });

    it("filters null bytes and control characters", () => {
      expect(sanitizeTargetFilePath("PaymentService.java\0.exe")).toBe("PaymentService.java.exe");
      expect(sanitizeTargetFilePath("\x00\x08PaymentController.java")).toBe("PaymentController.java");
    });

    it("falls back to default file when input is empty, dots only, or non-string", () => {
      expect(sanitizeTargetFilePath("")).toBe("PaymentService.java");
      expect(sanitizeTargetFilePath("..")).toBe("PaymentService.java");
      expect(sanitizeTargetFilePath(".")).toBe("PaymentService.java");
      expect(sanitizeTargetFilePath(null as any)).toBe("PaymentService.java");
      expect(sanitizeTargetFilePath(12345 as any)).toBe("PaymentService.java");
      expect(sanitizeTargetFilePath({} as any)).toBe("PaymentService.java");
    });

    it("preserves valid in-repo relative paths", () => {
      expect(sanitizeTargetFilePath("src/main/java/PaymentService.java")).toBe("src/main/java/PaymentService.java");
      expect(sanitizeTargetFilePath("components/Dashboard.tsx")).toBe("components/Dashboard.tsx");
    });

    it("caps excessively long filenames to 255 characters", () => {
      const longName = "A".repeat(300) + ".java";
      const sanitized = sanitizeTargetFilePath(longName);
      expect(sanitized.length).toBeLessThanOrEqual(255);
    });
  });
});
