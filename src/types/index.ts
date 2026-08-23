export type ProductStatus = "verified" | "needs_review" | "high_risk";

export type SpecStatus = "verified" | "conflict" | "source_found" | "missing" | "ai_suggestion";

export type Severity = "critical" | "medium" | "low";

export type SourceType =
  | "manufacturer_datasheet"
  | "manufacturer_website"
  | "certified_supplier"
  | "distributor_catalog"
  | "technical_specification"
  | "third_party";

export interface Source {
  id: string;
  name: string;
  type: SourceType;
  reliability: number;
  reliabilityLabel: "High" | "Medium" | "Low";
}

export interface ProductSpecification {
  attribute: string;
  value: string;
  sources: string[];
  confidence: number;
  status: SpecStatus;
  recommended?: boolean;
}

export interface ConflictValue {
  sourceName: string;
  value: string;
  reliability: number;
}

export interface Conflict {
  id: string;
  attribute: string;
  values: ConflictValue[];
  recommendedValue: string;
  confidence: number;
  reason: string;
  verified?: boolean;
}

export interface MissingAttribute {
  attribute: string;
  severity: Severity;
}

export interface TrustScore {
  total: number;
  completeness: number;
  sourceReliability: number;
  consistency: number;
  extractionConfidence: number;
}

export interface Product {
  id: string;
  name: string;
  model: string;
  category: string;
  pressure: string;
  flowRate: string;
  material: string;
  trustScore: TrustScore;
  status: ProductStatus;
  sources: Source[];
  specifications: ProductSpecification[];
  conflicts: Conflict[];
  missingAttributes: MissingAttribute[];
  lastAnalyzed: string;
}

export interface SearchResult {
  product: Product;
  reasons: string[];
}

export interface UploadedFile {
  id: string;
  name: string;
  type: string;
  size: number;
}
