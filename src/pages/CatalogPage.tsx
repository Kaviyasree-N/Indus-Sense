import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowUpDown, Boxes } from "lucide-react";
import { sampleProducts } from "@/data/products";
import { StatusBadge } from "@/components/StatusBadge";

export function CatalogPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [sortBy, setSortBy] = useState<"trust" | "name">("trust");

  const categories = ["all", ...Array.from(new Set(sampleProducts.map((p) => p.category)))];
  const statuses = [
    { value: "all", label: "All Status" },
    { value: "verified", label: "Verified" },
    { value: "needs_review", label: "Needs Review" },
    { value: "high_risk", label: "High Risk" },
  ];

  const filtered = sampleProducts
    .filter((p) => {
      const matchesQuery = p.name.toLowerCase().includes(query.toLowerCase()) || p.model.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = category === "all" || p.category === category;
      const matchesStatus = status === "all" || p.status === status;
      return matchesQuery && matchesCategory && matchesStatus;
    })
    .sort((a, b) => (sortBy === "trust" ? b.trustScore.total - a.trustScore.total : a.name.localeCompare(b.name)));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Product Catalog</h1>
        <p className="mt-1 text-sm text-slate-500">Browse and manage trusted industrial product information.</p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-4 py-2 text-sm text-slate-700 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
          </div>
          <div className="flex gap-3">
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-brand-400 focus:outline-none">
              {categories.map((c) => (<option key={c} value={c}>{c === "all" ? "All Categories" : c}</option>))}
            </select>
            <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-brand-400 focus:outline-none">
              {statuses.map((s) => (<option key={s.value} value={s.value}>{s.label}</option>))}
            </select>
            <button onClick={() => setSortBy(sortBy === "trust" ? "name" : "trust")} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors">
              <ArrowUpDown className="h-4 w-4" /> {sortBy === "trust" ? "Trust" : "Name"}
            </button>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white py-16">
          <Boxes className="mb-3 h-12 w-12 text-slate-300" />
          <p className="text-sm font-medium text-slate-600">No products found</p>
          <p className="mt-1 text-xs text-slate-400">Try adjusting your filters or search query.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <Link key={product.id} to={`/product/${product.id}`} className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-brand-300 hover:shadow-md transition-all">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 group-hover:text-brand-600 transition-colors">{product.name}</h3>
                  <p className="text-xs text-slate-400">{product.model}</p>
                </div>
                <StatusBadge status={product.status} />
              </div>
              <p className="mt-2 text-sm text-slate-500">{product.category}</p>
              <div className="mt-4 space-y-2">
                <div className="flex justify-between text-sm"><span className="text-slate-400">Pressure</span><span className="font-medium text-slate-700">{product.pressure}</span></div>
                <div className="flex justify-between text-sm"><span className="text-slate-400">Flow Rate</span><span className="font-medium text-slate-700">{product.flowRate}</span></div>
                <div className="flex justify-between text-sm"><span className="text-slate-400">Material</span><span className="font-medium text-slate-700">{product.material}</span></div>
              </div>
              <div className="mt-4 border-t border-slate-100 pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">Trust Score</span>
                  <span className={`text-lg font-bold ${product.trustScore.total >= 90 ? "text-emerald-600" : product.trustScore.total >= 75 ? "text-amber-600" : "text-red-600"}`}>{product.trustScore.total}</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-200">
                  <div className={`h-full rounded-full ${product.trustScore.total >= 90 ? "bg-emerald-500" : product.trustScore.total >= 75 ? "bg-amber-500" : "bg-red-500"}`} style={{ width: `${product.trustScore.total}%` }} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
