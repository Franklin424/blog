// Composants de recherche disponibles
export { default as SearchInput } from '../search-input';
export { default as AdvancedSearch } from '../advanced-search';

// Hook de recherche globale
export { useGlobalSearch } from '@/features/shared/hooks/use-global-search';

// Types de recherche
export type { SearchResult, SearchCategory, GlobalSearchResponse } from '@/features/shared/types/global-search.types';

// Service de recherche globale
export { default as globalSearchService } from '@/features/shared/services/global-search.service';
