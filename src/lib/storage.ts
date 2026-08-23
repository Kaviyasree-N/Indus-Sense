import type { Product } from "@/types";

const STORAGE_KEY = "indusense_verifications";

interface VerificationState {
  [productId: string]: {
    [conflictId: string]: boolean;
  };
}

export function getVerifications(): VerificationState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function isConflictVerified(productId: string, conflictId: string): boolean {
  const state = getVerifications();
  return Boolean(state[productId]?.[conflictId]);
}

export function setConflictVerified(productId: string, conflictId: string): void {
  const state = getVerifications();
  if (!state[productId]) state[productId] = {};
  state[productId][conflictId] = true;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function applyStoredState(product: Product): Product {
  const state = getVerifications();
  const productState = state[product.id];
  if (!productState) return product;

  const allVerified = product.conflicts.every((c) => productState[c.id]);
  const hasConflicts = product.conflicts.length > 0;

  return {
    ...product,
    conflicts: product.conflicts.map((c) => ({
      ...c,
      verified: productState[c.id] ?? c.verified,
    })),
    status: allVerified && hasConflicts ? "verified" : product.status,
  };
}
