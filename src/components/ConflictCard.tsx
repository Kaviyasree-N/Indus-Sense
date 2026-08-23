import { useState } from "react";
import { AlertTriangle, CheckCircle2, ShieldCheck, ArrowRight, Scale } from "lucide-react";
import type { Conflict, Product } from "@/types";
import { useToast } from "@/components/Toast";
import { setConflictVerified } from "@/lib/storage";

interface ConflictCardProps {
  conflict: Conflict;
  product: Product;
  onVerify: (conflictId: string) => void;
}

export function ConflictCard({ conflict, product, onVerify }: ConflictCardProps) {
  const { showToast } = useToast();
  const [verified, setVerified] = useState(conflict.verified ?? false);

  function handleAccept() {
    setConflictVerified(product.id, conflict.id);
    setVerified(true);
    onVerify(conflict.id);
    showToast("Specification marked as verified.", "success");
  }

  const maxReliability = Math.max(...conflict.values.map((v) => v.reliability));

  return (
    <div className="rounded-xl border-2 border-red-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-50">
          {verified ? <CheckCircle2 className="h-5 w-5 text-emerald-500" /> : <AlertTriangle className="h-5 w-5 text-red-500" />}
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">{verified ? "Conflict Resolved" : "Specification Conflict Detected"}</h3>
          <p className="text-sm text-slate-500">
            Attribute: <span className="font-semibold text-slate-700">{conflict.attribute}</span>
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {conflict.values.map((val) => {
          const isRecommended = val.reliability === maxReliability;
          return (
            <div
              key={val.sourceName}
              className={`rounded-lg border p-4 ${isRecommended ? "border-emerald-200 bg-emerald-50/50" : "border-slate-200 bg-slate-50"}`}
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-700">{val.sourceName}</p>
                {isRecommended && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700">
                    <ShieldCheck className="h-3 w-3" /> Recommended
                  </span>
                )}
              </div>
              <p className="mt-2 text-2xl font-bold text-slate-900">{val.value}</p>
              <div className="mt-3">
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Reliability</span>
                  <span className="font-semibold">{val.reliability}%</span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full rounded-full ${val.reliability >= 85 ? "bg-emerald-500" : "bg-amber-500"}`}
                    style={{ width: `${val.reliability}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-2 flex items-center justify-center">
        <div className="flex items-center gap-2 text-slate-400">
          <Scale className="h-4 w-4" />
          <span className="text-xs font-medium">Source comparison</span>
        </div>
      </div>

      <div className="mt-5 rounded-lg border border-brand-200 bg-brand-50 p-5">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-600">AI Recommendation</span>
        </div>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-slate-600">Recommended Value</p>
            <p className="text-2xl font-bold text-slate-900">{conflict.recommendedValue}</p>
          </div>
          <div className="sm:text-right">
            <p className="text-sm text-slate-600">Confidence</p>
            <p className="text-2xl font-bold text-brand-600">{conflict.confidence}%</p>
          </div>
        </div>
        <p className="mt-3 text-sm text-slate-600 italic">"{conflict.reason}"</p>
      </div>

      {verified ? (
        <div className="mt-4 flex items-center gap-2 rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3">
          <CheckCircle2 className="h-5 w-5 text-emerald-500" />
          <span className="text-sm font-semibold text-emerald-700">Human Verified</span>
        </div>
      ) : (
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <button
            onClick={handleAccept}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
          >
            <CheckCircle2 className="h-4 w-4" />
            Accept Recommendation
          </button>
          <button
            onClick={() => showToast("Reviewing sources — scroll to the Source Reliability panel below.", "info")}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
          >
            Review Sources
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
