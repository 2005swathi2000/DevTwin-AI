import { describe, it, expect } from "vitest";
import { POST as chatHandler } from "../src/app/api/chat/route";
import { POST as impactHandler } from "../src/app/api/impact/route";
import { MAX_CHAT_QUERY_LENGTH } from "../src/lib/engine/ai-service";

describe("API Route Handlers", () => {
  describe("POST /api/chat", () => {
    it("returns 400 when request body is malformed JSON", async () => {
      const req = new Request("http://localhost:3000/api/chat", {
        method: "POST",
        body: "{ bad json",
        headers: { "Content-Type": "application/json" },
      });

      const res = await chatHandler(req);
      const data = await res.json();

      expect(res.status).toBe(400);
      expect(data.error).toContain("Invalid JSON payload");
    });

    it("returns 400 when query parameter is missing", async () => {
      const req = new Request("http://localhost:3000/api/chat", {
        method: "POST",
        body: JSON.stringify({}),
        headers: { "Content-Type": "application/json" },
      });

      const res = await chatHandler(req);
      const data = await res.json();

      expect(res.status).toBe(400);
      expect(data.error).toContain("Query parameter is required");
    });

    it("returns 400 when query is whitespace only", async () => {
      const req = new Request("http://localhost:3000/api/chat", {
        method: "POST",
        body: JSON.stringify({ query: "   \n\t  " }),
        headers: { "Content-Type": "application/json" },
      });

      const res = await chatHandler(req);
      const data = await res.json();

      expect(res.status).toBe(400);
      expect(data.error).toBe("Query cannot be empty");
    });

    it("returns 400 when query exceeds maximum length", async () => {
      const hugeQuery = "A".repeat(MAX_CHAT_QUERY_LENGTH + 10);
      const req = new Request("http://localhost:3000/api/chat", {
        method: "POST",
        body: JSON.stringify({ query: hugeQuery }),
        headers: { "Content-Type": "application/json" },
      });

      const res = await chatHandler(req);
      const data = await res.json();

      expect(res.status).toBe(400);
      expect(data.error).toContain(`exceeds maximum length of ${MAX_CHAT_QUERY_LENGTH}`);
    });

    it("returns 200 with response from local engine for valid queries", async () => {
      const req = new Request("http://localhost:3000/api/chat", {
        method: "POST",
        body: JSON.stringify({ query: "What are the payment endpoints?" }),
        headers: { "Content-Type": "application/json" },
      });

      const res = await chatHandler(req);
      const data = await res.json();

      expect(res.status).toBe(200);
      expect(data.sender).toBe("ai");
      expect(typeof data.text).toBe("string");
      expect(data.text.length).toBeGreaterThan(0);
    });
  });

  describe("POST /api/impact", () => {
    it("returns 400 when request body is malformed JSON", async () => {
      const req = new Request("http://localhost:3000/api/impact", {
        method: "POST",
        body: "invalid-json",
        headers: { "Content-Type": "application/json" },
      });

      const res = await impactHandler(req);
      const data = await res.json();

      expect(res.status).toBe(400);
      expect(data.error).toContain("Invalid JSON payload");
    });

    it("returns 400 when targetFile is not a string", async () => {
      const req = new Request("http://localhost:3000/api/impact", {
        method: "POST",
        body: JSON.stringify({ targetFile: 12345 }),
        headers: { "Content-Type": "application/json" },
      });

      const res = await impactHandler(req);
      const data = await res.json();

      expect(res.status).toBe(400);
      expect(data.error).toBe("targetFile must be a string");
    });

    it("sanitizes path traversal attempts and returns 200 with impact analysis", async () => {
      const req = new Request("http://localhost:3000/api/impact", {
        method: "POST",
        body: JSON.stringify({ targetFile: "../../../PaymentService.java" }),
        headers: { "Content-Type": "application/json" },
      });

      const res = await impactHandler(req);
      const data = await res.json();

      expect(res.status).toBe(200);
      expect(data.targetFile).toBe("PaymentService.java");
      expect(data.riskLevel).toBeDefined();
      expect(data.riskScore).toBeGreaterThanOrEqual(0);
      expect(data.compilationImpact).toBeDefined();
      expect(data.apiImpact).toBeDefined();
      expect(data.databaseImpact).toBeDefined();
      expect(data.testImpact).toBeDefined();
    });
  });
});
