import type { ProductStatus, SpecStatus } from "@/types";

export function StatusBadge({ status }: { status: ProductStatus }) {
  const config = {
    verified: { label: "Verified", classes: "bg-emerald-50 text-emerald-700 border-emerald-200", dot: "bg-emerald-500" },
    needs_review: { label: "Needs Review", classes: "bg-amber-50 text-amber-700 border-amber-200", dot: "bg-amber-500" },
    high_risk: { label: "High Risk", classes: "bg-red-50 text-red-700 border-red-200", dot: "bg-red-500" },
  };
  const c = config[status];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${c.classes}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} />
      {c.label}
    </span>
  );
}

export function SpecStatusBadge({ status }: { status: SpecStatus }) {
  const config: Record<SpecStatus, { label: string; classes: string }> = {
    verified: { label: "Verified", classes: "bg-emerald-50 text-emerald-700 border-emerald-200" },
    conflict: { label: "Conflict", classes: "bg-red-50 text-red-700 border-red-200" },
    source_found: { label: "Source Found", classes: "bg-sky-50 text-sky-700 border-sky-200" },
    missing: { label: "Missing", classes: "bg-slate-100 text-slate-500 border-slate-200" },
    ai_suggestion: { label: "AI Suggestion", classes: "bg-brand-50 text-brand-700 border-brand-200" },
  };
  const c = config[status];
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${c.classes}`}>
      {c.label}
    </span>
  );
}

export function SeverityBadge({ severity }: { severity: "critical" | "medium" | "low" }) {
  const config = {
    critical: { label: "Critical", classes: "bg-red-50 text-red-700 border-red-200" },
    medium: { label: "Medium", classes: "bg-amber-50 text-amber-700 border-amber-200" },
    low: { label: "Low", classes: "bg-slate-100 text-slate-500 border-slate-200" },
  };
  const c = config[severity];
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${c.classes}`}>
      {c.label}
    </span>
  );
}
