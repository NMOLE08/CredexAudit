import { ToolInfo } from "@/types";

export const PRICING_DATA: Record<string, ToolInfo> = {
  cursor: {
    name: "Cursor",
    plans: [
      { name: "Hobby", price: 0, unit: "flat" },
      { name: "Pro", price: 20, unit: "flat" },
      { name: "Business", price: 40, unit: "per-user" },
      { name: "Enterprise", price: "custom", unit: "per-user" },
    ],
  },
  "github-copilot": {
    name: "GitHub Copilot",
    plans: [
      { name: "Individual", price: 10, unit: "flat" },
      { name: "Business", price: 19, unit: "per-user" },
      { name: "Enterprise", price: 39, unit: "per-user" },
    ],
  },
  claude: {
    name: "Claude",
    plans: [
      { name: "Free", price: 0, unit: "flat" },
      { name: "Pro", price: 20, unit: "flat" },
      { name: "Max", price: 40, unit: "flat" },
      { name: "Team", price: 30, unit: "per-user", minSeats: 5 },
      { name: "Enterprise", price: "custom", unit: "per-user" },
      { name: "API direct", price: "usage-based", unit: "flat" },
    ],
  },
  chatgpt: {
    name: "ChatGPT",
    plans: [
      { name: "Plus", price: 20, unit: "flat" },
      { name: "Team", price: 30, unit: "per-user", minSeats: 2 },
      { name: "Enterprise", price: "custom", unit: "per-user" },
      { name: "API direct", price: "usage-based", unit: "flat" },
    ],
  },
  "anthropic-api": {
    name: "Anthropic API direct",
    plans: [
      { name: "API", price: "usage-based", unit: "flat" },
    ],
  },
  "openai-api": {
    name: "OpenAI API direct",
    plans: [
      { name: "API", price: "usage-based", unit: "flat" },
    ],
  },
  gemini: {
    name: "Gemini",
    plans: [
      { name: "Pro", price: 20, unit: "flat" },
      { name: "Ultra", price: "custom", unit: "flat" },
      { name: "API", price: "usage-based", unit: "flat" },
    ],
  },
  windsurf: {
    name: "Windsurf",
    plans: [
      { name: "Free", price: 0, unit: "flat" },
      { name: "Pro", price: 15, unit: "flat" },
      { name: "Enterprise", price: "custom", unit: "per-user" },
    ],
  },
};

export const TOOL_KEYS = Object.keys(PRICING_DATA);

export const USE_CASES: { value: string; label: string }[] = [
  { value: "coding", label: "Coding" },
  { value: "writing", label: "Writing" },
  { value: "data", label: "Data" },
  { value: "research", label: "Research" },
  { value: "mixed", label: "Mixed" },
];

export const TEAM_SIZES: { value: string; label: string }[] = [
  { value: "1", label: "Just me" },
  { value: "2-10", label: "2–10" },
  { value: "11-50", label: "11–50" },
  { value: "51-200", label: "51–200" },
  { value: "200+", label: "200+" },
];

export function isUsageBasedOrCustom(planName: string): boolean {
  const lower = planName.toLowerCase();
  return lower.includes("api") || lower.includes("usage-based") || lower.includes("custom");
}

export function getBaselineSpend(toolKey: string, planName: string, seats: number): number {
  const tool = PRICING_DATA[toolKey];
  if (!tool) return 0;
  const plan = tool.plans.find((p) => p.name === planName);
  if (!plan || plan.price === "custom" || plan.price === "usage-based") return 0;
  if (plan.unit === "per-user") {
    return plan.price * Math.max(1, seats);
  }
  return plan.price;
}

export function getPlansForTool(toolKey: string): string[] {
  const tool = PRICING_DATA[toolKey];
  if (!tool) return [];
  return tool.plans.map((p) => p.name);
}
