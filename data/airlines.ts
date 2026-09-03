import type { ComponentType } from "react";
import {
  SiAirindia,
  SiBritishairways,
  SiDhl,
  SiEmirates,
  SiEtihadairways,
  SiIndigo,
  SiLufthansa,
  SiQantas,
  SiQatarairways,
  SiSaudia,
} from "react-icons/si";

/**
 * The carriers and cargo operators the network section shows.
 *
 * This is deliberately NOT derived from `data/products.ts`. That file is the
 * catalogue — the liveries we currently build frames for — and it is a
 * narrower list than the operators we work across. Keeping them separate
 * means adding a product doesn't silently change the network wall, and vice
 * versa.
 *
 * Concorde appears in the catalogue but not here: it is an aircraft, not an
 * operator, and it would be the one entry on a wall of airlines that isn't an
 * airline.
 *
 * On marks: Simple Icons (already a dependency, already the project's logo
 * strategy) ships official single-path SVG marks for ten of these. The other
 * four have no mark in the set, and fabricating a trademark by hand — or
 * scraping a raster off a website — is worse than not having one. They are
 * set as typographic wordmarks instead, which stays legible and honest. Drop
 * an official SVG into `public/logo/` and swap `wordmark` for a component to
 * upgrade any of them.
 *
 * Simple Icons marks are single-path and inherit `currentColor`, so brand
 * colour is not available here without licensed assets. Every mark is
 * therefore unified in ink — which is also the restrained treatment the
 * section wants.
 */

export type AirlineBrand = {
  name: string;
  /** An official Simple Icons mark, when the set carries one. */
  mark?: ComponentType<{ className?: string }>;
  /** Fallback for carriers Simple Icons has no mark for. */
  wordmark?: string;
  /**
   * Optical size correction. Every Simple Icons mark is drawn into the same
   * 24x24 viewBox, so constraining them all to one height makes them
   * mathematically equal and visually nothing of the sort: a wide, short
   * glyph like DHL's or BA's speedmark only occupies a horizontal band of
   * that box and renders half the size of a glyph that fills it. These
   * factors were set by eye against the marks that do fill their box.
   */
  scale?: number;
};

const AIRLINES: AirlineBrand[] = [
  { name: "Emirates", mark: SiEmirates, scale: 1.15 },
  { name: "British Airways", mark: SiBritishairways, scale: 1.5 },
  { name: "Qatar Airways", mark: SiQatarairways },
  { name: "Etihad Airways", mark: SiEtihadairways, scale: 1.7 },
  { name: "Lufthansa", mark: SiLufthansa },
  { name: "Air India", mark: SiAirindia },
  { name: "Qantas", mark: SiQantas },
  { name: "IndiGo", mark: SiIndigo, scale: 1.35 },
  { name: "Saudia", mark: SiSaudia, scale: 1.1 },
  { name: "DHL", mark: SiDhl, scale: 1.6 },
  { name: "flydubai", wordmark: "flydubai" },
  { name: "Air Arabia", wordmark: "Air Arabia" },
  { name: "Oman Air", wordmark: "Oman Air" },
  { name: "EgyptAir", wordmark: "EgyptAir" },
];

/**
 * Both rows carry the full list, in different orders.
 *
 * Splitting the fourteen into two rows of seven was the obvious thing to do
 * and it was wrong: seven marks are narrower than a desktop viewport, so both
 * copies of the loop were on screen simultaneously and the same wordmark
 * appeared twice in one glance — which reads as a duplication bug, not as an
 * infinite loop. A full-length row is wide enough that its two copies are
 * never both in frame.
 *
 * The orders are interleaved so a mark is never directly above or below
 * itself as the rows pass each other, and so neither row runs several wide
 * wordmarks together.
 */
const order = (indices: number[]) => indices.map((i) => AIRLINES[i]);

export const FLEET_ROW_TOP: AirlineBrand[] = order([
  0, 1, 10, 2, 5, 12, 9, 3, 11, 4, 7, 13, 6, 8,
]);

export const FLEET_ROW_BOTTOM: AirlineBrand[] = order([
  4, 13, 6, 11, 8, 3, 7, 12, 0, 9, 5, 1, 2, 10,
]);

export const FLEET_COUNT = AIRLINES.length;
