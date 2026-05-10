"use client";

import { useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, AlertCircle } from "lucide-react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import {
  PRICING_DATA,
  TOOL_KEYS,
  USE_CASES,
  TEAM_SIZES,
  getPlansForTool,
  getBaselineSpend,
  isUsageBasedOrCustom,
} from "@/lib/pricing";
import { AuditFormState, ToolEntry, UseCase, TeamSize } from "@/types";

const STORAGE_KEY = "credex-audit-form";

const initialState: AuditFormState = {
  teamSize: "",
  primaryUseCase: "",
  tools: [],
};

function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export default function AuditForm() {
  const [form, setForm] = useLocalStorage<AuditFormState>(STORAGE_KEY, initialState);

  const updateForm = useCallback(
    (updates: Partial<AuditFormState>) => {
      setForm((prev) => ({ ...prev, ...updates }));
    },
    [setForm]
  );

  const addTool = useCallback(() => {
    setForm((prev) => ({
      ...prev,
      tools: [
        ...prev.tools,
        {
          id: generateId(),
          toolKey: TOOL_KEYS[0],
          planName: PRICING_DATA[TOOL_KEYS[0]].plans[0].name,
          seats: 1,
          actualSpend: 0,
        },
      ],
    }));
  }, [setForm]);

  const removeTool = useCallback(
    (id: string) => {
      setForm((prev) => ({
        ...prev,
        tools: prev.tools.filter((t) => t.id !== id),
      }));
    },
    [setForm]
  );

  const updateTool = useCallback(
    (id: string, updates: Partial<ToolEntry>) => {
      setForm((prev) => ({
        ...prev,
        tools: prev.tools.map((t) => (t.id === id ? { ...t, ...updates } : t)),
      }));
    },
    [setForm]
  );

  const handleToolChange = useCallback(
    (id: string, toolKey: string) => {
      const plans = getPlansForTool(toolKey);
      const firstPlan = plans[0] || "";
      const isCustom = isUsageBasedOrCustom(firstPlan);
      setForm((prev) => ({
        ...prev,
        tools: prev.tools.map((t) =>
          t.id === id
            ? {
                ...t,
                toolKey,
                planName: firstPlan,
                seats: isCustom ? 1 : t.seats,
                actualSpend: getBaselineSpend(toolKey, firstPlan, isCustom ? 1 : t.seats),
              }
            : t
        ),
      }));
    },
    [setForm]
  );

  const handlePlanChange = useCallback(
    (id: string, planName: string) => {
      const toolEntry = form.tools.find((t) => t.id === id);
      if (!toolEntry) return;
      const isCustom = isUsageBasedOrCustom(planName);
      const seats = isCustom ? 1 : toolEntry.seats;
      updateTool(id, {
        planName,
        seats,
        actualSpend: getBaselineSpend(toolEntry.toolKey, planName, seats),
      });
    },
    [form.tools, updateTool]
  );

  const handleSeatsChange = useCallback(
    (id: string, seats: number) => {
      const toolEntry = form.tools.find((t) => t.id === id);
      if (!toolEntry) return;
      updateTool(id, {
        seats,
        actualSpend: getBaselineSpend(toolEntry.toolKey, toolEntry.planName, seats),
      });
    },
    [form.tools, updateTool]
  );

  const isValid = useMemo(() => {
    if (!form.teamSize || !form.primaryUseCase) return false;
    if (form.tools.length === 0) return false;
    return form.tools.every((t) => t.planName && t.actualSpend > 0);
  }, [form]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!isValid) return;
      // TODO: route to audit results
      alert("Audit submitted! (Next: route to results page)");
    },
    [isValid]
  );

  return (
    <section id="audit" className="relative z-10 mx-auto max-w-4xl px-6 pb-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-8">
          {/* Global Context Card */}
          <div className="rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-md sm:p-8">
            <h2 className="mb-6 text-xl font-bold text-white">Global Context</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300">
                  Team Size
                </label>
                <select
                  value={form.teamSize}
                  onChange={(e) => updateForm({ teamSize: e.target.value as TeamSize })}
                  className="w-full rounded-lg border border-white/10 bg-zinc-900/60 px-4 py-2.5 text-sm text-white outline-none ring-emerald-500/50 transition-all focus:border-emerald-500/50 focus:ring-2"
                >
                  <option value="" disabled>
                    Select team size
                  </option>
                  {TEAM_SIZES.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300">
                  Primary Use Case
                </label>
                <select
                  value={form.primaryUseCase}
                  onChange={(e) =>
                    updateForm({ primaryUseCase: e.target.value as UseCase })
                  }
                  className="w-full rounded-lg border border-white/10 bg-zinc-900/60 px-4 py-2.5 text-sm text-white outline-none ring-emerald-500/50 transition-all focus:border-emerald-500/50 focus:ring-2"
                >
                  <option value="" disabled>
                    Select use case
                  </option>
                  {USE_CASES.map((u) => (
                    <option key={u.value} value={u.value}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Tools Stack Card */}
          <div className="rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-md sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">Your AI Stack</h2>
              <button
                type="button"
                onClick={addTool}
                className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/30 px-4 py-2 text-sm font-medium text-emerald-400 transition-colors hover:bg-emerald-500/10"
              >
                <Plus className="h-4 w-4" />
                Add Tool
              </button>
            </div>

            <AnimatePresence>
              {form.tools.map((tool, index) => {
                const plans = getPlansForTool(tool.toolKey);
                const isCustomPlan = isUsageBasedOrCustom(tool.planName);
                const baseline = getBaselineSpend(tool.toolKey, tool.planName, tool.seats);

                return (
                  <motion.div
                    key={tool.id}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="mb-4 grid gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4 sm:grid-cols-5 sm:items-end">
                      {/* Tool Selector */}
                      <div className="sm:col-span-1">
                        <label className="mb-1 block text-xs font-medium text-zinc-400">
                          Tool
                        </label>
                        <select
                          value={tool.toolKey}
                          onChange={(e) => handleToolChange(tool.id, e.target.value)}
                          className="w-full rounded-lg border border-white/10 bg-zinc-900/60 px-3 py-2 text-sm text-white outline-none ring-emerald-500/50 transition-all focus:border-emerald-500/50 focus:ring-2"
                        >
                          {TOOL_KEYS.map((key) => (
                            <option key={key} value={key}>
                              {PRICING_DATA[key].name}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Plan Selector */}
                      <div className="sm:col-span-1">
                        <label className="mb-1 block text-xs font-medium text-zinc-400">
                          Plan
                        </label>
                        <select
                          value={tool.planName}
                          onChange={(e) => handlePlanChange(tool.id, e.target.value)}
                          className="w-full rounded-lg border border-white/10 bg-zinc-900/60 px-3 py-2 text-sm text-white outline-none ring-emerald-500/50 transition-all focus:border-emerald-500/50 focus:ring-2"
                        >
                          {plans.map((p) => (
                            <option key={p} value={p}>
                              {p}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Seats Input */}
                      <div className="sm:col-span-1">
                        <label className="mb-1 block text-xs font-medium text-zinc-400">
                          Seats
                          {tool.planName.toLowerCase().includes("team") ||
                          tool.planName.toLowerCase().includes("business") ? (
                            <span className="ml-1 text-emerald-400">*</span>
                          ) : null}
                        </label>
                        <input
                          type="number"
                          min={1}
                          value={isCustomPlan ? "—" : tool.seats}
                          disabled={isCustomPlan}
                          onChange={(e) =>
                            handleSeatsChange(tool.id, Math.max(1, parseInt(e.target.value) || 1))
                          }
                          className="w-full rounded-lg border border-white/10 bg-zinc-900/60 px-3 py-2 text-sm text-white outline-none ring-emerald-500/50 transition-all placeholder:text-zinc-600 focus:border-emerald-500/50 focus:ring-2 disabled:cursor-not-allowed disabled:opacity-40"
                        />
                      </div>

                      {/* Actual Monthly Spend */}
                      <div className="sm:col-span-1">
                        <label className="mb-1 block text-xs font-medium text-zinc-400">
                          Actual Monthly Spend ($)
                        </label>
                        <input
                          type="number"
                          min={0}
                          step="0.01"
                          value={tool.actualSpend || ""}
                          placeholder={baseline ? `$${baseline}` : "$0"}
                          onChange={(e) =>
                            updateTool(tool.id, {
                              actualSpend: parseFloat(e.target.value) || 0,
                            })
                          }
                          className="w-full rounded-lg border border-white/10 bg-zinc-900/60 px-3 py-2 text-sm text-white outline-none ring-emerald-500/50 transition-all placeholder:text-zinc-600 focus:border-emerald-500/50 focus:ring-2"
                        />
                      </div>

                      {/* Remove */}
                      <div className="flex justify-end sm:col-span-1 sm:pb-0.5">
                        <button
                          type="button"
                          onClick={() => removeTool(tool.id)}
                          className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-medium text-red-400 transition-colors hover:bg-red-500/10"
                          title="Remove tool"
                        >
                          <Trash2 className="h-4 w-4" />
                          Remove
                        </button>
                      </div>
                    </div>

                    {/* Validation hint */}
                    {!tool.actualSpend && (
                      <div className="mb-4 flex items-center gap-1.5 text-xs text-amber-400">
                        <AlertCircle className="h-3.5 w-3.5" />
                        Enter your actual monthly spend
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {form.tools.length === 0 && (
              <div className="rounded-xl border border-dashed border-white/10 p-8 text-center text-sm text-zinc-500">
                No tools added yet. Click &quot;Add Tool&quot; to build your AI stack.
              </div>
            )}
          </div>

          {/* Submit */}
          <div className="flex justify-center">
            <button
              type="submit"
              disabled={!isValid}
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-10 py-4 text-base font-bold text-white shadow-[0_0_15px_rgba(16,185,129,0.5)] transition-all duration-200 hover:scale-105 hover:bg-emerald-400 hover:shadow-[0_0_25px_rgba(16,185,129,0.7)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
            >
              Run Audit
            </button>
          </div>
        </form>
      </motion.div>
    </section>
  );
}
