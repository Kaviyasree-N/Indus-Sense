import type { Product, SearchResult } from "@/types";
import { sampleProducts } from "@/data/products";

interface ParsedQuery {
  material?: string;
  minPressure?: number;
  minTrustScore?: number;
  category?: string;
  keywords: string[];
}

function extractPressureFromProduct(product: Product): number | undefined {
  const match = product.pressure.match(/(\d+)/);
  return match ? parseInt(match[1], 10) : undefined;
}

function parseQuery(query: string): ParsedQuery {
  const q = query.toLowerCase().trim();
  const result: ParsedQuery = { keywords: [] };

  const stainlessMatch = q.match(/stainless\s*steel/);
  if (stainlessMatch) result.material = "stainless steel";

  if (q.includes("cast iron")) result.material = "cast iron";
  if (q.includes("aluminum")) result.material = "aluminum";

  const pressureMatch = q.match(/(?:above|over|more than|greater than|>=?)\s*(\d+)\s*bar/);
  if (pressureMatch) {
    result.minPressure = parseInt(pressureMatch[1], 10);
  } else {
    const barMatch = q.match(/(\d+)\s*bar/);
    if (barMatch) result.minPressure = parseInt(barMatch[1], 10);
  }

  const trustMatch = q.match(/trust\s*score\s*(?:above|over|more than|greater than)?\s*(\d+)/);
  if (trustMatch) result.minTrustScore = parseInt(trustMatch[1], 10);

  if (q.includes("hydraulic pump")) result.category = "hydraulic pump";

  const words = q.split(/\s+/).filter((w) => w.length > 2);
  result.keywords = words;

  return result;
}

function buildReasons(product: Product, parsed: ParsedQuery): string[] {
  const reasons: string[] = [];

  if (parsed.category && product.category.toLowerCase().includes(parsed.category)) {
    reasons.push("Hydraulic pump");
  }

  if (parsed.minPressure !== undefined) {
    const productPressure = extractPressureFromProduct(product);
    if (productPressure !== undefined && productPressure >= parsed.minPressure) {
      reasons.push(`Pressure above ${parsed.minPressure} bar`);
    }
  }

  if (parsed.material && product.material.toLowerCase().includes(parsed.material)) {
    reasons.push(parsed.material.charAt(0).toUpperCase() + parsed.material.slice(1));
  }

  if (parsed.minTrustScore !== undefined && product.trustScore.total >= parsed.minTrustScore) {
    reasons.push(`Trust score above ${parsed.minTrustScore}`);
  }

  if (product.trustScore.total >= 85) {
    reasons.push("Reliable specifications");
  }

  if (reasons.length === 0) {
    reasons.push("Matched search keywords");
  }

  return reasons;
}

export function searchProducts(query: string, products: Product[] = sampleProducts): SearchResult[] {
  if (!query.trim()) return [];

  const parsed = parseQuery(query);
  const results: SearchResult[] = [];

  for (const product of products) {
    const reasons = buildReasons(product, parsed);
    let matches = false;

    if (parsed.material && product.material.toLowerCase().includes(parsed.material)) {
      matches = true;
    }
    if (parsed.minPressure !== undefined) {
      const p = extractPressureFromProduct(product);
      if (p !== undefined && p >= parsed.minPressure) matches = true;
    }
    if (parsed.minTrustScore !== undefined && product.trustScore.total >= parsed.minTrustScore) {
      matches = true;
    }
    if (parsed.category && product.category.toLowerCase().includes(parsed.category)) {
      matches = true;
    }

    if (!matches && parsed.keywords.length > 0) {
      const haystack = (
        product.name + " " + product.category + " " + product.material + " " + product.pressure + " " + product.flowRate
      ).toLowerCase();
      const keywordMatches = parsed.keywords.filter((k) => haystack.includes(k));
      if (keywordMatches.length >= 2) {
        matches = true;
      }
    }

    if (matches) {
      results.push({ product, reasons });
    }
  }

  return results;
}
