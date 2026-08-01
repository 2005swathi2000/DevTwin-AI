"use client";

import React, { useState } from "react";
import { Bot, Send, User, Cpu, Sparkles, FileText, CheckCircle2, CornerDownLeft } from "lucide-react";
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
    <div className="h-[calc(100vh-4rem)] flex flex-col justify-between max-w-5xl mx-auto p-6">
      {/* Message List */}
      <div className="flex-1 overflow-y-auto space-y-6 pr-2">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-4 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.sender === "ai" && (
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary-600 to-accent-violet flex items-center justify-center text-white shrink-0 shadow-glow">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div className={`space-y-3 max-w-3xl ${msg.sender === "user" ? "items-end" : "items-start"}`}>
              {/* Message Header */}
              <div className="flex items-center gap-2 text-[10px] text-gray-400 font-mono">
                <span>{msg.sender === "user" ? "You (Developer)" : "DevTwin AI Twin"}</span>
                <span>•</span>
                <span>{msg.timestamp}</span>
              </div>

              {/* Message Bubble */}
              <div
                className={`p-4 rounded-2xl text-xs leading-relaxed space-y-3 ${
                  msg.sender === "user"
                    ? "bg-primary-600 text-white rounded-tr-none font-medium"
                    : "glass-panel text-gray-200 border border-surface-border rounded-tl-none"
                }`}
              >
                <div className="whitespace-pre-wrap font-sans">{msg.text}</div>

                {/* Citations Box */}
                {msg.citations && msg.citations.length > 0 && (
                  <div className="pt-2 border-t border-surface-border/50 space-y-1.5 font-mono">
                    <div className="text-[10px] text-primary-500 font-bold uppercase tracking-wider flex items-center gap-1">
                      <FileText className="w-3 h-3" /> Exact Code Line Citations:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {msg.citations.map((c, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded bg-surface border border-surface-border text-[10px] text-gray-300">
                          {c.file} ({c.lines})
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Multi-Agent Status Badges */}
                {msg.agentStatus && (
                  <div className="pt-2 border-t border-surface-border/50 flex flex-wrap items-center gap-2 font-mono text-[9px]">
                    {msg.agentStatus.map((st, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded-full bg-accent-violet/10 border border-accent-violet/30 text-accent-violet flex items-center gap-1">
                        <CheckCircle2 className="w-2.5 h-2.5" />
                        {st.agentName}: {st.detail}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {msg.sender === "user" && (
              <div className="w-8 h-8 rounded-lg bg-surface border border-surface-border flex items-center justify-center text-gray-300 shrink-0">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-4 items-center text-xs font-mono text-gray-400">
            <div className="w-8 h-8 rounded-lg bg-primary-600/20 border border-primary-500/30 flex items-center justify-center text-primary-500 animate-spin">
              <Cpu className="w-4 h-4" />
            </div>
            <span>DevTwin Multi-Agent RAG Mesh processing query...</span>
          </div>
        )}
      </div>

      {/* Input Form & Quick Prompts */}
      <div className="pt-4 space-y-3">
        {/* Quick Suggestion Pills */}
        <div className="flex flex-wrap gap-2">
          {samplePrompts.map((p, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(p)}
              className="text-[11px] font-mono px-3 py-1 rounded-full bg-card hover:bg-surface border border-surface-border hover:border-primary-500/50 text-gray-300 hover:text-white transition-all flex items-center gap-1.5"
            >
              <Sparkles className="w-3 h-3 text-primary-500" />
              {p}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="glass-panel p-2 rounded-2xl border border-surface-border flex items-center gap-3 focus-within:border-primary-500/50 transition-all shadow-xl"
        >
          <input
            type="text"
            placeholder="Ask DevTwin AI about repository architecture, APIs, bugs, or code logic..."
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            className="flex-1 bg-transparent px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none font-sans"
          />
          <button
            type="submit"
            disabled={isLoading || !inputQuery.trim()}
            className="p-2.5 rounded-xl bg-primary-600 hover:bg-primary-500 text-white disabled:opacity-50 transition-all shadow-glow"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
