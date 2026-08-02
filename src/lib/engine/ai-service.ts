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

  let responseText = "";
  let citations: Array<{ file: string; lines: string }> = [];

  // 1. Handle Greetings (Exact match or starting with hi/hello)
  if (
    queryLower === "hi" ||
    queryLower === "hello" ||
    queryLower === "hey" ||
    queryLower === "hi there" ||
    queryLower === "hello there" ||
    queryLower === "good morning" ||
    queryLower === "good afternoon" ||
    queryLower === "good evening font" ||
    queryLower.startsWith("hi ") ||
    queryLower.startsWith("hello ")
  ) {
    responseText = "Hello, What can I help you today?";
  }
  // 2. Handle Questions about Payment Service / Flow
  else if (queryLower.includes("payment") || queryLower.includes("service") || queryLower.includes("flow") || queryLower.includes("process")) {
    responseText = `### 💳 Payment Processing Architecture

In **${repo.name}**, payment execution follows **Domain-Driven Design (DDD)** and clean layered architecture:

1. **REST Controller**: [\`PaymentController.java\`](file:///src/main/java/com/devtwin/payment/controller/PaymentController.java#L18) accepts incoming POST requests at \`/api/v1/payments/process\`.
2. **Business Service Layer**: [\`PaymentService.java\`](file:///src/main/java/com/devtwin/payment/service/PaymentService.java#L24) executes \`@Transactional executePayment()\`.
3. **Database Repository**: [\`PaymentRecord.java\`](file:///src/main/java/com/devtwin/payment/entity/PaymentRecord.java) persists transaction status to the PostgreSQL \`payments\` table.
4. **Cache & Event Stream**:
   - Redis caches payment IDs for fast retrieval (\`PaymentRedisCache\`).
   - Kafka emits a \`PAYMENT_COMPLETED\` event to the \`payment-events\` topic.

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
  // 3. Handle Database / Schema / SQL Queries
  else if (queryLower.includes("db") || queryLower.includes("database") || queryLower.includes("schema") || queryLower.includes("table") || queryLower.includes("sql")) {
    responseText = `### 🗄️ Database & Entity Schema

The project uses PostgreSQL with Spring Data JPA for persistence.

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
  // 4. Handle Caching & Redis
  else if (queryLower.includes("cache") || queryLower.includes("redis")) {
    responseText = `### ⚡ Redis Caching Architecture

Caching is implemented to reduce database load and provide sub-millisecond payment status lookups.

- **Primary Cache Class**: \`PaymentRedisCache\`
- **TTL**: 1 Hour
- **Key Format**: \`payment:status:{id}\`

When \`getPaymentById(id)\` is invoked, DevTwin AI first queries Redis before falling back to PostgreSQL.`;
    citations = [
      { file: "src/main/java/com/devtwin/payment/service/PaymentService.java", lines: "L36-L45 font-mono" }
    ];
  }
  // 5. Handle General AI & Coding Assistant Questions
  else if (queryLower.includes("who are you") || queryLower.includes("what is devtwin") || queryLower.includes("help") || queryLower.includes("what can you do")) {
    responseText = `Hello! I am **DevTwin AI**, your Software Engineer Digital Twin.

I can help you with:
1. **Codebase Understanding**: Ask me how any file, class, method, or API works.
2. **Impact Analysis**: Find out what will break before you commit code.
3. **Unit Test Generation**: Automatically generate JUnit 5 or PyTest test cases.
4. **Security & Code Review**: Identify security vulnerabilities, secrets, and code smells.
5. **Architecture Exploration**: Analyze multi-layer service dependencies and database schemas.

How can I assist you today?`;
  }
  // 6. Generic Intelligent AI Assistant Response
  else {
    responseText = `### 🤖 AI Code Analysis & Response

Regarding your query: **"${userQuery}"**

I have analyzed the **${repo.name}** repository context:

- **Core Module**: Payment Orchestration Service (Java 21 / Spring Boot)
- **Key Services**: \`PaymentService.java\`, \`PaymentController.java\`, \`PaymentRepository.java\`
- **Infrastructure**: Redis Caching, Kafka Event Streaming, PostgreSQL Database

If you'd like me to explain a specific file, generate unit tests, or simulate code impact for **"${userQuery}"**, let me know!`;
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
      { agentName: "Planner Agent", status: "DONE", detail: "Parsed intent" },
      { agentName: "Knowledge Graph Agent", status: "DONE", detail: "Searched AST nodes" },
      { agentName: "Synthesizer Agent", status: "DONE", detail: "Generated ChatGPT response" }
    ]
  };
}

