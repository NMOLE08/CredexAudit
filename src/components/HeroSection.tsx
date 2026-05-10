"use client";

import { motion } from "framer-motion";

function FloatingDot({ top, left, size = 2, delay = 0 }: { top: string; left: string; size?: number; delay?: number }) {
  return (
    <motion.div
      className="pointer-events-none absolute rounded-full bg-emerald-400"
      style={{
        top,
        left,
        width: size,
        height: size,
        filter: "blur(1px)",
      }}
      animate={{ opacity: [0.2, 0.6, 0.2] }}
      transition={{ duration: 4, repeat: Infinity, delay, ease: "easeInOut" }}
    />
  );
}

function GridConnector({ top, left, width, height }: { top: string; left: string; width?: string; height?: string }) {
  return (
    <div
      className="pointer-events-none absolute border-emerald-400/30"
      style={{
        top,
        left,
        width: width || "1px",
        height: height || "1px",
        borderStyle: "dashed",
        borderWidth: width ? "1px 0 0 0" : "0 0 0 1px",
      }}
    />
  );
}

function FloatingCard({
  label,
  value,
  progress,
  top,
  left,
  right,
  bottom,
  delay = 0,
}: {
  label: string;
  value: string;
  progress: number;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className="absolute"
      style={{ top, left, right, bottom }}
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <div className="relative rounded-xl border border-white/10 bg-black/40 p-4 backdrop-blur-md">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="text-zinc-400">{label}</span>
          <span className="font-semibold text-white">{value}</span>
        </div>
        <div className="relative h-1.5 w-40 overflow-hidden rounded-full bg-zinc-800 sm:w-52">
          <motion.div
            className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-300"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
          <div
            className="absolute h-2 w-2 -translate-y-0.5 rounded-full bg-emerald-300 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
            style={{ left: `${progress}%`, top: "50%", transform: "translate(-50%, -50%)" }}
          />
        </div>
      </div>
      {/* Grid connectors */}
      <GridConnector top="50%" left="-40px" width="40px" />
      <GridConnector top="-40px" left="50%" height="40px" />
    </motion.div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-zinc-950">
      {/* Radial glow */}
      <div
        className="pointer-events-none absolute -left-32 -top-32 h-[600px] w-[600px] rounded-full opacity-40 blur-[120px] sm:h-[800px] sm:w-[800px]"
        style={{ background: "radial-gradient(circle, #10b981 0%, transparent 70%)" }}
      />

      {/* Floating particles */}
      <FloatingDot top="15%" left="20%" size={3} delay={0} />
      <FloatingDot top="25%" left="75%" size={2} delay={1.2} />
      <FloatingDot top="60%" left="85%" size={4} delay={0.5} />
      <FloatingDot top="75%" left="15%" size={2} delay={2} />
      <FloatingDot top="40%" left="50%" size={2} delay={3} />
      <FloatingDot top="10%" left="90%" size={3} delay={1.5} />

      {/* Navigation */}
      <nav className="relative z-20 px-6 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="text-lg font-bold tracking-tight text-emerald-400">Credex</div>
          <div className="flex items-center gap-1 rounded-full border border-white/10 bg-black/40 px-2 py-1.5 backdrop-blur-md">
            {["Home", "Audit", "Pricing", "About"].map((item) => (
              <button
                key={item}
                className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  item === "Home"
                    ? "bg-emerald-400 text-zinc-950"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 pt-16 pb-32 text-center sm:pt-24">
        {/* Sub-badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center rounded-md border border-dashed border-white/20 px-3 py-1.5 text-xs font-medium tracking-wide text-zinc-300 uppercase"
        >
          AI Spend Intelligence
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl"
        >
          <span className="relative inline-block text-white">
            Stop overpaying
            <span className="absolute bottom-1 left-0 h-2 w-full rounded-sm bg-emerald-400 sm:bottom-2 sm:h-3" />
          </span>{" "}
          <span className="text-white/20">for AI tools you</span>{" "}
          <span className="text-emerald-400">barely use.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-8 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
        >
          Instantly audit your startup&apos;s AI stack. We surface hidden overspend,
          cheaper alternatives, and better plans — so you can reinvest where it matters.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <a
            href="#audit"
            className="inline-block rounded-full bg-emerald-500 px-8 py-3.5 text-sm font-bold text-white shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all duration-200 hover:scale-105 hover:bg-emerald-400 hover:shadow-[0_0_30px_rgba(16,185,129,0.6)]"
          >
            Run Free Audit
          </a>
        </motion.div>

        {/* Floating widgets — hidden on mobile */}
        <div className="hidden md:block">
          <FloatingCard
            label="Overspend detected"
            value="$1,240/mo"
            progress={72}
            top="60%"
            left="-4%"
            delay={0}
          />
          <FloatingCard
            label="Potential savings"
            value="$14,880/yr"
            progress={85}
            top="75%"
            right="-4%"
            delay={1}
          />
        </div>
      </div>
    </section>
  );
}
