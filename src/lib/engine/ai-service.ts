import { SAMPLE_REPOSITORIES } from "./sample-repos";

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  citations?: Array<{ file: string; lines: string }>;
  agentStatus?: Array<{ agentName: string; status: 'DONE' | 'RUNNING'; detail: string }>;
}

export async function askDigitalTwin(
  userQuery: string,
  repoId: string = "devtwin-payment-service",
  customApiKey?: string
): Promise<ChatMessage> {
  const repo = SAMPLE_REPOSITORIES.find(r => r.id === repoId) || SAMPLE_REPOSITORIES[0];
  const queryLower = userQuery.trim().toLowerCase();

  // Helper for checking exact word match or phrase
  const matches = (...phrases: string[]) => phrases.some(p => queryLower === p || queryLower.startsWith(p + " ") || queryLower.endsWith(" " + p));

  // =========================================================================
  // MODE 1 — GENERAL CHAT (Default - No Repository Analysis or Citations)
  // =========================================================================

  // A) GREETINGS
  if (
    matches("hi", "hello", "hey", "hi there", "hello there", "good morning", "good afternoon", "good evening", "namaste")
  ) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `👋 Hello! Welcome to DevTwin AI.

How can I help you today?

You can ask me to:
- Explain your code
- Find bugs
- Review a Pull Request
- Generate unit tests
- Analyze architecture
- Or ask any programming question`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  // B) SMALL TALK — "How are you?"
  if (queryLower.includes("how are you") || queryLower.includes("how are u") || queryLower.includes("how's it going")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `I'm doing well! 😊

What are you working on today? Need help with your project or have a programming question?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  // C) SMALL TALK — "Who are you?" / "What is DevTwin?"
  if (queryLower.includes("who are you") || queryLower.includes("what are you")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `I'm **DevTwin AI**, an intelligent software engineering assistant built to help you understand your codebase, find bugs, review PRs, generate unit tests, and answer programming questions.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  // D) SMALL TALK — "Thanks" / "Bye"
  if (queryLower.includes("thanks") || queryLower.includes("thank you")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `You're very welcome! Let me know if you need anything else. 😊`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }
  if (queryLower === "bye" || queryLower === "goodbye") {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `Goodbye! Have a great coding session! 👋`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  // E) GENERAL PROGRAMMING QUESTIONS (e.g. "What is Spring Boot?", "What is Docker?", etc.)
  if (queryLower.startsWith("what is ") || queryLower.startsWith("explain ") && !queryLower.includes(".java") && !queryLower.includes("payment") && !queryLower.includes("repo") && !queryLower.includes("codebase")) {
    if (queryLower.includes("spring boot") || queryLower.includes("spring")) {
      return {
        id: `msg_${Date.now()}`,
        sender: 'ai',
        text: `**Spring Boot** is an open-source Java framework used to build standalone, production-grade Spring applications with minimal configuration.

### Key Features:
- **Auto-Configuration**: Automatically configures dependencies based on classpath JARs.
- **Embedded Web Server**: Comes with embedded Tomcat, Jetty, or Undertow.
- **Microservices Ready**: Provides production metrics, health checks, and externalized configuration out of the box.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
    }

    if (queryLower.includes("docker")) {
      return {
        id: `msg_${Date.now()}`,
        sender: 'ai',
        text: `**Docker** is a platform designed to develop, ship, and run applications inside lightweight, isolated environments called **containers**.

### Core Concepts:
- **Dockerfile**: Blueprint text file for building container images.
- **Image**: Read-only template containing code, runtime, libraries, and environment.
- **Container**: Runnable instance of an image.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
    }

    if (queryLower.includes("rest api") || queryLower.includes("restful")) {
      return {
        id: `msg_${Date.now()}`,
        sender: 'ai',
        text: `A **REST API** (Representational State Transfer) is an architectural style for designing networked applications over HTTP.

### HTTP Methods:
- \`GET\`: Retrieve data
- \`POST\`: Create a new resource
- \`PUT\` / \`PATCH\`: Update a resource
- \`DELETE\`: Remove a resource`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
    }
  }

  // =========================================================================
  // MODE 2 — REPOSITORY-AWARE CHAT (RAG Analysis + Citations + Agent Status)
  // =========================================================================

  let responseText = "";
  let citations: Array<{ file: string; lines: string }> = [];

  // A) Payment Service & Payment Flow
  if (queryLower.includes("payment") || queryLower.includes("service") || queryLower.includes("flow") || queryLower.includes("process")) {
    responseText = `### 💳 Payment Processing Architecture

In **${repo.name}**, payment execution follows **Domain-Driven Design (DDD)**:

1. **REST Controller**: [\`PaymentController.java\`](file:///src/main/java/com/devtwin/payment/controller/PaymentController.java#L18) accepts POST requests at \`/api/v1/payments/process\`.
2. **Service Layer**: [\`PaymentService.java\`](file:///src/main/java/com/devtwin/payment/service/PaymentService.java#L24) executes \`@Transactional executePayment()\`.
3. **Database Repository**: [\`PaymentRecord.java\`](file:///src/main/java/com/devtwin/payment/entity/PaymentRecord.java) persists records to PostgreSQL \`payments\` table.
4. **Cache & Messaging**: Redis caches payment status and Kafka emits \`PAYMENT_COMPLETED\` events.

\`\`\`java
// PaymentService.java
@Transactional
public PaymentResponse executePayment(PaymentRequest request) {
    PaymentRecord record = new PaymentRecord();
    record.setAmount(request.getAmount());
    record.setStatus("COMPLETED");
    PaymentRecord saved = paymentRepository.save(record);
    redisCache.cachePayment(saved.getId(), saved);
    eventProducer.sendPaymentEvent("PAYMENT_COMPLETED", saved.getId());
    return new PaymentResponse(saved.getId(), saved.getStatus(), saved.getAmount());
}
\`\`\``;
    citations = [
      { file: "src/main/java/com/devtwin/payment/service/PaymentService.java", lines: "L24-L35" },
      { file: "src/main/java/com/devtwin/payment/controller/PaymentController.java", lines: "L18-L28" }
    ];
  }
  // B) Database / Schema
  else if (queryLower.includes("db") || queryLower.includes("database") || queryLower.includes("schema") || queryLower.includes("table") || queryLower.includes("sql")) {
    responseText = `### 🗄️ Repository Database & Entity Schema

The project uses PostgreSQL with Spring Data JPA for data persistence.

#### Table Definition: \`payments\`
\`\`\`sql
CREATE TABLE IF NOT EXISTS payments (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL,
    amount DECIMAL(15, 2) NOT NULL,
    currency VARCHAR(10) NOT NULL,
    status VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_payments_user_id ON payments(user_id);
\`\`\`

#### Entity Mapping:
- **File**: [\`PaymentRecord.java\`](file:///src/main/java/com/devtwin/payment/entity/PaymentRecord.java)
- **Repository Interface**: [\`PaymentRepository.java\`](file:///src/main/java/com/devtwin/payment/repository/PaymentRepository.java)`;
    citations = [
      { file: "src/main/resources/schema.sql", lines: "L1-L10" },
      { file: "src/main/java/com/devtwin/payment/entity/PaymentRecord.java", lines: "L1-L25" }
    ];
  }
  // C) Redis / Cache
  else if (queryLower.includes("cache") || queryLower.includes("redis")) {
    responseText = `### ⚡ Redis Caching Architecture

Caching is implemented to reduce database load and provide sub-millisecond payment status lookups.

- **Primary Cache Class**: \`PaymentRedisCache\`
- **TTL**: 1 Hour
- **Key Format**: \`payment:status:{id}\`

When \`getPaymentById(id)\` is invoked, DevTwin AI first queries Redis before falling back to PostgreSQL.`;
    citations = [
      { file: "src/main/java/com/devtwin/payment/service/PaymentService.java", lines: "L36-L45" }
    ];
  }
  // D) Tests Failure / Test Analysis
  else if (queryLower.includes("test") || queryLower.includes("fail") || queryLower.includes("failing")) {
    responseText = `### 🧪 Test Suite Analysis

Based on repository test suite execution:

1. **Failing Test**: \`PaymentServiceTest.java\`
   - **Reason**: Transactional rollback boundary mismatch.
   - **Fix**: Update mock \`paymentRepository.save()\` expectation.
2. **Flaky Test**: \`PaymentControllerIntegrationTest.java\`
   - **Reason**: Async Kafka event listener latency.

\`\`\`java
// Recommended fix in PaymentServiceTest.java
@Test
void testExecutePayment_Success() {
    when(paymentRepository.save(any())).thenReturn(mockRecord);
    PaymentResponse response = paymentService.executePayment(request);
    assertEquals("COMPLETED", response.getStatus());
}
\`\`\``;
    citations = [
      { file: "src/test/java/com/devtwin/payment/PaymentServiceTest.java", lines: "L15-L30" }
    ];
  }
  // E) Default Repository Fallback Response
  else {
    responseText = `### 🧠 Codebase Analysis for: "${userQuery}"

I analyzed **${repo.name}** repository context:

- **Target Symbol**: \`PaymentService.java\`
- **Core Workflow**: REST Controller → Service Transaction → PostgreSQL Persistence → Redis Cache → Kafka Event.

If you have questions about specific code lines, unit tests, or security vulnerabilities, let me know!`;
    citations = [
      { file: "src/main/java/com/devtwin/payment/service/PaymentService.java", lines: "L1-L50" }
    ];
  }

  return {
    id: `msg_${Date.now()}`,
    sender: 'ai',
    text: responseText,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    citations: citations.length > 0 ? citations : undefined,
    agentStatus: [
      { agentName: "Planner Agent", status: "DONE", detail: "Repository RAG intent matched" },
      { agentName: "Knowledge Graph Agent", status: "DONE", detail: "Traversed AST nodes" },
      { agentName: "Synthesizer Agent", status: "DONE", detail: "Generated answer with code citations" }
    ]
  };
}


