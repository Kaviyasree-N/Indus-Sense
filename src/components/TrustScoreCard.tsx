import { useState } from "react";
import { ChevronDown, ChevronUp, Info } from "lucide-react";
import type { TrustScore } from "@/types";

export function TrustScoreCard({ trustScore }: { trustScore: TrustScore }) {
  const [showExplain, setShowExplain] = useState(false);

  const breakdown = [
    { label: "Completeness", value: trustScore.completeness, weight: "35%" },
    { label: "Source Reliability", value: trustScore.sourceReliability, weight: "30%" },
    { label: "Consistency", value: trustScore.consistency, weight: "20%" },
    { label: "Extraction Confidence", value: trustScore.extractionConfidence, weight: "15%" },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm h-full">
      <h3 className="mb-4 text-lg font-bold text-slate-900">Trust Score Breakdown</h3>
      <div className="space-y-3">
        {breakdown.map((item) => (
          <div key={item.label}>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">{item.label}</span>
              <span className="font-semibold text-slate-900">{item.value}%</span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-200">
              <div
                className={`h-full rounded-full transition-all duration-1000 ${
                  item.value >= 90 ? "bg-emerald-500" : item.value >= 75 ? "bg-amber-500" : "bg-red-500"
                }`}
                style={{ width: `${item.value}%` }}
              />
            </div>
            <p className="mt-0.5 text-xs text-slate-400">Weight: {item.weight}</p>
          </div>
        ))}
      </div>

      <button
        onClick={() => setShowExplain(!showExplain)}
        className="mt-4 flex w-full items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors"
      >
        <Info className="h-4 w-4 text-brand-500" />
        How is this calculated?
        {showExplain ? <ChevronUp className="ml-auto h-4 w-4" /> : <ChevronDown className="ml-auto h-4 w-4" />}
      </button>

      {showExplain && (
        <div className="mt-2 rounded-lg bg-brand-50 border border-brand-100 p-4 text-sm text-slate-700 animate-fade-in">
          <p className="mb-2 font-medium text-slate-900">Trust Score Formula:</p>
          <p className="font-mono text-xs text-slate-600 mb-2">
            Trust Score = 35% Completeness + 30% Source Reliability + 20% Consistency + 15% Extraction Confidence
          </p>
          <p>Trust Score combines data completeness, source reliability, cross-source consistency and extraction confidence.</p>
        </div>
      )}
    </div>
  );
}
