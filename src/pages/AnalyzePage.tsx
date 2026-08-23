import { useRef, useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { UploadCloud, File as FileIcon, X, Zap, FileText, CheckCircle2 } from "lucide-react";
import { useToast } from "@/components/Toast";
import type { UploadedFile } from "@/types";

export function AnalyzePage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [searchParams] = useSearchParams();
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const demoTriggered = useRef(false);

  const supportedTypes = [".pdf", ".txt", ".csv", ".xlsx"];

  useEffect(() => {
    if (searchParams.get("demo") === "true" && !demoTriggered.current) {
      demoTriggered.current = true;
      startDemoAnalysis();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  function handleFiles(fileList: FileList | null) {
    if (!fileList) return;
    const newFiles: UploadedFile[] = Array.from(fileList).map((file) => ({
      id: `${Date.now()}-${Math.random()}`,
      name: file.name,
      type: file.type || "unknown",
      size: file.size,
    }));
    setFiles((prev) => [...prev, ...newFiles]);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  }

  function removeFile(id: string) {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  }

  function formatSize(bytes: number) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function startDemoAnalysis() {
    navigate("/processing");
  }

  function handleAnalyzeWithAI() {
    if (files.length === 0) {
      showToast("Add at least one file, or use Analyze Demo Product to try the demo.", "info");
      return;
    }
    showToast("File received. Demo analysis will use the prepared product intelligence pipeline.", "info");
    setTimeout(() => navigate("/processing"), 1200);
  }

  function handleUploadFiles() {
    if (files.length === 0) {
      showToast("Select files to upload first.", "error");
      return;
    }
    showToast(`${files.length} file(s) uploaded successfully.`, "success");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Analyze Product Data</h1>
        <p className="mt-1 text-sm text-slate-500">Upload product documents and let InduSense AI extract, validate and enrich your product information.</p>
      </div>

      <div className="rounded-xl border-2 border-brand-200 bg-gradient-to-br from-brand-50 to-white p-6">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Analyze Demo Product</h2>
              <p className="text-sm text-slate-600">Run the full pipeline on HydroMax HP-300 with 3 pre-loaded sources — no upload needed.</p>
            </div>
          </div>
          <button onClick={startDemoAnalysis} className="w-full rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700 transition-colors sm:w-auto">
            Analyze Demo Product
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed py-12 transition-colors ${
            isDragging ? "border-brand-500 bg-brand-50" : "border-slate-300 hover:border-brand-400 hover:bg-slate-50"
          }`}
        >
          <UploadCloud className="mb-3 h-12 w-12 text-slate-400" />
          <p className="text-base font-medium text-slate-700">Drag and drop files here</p>
          <p className="mt-1 text-sm text-slate-400">or click to browse</p>
          <p className="mt-3 text-xs text-slate-400">Accepted: PDF, TXT, CSV, XLSX</p>
          <input ref={inputRef} type="file" multiple accept=".pdf,.txt,.csv,.xlsx" className="hidden" onChange={(e) => handleFiles(e.target.files)} />
        </div>

        {files.length > 0 && (
          <div className="mt-4 space-y-2">
            {files.map((file) => (
              <div key={file.id} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
                <FileText className="h-5 w-5 text-slate-400 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm font-medium text-slate-700">{file.name}</p>
                  <p className="text-xs text-slate-400">{formatSize(file.size)}</p>
                </div>
                <button onClick={(e) => { e.stopPropagation(); removeFile(file.id); }} className="text-slate-400 hover:text-red-500 transition-colors" aria-label="Remove file">
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button onClick={handleUploadFiles} disabled={files.length === 0} className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 transition-colors">
            <UploadCloud className="h-4 w-4" /> Upload Files
          </button>
          <button onClick={handleAnalyzeWithAI} className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 transition-colors">
            <CheckCircle2 className="h-4 w-4" /> Analyze with AI
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {supportedTypes.map((type) => (
          <span key={type} className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-500">
            {type.replace(".", "").toUpperCase()}
          </span>
        ))}
      </div>
    </div>
  );
}
