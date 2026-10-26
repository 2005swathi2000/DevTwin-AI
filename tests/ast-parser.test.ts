import { describe, it, expect } from "vitest";
import { parseSourceCode } from "../src/lib/engine/ast-parser";

describe("AST Parser Engine", () => {
  describe("Java Source Code Parsing", () => {
    const javaCode = `
package com.devtwin.payment.service;

import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import javax.persistence.Table;

@Service
@Table(name = "payments")
public class PaymentService {
    @PostMapping("/api/v1/payments/process")
    public PaymentResponse processPayment(PaymentRequest req) {
        if (req.getAmount() <= 0) {
            throw new IllegalArgumentException("Invalid amount");
        }
        return new PaymentResponse("SUCCESS");
    }

    @GetMapping("/api/v1/payments/status")
    public String getStatus() {
        return "ACTIVE";
    }
}
`;

    it("extracts Java classes and defines relationship edges", () => {
      const result = parseSourceCode("PaymentService.java", javaCode);
      expect(result.language).toBe("java");

      const classNode = result.nodes.find((n) => n.type === "CLASS" && n.name === "PaymentService");
      expect(classNode).toBeDefined();
      expect(classNode?.filePath).toBe("PaymentService.java");

      const definesEdge = result.edges.find((e) => e.type === "DEFINES" && e.target === classNode?.id);
      expect(definesEdge).toBeDefined();
    });

    it("extracts Spring REST endpoints from @GetMapping and @PostMapping", () => {
      const result = parseSourceCode("PaymentService.java", javaCode);
      const apiNodes = result.nodes.filter((n) => n.type === "API_ENDPOINT");

      expect(apiNodes.length).toBe(2);
      expect(apiNodes.some((n) => n.name === "/api/v1/payments/process")).toBe(true);
      expect(apiNodes.some((n) => n.name === "/api/v1/payments/status")).toBe(true);

      const postNode = apiNodes.find((n) => n.name === "/api/v1/payments/process");
      expect(postNode?.details?.httpMethod).toBe("POST");
    });

    it("extracts JPA DB Table annotations (@Table)", () => {
      const result = parseSourceCode("PaymentService.java", javaCode);
      const tableNode = result.nodes.find((n) => n.type === "DB_TABLE" && n.name === "payments");
      expect(tableNode).toBeDefined();

      const persistEdge = result.edges.find((e) => e.type === "PERSISTS_TO" && e.target === tableNode?.id);
      expect(persistEdge).toBeDefined();
    });

    it("extracts Java methods and measures cyclomatic complexity", () => {
      const result = parseSourceCode("PaymentService.java", javaCode);
      const methodNodes = result.nodes.filter((n) => n.type === "METHOD");

      expect(methodNodes.length).toBeGreaterThanOrEqual(2);
      expect(methodNodes.some((m) => m.name === "processPayment()")).toBe(true);

      const fileNode = result.nodes.find((n) => n.type === "FILE");
      expect(fileNode?.metrics?.cyclomaticComplexity).toBeGreaterThanOrEqual(2);
    });

    it("ignores Java comments and does not produce false AST nodes", () => {
      const commentedJava = `
// public class FakeCommentClass {
//     public void fakeCommentMethod() {}
// }
/*
 * class AnotherFakeClass {
 *     void anotherFakeMethod() {}
 * }
 */
public class RealClass {
    public void realMethod() {}
}
`;
      const result = parseSourceCode("RealClass.java", commentedJava);
      const classNames = result.nodes.filter((n) => n.type === "CLASS").map((n) => n.name);
      const methodNames = result.nodes.filter((n) => n.type === "METHOD").map((n) => n.name);

      expect(classNames).toEqual(["RealClass"]);
      expect(methodNames).toEqual(["realMethod()"]);
      expect(classNames).not.toContain("FakeCommentClass");
      expect(classNames).not.toContain("AnotherFakeClass");
    });

    it("does not classify control structures or try-catch blocks as methods", () => {
      const controlFlowJava = `
public class Worker {
    public void execute() {
        while (true) {
            try {
                process();
            } catch (Exception e) {
                log(e);
            }
        }
    }
}
`;
      const result = parseSourceCode("Worker.java", controlFlowJava);
      const methodNames = result.nodes.filter((n) => n.type === "METHOD").map((n) => n.name);

      expect(methodNames).toContain("execute()");
      expect(methodNames).not.toContain("while()");
      expect(methodNames).not.toContain("catch()");
    });
  });

  describe("TypeScript / JavaScript Parsing", () => {
    const tsCode = `
import React from 'react';

export interface UserProfile {
  id: string;
  name: string;
}

export type UserRole = 'ADMIN' | 'USER';

export async function fetchPayments(userId: string) {
  const res = await fetch(\`/api/payments?userId=\${userId}\`);
  return res.json();
}

export const PaymentButton = () => {
  return <button>Pay Now</button>;
};

// export function fakeCommentedFunction() {}
`;

    it("parses functions, const arrow function declarations, and interfaces", () => {
      const result = parseSourceCode("PaymentButton.tsx", tsCode);
      expect(result.language).toBe("typescript");

      const methodNodes = result.nodes.filter((n) => n.type === "METHOD");
      expect(methodNodes.some((m) => m.name === "fetchPayments()")).toBe(true);
      expect(methodNodes.some((m) => m.name === "PaymentButton()")).toBe(true);
      expect(methodNodes.some((m) => m.name === "fakeCommentedFunction()")).toBe(false);

      const interfaceNodes = result.nodes.filter((n) => n.type === "INTERFACE");
      expect(interfaceNodes.some((i) => i.name === "UserProfile")).toBe(true);
    });
  });

  describe("SQL DDL Parsing", () => {
    const sqlCode = `
-- CREATE TABLE fake_commented_table (id INT);
/* CREATE TABLE another_fake (id INT); */

CREATE TABLE IF NOT EXISTS payments (
    id VARCHAR(36) PRIMARY KEY,
    amount DECIMAL(10, 2) NOT NULL,
    status VARCHAR(20) NOT NULL
);

CREATE TABLE user_accounts (
    id INT PRIMARY KEY,
    username VARCHAR(50) NOT NULL
);
`;

    it("extracts table definitions while skipping commented DDL", () => {
      const result = parseSourceCode("schema.sql", sqlCode);
      expect(result.language).toBe("sql");

      const tableNodes = result.nodes.filter((n) => n.type === "DB_TABLE");
      expect(tableNodes.length).toBe(2);
      expect(tableNodes.some((t) => t.name === "payments")).toBe(true);
      expect(tableNodes.some((t) => t.name === "user_accounts")).toBe(true);
      expect(tableNodes.some((t) => t.name === "fake_commented_table")).toBe(false);
    });
  });

  describe("Python Parsing", () => {
    const pyCode = `
import os
from fastapi import FastAPI, APIRouter

# class FakePythonCommentClass:
#     def fake_comment_fn(): pass

router = APIRouter()

class TransactionManager:
    def execute(self, tx_id: str):
        return True

@router.post("/api/v1/checkout")
async def checkout():
    return {"status": "ok"}
`;

    it("parses Python classes, functions, and FastAPI route decorators while ignoring comments", () => {
      const result = parseSourceCode("main.py", pyCode);
      expect(result.language).toBe("python");

      const classNode = result.nodes.find((n) => n.type === "CLASS" && n.name === "TransactionManager");
      expect(classNode).toBeDefined();

      const methodNode = result.nodes.find((n) => n.type === "METHOD" && n.name === "execute()");
      expect(methodNode).toBeDefined();

      const apiNode = result.nodes.find((n) => n.type === "API_ENDPOINT" && n.name === "/api/v1/checkout");
      expect(apiNode).toBeDefined();
      expect(apiNode?.details?.httpMethod).toBe("POST");

      const allNames = result.nodes.map((n) => n.name);
      expect(allNames).not.toContain("FakePythonCommentClass");
      expect(allNames).not.toContain("fake_comment_fn()");
    });
  });

  describe("Edge Cases & Malformed Inputs", () => {
    it("handles empty source files gracefully", () => {
      const result = parseSourceCode("Empty.java", "");
      expect(result.nodes.length).toBe(1); // Root FILE node
      expect(result.nodes[0].type).toBe("FILE");
      expect(result.edges.length).toBe(0);
    });

    it("handles null or undefined code without throwing runtime errors", () => {
      const result = parseSourceCode("NullFile.ts", null as any);
      expect(result.nodes.length).toBe(1);
      expect(result.edges.length).toBe(0);
    });

    it("handles syntax errors and unclosed brackets safely", () => {
      const malformedCode = `public class Broken { public void badMethod( { return ;;; `;
      const result = parseSourceCode("Broken.java", malformedCode);
      expect(result.nodes.some((n) => n.name === "Broken")).toBe(true);
    });

    it("handles unknown file extensions as text", () => {
      const result = parseSourceCode("README.md", "# Hello World");
      expect(result.language).toBe("text");
      expect(result.nodes.length).toBe(1);
    });
  });
});
