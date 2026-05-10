"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const navItems = [
  { label: "Home", active: true },
  { label: "Audit", active: false },
  { label: "Pricing", active: false },
  { label: "About", active: false },
];

export default function Navigation() {
  const [active, setActive] = useState("Home");

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-5">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        {/* Logo */}
        <div className="text-lg font-bold tracking-tight text-emerald-400">
          Credex
        </div>

        {/* Nav Pill */}
        <div className="flex items-center gap-1 rounded-full border border-white/10 bg-black/40 px-2 py-1.5 backdrop-blur-md">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setActive(item.label)}
              className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
                active === item.label
                  ? "text-zinc-950"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {active === item.label && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute inset-0 rounded-full bg-emerald-400"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
