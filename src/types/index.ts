export type UseCase = "coding" | "writing" | "data" | "research" | "mixed";

export type TeamSize = "1" | "2-10" | "11-50" | "51-200" | "200+";

export interface PlanInfo {
  name: string;
  price: number | "custom" | "usage-based";
  unit?: "per-user" | "flat";
  minSeats?: number;
}

export interface ToolInfo {
  name: string;
  plans: PlanInfo[];
}

export interface ToolEntry {
  id: string;
  toolKey: string;
  planName: string;
  seats: number;
  actualSpend: number;
}

export interface AuditFormState {
  teamSize: TeamSize | "";
  primaryUseCase: UseCase | "";
  tools: ToolEntry[];
}
