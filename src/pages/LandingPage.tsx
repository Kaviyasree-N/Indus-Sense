import { Link } from "react-router-dom";
import {
  FileText, ShieldCheck, ShieldAlert, Gauge, Boxes, ArrowRight, Sparkles, FileSearch, Layers, AlertTriangle, Brain,
} from "lucide-react";

const workflowSteps = [
  { label: "Product Sources", icon: FileText },
  { label: "AI Extraction", icon: Brain },
  { label: "Validation", icon: ShieldCheck },
  { label: "Conflict Detection", icon: AlertTriangle },
  { label: "Trust Score", icon: Gauge },
  { label: "Catalog", icon: Boxes },
];

const features = [
  { icon: FileSearch, title: "Extract", description: "Convert technical documents into structured product information.", color: "text-brand-600 bg-brand-50" },
  { icon: ShieldAlert, title: "Validate", description: "Detect conflicting and inconsistent specifications across sources.", color: "text-amber-600 bg-amber-50" },
  { icon: ShieldCheck, title: "Trust", description: "Understand how reliable every product attribute is.", color: "text-emerald-600 bg-emerald-50" },
];

export function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600">
              <span className="text-lg font-bold text-white">iS</span>
            </div>
            <p className="text-sm font-bold text-slate-900">InduSense AI</p>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/dashboard" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Dashboard</Link>
            <Link to="/analyze" className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 transition-colors">Analyze a Product</Link>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-50/50 to-white" />
        <div className="relative mx-auto max-w-4xl px-6 py-20 text-center lg:py-28">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-sm font-medium text-brand-700">
            <Sparkles className="h-4 w-4" />
            Extract. Validate. Enrich. Trust.
          </div>
          <h1 className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl lg:leading-[1.15]">
            Turn Fragmented Industrial Data<br />
            <span className="text-brand-600">Into Trusted Product Intelligence</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base text-slate-600 lg:text-lg">
            InduSense AI extracts product information, validates specifications across sources, detects conflicts, identifies missing data, and creates trustworthy catalog-ready product intelligence.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/analyze" className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-base font-semibold text-white hover:bg-brand-700 transition-colors sm:w-auto">
              Analyze a Product <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/analyze?demo=true" className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-base font-semibold text-slate-700 hover:bg-slate-50 transition-colors sm:w-auto">
              View Demo
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-10 text-center text-sm font-semibold uppercase tracking-wider text-slate-400">The Product Intelligence Pipeline</h2>
          <div className="flex flex-col items-center gap-2 lg:flex-row lg:justify-between lg:gap-0">
            {workflowSteps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={step.label} className="flex flex-col items-center gap-2 lg:flex-row">
                  <div className="flex flex-col items-center gap-3">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm">
                      <Icon className="h-7 w-7 text-brand-600" />
                    </div>
                    <span className="text-xs font-medium text-slate-600">{step.label}</span>
                  </div>
                  {idx < workflowSteps.length - 1 && <ArrowRight className="hidden h-5 w-5 text-slate-300 lg:mx-2 lg:block" />}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${feature.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-slate-900">{feature.title}</h3>
                <p className="text-sm text-slate-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-900 py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-2xl font-bold text-white lg:text-3xl">Ready to trust your product data?</h2>
          <p className="mt-3 text-slate-400">Run the live demo and see how InduSense AI resolves specification conflicts in seconds.</p>
          <Link to="/analyze?demo=true" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-base font-semibold text-white hover:bg-brand-700 transition-colors">
            Launch Demo <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <footer className="bg-slate-900 py-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
          <p className="text-sm text-slate-400">InduSense AI — Industrial Product Intelligence</p>
          <p className="text-sm text-slate-500">Hackathon Prototype</p>
        </div>
      </footer>
    </div>
  );
}
