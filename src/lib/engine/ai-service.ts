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

  // Helper for matching keywords & phrases
  const matches = (...words: string[]) => words.some(w => queryLower.includes(w));
  const exact = (...words: string[]) => words.some(w => queryLower === w || queryLower === w + "!");

  // =========================================================================
  // 1. GREETING INTENT
  // =========================================================================
  if (exact("hi", "hello", "hey", "good morning", "good evening", "namaste", "hi there", "hello there")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `Hello 👋
How can I help you today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  // =========================================================================
  // 2. SMALL TALK INTENT
  // =========================================================================
  if (matches("how are you", "how are u", "how's it going")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `I'm doing well! 😊

What are you working on today? Need help with your project or have a programming question?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  if (matches("who are you", "what are you")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `I'm **DevTwin AI**, a conversational AI software engineering assistant. I can help you answer general programming questions, explain software concepts, or analyze your repository when needed.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  if (matches("thank you", "thanks")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `You're very welcome! Let me know if you need anything else. 😊`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  if (exact("bye", "goodbye")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `Goodbye! Have a great coding session! 👋`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  // =========================================================================
  // 3. GENERAL KNOWLEDGE INTENT (Pure ChatGPT Mode — No Repo Context Used)
  // =========================================================================

  if (matches("git vs github", "git and github", "difference between git and github")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `Git is a distributed version control system used to track changes in source code.

GitHub is a cloud platform that hosts Git repositories and enables collaboration through pull requests, issues, and workflows.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  if (matches("what is git", "explain git")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `Git is a distributed version control system used to track changes in source code. It allows developers to collaborate, manage versions, create branches, merge changes, and maintain project history.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  if (matches("what is github", "explain github")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `GitHub is a cloud platform that hosts Git repositories. It helps developers collaborate, review code, manage pull requests, track issues, and automate workflows using GitHub Actions.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  if (matches("explain spring boot", "what is spring boot")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `Spring Boot is a Java framework that helps you build production-ready applications quickly by reducing boilerplate configuration. It provides auto-configuration, embedded web servers (Tomcat/Jetty), and microservices support out of the box.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  if (matches("what is react", "explain react")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `React is an open-source JavaScript library developed by Meta for building user interfaces based on reusable components and a virtual DOM.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  if (matches("what is docker", "explain docker")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `Docker is a platform designed to develop, ship, and run applications inside lightweight, isolated environments called containers. Containers package application code along with all system dependencies and runtime libraries.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  if (matches("what is kafka", "explain kafka")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `Apache Kafka is a distributed event streaming platform used for high-performance data pipelines, streaming analytics, and event-driven microservices.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  if (matches("how does redis work", "what is redis")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `Redis is an in-memory key-value data store used as a database, cache, and message broker. Because operations occur in RAM, read/write latencies are sub-millisecond.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  if (matches("sql vs nosql", "sql and nosql", "difference between sql and nosql")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `• **SQL**: Relational databases with structured schemas, ACID compliance, and SQL queries (e.g. PostgreSQL, MySQL).
• **NoSQL**: Non-relational databases with flexible schemas designed for horizontal scaling (e.g. MongoDB, Redis, Cassandra).`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  if (matches("java interview", "java interview questions")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `Common Java Interview Questions:
1. Difference between \`==\` and \`.equals()\`
2. How does \`HashMap\` work internally?
3. \`final\` vs \`finally\` vs \`finalize\`
4. Difference between Abstract Class and Interface
5. How Garbage Collection works in JVM`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  if (matches("python vs java", "java vs python")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `• **Python**: Dynamically typed, interpreted, concise syntax. Best for AI/ML, data science, and quick prototyping.
• **Java**: Statically typed, compiled to JVM bytecode, highly structured. Best for large enterprise backends.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  if (matches("binary search", "explain binary search")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `Binary Search is an efficient algorithm for finding an element in a sorted array by repeatedly dividing the search interval in half. Time complexity is O(log N).`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  // =========================================================================
  // 4. DATABASE SCHEMA INTENT
  // =========================================================================
  if (matches("show database schema", "explain database", "tables", "er diagram", "database design", "database schema")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `Based on your repository, here is the current database schema:

### PostgreSQL Table: \`payments\`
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

**Entity Mapping**: [\`PaymentRecord.java\`](file:///src/main/java/com/devtwin/payment/entity/PaymentRecord.java)
**Repository Interface**: [\`PaymentRepository.java\`](file:///src/main/java/com/devtwin/payment/repository/PaymentRepository.java)`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      citations: [
        { file: "src/main/resources/schema.sql", lines: "L1-L10" }
      ]
    };
  }

  // =========================================================================
  // 5. REPOSITORY QUESTIONS (Explicit Codebase Context Requested)
  // =========================================================================

  const isRepoQuery = matches(
    "this project", "this repository", "this code", "this class", "this file", "this api", "this method",
    "this function", "this service", "this bug", "this error", "this architecture", "this dependency",
    "this database schema", "this pull request", "paymentservice", "paymentcontroller", "paymentrepository",
    "generate unit tests", "generate tests", "find bugs", "review pr", "review this pr", "analyze architecture",
    "which apis use redis", "why is paymentservice failing", "failing tests"
  );

  if (isRepoQuery) {
    // Generate unit tests
    if (matches("generate unit tests", "generate tests")) {
      return {
        id: `msg_${Date.now()}`,
        sender: 'ai',
        text: `Here are the generated JUnit 5 test cases for \`PaymentService.java\`:

\`\`\`java
@ExtendWith(MockitoExtension.class)
class PaymentServiceTest {

    @Mock
    private PaymentRepository paymentRepository;

    @Mock
    private PaymentRedisCache redisCache;

    @Mock
    private KafkaProducer eventProducer;

    @InjectMocks
    private PaymentService paymentService;

    @Test
    void testExecutePayment_Success() {
        PaymentRequest request = new PaymentRequest("USR-101", new BigDecimal("99.99"), "USD");
        PaymentRecord savedRecord = new PaymentRecord("PAY-101", "COMPLETED", new BigDecimal("99.99"));
        
        when(paymentRepository.save(any(PaymentRecord.class))).thenReturn(savedRecord);

        PaymentResponse response = paymentService.executePayment(request);

        assertNotNull(response);
        assertEquals("COMPLETED", response.getStatus());
        verify(paymentRepository, times(1)).save(any(PaymentRecord.class));
    }
}
\`\`\``,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        citations: [
          { file: "src/test/java/com/devtwin/payment/PaymentServiceTest.java", lines: "L1-L35" }
        ]
      };
    }

    // Explain PaymentService.java
    if (matches("paymentservice", "explain paymentservice.java")) {
      return {
        id: `msg_${Date.now()}`,
        sender: 'ai',
        text: `PaymentService.java handles payment processing transactions in your codebase.

### Responsibilities:
• Validate payment requests
• Persist payments to PostgreSQL
• Publish Kafka events to \`payment-events\` topic
• Update Redis cache

### Main Methods:
• \`executePayment()\`
• \`validatePayment()\`
• \`getPaymentById()\`

### Dependencies:
• PaymentRepository
• KafkaProducer
• RedisService`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        citations: [
          { file: "src/main/java/com/devtwin/payment/service/PaymentService.java", lines: "L24-L45" }
        ]
      };
    }

    // Default Codebase response
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `In your repository, \`PaymentService.java\` is responsible for processing payment transactions:

• **Validation**: Ensures request amount and currency are valid.
• **Persistence**: Saves records to PostgreSQL \`payments\` table.
• **Cache**: Caches session status in Redis.
• **Messaging**: Emits \`PAYMENT_COMPLETED\` events via Kafka.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      citations: [
        { file: "src/main/java/com/devtwin/payment/service/PaymentService.java", lines: "L1-L50" }
      ]
    };
  }

  // =========================================================================
  // 6. DEFAULT FALLBACK (General Chat Mode)
  // =========================================================================
  return {
    id: `msg_${Date.now()}`,
    sender: 'ai',
    text: `Regarding your query: **"${userQuery}"**

Could you clarify if you'd like general information or a specific codebase analysis from your repository?`,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
}
