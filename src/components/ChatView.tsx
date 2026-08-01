"use client";

import React, { useState } from "react";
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
      text: `Hello! I am **DevTwin AI**, your Software Engineer Digital Twin. I have indexed the complete codebase for this repository.

Ask me questions like:
- *Explain the payment execution architecture*
- *Where is database caching handled?*
- *Explain authentication flow*
- *Show schema and table structures*`,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [inputQuery, setInputQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);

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
    "Explain Payment Flow",
    "Where is Redis caching used?",
    "Explain Authentication Flow",
    "Show Database Schema",
  ];

  return (
    <div className="h-[calc(100vh-80px)] flex flex-col justify-between max-w-5xl mx-auto p-8">
      {/* Message List */}
      <div className="flex-1 overflow-y-auto space-y-8 pr-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-5 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.sender === "ai" && (
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-primary-600 to-accent-violet flex items-center justify-center text-white shrink-0 shadow-glow">
                <Bot className="w-5 h-5" />
              </div>
            )}

            <div className={`space-y-3 max-w-3xl ${msg.sender === "user" ? "items-end" : "items-start"}`}>
              {/* Header */}
              <div className="flex items-center gap-2 text-xs text-text-muted font-mono">
                <span>{msg.sender === "user" ? "You (Developer)" : "DevTwin AI Twin"}</span>
                <span>•</span>
                <span>{msg.timestamp}</span>
              </div>

              {/* Bubble */}
              <div
                className={`p-6 rounded-3xl text-sm leading-relaxed space-y-4 ${
                  msg.sender === "user"
                    ? "bg-gradient-to-r from-primary-600 to-accent-violet text-white rounded-tr-none font-semibold text-base"
                    : "glass-panel text-gray-200 border border-[#20293A] rounded-tl-none font-sans"
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.text}</div>

                {/* Citations Box */}
                {msg.citations && msg.citations.length > 0 && (
                  <div className="pt-3 border-t border-[#20293A] space-y-2 font-mono">
                    <div className="text-xs text-primary-500 font-bold uppercase tracking-wider flex items-center gap-1.5">
                      <FileText className="w-4 h-4" /> Exact Code Line Citations:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {msg.citations.map((c, idx) => (
                        <span key={idx} className="px-3 py-1 rounded-xl bg-[#070B14] border border-[#20293A] text-xs text-gray-300 font-mono">
                          {c.file} ({c.lines})
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Multi-Agent Status Badges */}
                {msg.agentStatus && (
                  <div className="pt-3 border-t border-[#20293A] flex flex-wrap items-center gap-2.5 font-mono text-xs">
                    {msg.agentStatus.map((st, idx) => (
                      <span key={idx} className="px-3 py-1 rounded-full bg-accent-violet/10 border border-accent-violet/30 text-accent-violet flex items-center gap-1.5 font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {st.agentName}: {st.detail}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {msg.sender === "user" && (
              <div className="w-10 h-10 rounded-2xl bg-[#111827] border border-[#20293A] flex items-center justify-center text-gray-300 shrink-0">
                <User className="w-5 h-5" />
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-4 items-center text-sm font-mono text-text-secondary">
            <div className="w-10 h-10 rounded-2xl bg-primary-600/20 border border-primary-500/40 flex items-center justify-center text-primary-500 animate-spin">
              <Cpu className="w-5 h-5" />
            </div>
            <span>DevTwin Multi-Agent RAG Mesh processing query...</span>
          </div>
        )}
      </div>

      {/* Input Form & Prompts */}
      <div className="pt-5 space-y-4">
        <div className="flex flex-wrap gap-2.5">
          {samplePrompts.map((p, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(p)}
              className="text-xs font-mono font-semibold px-4 py-2 rounded-full bg-[#111827] hover:bg-[#1F2937] border border-[#20293A] hover:border-primary-500/50 text-gray-300 hover:text-white transition-all flex items-center gap-2 shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-primary-500" />
              {p}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="glass-panel p-2.5 rounded-2xl border border-[#20293A] flex items-center gap-4 focus-within:border-primary-500/60 focus-within:shadow-glow transition-all shadow-2xl"
        >
          <input
            type="text"
            placeholder="Ask DevTwin AI about repository architecture, APIs, bugs, or code logic..."
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            className="flex-1 bg-transparent px-4 py-3 text-sm text-white placeholder-text-muted focus:outline-none font-sans"
          />
          <button
            type="submit"
            disabled={isLoading || !inputQuery.trim()}
            className="p-3.5 rounded-xl bg-gradient-to-r from-primary-600 to-accent-violet hover:opacity-90 text-white disabled:opacity-50 transition-all shadow-glow cursor-pointer"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};
