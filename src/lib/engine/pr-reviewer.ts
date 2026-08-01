import { PRReviewResult } from "./types";

export interface DecisionReplay {
  id: string;
  question: string;
  topic: string;
  commitHash: string;
  author: string;
  date: string;
  prNumber: number;
  problemSolved: string;
  decisionRationale: string;
  modifiedFiles: string[];
  affectedServices: string[];
}

export function getSamplePRReviews(): PRReviewResult[] {
  return [
    {
      prId: "PR-402",
      title: "Feature: Add Redis Caching and Kafka Event Producer to PaymentService",
      author: "2005swathi2000",
      verdict: "APPROVE",
      riskScore: 35,
      summary: "Introduces Redis L2 caching for payment lookups and publishes async events to Kafka. High performance impact with clean fallback handling.",
      architectureNotes: [
        "Follows Single Responsibility Principle (SRP) by delegating cache management to PaymentRedisCache.",
        "Transactional boundary (@Transactional) properly encompasses DB save and cache update."
      ],
      securityAlerts: [
        "Ensure Redis connection uses TLS in production deployment configuration."
      ],
      inlineComments: [
        {
          file: "src/main/java/com/devtwin/payment/service/PaymentService.java",
          line: 28,
          comment: "Good use of @Transactional. Consider adding a fallback if Redis cache is temporarily down to avoid throwing uncaught Redis exceptions.",
          type: "PERFORMANCE"
        },
        {
          file: "src/main/resources/schema.sql",
          line: 8,
          comment: "Index idx_payments_user_id will significantly improve user query response times under high concurrency.",
          type: "PERFORMANCE"
        }
      ]
    }
  ];
}

export function getDecisionReplays(): DecisionReplay[] {
  return [
    {
      id: "dec-01",
      question: "Why was Redis introduced to PaymentService?",
      topic: "Redis Caching Strategy",
      commitHash: "7a8b9c2",
      author: "2005swathi2000",
      date: "2026-07-15",
      prNumber: 402,
      problemSolved: "High database read latency (145ms P99) under peak checkout loads due to repeated query lookups on the payments table.",
      decisionRationale: "Introduced Redis L2 caching with a 15-minute TTL. Reduced payment status lookup latency from 145ms to 1.8ms (98.7% latency reduction).",
      modifiedFiles: [
        "src/main/java/com/devtwin/payment/service/PaymentService.java",
        "src/main/java/com/devtwin/payment/cache/PaymentRedisCache.java"
      ],
      affectedServices: [
        "PaymentService",
        "OrderCheckoutService"
      ]
    },
    {
      id: "dec-02",
      question: "Why did we switch to Kafka Event Streaming?",
      topic: "Event-Driven Microservices Architecture",
      commitHash: "3f4e5d6",
      author: "Swathi H",
      date: "2026-06-20",
      prNumber: 388,
      problemSolved: "Synchronous HTTP calls from PaymentService to NotificationService caused HTTP connection pool exhaustion during flash sales.",
      decisionRationale: "Decoupled PaymentService and NotificationService using asynchronous Apache Kafka event topics ('payment-events'). Eliminates cascading HTTP timeouts.",
      modifiedFiles: [
        "src/main/java/com/devtwin/payment/kafka/PaymentEventProducer.java"
      ],
      affectedServices: [
        "PaymentService",
        "NotificationService",
        "AnalyticsService"
      ]
    }
  ];
}
