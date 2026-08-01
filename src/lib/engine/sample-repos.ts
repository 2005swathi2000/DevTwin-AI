import { CodeGraph, ASTNode, ASTEdge, RepoScorecard } from "./types";

export interface RepoFile {
  path: string;
  language: string;
  content: string;
}

export interface EnterpriseRepo {
  id: string;
  name: string;
  description: string;
  stars: number;
  forks: number;
  language: string;
  scorecard: RepoScorecard;
  files: RepoFile[];
  graph: CodeGraph;
}

export const SAMPLE_REPOSITORIES: EnterpriseRepo[] = [
  {
    id: "devtwin-payment-service",
    name: "2005swathi2000/DevTwin-AI-PaymentService",
    description: "Enterprise Java 21 Spring Boot microservice for PCI-compliant payment orchestration, Redis caching, and Kafka events.",
    stars: 1240,
    forks: 310,
    language: "Java",
    scorecard: {
      overallGrade: "A+",
      securityScore: 96,
      performanceScore: 94,
      maintainabilityScore: 92,
      solidScore: 95,
      cleanArchScore: 90,
      techDebtRatio: 6.5,
      testCoverage: 88,
    },
    files: [
      {
        path: "src/main/java/com/devtwin/payment/controller/PaymentController.java",
        language: "java",
        content: `package com.devtwin.payment.controller;

import com.devtwin.payment.dto.PaymentRequest;
import com.devtwin.payment.dto.PaymentResponse;
import com.devtwin.payment.service.PaymentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/payments")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @PostMapping("/process")
    public ResponseEntity<PaymentResponse> processPayment(@RequestBody PaymentRequest request) {
        PaymentResponse response = paymentService.executePayment(request);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<PaymentResponse> getPaymentStatus(@PathVariable String id) {
        PaymentResponse response = paymentService.getPaymentById(id);
        return ResponseEntity.ok(response);
    }
}`
      },
      {
        path: "src/main/java/com/devtwin/payment/service/PaymentService.java",
        language: "java",
        content: `package com.devtwin.payment.service;

import com.devtwin.payment.dto.PaymentRequest;
import com.devtwin.payment.dto.PaymentResponse;
import com.devtwin.payment.entity.PaymentRecord;
import com.devtwin.payment.repository.PaymentRepository;
import com.devtwin.payment.cache.PaymentRedisCache;
import com.devtwin.payment.kafka.PaymentEventProducer;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final PaymentRedisCache redisCache;
    private final PaymentEventProducer eventProducer;

    public PaymentService(PaymentRepository paymentRepository, PaymentRedisCache redisCache, PaymentEventProducer eventProducer) {
        this.paymentRepository = paymentRepository;
        this.redisCache = redisCache;
        this.eventProducer = eventProducer;
    }

    @Transactional
    public PaymentResponse executePayment(PaymentRequest request) {
        PaymentRecord record = new PaymentRecord();
        record.setAmount(request.getAmount());
        record.setCurrency(request.getCurrency());
        record.setUserId(request.getUserId());
        record.setStatus("COMPLETED");

        PaymentRecord saved = paymentRepository.save(record);
        redisCache.cachePayment(saved.getId(), saved);
        eventProducer.sendPaymentEvent("PAYMENT_COMPLETED", saved.getId());

        return new PaymentResponse(saved.getId(), saved.getStatus(), saved.getAmount());
    }

    public PaymentResponse getPaymentById(String id) {
        PaymentRecord cached = redisCache.getPayment(id);
        if (cached != null) {
            return new PaymentResponse(cached.getId(), cached.getStatus(), cached.getAmount());
        }
        PaymentRecord dbRecord = paymentRepository.findById(id).orElseThrow();
        return new PaymentResponse(dbRecord.getId(), dbRecord.getStatus(), dbRecord.getAmount());
    }
}`
      },
      {
        path: "src/main/java/com/devtwin/payment/repository/PaymentRepository.java",
        language: "java",
        content: `package com.devtwin.payment.repository;

import com.devtwin.payment.entity.PaymentRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PaymentRepository extends JpaRepository<PaymentRecord, String> {
    List<PaymentRecord> findByUserId(String userId);
}`
      },
      {
        path: "src/main/java/com/devtwin/payment/entity/PaymentRecord.java",
        language: "java",
        content: `package com.devtwin.payment.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.math.BigDecimal;

@Entity
@Table(name = "payments")
public class PaymentRecord {
    @Id
    private String id;
    private String userId;
    private BigDecimal amount;
    private String currency;
    private String status;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }
    public BigDecimal getAmount() { return amount; }
    public void setAmount(BigDecimal amount) { this.amount = amount; }
    public String getCurrency() { return currency; }
    public void setCurrency(String currency) { this.currency = currency; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}`
      },
      {
        path: "src/main/resources/schema.sql",
        language: "sql",
        content: `CREATE TABLE IF NOT EXISTS payments (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL,
    amount DECIMAL(15, 2) NOT NULL,
    currency VARCHAR(10) NOT NULL,
    status VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_payments_user_id ON payments(user_id);`
      }
    ],
    graph: {
      repositoryName: "2005swathi2000/DevTwin-AI-PaymentService",
      stats: {
        totalFiles: 5,
        totalClasses: 4,
        totalMethods: 8,
        totalAPIs: 2,
        totalTables: 1,
        loc: 420,
        healthScore: 94,
      },
      nodes: [
        { id: "node_1", name: "PaymentController.java", type: "FILE", filePath: "src/main/java/com/devtwin/payment/controller/PaymentController.java" },
        { id: "node_2", name: "PaymentController", type: "CLASS", filePath: "src/main/java/com/devtwin/payment/controller/PaymentController.java" },
        { id: "node_3", name: "/api/v1/payments/process", type: "API_ENDPOINT", filePath: "src/main/java/com/devtwin/payment/controller/PaymentController.java" },
        { id: "node_4", name: "PaymentService.java", type: "FILE", filePath: "src/main/java/com/devtwin/payment/service/PaymentService.java" },
        { id: "node_5", name: "PaymentService", type: "CLASS", filePath: "src/main/java/com/devtwin/payment/service/PaymentService.java" },
        { id: "node_6", name: "executePayment()", type: "METHOD", filePath: "src/main/java/com/devtwin/payment/service/PaymentService.java" },
        { id: "node_7", name: "PaymentRepository.java", type: "FILE", filePath: "src/main/java/com/devtwin/payment/repository/PaymentRepository.java" },
        { id: "node_8", name: "PaymentRecord.java", type: "FILE", filePath: "src/main/java/com/devtwin/payment/entity/PaymentRecord.java" },
        { id: "node_9", name: "PaymentRecord Entity", type: "ENTITY", filePath: "src/main/java/com/devtwin/payment/entity/PaymentRecord.java" },
        { id: "node_10", name: "payments table", type: "DB_TABLE", filePath: "src/main/resources/schema.sql" },
        { id: "node_11", name: "Redis Cache (payments)", type: "REDIS_KEY", filePath: "src/main/java/com/devtwin/payment/cache/PaymentRedisCache.java" },
        { id: "node_12", name: "Kafka Event (payment-events)", type: "KAFKA_TOPIC", filePath: "src/main/java/com/devtwin/payment/kafka/PaymentEventProducer.java" }
      ],
      edges: [
        { id: "edge_1", source: "node_1", target: "node_2", type: "CONTAINS" },
        { id: "edge_2", source: "node_2", target: "node_3", type: "EXPOSES_API" },
        { id: "edge_3", source: "node_2", target: "node_5", type: "CALLS" },
        { id: "edge_4", source: "node_4", target: "node_5", type: "CONTAINS" },
        { id: "edge_5", source: "node_5", target: "node_6", type: "DEFINES" },
        { id: "edge_6", source: "node_6", target: "node_7", type: "CALLS" },
        { id: "edge_7", source: "node_6", target: "node_11", type: "CACHE_IN" },
        { id: "edge_8", source: "node_6", target: "node_12", type: "EMITS_EVENT" },
        { id: "edge_9", source: "node_7", target: "node_9", type: "USES_DTO" },
        { id: "edge_10", source: "node_9", target: "node_10", type: "PERSISTS_TO" }
      ]
    }
  }
];
