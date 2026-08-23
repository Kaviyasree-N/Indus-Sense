import { Link } from "react-router-dom";
import { Boxes, CheckCircle2, AlertTriangle, Gauge, ArrowRight, CircleDot } from "lucide-react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";
import { sampleProducts } from "@/data/products";
import { StatusBadge } from "@/components/StatusBadge";

const radarData = [
  { metric: "Completeness", value: 88 },
  { metric: "Consistency", value: 82 },
  { metric: "Source Reliability", value: 91 },
  { metric: "Validation Confidence", value: 87 },
];

export function DashboardPage() {
  const kpis = [
    { label: "Total Products", value: "24", icon: Boxes, color: "text-brand-600 bg-brand-50" },
    { label: "Verified Products", value: "17", icon: CheckCircle2, color: "text-emerald-600 bg-emerald-50" },
    { label: "Needs Review", value: "5", icon: AlertTriangle, color: "text-amber-600 bg-amber-50" },
    { label: "Average Trust Score", value: "89%", icon: Gauge, color: "text-sky-600 bg-sky-50" },
  ];

  const issues = [
    { count: "3", label: "Specification Conflicts", color: "bg-red-500", text: "text-red-700", bg: "bg-red-50 border-red-200" },
    { count: "5", label: "Missing Critical Attributes", color: "bg-amber-500", text: "text-amber-700", bg: "bg-amber-50 border-amber-200" },
    { count: "2", label: "Low Confidence Products", color: "bg-yellow-500", text: "text-yellow-700", bg: "bg-yellow-50 border-yellow-200" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Industrial Product Intelligence</h1>
        <p className="mt-1 text-sm text-slate-500">Monitor catalog health, identify data quality issues, and manage product trust.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-slate-900">{kpi.value}</p>
                  <p className="mt-1 text-sm text-slate-500">{kpi.label}</p>
                </div>
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${kpi.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-1 text-lg font-bold text-slate-900">Product Data Health</h2>
          <p className="mb-4 text-sm text-slate-500">Overall quality metrics across the product catalog</p>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData} outerRadius={90}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="metric" tick={{ fill: "#64748b", fontSize: 12 }} />
              <PolarRadiusAxis domain={[0, 100]} tick={{ fill: "#94a3b8", fontSize: 10 }} />
              <Radar dataKey="value" stroke="#1f47f5" fill="#1f47f5" fillOpacity={0.15} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-slate-900">Critical Issues</h2>
          <div className="space-y-3">
            {issues.map((issue) => (
              <div key={issue.label} className={`flex items-center gap-3 rounded-lg border ${issue.bg} px-4 py-3`}>
                <div className={`h-2.5 w-2.5 rounded-full ${issue.color}`} />
                <span className="text-lg font-bold text-slate-900">{issue.count}</span>
                <span className={`text-sm font-medium ${issue.text}`}>{issue.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2 className="text-lg font-bold text-slate-900">Recent Products</h2>
          <Link to="/catalog" className="flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="px-6 py-3">Product</th>
                <th className="px-6 py-3">Category</th>
                <th className="px-6 py-3">Trust Score</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Last Analyzed</th>
              </tr>
            </thead>
            <tbody>
              {sampleProducts.slice(0, 5).map((product) => (
                <tr key={product.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <Link to={`/product/${product.id}`} className="font-medium text-slate-900 hover:text-brand-600">{product.name}</Link>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{product.category}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-16 overflow-hidden rounded-full bg-slate-200">
                        <div
                          className={`h-full rounded-full ${product.trustScore.total >= 90 ? "bg-emerald-500" : product.trustScore.total >= 75 ? "bg-amber-500" : "bg-red-500"}`}
                          style={{ width: `${product.trustScore.total}%` }}
                        />
                      </div>
                      <span className="font-semibold text-slate-700">{product.trustScore.total}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4"><StatusBadge status={product.status} /></td>
                  <td className="px-6 py-4 text-slate-500">{product.lastAnalyzed}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
