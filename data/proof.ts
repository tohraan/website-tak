// Real customer delivery photos / testimonials only — CONTENT.md is explicit:
// "Do not fabricate testimonials." Ships empty by design until real proof
// exists; the Proof section renders a clean, honest state either way.

export interface ProofItem {
  quote: string;
  name: string;
  role: string;
  image?: string;
}

export const PROOF_ITEMS: ProofItem[] = [];
