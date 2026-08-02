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
      text: `Hello! I am **DevTwin AI Assistant**, your Software Engineering Digital Twin.

Ask me anything about your code, bugs, architecture, or simply say **"Hi"**!`,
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
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const samplePrompts = [
    "Hi",
    "Explain Payment Flow",
    "Where is Redis caching used?",
    "Show Database Schema",
    "How to generate unit tests?",
  ];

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
              <div className="w-9 h-9 rounded-2xl bg-[#6366F1] flex items-center justify-center text-white shrink-0 shadow-lg shadow-[#6366F1]/30">
                <Bot className="w-5 h-5" />
              </div>
            )}

            <div className={`space-y-2 max-w-3xl ${msg.sender === "user" ? "items-end" : "items-start"}`}>
              {/* Header */}
              <div className="flex items-center gap-2 text-xs text-[#9CA3AF] font-mono">
                <span>{msg.sender === "user" ? "You" : "DevTwin AI Assistant"}</span>
                <span>•</span>
                <span>{msg.timestamp}</span>
              </div>

              {/* Bubble */}
              <div
                className={`p-5 rounded-3xl text-sm leading-relaxed space-y-4 shadow-md ${
                  msg.sender === "user"
                    ? "bg-[#6366F1] text-white rounded-tr-none font-medium"
                    : "bg-[#0d1020] text-[#E5E7EB] border border-white/[0.08] rounded-tl-none font-sans"
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.text}</div>

                {/* Citations Box */}
                {msg.citations && msg.citations.length > 0 && (
                  <div className="pt-3 border-t border-white/[0.08] space-y-2 font-mono">
                    <div className="text-xs text-[#818CF8] font-bold uppercase tracking-wider flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5" /> Code Citations:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {msg.citations.map((c, idx) => (
                        <span key={idx} className="px-2.5 py-1 rounded-lg bg-[#070913] border border-white/[0.08] text-xs text-[#9CA3AF] font-mono">
                          {c.file} ({c.lines})
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Multi-Agent Status Badges */}
                {msg.agentStatus && (
                  <div className="pt-3 border-t border-white/[0.08] flex flex-wrap items-center gap-2 font-mono text-[11px]">
                    {msg.agentStatus.map((st, idx) => (
                      <span key={idx} className="px-2.5 py-0.5 rounded-full bg-[#6366F1]/10 border border-[#6366F1]/30 text-[#818CF8] flex items-center gap-1 font-semibold">
                        <CheckCircle2 className="w-3 h-3" />
                        {st.agentName}: {st.detail}
                      </span>
                    ))}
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
          <div className="flex gap-3 items-center text-xs font-mono text-[#9CA3AF]">
            <div className="w-8 h-8 rounded-xl bg-[#6366F1]/20 border border-[#6366F1]/40 flex items-center justify-center text-[#818CF8] animate-spin">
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
              className="text-xs font-mono font-semibold px-3.5 py-1.5 rounded-full bg-[#0d1020] hover:bg-white/[0.08] border border-white/[0.08] text-[#9CA3AF] hover:text-white transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <Sparkles className="w-3 h-3 text-[#818CF8]" />
              {p}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-2.5 rounded-2xl bg-[#0d1020] border border-white/[0.1] flex items-center gap-3 focus-within:border-[#6366F1]/60 transition-all shadow-xl"
        >
          <input
            type="text"
            placeholder="Send a message to DevTwin AI Assistant..."
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            className="flex-1 bg-transparent px-4 py-2.5 text-sm text-white placeholder-[#6B7280] focus:outline-none font-sans"
          />
          <button
            type="submit"
            disabled={isLoading || !inputQuery.trim()}
            className="p-3 rounded-xl bg-[#6366F1] hover:bg-[#4F46E5] text-white disabled:opacity-40 transition-all shadow-md cursor-pointer shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};

