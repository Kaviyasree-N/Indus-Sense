import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, AlertTriangle, CircleDot, ShieldCheck } from "lucide-react";
import { sampleProducts } from "@/data/products";
import { SeverityBadge, StatusBadge } from "@/components/StatusBadge";

interface DataQualityIssue {
  product: string;
  productId: string;
  issue: string;
  severity: "critical" | "medium" | "low";
  source: string;
  status: "needs_review" | "open" | "resolved";
}

function buildIssues(): DataQualityIssue[] {
  const issues: DataQualityIssue[] = [];
  for (const product of sampleProducts) {
    for (const conflict of product.conflicts) {
      issues.push({
        product: product.name,
        productId: product.id,
        issue: `${conflict.attribute} Conflict`,
        severity: "critical",
        source: conflict.values.map((v) => v.sourceName).join(" vs "),
        status: conflict.verified ? "resolved" : "needs_review",
      });
    }
    for (const missing of product.missingAttributes) {
      issues.push({
        product: product.name,
        productId: product.id,
        issue: `Missing ${missing.attribute}`,
        severity: missing.severity,
        source: "All Sources",
        status: "open",
      });
    }
  }
  return issues;
}

const allIssues = buildIssues();

export function DataQualityPage() {
  const [filter, setFilter] = useState<"all" | "critical" | "medium" | "low" | "resolved">("all");

  const stats = {
    totalAttributes: allIssues.length + sampleProducts.reduce((acc, p) => acc + p.specifications.length, 0),
    verified: sampleProducts.reduce((acc, p) => acc + p.specifications.filter((s) => s.status === "verified").length, 0),
    conflicting: allIssues.filter((i) => i.severity === "critical" && i.status !== "resolved").length,
    missing: allIssues.filter((i) => i.issue.startsWith("Missing")).length,
    lowConfidence: sampleProducts.reduce((acc, p) => acc + p.specifications.filter((s) => s.confidence < 85).length, 0),
  };

  const filters: { value: typeof filter; label: string }[] = [
    { value: "all", label: "All" },
    { value: "critical", label: "Critical" },
    { value: "medium", label: "Medium" },
    { value: "low", label: "Low" },
    { value: "resolved", label: "Resolved" },
  ];

  const filteredIssues = allIssues.filter((issue) => {
    if (filter === "all") return true;
    if (filter === "resolved") return issue.status === "resolved";
    return issue.severity === filter && issue.status !== "resolved";
  });

  const statCards = [
    { label: "Total Attributes Analyzed", value: stats.totalAttributes, icon: ShieldCheck, color: "text-brand-600 bg-brand-50" },
    { label: "Verified Attributes", value: stats.verified, icon: CheckCircle2, color: "text-emerald-600 bg-emerald-50" },
    { label: "Conflicting Attributes", value: stats.conflicting, icon: AlertTriangle, color: "text-red-600 bg-red-50" },
    { label: "Missing Attributes", value: stats.missing, icon: CircleDot, color: "text-amber-600 bg-amber-50" },
    { label: "Low Confidence Attributes", value: stats.lowConfidence, icon: AlertTriangle, color: "text-yellow-600 bg-yellow-50" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Data Quality Center</h1>
        <p className="mt-1 text-sm text-slate-500">Monitor and resolve data quality issues across your product catalog.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-lg ${stat.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
              <p className="mt-1 text-xs text-slate-500">{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-6 py-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-lg font-bold text-slate-900">Data Quality Issues</h2>
            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button key={f.value} onClick={() => setFilter(f.value)} className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${filter === f.value ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredIssues.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12">
            <CheckCircle2 className="mb-3 h-10 w-10 text-emerald-300" />
            <p className="text-sm font-medium text-slate-600">No issues in this category</p>
          </div>
        ) : (
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <th className="px-6 py-3">Product</th>
                  <th className="px-6 py-3">Issue</th>
                  <th className="px-6 py-3">Severity</th>
                  <th className="px-6 py-3">Source</th>
                  <th className="px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredIssues.map((issue, idx) => (
                  <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <Link to={`/product/${issue.productId}`} className="font-medium text-slate-900 hover:text-brand-600">{issue.product}</Link>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{issue.issue}</td>
                    <td className="px-6 py-4"><SeverityBadge severity={issue.severity} /></td>
                    <td className="px-6 py-4 text-slate-600">{issue.source}</td>
                    <td className="px-6 py-4">
                      {issue.status === "resolved" ? <StatusBadge status="verified" /> : issue.status === "needs_review" ? <StatusBadge status="needs_review" /> : (
                        <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">Open</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
