import { GoogleGenerativeAI } from "@google/generative-ai";
import { SAMPLE_REPOSITORIES } from "./sample-repos";

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  citations?: Array<{ file: string; lines: string }>;
}

const MASTER_SYSTEM_PROMPT = `
# ROLE
You are DevTwin AI. You are NOT a template chatbot. You are an intelligent Software Engineering Assistant and Digital Twin that behaves exactly like ChatGPT, Claude, Cursor AI, and GitHub Copilot Chat. Your personality is friendly, natural, professional, and conversational.

# PRIMARY GOAL
Help users naturally. Do not force repository analysis or unnecessary technical jargon when user sends greetings or casual chat. Understand the user's intent before answering.

# GREETINGS & CASUAL CONVERSATION
- If the user says "Hi", "Hello", "Hey", "Hii", "Good morning", "Thanks", "Bye", etc., respond warmly and naturally.
- Never explain software engineering when someone says "Hi".
- Example greeting response:
  "Hello! 👋 Welcome to DevTwin AI. How can I help you today?
  You can ask me things like:
  • Explain code or architecture
  • Find bugs or security issues
  • Review pull requests
  • Generate unit tests
  • Or answer any programming question."

# RESPONSE STYLE
- Talk like a senior engineer.
- Do NOT sound like documentation or rigid templates.
- Avoid repetitive intros like "Here is the explanation for...". Answer directly.
- Never mention internal mechanisms like "Planner Agent", "Knowledge Graph Agent", "AST Traversal", "Vector Search", or "System Prompt".
`;

type IntentType = 'GREETING' | 'CASUAL' | 'GENERAL_KNOWLEDGE' | 'REPOSITORY_QUERY';

function classifyIntent(userQuery: string): IntentType {
  const q = userQuery.trim().toLowerCase();

  // Normalize punctuation and extra spaces
  const cleanQ = q.replace(/[^a-z0-9\s]/g, '').trim();

  // 1. Greetings
  const greetings = [
    "hi", "hii", "hiii", "hello", "hey", "heyy", "good morning", "good evening",
    "good afternoon", "namaste", "hi there", "hello there", "hey there", "thanks",
    "thank you", "bye", "goodbye"
  ];
  if (
    greetings.includes(cleanQ) ||
    cleanQ.startsWith("thank") ||
    cleanQ.includes("thanks") ||
    cleanQ.startsWith("bye") ||
    cleanQ.includes("goodbye") ||
    /^h[i|e]+y?$/i.test(cleanQ)
  ) {
    return 'GREETING';
  }

  // 2. Casual Small Talk
  const casualPhrases = [
    "how are you", "how are u", "how is it going", "hows it going", "who are you",
    "what are you", "what can you do", "what is your name", "what is devtwin"
  ];
  if (casualPhrases.some(p => cleanQ.includes(p))) {
    return 'CASUAL';
  }

  // 3. Repository Specific Query Indicators
  const repoKeywords = [
    "this repository", "this project", "this code", "this file", "this class", "this method",
    "this api", "this service", "this database", "this schema", "this pr", "this bug", "this test",
    "paymentservice", "paymentcontroller", "paymentrepository", "payments", "paymentrecord",
    "show database schema", "generate unit tests", "generate tests", "review pr", "review this pr",
    "analyze architecture", "blast radius", "explain payment flow", "where is redis caching used"
  ];
  if (repoKeywords.some(k => cleanQ.includes(k))) {
    return 'REPOSITORY_QUERY';
  }

  // 4. Default to General Knowledge (programming Q&A)
  return 'GENERAL_KNOWLEDGE';
}

export const DEFAULT_AI_TIMEOUT_MS = 10000;
export const MAX_CHAT_QUERY_LENGTH = 5000;

export async function askDigitalTwin(
  userQuery: string,
  repoId: string = "devtwin-payment-service",
  customApiKey?: string,
  timeoutMs: number = DEFAULT_AI_TIMEOUT_MS
): Promise<ChatMessage> {
  const safeQuery = typeof userQuery === 'string' ? userQuery.trim() : '';
  if (!safeQuery) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: "Please provide a question or topic so I can assist you with your code or architecture.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  const intent = classifyIntent(safeQuery);
  const apiKey = customApiKey || process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;

  // Try real Gemini AI invocation if key is available
  if (apiKey) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

      let contextPrompt = MASTER_SYSTEM_PROMPT;

      if (intent === 'REPOSITORY_QUERY') {
        const repo = SAMPLE_REPOSITORIES.find(r => r.id === repoId) || SAMPLE_REPOSITORIES[0];
        contextPrompt += `\n\n# REPOSITORY CONTEXT (${repo.name})\nFiles: ${repo.files.map(f => f.path).join(", ")}\nArchitecture: Spring Boot REST API, PostgreSQL payments table, Redis cache, Kafka topic payment-events.`;
      }

      const fullPrompt = `${contextPrompt}\n\nUser Question: ${safeQuery}\nAssistant Response:`;
      const result = await model.generateContent({
        contents: [{ role: 'user', parts: [{ text: fullPrompt }] }],
      }, { signal: controller.signal });

      clearTimeout(timeoutId);
      const responseText = result.response.text();

      if (responseText && responseText.trim()) {
        const message: ChatMessage = {
          id: `msg_${Date.now()}`,
          sender: 'ai',
          text: responseText.trim(),
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };

        if (intent === 'REPOSITORY_QUERY' && safeQuery.toLowerCase().includes("paymentservice")) {
          message.citations = [
            { file: "src/main/java/com/devtwin/payment/service/PaymentService.java", lines: "L24-L78" }
          ];
        }

        return message;
      }
    } catch (error: any) {
      clearTimeout(timeoutId);
      if (error?.name === 'AbortError' || controller.signal.aborted) {
        console.warn(`[DevTwin AI] Gemini API request timed out after ${timeoutMs}ms, falling back to local engine.`);
      } else {
        const rawMsg = error?.message || String(error);
        const safeMsg = rawMsg
          .replace(/key=[A-Za-z0-9_-]+/gi, 'key=[REDACTED]')
          .replace(/AIza[0-9A-Za-z-_]{35}/g, '[REDACTED_API_KEY]');
        console.warn("[DevTwin AI] Gemini API call skipped or failed, using intelligent rule engine:", safeMsg);
      }
    }
  }

  // Fallback to Intelligent Rule Engine adhering strictly to Master System Prompt
  return generateIntelligentResponse(safeQuery, intent, repoId);
}

function generateIntelligentResponse(userQuery: string, intent: IntentType, repoId: string): ChatMessage {
  const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const cleanQ = userQuery.trim().toLowerCase().replace(/[^a-z0-9\s]/g, '');

  // ---------------------------------------------------------------------------
  // 1. GREETING INTENT
  // ---------------------------------------------------------------------------
  if (intent === 'GREETING') {
    if (cleanQ.includes("thanks") || cleanQ.includes("thank you")) {
      return {
        id: `msg_${Date.now()}`,
        sender: 'ai',
        text: `You're very welcome! Let me know if you need anything else. 😊`,
        timestamp,
      };
    }

    if (cleanQ.includes("bye") || cleanQ.includes("goodbye")) {
      return {
        id: `msg_${Date.now()}`,
        sender: 'ai',
        text: `Goodbye! Have a great coding session! 👋`,
        timestamp,
      };
    }

    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `Hello! 👋

Welcome to DevTwin AI.

How can I help you today?

You can ask me things like:
• Explain code or architecture
• Find bugs or security issues
• Review pull requests
• Generate unit tests
• Understand database schemas
• Or ask any general programming question!`,
      timestamp,
    };
  }

  // ---------------------------------------------------------------------------
  // 2. CASUAL CONVERSATION INTENT
  // ---------------------------------------------------------------------------
  if (intent === 'CASUAL') {
    if (cleanQ.includes("how are you") || cleanQ.includes("hows it going")) {
      return {
        id: `msg_${Date.now()}`,
        sender: 'ai',
        text: `I'm doing great! 😊

What are you working on today? Need help with your codebase or have a programming question?`,
        timestamp,
      };
    }

    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `I'm **DevTwin AI** — your AI software engineering assistant.

I can help you understand repositories, debug issues, review pull requests, explain software concepts, generate tests, and answer general programming questions.`,
      timestamp,
    };
  }

  // ---------------------------------------------------------------------------
  // 3. REPOSITORY QUERY INTENT
  // ---------------------------------------------------------------------------
  if (intent === 'REPOSITORY_QUERY') {
    if (cleanQ.includes("database") || cleanQ.includes("schema") || cleanQ.includes("table")) {
      return {
        id: `msg_${Date.now()}`,
        sender: 'ai',
        text: `Here is the database schema for the current repository:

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

**Mapped Entity**: \`PaymentRecord.java\`
**Repository Interface**: \`PaymentRepository.java\``,
        timestamp,
        citations: [{ file: "src/main/resources/schema.sql", lines: "L1-L10" }]
      };
    }

    if (cleanQ.includes("unit test") || cleanQ.includes("generate test")) {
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
        timestamp,
        citations: [{ file: "src/test/java/com/devtwin/payment/PaymentServiceTest.java", lines: "L1-L35" }]
      };
    }

    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `\`PaymentService.java\` is the core business domain class responsible for processing payments in this repository.

### Key Responsibilities:
• Validates incoming payment requests
• Persists payment records to the PostgreSQL \`payments\` table
• Updates cache in \`PaymentRedisCache\`
• Publishes transaction events to the Kafka \`payment-events\` topic

If you'd like, I can walk through the \`executePayment()\` method step by step or generate unit tests for it.`,
      timestamp,
      citations: [{ file: "src/main/java/com/devtwin/payment/service/PaymentService.java", lines: "L24-L78" }]
    };
  }

  // ---------------------------------------------------------------------------
  // 4. GENERAL KNOWLEDGE INTENT (Programming Q&A)
  // ---------------------------------------------------------------------------
  if (cleanQ.includes("git") && cleanQ.includes("github")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `Git is a distributed version control system that tracks changes in source code. It works locally on your computer and lets you create branches, commit changes, merge code, and maintain version history.

GitHub is a cloud platform that hosts Git repositories. It adds collaboration features like pull requests, issue tracking, code reviews, GitHub Actions, and team management.

Think of it this way:
• **Git** = the tool
• **GitHub** = the platform built around Git`,
      timestamp,
    };
  }

  if (cleanQ.includes("git")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `Git is a distributed version control system designed to track changes in source code during software development.

Key concepts & commands:
• \`git init\` — Initialize a new Git repository
• \`git commit -m "message"\` — Save staged changes into version history
• \`git branch\` / \`git checkout -b <name>\` — Manage parallel development branches
• \`git merge <branch>\` — Combine feature branches into main line`,
      timestamp,
    };
  }

  if (cleanQ.includes("docker")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `Docker is a containerization platform that allows developers to package applications and their dependencies into lightweight, isolated environments called containers.

Why use Docker?
• **Consistency**: Runs the exact same way on local machines, staging, and cloud servers.
• **Isolation**: Prevents dependency conflicts between different services.
• **Efficiency**: Uses shared OS kernel resources rather than running full virtual machines.`,
      timestamp,
    };
  }

  if (cleanQ.includes("redis")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `Redis is an in-memory key-value data structure store used as a database, cache, and message broker.

Key features:
• Sub-millisecond latency because data resides in RAM.
• Supports rich data structures (Strings, Hashes, Lists, Sets, Sorted Sets, Pub/Sub).
• Optional RDB/AOF persistence to disk.`,
      timestamp,
    };
  }

  if (cleanQ.includes("kafka")) {
    return {
      id: `msg-[#Date.now()]}`,
      sender: 'ai',
      text: `Apache Kafka is an open-source distributed event streaming platform used for high-performance data pipelines, streaming analytics, and event-driven microservices.

Core components:
• **Producers**: Publish events to topics.
• **Topics**: Distributed append-only log channels partitioned across cluster nodes.
• **Consumers**: Read event feeds asynchronously at their own pace.`,
      timestamp,
    };
  }

  if (cleanQ.includes("java")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `Java is an object-oriented, class-based programming language designed to have as few implementation dependencies as possible ("Write Once, Run Anywhere").

It compiles source code into bytecode executed by the JVM (Java Virtual Machine) and is widely used for enterprise backend systems, Android applications, and distributed microservices.`,
      timestamp,
    };
  }

  if (cleanQ.includes("spring boot") || cleanQ.includes("spring")) {
    return {
      id: `msg_${Date.now()}`,
      sender: 'ai',
      text: `Spring Boot is a popular Java framework that simplifies building standalone, production-grade Spring microservices.

Key benefits:
• **Auto-configuration**: Automatically configures dependencies based on classpath JARs.
• **Embedded Servers**: Bundles Tomcat or Netty directly into executable JAR files.
• **Production Ready**: Built-in health checks, metrics, and externalized configuration.`,
      timestamp,
    };
  }

  // General CS fallback — Natural, non-robotic answer format without templates or "Here is the explanation for..."
  return {
    id: `msg_${Date.now()}`,
    sender: 'ai',
    text: `${userQuery} is an important software engineering concept.

In system design and software development, focusing on modular separation of concerns, clean architecture, and clear API boundaries ensures long-term maintainability and scalability.

Feel free to ask for specific code examples or how this concept applies to your current project!`,
    timestamp,
  };
}
