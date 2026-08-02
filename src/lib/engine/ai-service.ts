import { SAMPLE_REPOSITORIES } from "./sample-repos";

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  citations?: Array<{ file: string; lines: string }>;
}

export async function askDigitalTwin(
  userQuery: string,
  repoId: string = "devtwin-payment-service",
  customApiKey?: string
): Promise<ChatMessage> {
  const repo = SAMPLE_REPOSITORIES.find(r => r.id === repoId) || SAMPLE_REPOSITORIES[0];
  const queryLower = userQuery.trim().toLowerCase();

  // Helper for checking query terms
  const matchesKeyword = (...words: string[]) => words.some(w => queryLower.includes(w));
  const exactMatch = (...words: string[]) => words.some(w => queryLower === w || queryLower === w + "!");

  // =========================================================================
  // MODE 1 — GENERAL AI ASSISTANT (Default - Pure ChatGPT Behavior)
  // No RAG, No AST, No Citations, No Internal Agent Mentions
  // =========================================================================

  // A) GREETINGS
  if (exactMatch("hi", "hello", "hey", "hi there", "hello there", "good morning", "good evening", "namaste")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `Hello! 👋

How can I help you today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  // B) SMALL TALK — "How are you?"
  if (matchesKeyword("how are you", "how are u", "how is it going", "how's it going")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `I'm doing well! 😊

What are you working on today? Need help with your project or have a programming question?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  // C) SMALL TALK — "Who are you?" / "What is DevTwin?"
  if (matchesKeyword("who are you", "what are you", "what is devtwin")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `I'm **DevTwin AI**, an intelligent software engineering assistant built to help you understand your codebase, find bugs, review PRs, generate unit tests, and answer programming questions.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  // D) SMALL TALK — "Thanks" / "Bye"
  if (matchesKeyword("thanks", "thank you")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `You're very welcome! Let me know if you need anything else. 😊`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }
  if (exactMatch("bye", "goodbye")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `Goodbye! Have a great coding session! 👋`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  // E) GENERAL PROGRAMMING & TECH CONCEPTS
  if (matchesKeyword("what is git", "explain git")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `**Git** is a distributed version control system used to track changes in source code. It allows developers to collaborate, manage versions, create branches, merge changes, and maintain project history efficiently.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  if (matchesKeyword("what is github", "explain github")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `**GitHub** is a cloud platform that hosts Git repositories. It helps developers collaborate, review code, manage pull requests, track issues, and automate workflows using GitHub Actions.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  if (matchesKeyword("what is spring boot", "explain spring boot")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `**Spring Boot** is a Java framework that helps you build production-ready applications quickly by reducing boilerplate configuration. It provides auto-configuration, embedded web servers (Tomcat/Jetty), and microservices support out of the box.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  if (matchesKeyword("what is docker", "explain docker")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `**Docker** is an open-source platform designed to develop, ship, and run applications inside lightweight, isolated environments called **containers**. Containers package code, runtime, system tools, and libraries together.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  if (matchesKeyword("what is kubernetes", "explain kubernetes", "what is k8s")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `**Kubernetes (K8s)** is an open-source container orchestration system for automating application deployment, scaling, load balancing, and management of containerized workloads across clusters.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  if (matchesKeyword("rest vs graphql", "rest and graphql", "difference between rest and graphql")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `### REST vs GraphQL

- **REST API**: Uses multiple HTTP endpoints returning fixed data structures per resource. Can suffer from over-fetching or under-fetching data.
- **GraphQL**: Uses a single endpoint where clients specify exact fields required in a query request, optimizing payload size.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  if (matchesKeyword("python vs java", "java vs python")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `### Python vs Java

- **Python**: Dynamically typed, interpreted, clean syntax. Ideal for AI/ML, data analysis, scripting, and rapid web prototyping.
- **Java**: Statically typed, compiled to JVM bytecode, highly structured. Best for large-scale enterprise backends and high-concurrency systems.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  if (matchesKeyword("react hooks", "explain react hooks")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `**React Hooks** are built-in functions that let functional components manage state and side effects without writing class components (e.g., \`useState\`, \`useEffect\`, \`useContext\`, \`useMemo\`, \`useCallback\`).`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  // Detect if question is explicitly repository-related
  const isRepoRelated = matchesKeyword(
    "repo", "repository", "codebase", "this project", "this file", "this class", "this method", "this function",
    "paymentservice", "paymentcontroller", "paymentrepository", "paymentrecord", "payments table", "schema.sql",
    ".java", ".sql", "failing test", "unit test", "pull request", "review pr", "bug in", "error in", "impact",
    "security scan", "dependency graph"
  );

  // If query is NOT repository-related and NOT matched above, provide a natural ChatGPT response
  if (!isRepoRelated) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `Regarding your question: **"${userQuery}"**

I'm happy to help! Could you provide a bit more context on what specific details or code example you're looking for?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  // =========================================================================
  // MODE 2 — REPOSITORY ASSISTANT (Activated for Codebase Queries)
  // Clean natural answers with exact file context
  // =========================================================================

  let responseText = "";
  let citations: Array<{ file: string; lines: string }> = [];

  // A) Payment Service & Flow
  if (matchesKeyword("paymentservice", "payment", "flow", "process")) {
    responseText = `In \`PaymentService.java\`, the payment validation happens before database persistence.

### Key Execution Steps:
1. **Controller Layer**: [\`PaymentController.java\`](file:///src/main/java/com/devtwin/payment/controller/PaymentController.java#L18) receives \`PaymentRequest\` DTO.
2. **Service Layer**: [\`PaymentService.java\`](file:///src/main/java/com/devtwin/payment/service/PaymentService.java#L24) executes \`@Transactional executePayment()\`.
3. **Database Layer**: [\`PaymentRecord.java\`](file:///src/main/java/com/devtwin/payment/entity/PaymentRecord.java) persists record to PostgreSQL \`payments\` table.
4. **Cache & Event Stream**: Redis caches record and Kafka publishes \`PAYMENT_COMPLETED\` event to \`payment-events\` topic.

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
      { file: "src/main/java/com/devtwin/payment/service/PaymentService.java", lines: "L24-L35" }
    ];
  }
  // B) Database & Schema
  else if (matchesKeyword("db", "database", "schema", "table", "sql")) {
    responseText = `In the database schema (\`schema.sql\`), payments are stored in the PostgreSQL \`payments\` table:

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

Entity mapping is handled in [\`PaymentRecord.java\`](file:///src/main/java/com/devtwin/payment/entity/PaymentRecord.java).`;
    citations = [
      { file: "src/main/resources/schema.sql", lines: "L1-L10" }
    ];
  }
  // C) Unit Tests & Failing Tests
  else if (matchesKeyword("test", "failing", "fail", "unit tests")) {
    responseText = `In \`PaymentServiceTest.java\`, the test suite verifies transactional payment execution.

If unit tests are failing, the root cause is usually a missing mock expectation for \`paymentRepository.save()\`:

\`\`\`java
// PaymentServiceTest.java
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
  // D) Default Codebase Response
  else {
    responseText = `In \`PaymentService.java\`, the payment processing microservice handles transaction verification, PostgreSQL persistence, Redis caching, and Kafka event streaming.`;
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
  };
}
