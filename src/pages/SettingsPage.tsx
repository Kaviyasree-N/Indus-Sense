import { useState } from "react";
import { Zap, Tag, Palette, Check } from "lucide-react";
import { useToast } from "@/components/Toast";

export function SettingsPage() {
  const { showToast } = useToast();
  const [demoMode, setDemoMode] = useState(true);
  const [defaultCategory, setDefaultCategory] = useState("Hydraulic Pumps");
  const [appearance, setAppearance] = useState<"light" | "dark">("light");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="mt-1 text-sm text-slate-500">Configure your InduSense AI workspace.</p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50">
            <Zap className="h-5 w-5 text-brand-600" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">AI Configuration</h2>
        </div>

        <div className="flex items-center justify-between rounded-lg border border-slate-200 px-4 py-3">
          <div>
            <p className="text-sm font-semibold text-slate-700">Demo Mode</p>
            <p className="text-xs text-slate-500">Use the deterministic demo engine without requiring an AI API key.</p>
          </div>
          <button
            onClick={() => { setDemoMode(!demoMode); showToast(`Demo mode ${!demoMode ? "enabled" : "disabled"}.`, "info"); }}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${demoMode ? "bg-brand-600" : "bg-slate-300"}`}
            aria-label="Toggle demo mode"
          >
            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${demoMode ? "translate-x-6" : "translate-x-1"}`} />
          </button>
        </div>

        {demoMode && (
          <div className="mt-3 flex items-center gap-2 rounded-lg bg-amber-50 border border-amber-200 px-4 py-2">
            <Zap className="h-4 w-4 text-amber-500" />
            <p className="text-xs text-amber-700">Demo mode is active. The app works fully without an API key.</p>
          </div>
        )}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50">
            <Tag className="h-5 w-5 text-emerald-600" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">Product Data</h2>
        </div>
        <div>
          <label className="text-sm font-medium text-slate-700">Default Category</label>
          <select
            value={defaultCategory}
            onChange={(e) => setDefaultCategory(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-brand-400 focus:outline-none"
          >
            <option>Hydraulic Pumps</option>
            <option>Pneumatic Cylinders</option>
            <option>Industrial Valves</option>
            <option>Motors</option>
          </select>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
            <Palette className="h-5 w-5 text-slate-600" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">Appearance</h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => { setAppearance("light"); showToast("Light mode selected.", "info"); }}
            className={`flex items-center justify-center gap-2 rounded-lg border-2 p-4 transition-colors ${appearance === "light" ? "border-brand-500 bg-brand-50" : "border-slate-200 hover:border-slate-300"}`}
          >
            {appearance === "light" && <Check className="h-4 w-4 text-brand-600" />}
            <span className="text-sm font-medium text-slate-700">Light Mode</span>
          </button>
          <button
            onClick={() => showToast("Dark mode is not available in this prototype.", "info")}
            className="flex items-center justify-center gap-2 rounded-lg border-2 p-4 opacity-50 cursor-not-allowed border-slate-200"
          >
            <span className="text-sm font-medium text-slate-700">Dark Mode</span>
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900 mb-3">About</h2>
        <p className="text-sm text-slate-600">
          InduSense AI is an industrial product intelligence platform that transforms fragmented product data into trusted, catalog-ready intelligence. This is a hackathon prototype demonstrating the full pipeline from source extraction to trust scoring.
        </p>
        <p className="mt-3 text-xs text-slate-400">Version 1.0.0 — Hackathon Prototype</p>
      </div>
    </div>
  );
}
