"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, Terminal, Database, Layers, Activity, Code2 } from "lucide-react";

export default function ArchitectureIllustration() {
  return (
    <div className="relative w-full h-[520px] lg:h-[640px] flex items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-b from-[#111827]/40 to-transparent border border-white/[0.04]">
      {/* Background Ambient Glow & Particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] bg-[#7C5CFC]/15 rounded-full blur-[100px] animate-pulse-glow" />
        <div className="absolute top-1/3 left-1/4 w-[200px] h-[200px] bg-[#4F46E5]/10 rounded-full blur-[80px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[220px] h-[220px] bg-[#10B981]/10 rounded-full blur-[80px]" />

        {/* Ambient Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px] opacity-60" />
      </div>

      {/* SVG Connecting Lines between Center Cube and Orbiting Nodes */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" viewBox="0 0 600 500">
        <defs>
          <linearGradient id="purpleGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C5CFC" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#4F46E5" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="emeraldGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C5CFC" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="amberGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C5CFC" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="cyanGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C5CFC" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Center (300, 250) to Controller (130, 110) */}
        <path d="M 300 250 Q 200 160 130 110" fill="none" stroke="url(#purpleGlow)" strokeWidth="2" />
        <path d="M 300 250 Q 200 160 130 110" fill="none" stroke="#7C5CFC" strokeWidth="2" className="animate-dash-flow" />

        {/* Center (300, 250) to Service (120, 310) */}
        <path d="M 300 250 Q 200 270 120 310" fill="none" stroke="url(#purpleGlow)" strokeWidth="2" />
        <path d="M 300 250 Q 200 270 120 310" fill="none" stroke="#4F46E5" strokeWidth="2" className="animate-dash-flow" />

        {/* Center (300, 250) to Database (300, 420) */}
        <path d="M 300 250 Q 300 340 300 420" fill="none" stroke="url(#emeraldGlow)" strokeWidth="2" />
        <path d="M 300 250 Q 300 340 300 420" fill="none" stroke="#10B981" strokeWidth="2" className="animate-dash-flow" />

        {/* Center (300, 250) to Redis (470, 110) */}
        <path d="M 300 250 Q 400 160 470 110" fill="none" stroke="url(#amberGlow)" strokeWidth="2" />
        <path d="M 300 250 Q 400 160 470 110" fill="none" stroke="#F59E0B" strokeWidth="2" className="animate-dash-flow" />

        {/* Center (300, 250) to Kafka (480, 310) */}
        <path d="M 300 250 Q 400 270 480 310" fill="none" stroke="url(#cyanGlow)" strokeWidth="2" />
        <path d="M 300 250 Q 400 270 480 310" fill="none" stroke="#06B6D4" strokeWidth="2" className="animate-dash-flow" />
      </svg>

      {/* Main Interactive Floating Group */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-[540px] h-[460px] flex items-center justify-center z-20"
      >
        {/* CENTER GLOWING CODE CUBE */}
        <div className="relative z-30 group cursor-pointer">
          <div className="absolute -inset-4 bg-gradient-to-r from-[#7C5CFC] to-[#4F46E5] rounded-3xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-500 animate-pulse-glow" />
          <div className="relative w-28 h-28 bg-[#111827] border border-[#7C5CFC]/60 rounded-3xl shadow-[0_0_40px_rgba(124,92,252,0.3)] flex flex-col items-center justify-center backdrop-blur-xl group-hover:scale-105 transition-transform duration-300">
            <div className="w-12 h-12 rounded-2xl bg-[#7C5CFC]/20 border border-[#7C5CFC]/40 flex items-center justify-center text-[#7C5CFC] shadow-inner mb-1">
              <Code2 className="w-7 h-7 animate-pulse" />
            </div>
            <span className="text-[11px] font-mono font-bold tracking-wider text-white uppercase">DevTwin Core</span>
          </div>
        </div>

        {/* NODE 1: CONTROLLER (Top Left) */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
          className="absolute top-6 left-2 z-20 glass-panel p-3.5 px-4 flex items-center gap-3 border-[#7C5CFC]/40 bg-[#111827]/90 shadow-[0_4px_20px_rgba(124,92,252,0.15)] hover:border-[#7C5CFC] transition-all"
        >
          <div className="w-9 h-9 rounded-xl bg-[#7C5CFC]/20 border border-[#7C5CFC]/40 flex items-center justify-center text-[#7C5CFC]">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-[#7C5CFC] uppercase tracking-wider">REST Controller</div>
            <div className="text-xs font-bold text-white font-mono">PaymentController</div>
          </div>
        </motion.div>

        {/* NODE 2: SERVICE (Middle Left) */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute top-[260px] left-0 z-20 glass-panel p-3.5 px-4 flex items-center gap-3 border-[#4F46E5]/40 bg-[#111827]/90 shadow-[0_4px_20px_rgba(79,70,229,0.15)] hover:border-[#4F46E5] transition-all"
        >
          <div className="w-9 h-9 rounded-xl bg-[#4F46E5]/20 border border-[#4F46E5]/40 flex items-center justify-center text-[#4F46E5]">
            <Terminal className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-[#4F46E5] uppercase tracking-wider">Service Domain</div>
            <div className="text-xs font-bold text-white font-mono">PaymentService</div>
          </div>
        </motion.div>

        {/* NODE 3: DATABASE (Bottom Center) */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
          className="absolute bottom-2 z-20 glass-panel p-3.5 px-5 flex items-center gap-3 border-[#10B981]/40 bg-[#111827]/90 shadow-[0_4px_20px_rgba(16,185,129,0.15)] hover:border-[#10B981] transition-all"
        >
          <div className="w-9 h-9 rounded-xl bg-[#10B981]/20 border border-[#10B981]/40 flex items-center justify-center text-[#10B981]">
            <Database className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-[#10B981] uppercase tracking-wider">PostgreSQL DB</div>
            <div className="text-xs font-bold text-white font-mono">payments_db</div>
          </div>
        </motion.div>

        {/* NODE 4: REDIS (Top Right) */}
        <motion.div
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
          className="absolute top-6 right-2 z-20 glass-panel p-3.5 px-4 flex items-center gap-3 border-[#F59E0B]/40 bg-[#111827]/90 shadow-[0_4px_20px_rgba(245,158,11,0.15)] hover:border-[#F59E0B] transition-all"
        >
          <div className="w-9 h-9 rounded-xl bg-[#F59E0B]/20 border border-[#F59E0B]/40 flex items-center justify-center text-[#F59E0B]">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-[#F59E0B] uppercase tracking-wider">Cache Layer</div>
            <div className="text-xs font-bold text-white font-mono">Redis Cache</div>
          </div>
        </motion.div>

        {/* NODE 5: KAFKA (Middle Right) */}
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
          className="absolute top-[260px] right-0 z-20 glass-panel p-3.5 px-4 flex items-center gap-3 border-[#06B6D4]/40 bg-[#111827]/90 shadow-[0_4px_20px_rgba(6,182,212,0.15)] hover:border-[#06B6D4] transition-all"
        >
          <div className="w-9 h-9 rounded-xl bg-[#06B6D4]/20 border border-[#06B6D4]/40 flex items-center justify-center text-[#06B6D4]">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-[#06B6D4] uppercase tracking-wider">Event Stream</div>
            <div className="text-xs font-bold text-white font-mono">Kafka Topic</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
