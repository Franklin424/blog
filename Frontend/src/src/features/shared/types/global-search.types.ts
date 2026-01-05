/**
 * Types pour la recherche globale
 */

export interface SearchResult {
  id: string;
  title: string;
  subtitle?: string;
  url: string;
  category: string;
  icon?: string;
}

export interface SearchCategory {
  name: string;
  results: SearchResult[];
}

export interface GlobalSearchResponse {
  categories: SearchCategory[];
  totalResults: number;
  query: string;
}

