import type { Product } from "@/types";

export function exportProductJSON(product: Product): void {
  const data = {
    product: product.name,
    model: product.model,
    category: product.category,
    specifications: {
      pressure: product.pressure,
      flow_rate: product.flowRate,
      material: product.material,
      ...product.specifications.reduce((acc, spec) => {
        const key = spec.attribute.toLowerCase().replace(/\s+/g, "_");
        acc[key] = spec.value;
        return acc;
      }, {} as Record<string, string>),
    },
    trust_score: product.trustScore.total,
    status:
      product.status === "needs_review"
        ? "Needs Review"
        : product.status === "high_risk"
          ? "High Risk"
          : "Verified",
  };

  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  downloadBlob(blob, `${product.id}.json`);
}

export function exportProductCSV(product: Product): void {
  const headers = ["Attribute", "Value", "Sources", "Confidence", "Status"];
  const rows = product.specifications.map((spec) => [
    spec.attribute,
    spec.value,
    spec.sources.join("; "),
    `${spec.confidence}%`,
    spec.status.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
  ]);

  const csv = [headers, ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv" });
  downloadBlob(blob, `${product.id}.csv`);
}

function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
