import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft, FileJson, FileSpreadsheet, CheckCircle2, AlertTriangle, CircleDot, Info, ShieldCheck, HelpCircle,
} from "lucide-react";
import { sampleProducts } from "@/data/products";
import { sourceReliabilityPanel } from "@/data/sources";
import { applyStoredState } from "@/lib/storage";
import { exportProductJSON, exportProductCSV } from "@/lib/export";
import { useToast } from "@/components/Toast";
import { TrustScoreRadial } from "@/components/TrustScoreRadial";
import { TrustScoreCard } from "@/components/TrustScoreCard";
import { ConflictCard } from "@/components/ConflictCard";
import { StatusBadge, SpecStatusBadge, SeverityBadge } from "@/components/StatusBadge";

export function ProductIntelligencePage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [productState, setProductState] = useState(() => {
    const found = sampleProducts.find((p) => p.id === productId);
    return found ? applyStoredState(found) : null;
  });

  if (!productState) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
        <AlertTriangle className="mb-3 h-12 w-12 text-slate-300" />
        <h2 className="text-lg font-bold text-slate-700">Product not found</h2>
        <p className="mt-1 text-sm text-slate-500">The product you're looking for doesn't exist.</p>
        <Link to="/catalog" className="mt-4 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 transition-colors">Browse Catalog</Link>
      </div>
    );
  }

  const product = productState;
  const hasUnverifiedConflicts = product.conflicts.some((c) => !c.verified);

  function handleVerify(conflictId: string) {
    setProductState((prev) => {
      if (!prev) return prev;
      const allVerified = prev.conflicts.every((c) => c.id === conflictId || c.verified);
      return {
        ...prev,
        conflicts: prev.conflicts.map((c) => (c.id === conflictId ? { ...c, verified: true } : c)),
        status: allVerified ? "verified" : prev.status,
      };
    });
  }

  return (
    <div className="space-y-6">
      <button onClick={() => navigate(-1)} className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-900 lg:text-3xl">{product.name}</h1>
            <span className="inline-flex items-center rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700">{product.category}</span>
          </div>
          <p className="mt-1.5 text-sm text-slate-500">AI-generated product intelligence from {product.sources.length} sources</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => { exportProductJSON(product); showToast("Product data exported as JSON.", "success"); }} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
            <FileJson className="h-4 w-4" /> Export JSON
          </button>
          <button onClick={() => { exportProductCSV(product); showToast("Product data exported as CSV.", "success"); }} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
            <FileSpreadsheet className="h-4 w-4" /> Export CSV
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <TrustScoreRadial score={product.trustScore.total} size={180} label="Product Trust Score" />
          <div className="mt-4"><StatusBadge status={product.status} /></div>
        </div>
        <div className="lg:col-span-2">
          <TrustScoreCard trustScore={product.trustScore} />
        </div>
      </div>

      {product.conflicts.length > 0 && (
        <div className="space-y-4">
          {product.conflicts.map((conflict) => (
            <ConflictCard key={conflict.id} conflict={conflict} product={product} onVerify={handleVerify} />
          ))}
        </div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-6 py-4">
          <h2 className="text-lg font-bold text-slate-900">Product Specifications</h2>
          <p className="text-sm text-slate-500">Extracted and validated across all sources</p>
        </div>
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="px-6 py-3">Attribute</th>
                <th className="px-6 py-3">Value</th>
                <th className="px-6 py-3">Source</th>
                <th className="px-6 py-3">Confidence</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {product.specifications.map((spec) => (
                <tr key={spec.attribute} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-700">{spec.attribute}</td>
                  <td className="px-6 py-4 font-semibold text-slate-900">{spec.value}</td>
                  <td className="px-6 py-4 text-slate-600">
                    {spec.sources.length > 1 ? (spec.sources.length === product.sources.length ? "Multiple Sources" : spec.sources.join(" + ")) : spec.sources[0]}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-slate-700">{spec.confidence}%</span>
                      <div className="h-1.5 w-12 overflow-hidden rounded-full bg-slate-200">
                        <div className={`h-full rounded-full ${spec.confidence >= 90 ? "bg-emerald-500" : spec.confidence >= 75 ? "bg-amber-500" : "bg-red-500"}`} style={{ width: `${spec.confidence}%` }} />
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4"><SpecStatusBadge status={spec.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-slate-900">Source Reliability</h2>
          <div className="space-y-3">
            {sourceReliabilityPanel.map((src) => (
              <div key={src.name} className="flex items-center gap-3">
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-700">{src.name}</span>
                    <span className="text-sm font-semibold text-slate-900">{src.reliability}%</span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-200">
                    <div className={`h-full rounded-full ${src.label === "High" ? "bg-emerald-500" : src.label === "Medium" ? "bg-amber-500" : "bg-red-500"}`} style={{ width: `${src.reliability}%` }} />
                  </div>
                </div>
                <span className={`w-16 text-right text-xs font-medium ${src.label === "High" ? "text-emerald-600" : src.label === "Medium" ? "text-amber-600" : "text-red-600"}`}>{src.label}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-400">Source reliability is used as one factor when resolving conflicting product information.</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-slate-900">Missing Product Information</h2>
          <div className="space-y-3">
            {product.missingAttributes.length > 0 ? (
              product.missingAttributes.map((attr) => (
                <div key={attr.attribute} className="flex items-center justify-between rounded-lg border border-slate-200 px-4 py-3">
                  <div className="flex items-center gap-3">
                    {attr.severity === "critical" && <div className="h-2.5 w-2.5 rounded-full bg-red-500" />}
                    {attr.severity === "medium" && <div className="h-2.5 w-2.5 rounded-full bg-amber-500" />}
                    {attr.severity === "low" && <div className="h-2.5 w-2.5 rounded-full bg-yellow-400" />}
                    <span className="text-sm font-medium text-slate-700">{attr.attribute}</span>
                  </div>
                  <SeverityBadge severity={attr.severity} />
                </div>
              ))
            ) : (
              <div className="flex items-center gap-2 rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3">
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                <span className="text-sm font-medium text-emerald-700">All critical attributes are present.</span>
              </div>
            )}
          </div>
          {product.missingAttributes.length > 0 && (
            <p className="mt-4 text-xs text-slate-400">{product.missingAttributes.length} important {product.missingAttributes.length === 1 ? "attribute is" : "attributes are"} missing from the available sources.</p>
          )}
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-bold text-slate-900">AI-Assisted Enrichment</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-sky-200 bg-sky-50/50 p-5">
            <div className="flex items-center gap-2">
              <Info className="h-5 w-5 text-sky-500" />
              <h3 className="text-sm font-bold text-slate-900">Operating Temperature</h3>
            </div>
            <p className="mt-2 text-2xl font-bold text-slate-900">-20°C to 80°C</p>
            <p className="mt-1 text-xs text-slate-500">Source: Technical Specification Document</p>
            <p className="mt-1 text-xs text-slate-500">Confidence: 94%</p>
            <span className="mt-3 inline-flex items-center rounded-full border border-sky-200 bg-sky-100 px-2.5 py-0.5 text-xs font-medium text-sky-700">Source Found</span>
          </div>

          <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-5">
            <div className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-amber-500" />
              <h3 className="text-sm font-bold text-slate-900">Port Size</h3>
            </div>
            <p className="mt-2 text-sm text-slate-600">Not found in available sources.</p>
            <p className="mt-1 text-xs text-slate-500">AI recommendation:</p>
            <p className="text-sm font-medium text-amber-700">Human verification required</p>
            <span className="mt-3 inline-flex items-center rounded-full border border-amber-200 bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-700">Requires Verification</span>
          </div>
        </div>
        <div className="mt-4 flex items-start gap-2 rounded-lg bg-slate-50 p-3">
          <ShieldCheck className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
          <p className="text-xs text-slate-500">InduSense AI never invents manufacturer specifications. Attributes not found in sources are flagged for human verification and never presented as verified facts.</p>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-bold text-slate-900">Product Status Guide</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
            <div><p className="text-sm font-semibold text-slate-900">Verified</p><p className="text-xs text-slate-500">Data is sufficiently complete and consistent.</p></div>
          </div>
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0" />
            <div><p className="text-sm font-semibold text-slate-900">Needs Review</p><p className="text-xs text-slate-500">Some conflicts or missing information exist.</p></div>
          </div>
          <div className="flex items-start gap-3">
            <CircleDot className="h-5 w-5 text-red-500 shrink-0" />
            <div><p className="text-sm font-semibold text-slate-900">High Risk</p><p className="text-xs text-slate-500">Important information is conflicting or low confidence.</p></div>
          </div>
        </div>
      </div>

      {hasUnverifiedConflicts && (
        <div className="flex flex-col gap-3 rounded-xl border border-amber-200 bg-amber-50 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            <p className="text-sm font-medium text-amber-700">This product has unresolved conflicts. Review and accept the AI recommendation above.</p>
          </div>
          <Link to="/catalog" className="text-sm font-semibold text-amber-700 hover:text-amber-800">Back to Catalog →</Link>
        </div>
      )}
    </div>
  );
}
