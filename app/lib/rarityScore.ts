import type { CollectionItem } from "./types";

export type RarityTier = "Most Rare" | "High" | "Medium Rare" | "Medium" | "Common" | "Very Low";

export const rarityTierPoints: Record<RarityTier, number> = {
  "Most Rare": 100,
  High: 50,
  "Medium Rare": 25,
  Medium: 10,
  Common: 5,
  "Very Low": 1,
};

export function rarityTier(rarity?: string): RarityTier {
  const value = (rarity ?? "").toLowerCase();
  if (/special illustration|hyper|secret|rainbow|shiny ultra|mega hyper|mega attack|holo star|gold/.test(value)) return "Most Rare";
  if (/ultra|illustration|shiny|radiant|amazing|prism|shining|legend|prime/.test(value)) return "High";
  if (/double rare|ace|break|holo (ex|gx|lv\.x|v|max)|rare holo/.test(value)) return "Medium Rare";
  if (/\brare\b|promo|uncommon/.test(value)) return "Medium";
  if (/\bcommon\b/.test(value)) return "Common";
  return "Very Low";
}

export function binderHp(items: CollectionItem[]) {
  return items.reduce((total, item) => total + rarityTierPoints[rarityTier(item.card.rarity)] * item.quantity, 0);
}
