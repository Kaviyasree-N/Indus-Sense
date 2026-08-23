import type { Product, Conflict, ProductSpecification, MissingAttribute } from "@/types";

export function analyzeProductSources(): Promise<Product> {
  return import("@/data/products").then(({ hydroMaxProduct }) => hydroMaxProduct);
}

export function calculateTrustScore(product: {
  completeness: number;
  sourceReliability: number;
  consistency: number;
  extractionConfidence: number;
}): number {
  const total =
    product.completeness * 0.35 +
    product.sourceReliability * 0.3 +
    product.consistency * 0.2 +
    product.extractionConfidence * 0.15;
  return Math.round(total);
}

export function getConflicts(product: Product): Conflict[] {
  return product.conflicts;
}

export function getMissingAttributes(product: Product): MissingAttribute[] {
  return product.missingAttributes;
}

export function getVerifiedSpecs(product: Product): ProductSpecification[] {
  return product.specifications.filter((s) => s.status === "verified");
}

export function getConflictSpecs(product: Product): ProductSpecification[] {
  return product.specifications.filter((s) => s.status === "conflict");
}

export function getStatusLabel(status: Product["status"]): string {
  switch (status) {
    case "verified":
      return "Verified";
    case "needs_review":
      return "Needs Review";
    case "high_risk":
      return "High Risk";
  }
}

export function getStatusColor(status: Product["status"]): string {
  switch (status) {
    case "verified":
      return "text-emerald-600 bg-emerald-50 border-emerald-200";
    case "needs_review":
      return "text-amber-600 bg-amber-50 border-amber-200";
    case "high_risk":
      return "text-red-600 bg-red-50 border-red-200";
  }
}

export function trustColor(score: number): string {
  if (score >= 90) return "#059669";
  if (score >= 75) return "#f59e0b";
  return "#ef4444";
}
