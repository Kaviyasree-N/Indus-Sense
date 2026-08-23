import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Sparkles, ArrowRight, CheckCircle2, Boxes } from "lucide-react";
import { searchProducts } from "@/lib/search";
import { StatusBadge } from "@/components/StatusBadge";
import type { SearchResult } from "@/types";

const exampleQueries = [
  "Find stainless steel hydraulic pumps above 250 bar",
  "Show pumps with trust score above 90",
  "Find products suitable for high pressure applications",
];

export function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[] | null>(null);

  function handleSearch() {
    if (!query.trim()) return;
    setResults(searchProducts(query));
  }

  function handleExample(example: string) {
    setQuery(example);
    setResults(searchProducts(example));
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">AI Product Search</h1>
        <p className="mt-1 text-sm text-slate-500">Ask questions about your industrial product catalog in natural language.</p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Find products based on specifications, materials, pressure, applications..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-4 py-3 text-sm text-slate-700 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
          </div>
          <button onClick={handleSearch} disabled={!query.trim()} className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50 transition-colors">
            <Sparkles className="h-4 w-4" /> Search
          </button>
        </div>

        <div className="mt-4">
          <p className="mb-2 text-xs font-medium text-slate-400">Try these examples:</p>
          <div className="flex flex-wrap gap-2">
            {exampleQueries.map((ex) => (
              <button key={ex} onClick={() => handleExample(ex)} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 transition-colors">
                {ex}
              </button>
            ))}
          </div>
        </div>
      </div>

      {results !== null && (
        <div className="space-y-4 animate-fade-in">
          <h2 className="text-lg font-bold text-slate-900">{results.length} {results.length === 1 ? "Product" : "Products"} Found</h2>

          {results.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white py-16">
              <Boxes className="mb-3 h-12 w-12 text-slate-300" />
              <p className="text-sm font-medium text-slate-600">No matching products found</p>
              <p className="mt-1 text-xs text-slate-400">Try rephrasing your query or using an example above.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {results.map(({ product, reasons }) => (
                <Link key={product.id} to={`/product/${product.id}`} className="block rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-brand-300 hover:shadow-md transition-all">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="text-lg font-bold text-slate-900 hover:text-brand-600 transition-colors">{product.name}</h3>
                        <StatusBadge status={product.status} />
                      </div>
                      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                        <div><p className="text-xs text-slate-400">Pressure</p><p className="text-sm font-semibold text-slate-700">{product.pressure}</p></div>
                        <div><p className="text-xs text-slate-400">Flow Rate</p><p className="text-sm font-semibold text-slate-700">{product.flowRate}</p></div>
                        <div><p className="text-xs text-slate-400">Material</p><p className="text-sm font-semibold text-slate-700">{product.material}</p></div>
                        <div><p className="text-xs text-slate-400">Trust Score</p><p className={`text-sm font-bold ${product.trustScore.total >= 90 ? "text-emerald-600" : product.trustScore.total >= 75 ? "text-amber-600" : "text-red-600"}`}>{product.trustScore.total}</p></div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 border-t border-slate-100 pt-4">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">Why it matches</p>
                    <div className="flex flex-wrap gap-2">
                      {reasons.map((reason) => (
                        <span key={reason} className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-xs font-medium text-emerald-700">
                          <CheckCircle2 className="h-3 w-3" /> {reason}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-1 text-sm font-medium text-brand-600">View Product Intelligence <ArrowRight className="h-4 w-4" /></div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
