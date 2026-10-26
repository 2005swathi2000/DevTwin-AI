"use client";

import React, { useState, useRef, useEffect } from "react";
import { Bot, Send, User, Cpu, Sparkles, FileText, CheckCircle2 } from "lucide-react";
import { askDigitalTwin, ChatMessage } from "@/lib/engine/ai-service";

interface ChatViewProps {
  repoId: string;
  apiKey: string;
}

export const ChatView: React.FC<ChatViewProps> = ({ repoId, apiKey }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "ai",
      text: `Hello! 👋

Welcome to **DevTwin AI** — your AI software engineering assistant.

I can help you understand codebases, debug issues, review code, explain software concepts, generate unit tests, and answer any general programming questions. How can I help you today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [inputQuery, setInputQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (queryText?: string) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user_${Date.now()}`,
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery("");
    setIsLoading(true);

    try {
      const aiResponse = await askDigitalTwin(textToSend, repoId, apiKey);
      setMessages((prev) => [...prev, aiResponse]);
    } catch (error) {
      console.error("[ChatView] Error asking digital twin:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: `msg_err_${Date.now()}`,
          sender: "ai",
          text: "I encountered an unexpected issue processing your query. Please try again or rephrase your question.",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const samplePrompts = [
    "Hi",
    "Explain Payment Flow",
    "Where is Redis caching used?",
    "Show Database Schema",
    "Difference between Git and GitHub?",
  ];

  const formatTextContent = (text: string) => {
    // Process markdown headers, bolding, inline code, and lists
    const lines = text.split("\n");
    return lines.map((line, i) => {
      const formatted = line;

      // Clean bold formatting tags
      const parts = formatted.split(/(\*\*.*?\*\*|`.*?`)/g);

      return (
        <div key={i} className={line.startsWith("###") ? "font-bold text-[#F8FAFC] text-base mt-2 mb-1" : line.startsWith("•") || line.startsWith("-") ? "pl-2 py-0.5" : "py-0.5"}>
          {parts.map((part, idx) => {
            if (part.startsWith("**") && part.endsWith("**")) {
              return <strong key={idx} className="font-semibold text-white">{part.slice(2, -2)}</strong>;
            }
            if (part.startsWith("`") && part.endsWith("`")) {
              return <code key={idx} className="bg-[#7C5CFC]/15 text-[#7C5CFC] px-1.5 py-0.5 rounded border border-[#7C5CFC]/30 font-mono text-xs">{part.slice(1, -1)}</code>;
            }
            return part;
          })}
        </div>
      );
    });
  };

  return (
    <div className="h-[calc(100vh-80px)] flex flex-col justify-between max-w-5xl mx-auto p-6 md:p-8 font-sans text-white">
      {/* Message List */}
      <div className="flex-1 overflow-y-auto space-y-6 pr-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-4 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.sender === "ai" && (
              <div className="w-9 h-9 rounded-2xl bg-[#7C5CFC] flex items-center justify-center text-white shrink-0 shadow-lg shadow-[#7C5CFC]/30">
                <Bot className="w-5 h-5" />
              </div>
            )}

            <div className={`space-y-2 max-w-3xl ${msg.sender === "user" ? "items-end" : "items-start"}`}>
              {/* Header */}
              <div className="flex items-center gap-2 text-xs text-[#94A3B8] font-mono">
                <span className="font-semibold text-white">{msg.sender === "user" ? "You" : "DevTwin AI Assistant"}</span>
                <span>•</span>
                <span>{msg.timestamp}</span>
              </div>

              {/* Message Bubble */}
              <div
                className={`p-5 rounded-3xl text-sm leading-relaxed space-y-2 shadow-md ${
                  msg.sender === "user"
                    ? "bg-[#7C5CFC] text-white rounded-tr-none font-medium"
                    : "bg-[#111827] text-[#F8FAFC] border border-white/[0.08] rounded-tl-none font-sans"
                }`}
              >
                <div className="whitespace-pre-wrap">{formatTextContent(msg.text)}</div>

                {/* Citations Box */}
                {msg.citations && msg.citations.length > 0 && (
                  <div className="pt-3 border-t border-white/[0.08] space-y-2 font-mono">
                    <div className="text-xs text-[#7C5CFC] font-bold uppercase tracking-wider flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5" /> Code References:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {msg.citations.map((c, idx) => (
                        <span key={idx} className="px-2.5 py-1 rounded-lg bg-[#09090B] border border-[#7C5CFC]/30 text-xs text-[#7C5CFC] font-mono">
                          {c.file} ({c.lines})
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {msg.sender === "user" && (
              <div className="w-9 h-9 rounded-2xl bg-[#111827] border border-white/[0.08] flex items-center justify-center text-gray-300 shrink-0">
                <User className="w-5 h-5" />
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-3 items-center text-xs font-mono text-[#94A3B8]">
            <div className="w-8 h-8 rounded-xl bg-[#7C5CFC]/20 border border-[#7C5CFC]/40 flex items-center justify-center text-[#7C5CFC] animate-spin">
              <Cpu className="w-4 h-4" />
            </div>
            <span>DevTwin AI Assistant is typing...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Form & Prompts */}
      <div className="pt-4 space-y-3">
        <div className="flex flex-wrap gap-2">
          {samplePrompts.map((p, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(p)}
              className="text-xs font-mono font-semibold px-3.5 py-1.5 rounded-full bg-[#111827] hover:bg-white/[0.08] border border-white/[0.08] text-[#94A3B8] hover:text-white transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <Sparkles className="w-3 h-3 text-[#7C5CFC]" />
              {p}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-2.5 rounded-2xl bg-[#111827] border border-white/[0.1] flex items-center gap-3 focus-within:border-[#7C5CFC]/60 transition-all shadow-xl"
        >
          <input
            type="text"
            placeholder="Send a message to DevTwin AI Assistant..."
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            className="flex-1 bg-transparent px-4 py-2.5 text-sm text-white placeholder-[#64748B] focus:outline-none font-sans"
          />
          <button
            type="submit"
            disabled={isLoading || !inputQuery.trim()}
            className="p-3 rounded-xl bg-[#7C5CFC] hover:bg-[#6344E7] text-white disabled:opacity-40 transition-all shadow-md cursor-pointer shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
