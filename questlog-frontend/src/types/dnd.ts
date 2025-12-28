export interface ApiIndexItem {
  index: string;
  name: string;
  url: string;
}

export interface SpellSummary extends ApiIndexItem {}
export interface MonsterSummary extends ApiIndexItem {}
export interface ClassSummary extends ApiIndexItem {}
export interface RuleSectionSummary extends ApiIndexItem {}
export interface EquipmentSummary extends ApiIndexItem {}

export interface SearchResults {
  query: string;
  total: number;
  results: {
    spells: SpellSummary[];
    monsters: MonsterSummary[];
    equipment: EquipmentSummary[];
  };
}
