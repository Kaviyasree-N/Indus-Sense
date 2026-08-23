import type { Source } from "@/types";

export const sourceReliabilityMap: Record<
  Source["type"],
  { reliability: number; label: "High" | "Medium" | "Low" }
> = {
  manufacturer_datasheet: { reliability: 95, label: "High" },
  manufacturer_website: { reliability: 90, label: "High" },
  technical_specification: { reliability: 85, label: "High" },
  certified_supplier: { reliability: 80, label: "Medium" },
  distributor_catalog: { reliability: 70, label: "Medium" },
  third_party: { reliability: 50, label: "Low" },
};

export const sourceReliabilityPanel: {
  name: string;
  reliability: number;
  label: "High" | "Medium" | "Low";
}[] = [
  { name: "Manufacturer Datasheet", reliability: 95, label: "High" },
  { name: "Manufacturer Website", reliability: 90, label: "High" },
  { name: "Certified Supplier", reliability: 80, label: "Medium" },
  { name: "Distributor Catalog", reliability: 70, label: "Medium" },
  { name: "Third-party Source", reliability: 50, label: "Low" },
];

export function makeSource(id: string, name: string, type: Source["type"]): Source {
  const { reliability, label } = sourceReliabilityMap[type];
  return { id, name, type, reliability, reliabilityLabel: label };
}

export const demoSources: Source[] = [
  makeSource("src-mfr", "Manufacturer Datasheet", "manufacturer_datasheet"),
  makeSource("src-supplier", "Supplier Catalog", "distributor_catalog"),
  makeSource("src-tech", "Technical Specification", "technical_specification"),
];
