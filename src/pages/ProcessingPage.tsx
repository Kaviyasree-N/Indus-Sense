import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileText, Brain, Layers, GitCompare, AlertTriangle, CircleDot, Gauge, Boxes, CheckCircle2, Loader2 } from "lucide-react";

const steps = [
  { label: "Sources received", icon: FileText },
  { label: "Documents analyzed", icon: FileText },
  { label: "Product identified", icon: Boxes },
  { label: "Specifications extracted", icon: Brain },
  { label: "Values normalized", icon: Layers },
  { label: "Sources compared", icon: GitCompare },
  { label: "Conflicts detected", icon: AlertTriangle },
  { label: "Missing attributes checked", icon: CircleDot },
  { label: "Trust Score calculated", icon: Gauge },
  { label: "Product intelligence prepared", icon: Boxes },
];

export function ProcessingPage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const totalSteps = steps.length;
    const duration = 3000;
    const stepDuration = duration / totalSteps;

    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= totalSteps - 1) {
          clearInterval(interval);
          setIsComplete(true);
          setTimeout(() => navigate("/product/hydromax-hp-300"), 500);
          return prev;
        }
        return prev + 1;
      });
    }, stepDuration);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const progress = Math.round(((currentStep + 1) / steps.length) * 100);

  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50">
            {isComplete ? (
              <CheckCircle2 className="h-8 w-8 text-emerald-500 animate-scale-in" />
            ) : (
              <Loader2 className="h-8 w-8 animate-spin text-brand-600" />
            )}
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Analyzing Product Intelligence</h1>
          <p className="mt-1 text-sm text-slate-500">{isComplete ? "Analysis complete" : "Processing sources through the intelligence pipeline..."}</p>
        </div>

        <div className="mt-6">
          <div className="mb-2 flex justify-between text-xs font-medium text-slate-500">
            <span>{progress}% complete</span>
            <span>{currentStep + 1} / {steps.length}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-200">
            <div className="h-full rounded-full bg-brand-600 transition-all duration-300 ease-out" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="mt-6 space-y-2">
          {steps.map((step, idx) => {
            const isDone = idx < currentStep || isComplete;
            const isActive = idx === currentStep && !isComplete;
            const Icon = step.icon;
            return (
              <div key={step.label} className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-colors ${isActive ? "bg-brand-50" : isDone ? "" : "opacity-40"}`}>
                <div className="flex h-7 w-7 items-center justify-center rounded-full shrink-0">
                  {isDone ? <CheckCircle2 className="h-5 w-5 text-emerald-500" /> : isActive ? <Loader2 className="h-5 w-5 animate-spin text-brand-600" /> : <Icon className="h-4 w-4 text-slate-400" />}
                </div>
                <span className={`text-sm ${isDone ? "text-slate-700 font-medium" : isActive ? "text-brand-700 font-semibold" : "text-slate-400"}`}>
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
