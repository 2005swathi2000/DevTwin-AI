import { describe, it, expect, vi } from "vitest";
import { askDigitalTwin } from "../src/lib/engine/ai-service";

describe("Digital Twin AI Engine", () => {
  describe("Offline Deterministic Intent & Response Routing", () => {
    it("handles standard greetings with friendly conversational responses", async () => {
      const response = await askDigitalTwin("Hi", "devtwin-payment-service");
      expect(response.sender).toBe("ai");
      expect(response.text.toLowerCase()).toContain("devtwin ai");
    });

    it("handles gratitude and farewells gracefully", async () => {
      const thanks = await askDigitalTwin("Thank you so much!", "devtwin-payment-service");
      expect(thanks.text).toContain("welcome");

      const bye = await askDigitalTwin("Bye", "devtwin-payment-service");
      expect(bye.text.toLowerCase()).toContain("goodbye");
    });

    it("answers casual small talk questions without technical dump", async () => {
      const response = await askDigitalTwin("Who are you?", "devtwin-payment-service");
      expect(response.text).toContain("DevTwin AI");
      expect(response.text).toContain("software engineering assistant");
    });

    it("provides specific repository architectural explanations with citations", async () => {
      const response = await askDigitalTwin("Explain PaymentService", "devtwin-payment-service");
      expect(response.text).toContain("PaymentService");
      expect(response.citations).toBeDefined();
      expect(response.citations?.length).toBeGreaterThan(0);
      expect(response.citations?.[0].file).toContain("PaymentService.java");
    });

    it("answers database schema queries with table and relationship details", async () => {
      const response = await askDigitalTwin("Show database schema", "devtwin-payment-service");
      expect(response.text.toLowerCase()).toContain("payments");
      expect(response.text).toContain("PostgreSQL");
    });

    it("answers caching questions accurately (Redis L2 caching)", async () => {
      const response = await askDigitalTwin("Where is Redis caching used?", "devtwin-payment-service");
      expect(response.text).toContain("Redis");
      expect(response.text).toContain("PaymentRedisCache");
    });

    it("answers general programming questions (e.g. Git vs GitHub)", async () => {
      const response = await askDigitalTwin("Difference between Git and GitHub?", "devtwin-payment-service");
      expect(response.text).toContain("Git");
      expect(response.text).toContain("GitHub");
    });

    it("gracefully handles empty or whitespace queries", async () => {
      const empty = await askDigitalTwin("   ", "devtwin-payment-service");
      expect(empty.text).toContain("Please provide a question");
    });
  });

  describe("Timeout & Fallback Resilience", () => {
    it("safely falls back to local engine when given an invalid API key", async () => {
      const response = await askDigitalTwin(
        "Explain PaymentService",
        "devtwin-payment-service",
        "invalid_key_for_testing"
      );
      expect(response.sender).toBe("ai");
      expect(response.text).toBeDefined();
      expect(response.text.length).toBeGreaterThan(0);
    });

    it("aborts hung requests via timeout parameter and yields fallback response", async () => {
      // Extremely short 1ms timeout forces client-side abort
      const response = await askDigitalTwin(
        "Explain PaymentService",
        "devtwin-payment-service",
        "test_key",
        1
      );
      expect(response.sender).toBe("ai");
      expect(response.text).toBeDefined();
    });

    it("does not leak API keys into responses or unhandled exceptions", async () => {
      const sensitiveKey = "AIzaSyFakeSecretKeyForTesting1234567";
      const warnSpy = vi.spyOn(console, "warn");

      const response = await askDigitalTwin(
        "Explain PaymentService",
        "devtwin-payment-service",
        sensitiveKey
      );

      // Verify response does not leak the key
      expect(response.text).not.toContain(sensitiveKey);

      // Verify console warnings redacting key
      warnSpy.mock.calls.forEach((args) => {
        args.forEach((arg) => {
          if (typeof arg === "string") {
            expect(arg).not.toContain(sensitiveKey);
          }
        });
      });

      warnSpy.mockRestore();
    });
  });
});
