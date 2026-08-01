"use client";

import React, { useState } from "react";
import Editor from "@monaco-editor/react";
import { Code2, Copy, Check, Sparkles, FileCode } from "lucide-react";
import { SAMPLE_REPOSITORIES } from "@/lib/engine/sample-repos";

interface TestGenViewProps {
  repoId: string;
}

export const TestGenView: React.FC<TestGenViewProps> = ({ repoId }) => {
  const repo = SAMPLE_REPOSITORIES.find((r) => r.id === repoId) || SAMPLE_REPOSITORIES[0];
  const [selectedFilePath, setSelectedFilePath] = useState(repo.files[1]?.path || "PaymentService.java");
  const [framework, setFramework] = useState<string>("JUnit 5 + Mockito");
  const [copied, setCopied] = useState(false);

  const selectedFile = repo.files.find((f) => f.path === selectedFilePath) || repo.files[0];

  const generatedTestCode = `package com.devtwin.payment.service;

import com.devtwin.payment.dto.PaymentRequest;
import com.devtwin.payment.dto.PaymentResponse;
import com.devtwin.payment.entity.PaymentRecord;
import com.devtwin.payment.repository.PaymentRepository;
import com.devtwin.payment.cache.PaymentRedisCache;
import com.devtwin.payment.kafka.PaymentEventProducer;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class PaymentServiceTest {

    @Mock
    private PaymentRepository paymentRepository;

    @Mock
    private PaymentRedisCache redisCache;

    @Mock
    private PaymentEventProducer eventProducer;

    @InjectMocks
    private PaymentService paymentService;

    private PaymentRequest paymentRequest;
    private PaymentRecord savedRecord;

    @BeforeEach
    void setUp() {
        paymentRequest = new PaymentRequest();
        paymentRequest.setUserId("user_99");
        paymentRequest.setAmount(new BigDecimal("150.00"));
        paymentRequest.setCurrency("USD");

        savedRecord = new PaymentRecord();
        savedRecord.setId("pay_101");
        savedRecord.setUserId("user_99");
        savedRecord.setAmount(new BigDecimal("150.00"));
        savedRecord.setStatus("COMPLETED");
    }

    @Test
    void executePayment_ShouldSaveRecord_Cache_And_EmitKafkaEvent() {
        when(paymentRepository.save(any(PaymentRecord.class))).thenReturn(savedRecord);

        PaymentResponse response = paymentService.executePayment(paymentRequest);

        assertNotNull(response);
        assertEquals("pay_101", response.getId());
        assertEquals("COMPLETED", response.getStatus());

        verify(paymentRepository, times(1)).save(any(PaymentRecord.class));
        verify(redisCache, times(1)).cachePayment(eq("pay_101"), any(PaymentRecord.class));
        verify(eventProducer, times(1)).sendPaymentEvent(eq("PAYMENT_COMPLETED"), eq("pay_101"));
    }
}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedTestCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="h-[calc(100vh-80px)] flex flex-col p-8 space-y-6">
      {/* Control Header */}
      <div className="glass-panel p-6 rounded-2xl border border-[#20293A] flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <Code2 className="w-6 h-6 text-accent-violet" />
          <h2 className="font-bold font-heading text-white text-lg">Automated Unit Test Generator</h2>
          <span className="text-xs text-text-secondary font-mono">Monaco Editor Side-by-Side</span>
        </div>

        <div className="flex items-center gap-4">
          {/* Target File Selector */}
          <select
            value={selectedFilePath}
            onChange={(e) => setSelectedFilePath(e.target.value)}
            className="bg-[#111827] border border-[#20293A] text-white text-sm font-mono font-bold rounded-xl px-4 py-2.5 focus:outline-none cursor-pointer"
          >
            {repo.files.map((f) => (
              <option key={f.path} value={f.path} className="bg-[#111827] text-white">
                {f.path.split("/").pop()}
              </option>
            ))}
          </select>

          {/* Test Framework Selector */}
          <select
            value={framework}
            onChange={(e) => setFramework(e.target.value)}
            className="bg-[#111827] border border-[#20293A] text-white text-sm font-mono font-bold rounded-xl px-4 py-2.5 focus:outline-none cursor-pointer"
          >
            <option value="JUnit 5 + Mockito">JUnit 5 + Mockito</option>
            <option value="Jest">Jest + React Testing Library</option>
            <option value="PyTest">PyTest</option>
          </select>

          <button
            onClick={handleCopy}
            className="flex items-center gap-2 bg-gradient-to-r from-accent-violet to-primary-600 hover:opacity-90 text-white font-bold text-btn px-5 py-2.5 rounded-xl shadow-glow transition-all cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? "Copied!" : "Copy Test Suite"}</span>
          </button>
        </div>
      </div>

      {/* Side-by-Side Monaco Editor Grid */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 overflow-hidden">
        {/* Left: Source Code Viewer */}
        <div className="glass-panel rounded-2xl border border-[#20293A] flex flex-col overflow-hidden">
          <div className="p-4 border-b border-[#20293A] bg-[#070B14] text-xs font-mono text-text-secondary flex items-center gap-2 font-bold">
            <FileCode className="w-4 h-4 text-primary-500" />
            Source File: <span className="text-white">{selectedFile.path}</span>
          </div>
          <div className="flex-1">
            <Editor
              height="100%"
              language={selectedFile.language}
              theme="vs-dark"
              value={selectedFile.content}
              options={{ readOnly: true, minimap: { enabled: false }, fontSize: 15, lineHeight: 24 }}
            />
          </div>
        </div>

        {/* Right: Generated Test Code */}
        <div className="glass-panel rounded-2xl border border-accent-violet/40 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-[#20293A] bg-accent-violet/10 text-xs font-mono text-accent-violet flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold">
              <Sparkles className="w-4 h-4 text-accent-violet" />
              Generated Unit Test Suite ({framework})
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-accent-violet/20 border border-accent-violet/40">
              Coverage Est: 92%
            </span>
          </div>
          <div className="flex-1">
            <Editor
              height="100%"
              language="java"
              theme="vs-dark"
              value={generatedTestCode}
              options={{ minimap: { enabled: false }, fontSize: 15, lineHeight: 24 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
